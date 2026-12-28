/**
 * Shared geometry for the kit's pure-SVG charts (line, bar, pie, radar,
 * activity gauge, metric sparkline). No dependency, by ruling: d3 and friends
 * were not approved, and these few functions are all the charts need.
 *
 * The React package keeps a byte-identical copy at
 * packages/ui-kit-react/src/lib/line-chart/chart-math.ts (it may not import
 * Angular sources); a React test asserts the two stay equal. Written to pass
 * the strict React consumer (noUncheckedIndexedAccess), so the copy compiles
 * there too.
 */

/** One named series of values, one value per category. */
export interface BapsChartSeries {
  name: string;
  data: number[];
}

/** One named value, for pie slices and gauge rings. */
export interface BapsChartDatum {
  label: string;
  value: number;
}

export type BapsChartPoint = readonly [number, number];

/** Series past the fifth share the neutral "other" colour; fold them into an Other series instead. */
export const BAPS_CHART_SERIES_SLOTS = 5;

/** Class carrying a series colour: baps-chart--s1 … s5, then baps-chart--other. */
export function chartSeriesClass(index: number): string {
  return index < BAPS_CHART_SERIES_SLOTS ? `baps-chart--s${index + 1}` : 'baps-chart--other';
}

/** en-IN grouping (1,00,000), the content-voice rule for numbers. */
export function formatChartNumber(value: number): string {
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 1 }).format(value);
}

/** Round axis ticks from 0 (or the negative minimum) to a "nice" maximum. */
export function niceTicks(min: number, max: number, count = 5): number[] {
  const lo = Math.min(0, min);
  const hi = max > lo ? max : lo + 1;
  const raw = (hi - lo) / Math.max(1, count - 1);
  const mag = 10 ** Math.floor(Math.log10(raw));
  const norm = raw / mag;
  const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10) * mag;
  const start = Math.floor(lo / step) * step;
  const ticks: number[] = [];
  for (let v = start; v < hi + step / 2; v += step) ticks.push(Math.round(v * 1e6) / 1e6);
  const top = ticks[ticks.length - 1] ?? start;
  if (top < hi) ticks.push(top + step);
  return ticks;
}

const fmt = (n: number) => Math.round(n * 100) / 100;

/**
 * Line through points. Curved uses monotone cubic interpolation
 * (Fritsch–Carlson), so a curve never overshoots its data — a smoothed line
 * that dips below zero would misstate the value.
 */
export function linePath(points: readonly BapsChartPoint[], curved = true): string {
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const n = xs.length;
  if (n === 0) return '';
  const x = (i: number) => xs[i] ?? 0;
  const y = (i: number) => ys[i] ?? 0;
  let d = `M${fmt(x(0))},${fmt(y(0))}`;
  if (n === 1 || !curved) {
    for (let i = 1; i < n; i++) d += `L${fmt(x(i))},${fmt(y(i))}`;
    return d;
  }
  const dx: number[] = [];
  const slope: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    const step = x(i + 1) - x(i);
    dx.push(step);
    slope.push((y(i + 1) - y(i)) / (step || 1));
  }
  const s = (i: number) => slope[i] ?? 0;
  const tangent: number[] = [s(0)];
  for (let i = 1; i < n - 1; i++) {
    tangent.push(s(i - 1) * s(i) <= 0 ? 0 : (s(i - 1) + s(i)) / 2);
  }
  tangent.push(s(n - 2));
  for (let i = 0; i < n - 1; i++) {
    if (s(i) === 0) {
      tangent[i] = 0;
      tangent[i + 1] = 0;
      continue;
    }
    const a = (tangent[i] ?? 0) / s(i);
    const b = (tangent[i + 1] ?? 0) / s(i);
    const h = a * a + b * b;
    if (h > 9) {
      const t = 3 / Math.sqrt(h);
      tangent[i] = t * a * s(i);
      tangent[i + 1] = t * b * s(i);
    }
  }
  for (let i = 0; i < n - 1; i++) {
    const third = (dx[i] ?? 0) / 3;
    const ta = tangent[i] ?? 0;
    const tb = tangent[i + 1] ?? 0;
    d += `C${fmt(x(i) + third)},${fmt(y(i) + ta * third)},${fmt(x(i + 1) - third)},${fmt(y(i + 1) - tb * third)},${fmt(x(i + 1))},${fmt(y(i + 1))}`;
  }
  return d;
}

