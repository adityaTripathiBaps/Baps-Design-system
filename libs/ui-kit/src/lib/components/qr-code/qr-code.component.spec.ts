import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BapsQrCode } from './qr-code.component';
import { encodeQr, formatBits, rsRemainder } from './qr-encoder';

/* ── An independent reader: format bits, unmask, zigzag, RS syndromes. ── */

const EXP: number[] = [];
const LOG: number[] = [];
{
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x = x << 1;
    if (x > 255) x ^= 0x11d;
  }
}
const mul = (a: number, b: number) => (a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0);

/** Reads the first format copy (around the top-left finder) as a 15-bit number, MSB = bit 14. */
function readFormat(m: boolean[][]): number {
  const cells: Array<[number, number]> = [];
  // bit 14 … bit 9 run along row 8 from column 0; bits 8, 7 at (8,7) (8,8); 6 at (7,8); 5 … 0 up column 8.
  for (let c = 0; c <= 5; c++) cells.push([8, c]);
  cells.push([8, 7], [8, 8], [7, 8]);
  for (let r = 5; r >= 0; r--) cells.push([r, 8]);
  return cells.reduce((n, [r, c]) => (n << 1) | (m[r][c] ? 1 : 0), 0);
}

function isFunctionV1(r: number, c: number): boolean {
  return r === 6 || c === 6 || (r < 9 && c < 9) || (r < 9 && c > 12) || (r > 12 && c < 9);
}

/** Reads all 26 codewords of a version 1 symbol after removing the mask. */
function readCodewordsV1(m: boolean[][], mask: (r: number, c: number) => boolean): number[] {
  const bits: number[] = [];
  let upward = true;
  for (let right = 20; right > 0; right -= 2) {
    if (right === 6) right = 5;
    for (let i = 0; i < 21; i++) {
      const r = upward ? 20 - i : i;
      for (const c of [right, right - 1]) {
        if (!isFunctionV1(r, c)) bits.push((m[r][c] !== mask(r, c) ? 1 : 0));
      }
    }
    upward = !upward;
  }
  const out: number[] = [];
  for (let i = 0; i + 8 <= bits.length; i += 8) out.push(bits.slice(i, i + 8).reduce((n, b) => (n << 1) | b, 0));
  return out;
}

