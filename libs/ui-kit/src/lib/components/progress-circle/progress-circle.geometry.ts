/* Pure geometry, no Angular: the docs snippets and the custom-snippet
   generator import it without loading the component. */
export type BapsProgressCircleSize = 'xxs' | 'xs' | 'sm' | 'md' | 'lg';
export type BapsProgressCircleShape = 'circle' | 'half';

/**
 * Box edge and stroke width in px, from the Untitled symbols: the stroke is a
 * tenth of the box (xxs rounds 6.4 to 6). These are SVG user units: the SVG
 * scales to the rem width the stylesheet gives the box.
 */
const GEOMETRY: Record<BapsProgressCircleSize, { box: number; stroke: number }> = {
  xxs: { box: 64, stroke: 6 },
  xs: { box: 160, stroke: 16 },
  sm: { box: 200, stroke: 20 },
  md: { box: 240, stroke: 24 },
  lg: { box: 280, stroke: 28 },
};

/** Clamps to 0–100; anything that is not a finite number reads as 0. */
export function clampProgress(value: unknown): number {
  const n = Number(value);
  return Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : 0;
}

/** SVG geometry shared with the React port: viewBox, track path, stroke. */
export function progressCircleGeometry(
  size: BapsProgressCircleSize,
  shape: BapsProgressCircleShape,
): { viewBox: string; path: string; stroke: number } {
  const { box, stroke } = GEOMETRY[size] ?? GEOMETRY.md;
  const c = box / 2;
  const r = (box - stroke) / 2;
  const left = stroke / 2;
  const right = box - stroke / 2;
  // Both shapes start at the left/top and run clockwise, as Untitled draws
  // the fill. The circle is two half arcs because one arc cannot close.
  const path =
    shape === 'half'
      ? `M ${left} ${c} A ${r} ${r} 0 0 1 ${right} ${c}`
      : `M ${c} ${left} A ${r} ${r} 0 0 1 ${c} ${right} A ${r} ${r} 0 0 1 ${c} ${left}`;
  const height = shape === 'half' ? c + stroke / 2 : box;
  return { viewBox: `0 0 ${box} ${height}`, path, stroke };
}