/** The line closed down to a baseline, for an area wash. */
export function areaPath(points: readonly BapsChartPoint[], baseY: number, curved = true): string {
  const first = points[0]?.[0];
  const last = points[points.length - 1]?.[0];
  if (first === undefined || last === undefined) return '';
  return `${linePath(points, curved)}L${fmt(last)},${fmt(baseY)}L${fmt(first)},${fmt(baseY)}Z`;
}

/**
 * A bar with a rounded data end and a square baseline end (4px by default,
 * clamped so a short bar stays a bar). `horizontal` grows right from x.
 */
export function barPath(x: number, y: number, w: number, h: number, horizontal = false, radius = 4): string {
  if (w <= 0 || h <= 0) return '';
  if (horizontal) {
    const r = Math.min(radius, w, h / 2);
    return `M${fmt(x)},${fmt(y)}H${fmt(x + w - r)}A${r},${r} 0 0 1 ${fmt(x + w)},${fmt(y + r)}V${fmt(y + h - r)}A${r},${r} 0 0 1 ${fmt(x + w - r)},${fmt(y + h)}H${fmt(x)}Z`;
  }
  const r = Math.min(radius, h, w / 2);
  return `M${fmt(x)},${fmt(y + h)}V${fmt(y + r)}A${r},${r} 0 0 1 ${fmt(x + r)},${fmt(y)}H${fmt(x + w - r)}A${r},${r} 0 0 1 ${fmt(x + w)},${fmt(y + r)}V${fmt(y + h)}Z`;
}

/** Point at `angle` radians, measured clockwise from 12 o'clock. */
export function polarPoint(cx: number, cy: number, r: number, angle: number): BapsChartPoint {
  return [cx + r * Math.sin(angle), cy - r * Math.cos(angle)];
}

/** A pie slice (inner = 0) or donut segment between two clockwise angles. */
export function arcPath(cx: number, cy: number, outer: number, inner: number, start: number, end: number): string {
  const sweep = Math.min(end - start, Math.PI * 2 - 1e-4);
  const stop = start + sweep;
  const large = sweep > Math.PI ? 1 : 0;
  const [x1, y1] = polarPoint(cx, cy, outer, start);
  const [x2, y2] = polarPoint(cx, cy, outer, stop);
  if (inner <= 0) {
    return `M${fmt(cx)},${fmt(cy)}L${fmt(x1)},${fmt(y1)}A${outer},${outer} 0 ${large} 1 ${fmt(x2)},${fmt(y2)}Z`;
  }
  const [x3, y3] = polarPoint(cx, cy, inner, stop);
  const [x4, y4] = polarPoint(cx, cy, inner, start);
  return `M${fmt(x1)},${fmt(y1)}A${outer},${outer} 0 ${large} 1 ${fmt(x2)},${fmt(y2)}L${fmt(x3)},${fmt(y3)}A${inner},${inner} 0 ${large} 0 ${fmt(x4)},${fmt(y4)}Z`;
}

/** Start and end angle of each slice, clockwise from 12 o'clock. Negative values count as 0. */
export function pieAngles(values: readonly number[]): Array<readonly [number, number]> {
  const clean = values.map((v) => (v > 0 ? v : 0));
  const total = clean.reduce((a, b) => a + b, 0) || 1;
  let acc = 0;
  return clean.map((v) => {
    const start = (acc / total) * Math.PI * 2;
    acc += v;
    return [start, (acc / total) * Math.PI * 2] as const;
  });
}

/** Keyboard step for a chart's single tab stop: arrows move, Home/End jump. Returns null for other keys. */
export function chartKeyStep(key: string, current: number, count: number): number | null {
  if (count === 0) return null;
  if (key === 'ArrowRight' || key === 'ArrowDown') return current < 0 ? 0 : Math.min(count - 1, current + 1);
  if (key === 'ArrowLeft' || key === 'ArrowUp') return current < 0 ? 0 : Math.max(0, current - 1);
  if (key === 'Home') return 0;
  if (key === 'End') return count - 1;
  return null;
}