const MASK_FNS: Array<(r: number, c: number) => boolean> = [
  (r, c) => (r + c) % 2 === 0,
  (r) => r % 2 === 0,
  (_, c) => c % 3 === 0,
  (r, c) => (r + c) % 3 === 0,
  (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
  (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
  (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
  (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
];

describe('qr-encoder', () => {
  it('matches the ISO 18004 Annex I Reed-Solomon vector (1-M, "01234567")', () => {
    const data = [0x10, 0x20, 0x0c, 0x56, 0x61, 0x80, 0xec, 0x11, 0xec, 0x11, 0xec, 0x11, 0xec, 0x11, 0xec, 0x11];
    expect(rsRemainder(data, 10)).toEqual([0xa5, 0x24, 0xd4, 0xc1, 0xed, 0x36, 0xc7, 0x87, 0x2c, 0x55]);
  });

  it('writes the published format strings for level M', () => {
    // ISO 18004 Table C.1, level M.
    expect(formatBits(0)).toBe(0b101010000010010);
    expect(formatBits(5)).toBe(0b100000011001110);
    expect(formatBits(7)).toBe(0b100101010100000);
  });

  it('"HELLO" is a 21x21 version 1 symbol with finders, timing and the dark module', () => {
    const m = encodeQr('HELLO');
    expect(m.length).toBe(21);
    for (const [r0, c0] of [[0, 0], [0, 14], [14, 0]]) {
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          const ring = Math.max(Math.abs(r - 3), Math.abs(c - 3));
          expect(m[r0 + r][c0 + c]).toBe(ring !== 2);
        }
      }
    }
    for (let i = 8; i <= 12; i++) {
      expect(m[6][i]).toBe(i % 2 === 0);
      expect(m[i][6]).toBe(i % 2 === 0);
    }
    expect(m[13][8]).toBe(true);
  });

  it('decodes "HELLO" back: level M, both format copies agree, RS syndromes are zero, payload reads back', () => {
    const m = encodeQr('HELLO');
    const format = readFormat(m);
    // Second copy: column 8 from the bottom (bits 0-6), row 8 from column 13 (bits 7-14).
    // Bit i (0-7) sits at row 8, column 20 - i; bit i (8-14) at row 6 + i, column 8.
    let second = 0;
    for (let i = 14; i >= 0; i--) {
      const dark = i >= 8 ? m[6 + i][8] : m[8][20 - i];
      second = (second << 1) | (dark ? 1 : 0);
    }
    expect(second).toBe(format);

    const unmasked = format ^ 0x5412;
    expect(unmasked >> 13).toBe(0b00); // level M
    const mask = (unmasked >> 10) & 7;
    expect(formatBits(mask)).toBe(format);

    const cw = readCodewordsV1(m, MASK_FNS[mask]);
    expect(cw.length).toBe(26);
    // Syndromes S_i = C(a^i) for i < 10 must all be zero for a valid codeword.
    for (let i = 0; i < 10; i++) {
      let s = 0;
      for (const byte of cw) s = mul(s, EXP[i]) ^ byte;
      expect(s).toBe(0);
    }
    // Byte mode 0100, length 5, then "HELLO".
    expect(cw[0] >> 4).toBe(0b0100);
    const length = ((cw[0] & 0xf) << 4) | (cw[1] >> 4);
    expect(length).toBe(5);
    const text = Array.from({ length }, (_, i) => String.fromCharCode(((cw[1 + i] & 0xf) << 4) | (cw[2 + i] >> 4))).join('');
    expect(text).toBe('HELLO');
  });

  it('every forced mask still decodes (format bits name the mask used)', () => {
    for (let mask = 0; mask < 8; mask++) {
      const m = encodeQr('seva', mask);
      const unmasked = readFormat(m) ^ 0x5412;
      expect((unmasked >> 10) & 7).toBe(mask);
    }
  });

  it('grows the version with the payload and stops at version 10', () => {
    expect(encodeQr('x'.repeat(14)).length).toBe(21); // 1-M holds 14 bytes
    expect(encodeQr('x'.repeat(15)).length).toBe(25);
    expect(encodeQr('x'.repeat(213)).length).toBe(57);
    expect(() => encodeQr('x'.repeat(214))).toThrow(/too long/);
  });

  it('draws version information from version 7 (45 modules)', () => {
    const m = encodeQr('x'.repeat(110)); // 6-M holds 106 bytes
    expect(m.length).toBe(45);
    // Version 7 info = 000111110010010100; bit 0 sits at row 0, column size-11.
    const bits = 0b000111110010010100;
    for (let i = 0; i < 18; i++) {
      const dark = ((bits >> i) & 1) === 1;
      expect(m[Math.floor(i / 3)][45 - 11 + (i % 3)]).toBe(dark);
      expect(m[45 - 11 + (i % 3)][Math.floor(i / 3)]).toBe(dark);
    }
  });
});

@Component({
  imports: [BapsQrCode],
  template: `
    <baps-qr-code id="a" value="HELLO" />
    <baps-qr-code id="b" value="https://www.baps.org" size="lg" color="primary" [scan]="true" ariaLabel="QR code for baps.org" brand="sampark" />
    <baps-qr-code id="c" value="HELLO"><img alt="" src="logo.svg" /></baps-qr-code>
  `,
})
class HostComponent {}

describe('BapsQrCode', () => {
  let fixture: ComponentFixture<HostComponent>;
  const el = (sel: string) => fixture.nativeElement.querySelector(sel) as HTMLElement;

  beforeEach(() => {
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
  });

  it('renders md default: one path, a 21-unit viewBox, decorative, four handles, no scan', () => {
    expect(el('#a').className.split(' ').sort()).toEqual(['baps-qr-code--default', 'baps-qr-code--md']);
    const svg = el('#a svg');
    expect(svg.getAttribute('viewBox')).toBe('0 0 21 21');
    expect(svg.getAttribute('aria-hidden')).toBe('true');
    expect(svg.getAttribute('role')).toBeNull();
    const d = el('#a path').getAttribute('d') ?? '';
    const darkCount = encodeQr('HELLO').flat().filter(Boolean).length;
    expect(d.split('M').length - 1).toBe(darkCount);
    expect(fixture.nativeElement.querySelectorAll('#a .baps-qr-code__handle').length).toBe(4);
    expect(el('#a .baps-qr-code__scan')).toBeNull();
    expect(el('#a .baps-qr-code__logo').children.length).toBe(0);
  });

  it('lg + primary + scan + label + brand', () => {
    const host = el('#b');
    expect(host.classList.contains('baps-qr-code--lg')).toBe(true);
    expect(host.classList.contains('baps-qr-code--primary')).toBe(true);
    expect(host.classList.contains('baps-sampark')).toBe(true);
    expect(el('#b svg').getAttribute('role')).toBe('img');
    expect(el('#b svg').getAttribute('aria-label')).toBe('QR code for baps.org');
    expect(el('#b .baps-qr-code__scan').getAttribute('aria-hidden')).toBe('true');
  });

  it('projects the logo into the centre tile', () => {
    expect(el('#c .baps-qr-code__logo img')).not.toBeNull();
  });
});
