/**
 * A minimal QR Code encoder (ISO/IEC 18004), no dependencies.
 *
 * Byte mode (UTF-8), error correction level M, versions 1-10, mask chosen by
 * the standard penalty score. Returns the module matrix: matrix[row][col],
 * true = dark. The quiet zone is not included; the renderer adds it.
 *
 * ponytail: versions 1-10 only (at most 213 bytes at level M). A longer value
 * throws. Add the version 11-40 block table and alignment positions if a real
 * payload needs more.
 *
 * This file is duplicated byte for byte in packages/ui-kit-react; a React
 * test asserts the two are identical. Edit both or neither.
 */

/** EC level M per version 1-10: EC codewords per block, then [block count, data codewords] groups. */
const BLOCKS_M: ReadonlyArray<readonly [number, ReadonlyArray<readonly [number, number]>]> = [
  [10, [[1, 16]]],
  [16, [[1, 28]]],
  [26, [[1, 44]]],
  [18, [[2, 32]]],
  [24, [[2, 43]]],
  [16, [[4, 27]]],
  [18, [[4, 31]]],
  [22, [[2, 38], [2, 39]]],
  [22, [[3, 36], [2, 37]]],
  [26, [[4, 43], [1, 44]]],
];

/** Alignment pattern centres per version 1-10. */
const ALIGN: ReadonlyArray<readonly number[]> = [
  [],
  [6, 18],
  [6, 22],
  [6, 26],
  [6, 30],
  [6, 34],
  [6, 22, 38],
  [6, 24, 42],
  [6, 26, 46],
  [6, 28, 50],
];

export const QR_MAX_VERSION = 10;

/** Indexed read that fails loudly instead of yielding undefined. Every index here is in range by construction. */
function item<T>(list: ArrayLike<T>, i: number): T {
  const value = list[i];
  if (value === undefined) throw new RangeError(`QR encoder index ${i} out of range`);
  return value;
}

/* GF(256), primitive polynomial x^8 + x^4 + x^3 + x^2 + 1 (0x11d). */
const EXP = new Uint8Array(512);
const LOG = new Uint8Array(256);
{
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) EXP[i] = item(EXP, i - 255);
}
const gfMul = (a: number, b: number): number => (a && b ? item(EXP, item(LOG, a) + item(LOG, b)) : 0);

/** Reed-Solomon EC codewords for one block. Exported for the spec's known-vector check. */
export function rsRemainder(data: readonly number[], ecLength: number): number[] {
  // Generator polynomial (x - a^0)(x - a^1)...(x - a^(n-1)), leading 1 dropped.
  let gen = [1];
  for (let i = 0; i < ecLength; i++) {
    const next = new Array<number>(gen.length + 1).fill(0);
    for (let j = 0; j < gen.length; j++) {
      const g = item(gen, j);
      next[j] = item(next, j) ^ g;
      next[j + 1] = item(next, j + 1) ^ gfMul(g, item(EXP, i));
    }
    gen = next;
  }
  const rem = new Array<number>(ecLength).fill(0);
  for (const byte of data) {
    const factor = byte ^ (rem.shift() as number);
    rem.push(0);
    for (let j = 0; j < ecLength; j++) rem[j] = item(rem, j) ^ gfMul(item(gen, j + 1), factor);
  }
  return rem;
}

/** The 15 format bits for level M and a mask (BCH(15,5), XOR 0x5412). */
export function formatBits(mask: number): number {
  const data = (0b00 << 3) | mask; // level M = 00
  let rem = data;
  for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
  return ((data << 10) | rem) ^ 0x5412;
}

function versionBits(version: number): number {
  let rem = version;
  for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
  return (version << 12) | rem;
}