/** Calls back with the element's width now and on every resize; returns the disconnect. */
export function observeChartWidth(el: Element, callback: (width: number) => void): () => void {
  const read = () => {
    const width = el.getBoundingClientRect().width;
    if (width > 0) callback(Math.round(width));
  };
  read();
  if (typeof ResizeObserver === 'undefined') return () => undefined;
  const observer = new ResizeObserver(read);
  observer.observe(el);
  return () => observer.disconnect();
}

/** Plot rectangle inside a chart, after room for tick labels and axis titles. */
export interface BapsChartFrame {
  left: number;
  top: number;
  right: number;
  bottom: number;
  plotW: number;
  plotH: number;
}

/**
 * Margins for an axis chart. `valueLabelChars` is the longest tick label;
 * at the 12px tick size a character is about 7px wide (Inter, measured
 * average for digits and commas), which is all the y axis needs.
 */
export function chartFrame(
  width: number,
  height: number,
  opts: { valueAxis: boolean; categoryAxis: boolean; valueTitle: boolean; categoryTitle: boolean; valueLabelChars: number; horizontal?: boolean; categoryLabelChars?: number },
): BapsChartFrame {
  const sideChars = opts.horizontal ? (opts.categoryLabelChars ?? 0) : opts.valueLabelChars;
  const sideAxis = opts.horizontal ? opts.categoryAxis : opts.valueAxis;
  const sideTitle = opts.horizontal ? opts.categoryTitle : opts.valueTitle;
  const bottomAxis = opts.horizontal ? opts.valueAxis : opts.categoryAxis;
  const bottomTitle = opts.horizontal ? opts.valueTitle : opts.categoryTitle;
  const left = (sideAxis ? sideChars * 7 + 12 : 0) + (sideTitle ? 20 : 0);
  const top = 8;
  const right = 8;
  const bottom = (bottomAxis ? 28 : 4) + (bottomTitle ? 20 : 0);
  return {
    left,
    top,
    right,
    bottom,
    plotW: Math.max(1, width - left - right),
    plotH: Math.max(1, height - top - bottom),
  };
}

/** Show every nth category label so labels never collide (about 56px each). */
export function labelStride(slot: number, minGap = 56): number {
  return slot >= minGap ? 1 : Math.ceil(minGap / Math.max(1, slot));
}

/* ── Layouts. Each chart's whole geometry as one pure function, so the
   Angular and React components cannot drift: both render what these return. */

export interface BapsChartTick {
  value: number;
  /** Pixel position along the value axis. */
  pos: number;
  label: string;
}

export interface BapsChartCategoryTick {
  index: number;
  pos: number;
  label: string;
}

export interface BapsLineLayout {
  frame: BapsChartFrame;
  valueTicks: BapsChartTick[];
  categoryTicks: BapsChartCategoryTick[];
  /** x of each category. */
  xs: number[];
  series: Array<{
    cls: string;
    line: string;
    area: string;
    /** One per category; null where the value is missing. */
    points: Array<BapsChartPoint | null>;
  }>;
}

export function lineLayout(o: {
  width: number;
  height: number;
  labels: readonly string[];
  series: readonly BapsChartSeries[];
  curved: boolean;
  showValueAxis: boolean;
  showCategoryAxis: boolean;
  valueTitle: boolean;
  categoryTitle: boolean;
  format: (value: number) => string;
}): BapsLineLayout {
  const values = o.series.flatMap((s) => s.data).filter((v) => Number.isFinite(v));
  const ticks = niceTicks(Math.min(0, ...values), Math.max(0, ...values));
  const tickLabels = ticks.map((t) => o.format(t));
  const frame = chartFrame(o.width, o.height, {
    valueAxis: o.showValueAxis,
    categoryAxis: o.showCategoryAxis,
    valueTitle: o.valueTitle,
    categoryTitle: o.categoryTitle,
    valueLabelChars: Math.max(1, ...tickLabels.map((l) => l.length)),
  });
  const { left, top, plotW, plotH } = frame;
  const lo = ticks[0] ?? 0;
  const hi = ticks[ticks.length - 1] ?? 1;
  const y = (v: number) => top + plotH - ((v - lo) / (hi - lo || 1)) * plotH;
  const n = o.labels.length;
  const xs = o.labels.map((_, i) => (n > 1 ? left + (i * plotW) / (n - 1) : left + plotW / 2));
  const stride = labelStride(n > 1 ? plotW / (n - 1) : plotW);
  const base = y(Math.max(lo, 0));
  return {
    frame,
    xs,
    valueTicks: ticks.map((value, i) => ({ value, pos: Math.round(y(value)) + 0.5, label: tickLabels[i] ?? '' })),
    categoryTicks: o.labels
      .map((label, index) => ({ index, pos: xs[index] ?? 0, label }))
      .filter((t) => t.index % stride === 0),
    series: o.series.map((s, k) => {
      const points = xs.map((x, j): BapsChartPoint | null => {
        const v = s.data[j];
        return v !== undefined && Number.isFinite(v) ? [x, y(v)] : null;
      });
      const drawn = points.filter((p): p is BapsChartPoint => p !== null);
      return {
        cls: chartSeriesClass(k),
        line: linePath(drawn, o.curved),
        area: areaPath(drawn, base, o.curved),
        points,
      };
    }),
  };
}

