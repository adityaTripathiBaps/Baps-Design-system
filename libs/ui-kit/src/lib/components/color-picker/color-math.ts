/**
 * Colour maths for the pure-code colour pieces (swatches, sliders, panel).
 * PrimeNG ColorPicker's own formulas, ported the same way the React package
 * ports them (packages/ui-kit-react/src/lib/color-picker/color-picker.tsx),
 * so a value round-trips identically in both frameworks.
 */
export interface BapsRgb {
  r: number;
  g: number;
  b: number;
}
export interface BapsHsb {
  h: number;
  s: number;
  b: number;
}

/** '#rrggbb' or 'rrggbb' to { r, g, b }; anything unparsable is black. */
export function hexToRgb(hex: string): BapsRgb {
  const n = parseInt(hex.replace('#', ''), 16) || 0;
  return { r: n >> 16, g: (n & 0x00ff00) >> 8, b: n & 0x0000ff };
}

export function rgbToHex({ r, g, b }: BapsRgb): string {
  return `#${[r, g, b].map((c) => Math.round(c).toString(16).padStart(2, '0')).join('')}`;
}

export function rgbToHsb({ r, g, b }: BapsRgb): BapsHsb {
  const max = Math.max(r, g, b);
  const delta = max - Math.min(r, g, b);
  const s = max ? (255 * delta) / max : 0;
  let h = -1;
  if (s) h = r === max ? (g - b) / delta : g === max ? 2 + (b - r) / delta : 4 + (r - g) / delta;
  h *= 60;
  if (h < 0) h += 360;
  return { h, s: (s * 100) / 255, b: (max * 100) / 255 };
}

export function hsbToRgb(hsb: BapsHsb): BapsRgb {
  let h = hsb.h;
  const s = (hsb.s * 255) / 100;
  const v = (hsb.b * 255) / 100;
  let rgb: BapsRgb = { r: v, g: v, b: v };
  if (s) {
    const t1 = v;
    const t2 = ((255 - s) * v) / 255;
    const t3 = ((t1 - t2) * (h % 60)) / 60;
    if (h === 360) h = 0;
    if (h < 60) rgb = { r: t1, g: t2 + t3, b: t2 };
    else if (h < 120) rgb = { r: t1 - t3, g: t1, b: t2 };
    else if (h < 180) rgb = { r: t2, g: t1, b: t2 + t3 };
    else if (h < 240) rgb = { r: t2, g: t1 - t3, b: t1 };
    else if (h < 300) rgb = { r: t2 + t3, g: t2, b: t1 };
    else if (h < 360) rgb = { r: t1, g: t2, b: t1 - t3 };
    else rgb = { r: 0, g: 0, b: 0 };
  }
  return { r: Math.round(rgb.r), g: Math.round(rgb.g), b: Math.round(rgb.b) };
}

/** 'rrggbb', no '#', as PrimeNG returns it. */
export function hsbToHex(hsb: BapsHsb): string {
  return rgbToHex(hsbToRgb(hsb)).slice(1);
}

/** HSL: hue 0-360, saturation and lightness 0-100. */
export function rgbToHsl({ r, g, b }: BapsRgb): { h: number; s: number; l: number } {
  const [rr, gg, bb] = [r / 255, g / 255, b / 255];
  const max = Math.max(rr, gg, bb);
  const min = Math.min(rr, gg, bb);
  const l = (max + min) / 2;
  const d = max - min;
  if (!d) return { h: 0, s: 0, l: l * 100 };
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = max === rr ? ((gg - bb) / d) % 6 : max === gg ? (bb - rr) / d + 2 : (rr - gg) / d + 4;
  return { h: (h * 60 + 360) % 360, s: s * 100, l: l * 100 };
}

export function hslToRgb(h: number, s: number, l: number): BapsRgb {
  const k = (n: number) => (n + h / 30) % 12;
  const a = (s / 100) * Math.min(l / 100, 1 - l / 100);
  const f = (n: number) => Math.round(255 * (l / 100 - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1))));
  return { r: f(0), g: f(8), b: f(4) };
}

/** The text a format field shows for a hex colour. */
export function formatColor(hex: string, format: 'hex' | 'rgb' | 'hsl'): string {
  const rgb = hexToRgb(hex);
  if (format === 'rgb') return `${rgb.r}, ${rgb.g}, ${rgb.b}`;
  if (format === 'hsl') {
    const { h, s, l } = rgbToHsl(rgb);
    return `${Math.round(h)}, ${Math.round(s)}%, ${Math.round(l)}%`;
  }
  return hex.replace('#', '').toUpperCase();
}

/** A format field's text back to '#rrggbb', or null when it does not parse. */
export function parseColor(text: string, format: 'hex' | 'rgb' | 'hsl'): string | null {
  if (format === 'hex') {
    const hex = text.trim().replace('#', '');
    if (/^[0-9a-f]{3}$/i.test(hex)) return `#${hex.replace(/./g, '$&$&').toLowerCase()}`;
    return /^[0-9a-f]{6}$/i.test(hex) ? `#${hex.toLowerCase()}` : null;
  }
  const parts = text.replace(/%/g, '').split(/[\s,]+/).filter(Boolean).map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return null;
  const [a, b, c] = parts;
  if (format === 'rgb') {
    if ([a, b, c].some((n) => n < 0 || n > 255)) return null;
    return rgbToHex({ r: a, g: b, b: c });
  }
  if (a < 0 || a > 360 || b < 0 || b > 100 || c < 0 || c > 100) return null;
  return rgbToHex(hslToRgb(a, b, c));
}

/**
 * A swatch value may be a token reference, var(--color-…). Resolve it against
 * `el` to the hex the page actually paints, for the hex field and the sliders.
 * Returns the input unchanged when it is already a hex, or cannot be resolved.
 */
export function resolveCssColor(value: string, el: Element | null): string {
  const token = /^var\((--[\w-]+)/.exec(value.trim());
  if (!token || !el || typeof getComputedStyle !== 'function') return value;
  const resolved = getComputedStyle(el).getPropertyValue(token[1]).trim();
  return resolved || value;
}