const MASKS: ReadonlyArray<(r: number, c: number) => boolean> = [
  (r, c) => (r + c) % 2 === 0,
  (r) => r % 2 === 0,
  (_, c) => c % 3 === 0,
  (r, c) => (r + c) % 3 === 0,
  (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
  (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
  (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
  (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
];

const dataCapacity = (v: number): number =>
  item(BLOCKS_M, v - 1)[1].reduce((n, [count, size]) => n + count * size, 0);

/** Encodes text as a QR module matrix. Throws if it does not fit version 10-M. */
export function encodeQr(text: string, forcedMask?: number): boolean[][] {
  const bytes = Array.from(new TextEncoder().encode(text));

  // Smallest version whose capacity holds mode (4) + count + data bits.
  let version = 1;
  for (; version <= QR_MAX_VERSION; version++) {
    const countBits = version < 10 ? 8 : 16;
    if (4 + countBits + bytes.length * 8 <= dataCapacity(version) * 8) break;
  }
  if (version > QR_MAX_VERSION) {
    throw new Error(`QR value too long: ${bytes.length} bytes, version ${QR_MAX_VERSION}-M holds at most 213`);
  }

  // Bit stream: mode 0100, count, data, terminator, byte padding, pad codewords.
  const capacity = dataCapacity(version);
  const bits: number[] = [];
  const put = (value: number, length: number) => {
    for (let i = length - 1; i >= 0; i--) bits.push((value >>> i) & 1);
  };
  put(0b0100, 4);
  put(bytes.length, version < 10 ? 8 : 16);
  for (const b of bytes) put(b, 8);
  put(0, Math.min(4, capacity * 8 - bits.length));
  put(0, (8 - (bits.length % 8)) % 8);
  const codewords: number[] = [];
  for (let i = 0; i < bits.length; i += 8) {
    codewords.push(bits.slice(i, i + 8).reduce((n, bit) => (n << 1) | bit, 0));
  }
  for (let pad = 0xec; codewords.length < capacity; pad ^= 0xec ^ 0x11) codewords.push(pad);

  // Split into blocks, add EC, interleave.
  const [ecLength, groups] = item(BLOCKS_M, version - 1);
  const blocks: number[][] = [];
  let offset = 0;
  for (const [count, size] of groups) {
    for (let i = 0; i < count; i++) {
      blocks.push(codewords.slice(offset, offset + size));
      offset += size;
    }
  }
  const ecBlocks = blocks.map((b) => rsRemainder(b, ecLength));
  const stream: number[] = [];
  const longest = Math.max(...blocks.map((b) => b.length));
  for (let i = 0; i < longest; i++) for (const b of blocks) if (i < b.length) stream.push(item(b, i));
  for (let i = 0; i < ecLength; i++) for (const b of ecBlocks) stream.push(item(b, i));

  // Function patterns.
  const size = version * 4 + 17;
  const modules = Array.from({ length: size }, () => new Array<boolean>(size).fill(false));
  const isFunction = Array.from({ length: size }, () => new Array<boolean>(size).fill(false));
  const set = (r: number, c: number, dark: boolean) => {
    item(modules, r)[c] = dark;
    item(isFunction, r)[c] = true;
  };
  for (let i = 0; i < size; i++) {
    set(6, i, i % 2 === 0);
    set(i, 6, i % 2 === 0);
  }
  for (const [cr, cc] of [[3, 3], [3, size - 4], [size - 4, 3]] as const) {
    for (let dr = -4; dr <= 4; dr++) {
      for (let dc = -4; dc <= 4; dc++) {
        const r = cr + dr;
        const c = cc + dc;
        if (r < 0 || r >= size || c < 0 || c >= size) continue;
        const dist = Math.max(Math.abs(dr), Math.abs(dc));
        set(r, c, dist !== 2 && dist !== 4);
      }
    }
  }
  const align = item(ALIGN, version - 1);
  const last = align.length - 1;
  align.forEach((ar, i) =>
    align.forEach((ac, j) => {
      // Skip the three corners the finder patterns occupy.
      if ((i === 0 && j === 0) || (i === 0 && j === last) || (i === last && j === 0)) return;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) set(ar + dr, ac + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
      }
    }),
  );
  const drawFormat = (mask: number) => {
    const f = formatBits(mask);
    const bit = (i: number) => ((f >>> i) & 1) === 1;
    for (let i = 0; i <= 5; i++) set(i, 8, bit(i));
    set(7, 8, bit(6));
    set(8, 8, bit(7));
    set(8, 7, bit(8));
    for (let i = 9; i < 15; i++) set(8, 14 - i, bit(i));
    for (let i = 0; i < 8; i++) set(8, size - 1 - i, bit(i));
    for (let i = 8; i < 15; i++) set(size - 15 + i, 8, bit(i));
    set(size - 8, 8, true); // the dark module
  };
  drawFormat(0); // reserve the format area before placing data
  if (version >= 7) {
    const v = versionBits(version);
    for (let i = 0; i < 18; i++) {
      const dark = ((v >>> i) & 1) === 1;
      const a = size - 11 + (i % 3);
      const b = Math.floor(i / 3);
      set(b, a, dark);
      set(a, b, dark);
    }
  }

  // Data: two-column zigzag from the bottom right, skipping the timing column.
  let k = 0;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    const upward = ((right + 1) & 2) === 0;
    for (let vert = 0; vert < size; vert++) {
      const r = upward ? size - 1 - vert : vert;
      for (let j = 0; j < 2; j++) {
        const c = right - j;
        if (item(isFunction, r)[c]) continue;
        // Remainder bits past the stream stay light.
        item(modules, r)[c] = k < stream.length * 8 && ((item(stream, k >>> 3) >>> (7 - (k & 7))) & 1) === 1;
        k++;
      }
    }
  }

  const applyMask = (mask: number) => {
    const flip = item(MASKS, mask);
    for (let r = 0; r < size; r++) {
      const row = item(modules, r);
      const fnRow = item(isFunction, r);
      for (let c = 0; c < size; c++) if (!fnRow[c] && flip(r, c)) row[c] = !row[c];
    }
  };

  let best = forcedMask ?? 0;
  if (forcedMask === undefined) {
    let bestScore = Infinity;
    for (let mask = 0; mask < 8; mask++) {
      applyMask(mask);
      drawFormat(mask);
      const score = penalty(modules);
      if (score < bestScore) {
        bestScore = score;
        best = mask;
      }
      applyMask(mask); // XOR again to undo
    }
  }
  applyMask(best);
  drawFormat(best);
  return modules;
}

/** ISO penalty rules N1-N4. */
function penalty(m: boolean[][]): number {
  const size = m.length;
  let score = 0;
  const at = (r: number, c: number, byRow: boolean) => (byRow ? item(m, r)[c] : item(m, c)[r]);
  const FINDER_A = [true, false, true, true, true, false, true, false, false, false, false];
  const FINDER_B = [false, false, false, false, true, false, true, true, true, false, true];
  for (const byRow of [true, false]) {
    for (let r = 0; r < size; r++) {
      let run = 1;
      for (let c = 1; c <= size; c++) {
        if (c < size && at(r, c, byRow) === at(r, c - 1, byRow)) {
          run++;
        } else {
          if (run >= 5) score += 3 + (run - 5);
          run = 1;
        }
        if (c + 11 <= size) {
          for (const pattern of [FINDER_A, FINDER_B]) {
            if (pattern.every((dark, i) => at(r, c + i, byRow) === dark)) score += 40;
          }
        }
      }
      if (size >= 11 && [FINDER_A, FINDER_B].some((p) => p.every((dark, i) => at(r, i, byRow) === dark))) score += 40;
    }
  }
  let dark = 0;
  for (let r = 0; r < size; r++) {
    const row = item(m, r);
    for (let c = 0; c < size; c++) {
      if (row[c]) dark++;
      if (r < size - 1 && c < size - 1) {
        const below = item(m, r + 1);
        const v = row[c];
        if (row[c + 1] === v && below[c] === v && below[c + 1] === v) score += 3;
      }
    }
  }
  const total = size * size;
  score += (Math.ceil(Math.abs(dark * 20 - total * 10) / total) - 1) * 10;
  return score;
}