export interface BapsBarLayout {
  frame: BapsChartFrame;
  valueTicks: BapsChartTick[];
  categoryTicks: BapsChartCategoryTick[];
  bars: Array<{ d: string; cls: string; category: number }>;
  /** Where each category's tooltip points: the far end of its longest bar or stack. */
  tips: Array<{ x: number; y: number }>;
}

/** Thickest a bar may be (the band's leftover stays air) and the surface gap between touching marks. */
export const BAPS_BAR_MAX = 24;
export const BAPS_CHART_GAP = 2;

export function barLayout(o: {
  width: number;
  height: number;
  labels: readonly string[];
  series: readonly BapsChartSeries[];
  horizontal: boolean;
  stacked: boolean;
  showValueAxis: boolean;
  showCategoryAxis: boolean;
  valueTitle: boolean;
  categoryTitle: boolean;
  format: (value: number) => string;
}): BapsBarLayout {
  const n = o.labels.length;
  const m = o.series.length;
  const val = (s: BapsChartSeries, i: number) => {
    const v = s.data[i];
    return v !== undefined && Number.isFinite(v) ? v : 0;
  };
  const totals = o.labels.map((_, i) => o.series.reduce((sum, s) => sum + Math.max(0, val(s, i)), 0));
  const all = o.stacked ? totals : o.series.flatMap((s) => o.labels.map((_, i) => val(s, i)));
  const ticks = niceTicks(Math.min(0, ...all), Math.max(0, ...all));
  const tickLabels = ticks.map((t) => o.format(t));
  const frame = chartFrame(o.width, o.height, {
    horizontal: o.horizontal,
    valueAxis: o.showValueAxis,
    categoryAxis: o.showCategoryAxis,
    valueTitle: o.valueTitle,
    categoryTitle: o.categoryTitle,
    valueLabelChars: Math.max(1, ...tickLabels.map((l) => l.length)),
    categoryLabelChars: Math.max(1, ...o.labels.map((l) => l.length)),
  });
  const { left, top, plotW, plotH } = frame;
  const lo = ticks[0] ?? 0;
  const hi = ticks[ticks.length - 1] ?? 1;
  const span = hi - lo || 1;
  const length = o.horizontal ? plotW : plotH;
  /** Distance from the value-axis origin (left or bottom) to v. */
  const at = (v: number) => ((v - lo) / span) * length;
  const zero = at(Math.max(lo, 0));
  const slot = (o.horizontal ? plotH : plotW) / Math.max(1, n);
  const centres = o.labels.map((_, i) => (o.horizontal ? top : left) + slot * (i + 0.5));
  const stride = o.horizontal ? 1 : labelStride(slot);

  const bar = (centre: number, offset: number, thick: number, from: number, to: number, rounded: boolean) => {
    const a = Math.min(from, to);
    const len = Math.abs(to - from);
    const r = rounded ? 4 : 0;
    return o.horizontal
      ? barPath(left + a, centre + offset, len, thick, true, r)
      : barPath(centre + offset, top + plotH - a - len, thick, len, false, r);
  };
  const tipAt = (centre: number, far: number) =>
    o.horizontal ? { x: left + far, y: centre } : { x: centre, y: top + plotH - far };

  const bars: BapsBarLayout['bars'] = [];
  const tips: BapsBarLayout['tips'] = [];
  if (o.stacked) {
    const thick = Math.min(BAPS_BAR_MAX, slot * 0.6);
    o.labels.forEach((_, i) => {
      const centre = centres[i] ?? 0;
      let last = -1;
      o.series.forEach((s, k) => {
        if (val(s, i) > 0) last = k;
      });
      let acc = zero;
      o.series.forEach((s, k) => {
        const v = Math.max(0, val(s, i));
        if (v === 0) return;
        const end = acc + (v / span) * length;
        // The surface gap: every segment above the first starts 2px later.
        const start = acc === zero ? acc : acc + BAPS_CHART_GAP;
        bars.push({ d: bar(centre, -thick / 2, thick, start, end, k === last), cls: chartSeriesClass(k), category: i });
        acc = end;
      });
      tips.push(tipAt(centre, acc));
    });
  } else {
    const thick = Math.max(2, Math.min(BAPS_BAR_MAX, (slot * 0.7 - BAPS_CHART_GAP * (m - 1)) / Math.max(1, m)));
    const group = thick * m + BAPS_CHART_GAP * (m - 1);
    o.labels.forEach((_, i) => {
      const centre = centres[i] ?? 0;
      let far = zero;
      o.series.forEach((s, k) => {
        const v = at(val(s, i));
        far = Math.max(far, v);
        bars.push({ d: bar(centre, -group / 2 + k * (thick + BAPS_CHART_GAP), thick, zero, v, true), cls: chartSeriesClass(k), category: i });
      });
      tips.push(tipAt(centre, far));
    });
  }
  return {
    frame,
    valueTicks: ticks.map((value, i) => ({
      value,
      pos: o.horizontal ? Math.round(left + at(value)) + 0.5 : Math.round(top + plotH - at(value)) + 0.5,
      label: tickLabels[i] ?? '',
    })),
    categoryTicks: o.labels.map((label, index) => ({ index, pos: centres[index] ?? 0, label })).filter((t) => t.index % stride === 0),
    bars,
    tips,
  };
}

/** Which category a pointer at `along` px (from the plot's leading edge) is over. */
export function categoryAt(along: number, plotLength: number, count: number, evenlySpaced: boolean): number {
  if (count === 0) return -1;
  if (evenlySpaced) {
    const step = count > 1 ? plotLength / (count - 1) : 0;
    return Math.min(count - 1, Math.max(0, step ? Math.round(along / step) : 0));
  }
  return Math.min(count - 1, Math.max(0, Math.floor(along / (plotLength / count))));
}

export interface BapsPieLayout {
  slices: Array<{ d: string; cls: string; share: string; tipX: number; tipY: number }>;
}

/** Donut hole as a share of the radius. */
export const BAPS_DONUT_INNER = 0.62;

export function pieLayout(values: readonly number[], px: number, donut: boolean): BapsPieLayout {
  const c = px / 2;
  const outer = c - 1;
  const inner = donut ? outer * BAPS_DONUT_INNER : 0;
  const total = values.reduce((a, v) => a + Math.max(0, v), 0) || 1;
  return {
    slices: pieAngles(values).map(([start, end], i) => {
      const [tipX, tipY] = polarPoint(c, c, (outer + inner) / 2, (start + end) / 2);
      return {
        d: arcPath(c, c, outer, inner, start, end),
        cls: chartSeriesClass(i),
        share: `${Math.round((Math.max(0, values[i] ?? 0) / total) * 100)}%`,
        tipX,
        tipY,
      };
    }),
  };
}

export interface BapsRadarLayout {
  cx: number;
  cy: number;
  rings: string[];
  axes: Array<{ x: number; y: number; lx: number; ly: number; anchor: 'start' | 'middle' | 'end' }>;
  series: Array<{ cls: string; d: string; points: BapsChartPoint[] }>;
}

export function radarLayout(o: {
  width: number;
  height: number;
  labels: readonly string[];
  series: readonly BapsChartSeries[];
  max?: number | undefined;
  levels: number;
}): BapsRadarLayout {
  const n = o.labels.length;
  const cx = o.width / 2;
  const cy = o.height / 2;
  // Room outside the web for the spoke labels: 24px above and below, 64px at the sides.
  const r = Math.max(8, Math.min(o.height / 2 - 24, o.width / 2 - 64));
  const values = o.series.flatMap((s) => s.data).filter((v) => Number.isFinite(v));
  const top = o.max ?? (niceTicks(0, Math.max(1, ...values)).pop() ?? 1);
  const angle = (i: number) => (i / Math.max(1, n)) * Math.PI * 2;
  const polygon = (pts: BapsChartPoint[]) => (pts.length ? `${linePath(pts, false)}Z` : '');
  const levels = Math.max(1, Math.round(o.levels));
  return {
    cx,
    cy,
    rings: Array.from({ length: levels }, (_, k) =>
      polygon(o.labels.map((_, i) => polarPoint(cx, cy, (r * (k + 1)) / levels, angle(i)))),
    ),
    axes: o.labels.map((_, i) => {
      const [x, y] = polarPoint(cx, cy, r, angle(i));
      const [lx, ly] = polarPoint(cx, cy, r + 14, angle(i));
      const dx = lx - cx;
      return { x, y, lx, ly, anchor: Math.abs(dx) < 1 ? 'middle' : dx > 0 ? 'start' : 'end' };
    }),
    series: o.series.map((s, k) => {
      const points = o.labels.map((_, i) => {
        const v = s.data[i];
        const share = v !== undefined && Number.isFinite(v) ? Math.min(1, Math.max(0, v / top)) : 0;
        return polarPoint(cx, cy, r * share, angle(i));
      });
      return { cls: chartSeriesClass(k), d: polygon(points), points };
    }),
  };
}

/** xxs 64 · xs 160 · sm 200 · md 240 · lg 280 px across. */
export type BapsPieChartSize = 'xxs' | 'xs' | 'sm' | 'md' | 'lg';

export const BAPS_PIE_CHART_PX: Readonly<Record<BapsPieChartSize, number>> = {
  xxs: 64,
  xs: 160,
  sm: 200,
  md: 240,
  lg: 280,
};

/** xs 160 · sm 200 · md 240 · lg 280 px across. */
export type BapsActivityGaugeSize = 'xs' | 'sm' | 'md' | 'lg';

/** Diameter and ring thickness per size; rings are 4px apart (Untitled activity gauge). */
export const BAPS_ACTIVITY_GAUGE_GEOMETRY: Readonly<Record<BapsActivityGaugeSize, { px: number; stroke: number }>> = {
  xs: { px: 160, stroke: 12 },
  sm: { px: 200, stroke: 14 },
  md: { px: 240, stroke: 16 },
  lg: { px: 280, stroke: 20 },
};

export interface BapsActivityGaugeRing {
  r: number;
  /** stroke-dasharray against pathLength 100. */
  dash: string;
  cls: string;
}

/** Concentric rings, outermost first. `value` is a share of `max`, clamped to 0–max. */
export function activityGaugeRings(
  data: readonly BapsChartDatum[],
  size: BapsActivityGaugeSize,
  max = 100,
): BapsActivityGaugeRing[] {
  const { px, stroke } = BAPS_ACTIVITY_GAUGE_GEOMETRY[size];
  return data.map((d, k) => {
    const share = Math.min(1, Math.max(0, d.value / (max || 100)));
    return {
      r: px / 2 - stroke / 2 - k * (stroke + 4),
      dash: `${Math.round(share * 1000) / 10} 100`,
      cls: chartSeriesClass(k),
    };
  });
}

/** Sparkline paths in a 120x48 box (the svg stretches it): line, area and columns. Empty below two points. */
export function metricSparkline(data: readonly number[]): { line: string; area: string; bars: string[] } {
  const values = data.filter((v) => Number.isFinite(v));
  if (values.length < 2) return { line: '', area: '', bars: [] };
  const w = 120;
  const h = 48;
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  const span = hi - lo || 1;
  const pad = 2;
  const points = values.map((v, i): BapsChartPoint => [(i / (values.length - 1)) * w, pad + (1 - (v - lo) / span) * (h - pad * 2)]);
  const slot = w / values.length;
  const thick = Math.min(8, slot * 0.6);
  const floor = Math.min(0, lo);
  const bars = values.map((v, i) => {
    const bh = Math.max(2, ((v - floor) / (hi - floor || 1)) * h);
    return barPath(slot * (i + 0.5) - thick / 2, h - bh, thick, bh, false, 2);
  });
  return { line: linePath(points), area: areaPath(points, h), bars };
}
