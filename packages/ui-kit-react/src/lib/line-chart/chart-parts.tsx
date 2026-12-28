import {
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import {
  type BapsChartSeries,
  chartKeyStep,
  chartSeriesClass,
  formatChartNumber,
  observeChartWidth,
} from './chart-math.js';

export type BapsChartBrand = 'mybky' | 'sampark';

/** Props every axis/arc chart shares, the same contract as Angular's BapsChartBase. */
export type BapsChartCommonProps = {
  /** Accessible name of the chart, also the hidden table's caption. */
  'aria-label': string;
  /** Formats values in ticks, tooltip, legend and table. Default: en-IN grouping. */
  valueFormatter?: (value: number) => string;
  brand?: BapsChartBrand;
  className?: string;
};

/**
 * Width tracking, the active point and the single keyboard tab stop: arrows
 * move, Home/End jump, Escape clears; focus starts at the first point.
 */
export function useChartInteraction(count: number) {
  const plotRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(560);
  const [active, setActive] = useState(-1);
  const id = useId();
  useEffect(() => {
    const el = plotRef.current;
    return el ? observeChartWidth(el, setWidth) : undefined;
  }, []);
  const current = active < count ? active : -1;
  const plotProps = {
    ref: plotRef,
    tabIndex: 0,
    role: 'group' as const,
    'aria-describedby': `${id}-hint`,
    onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.key === 'Escape') {
        setActive(-1);
        return;
      }
      const next = chartKeyStep(event.key, current, count);
      if (next === null) return;
      event.preventDefault();
      setActive(next);
    },
    onFocus: () => {
      if (current < 0 && count > 0) setActive(0);
    },
    onBlur: () => setActive(-1),
    onPointerLeave: () => setActive(-1),
  };
  return { width, active: current, setActive, id, plotProps };
}

export const chartHostClass = (base: string, brand: BapsChartBrand, ...extra: Array<string | false | undefined>) =>
  ['baps-chart', base, ...extra, brand === 'sampark' && 'baps-sampark'].filter(Boolean).join(' ');

export const formatWith = (formatter: ((v: number) => string) | undefined) => (value: number) =>
  formatter ? formatter(value) : formatChartNumber(value);

export function seriesValue(series: BapsChartSeries, index: number, format: (v: number) => string): string {
  const v = series.data[index];
  return v === undefined || Number.isNaN(v) ? '–' : format(v);
}

export function ChartLegend({ names, className }: { names: readonly ReactNode[]; className: string }): ReactElement {
  return (
    <ul className={`baps-chart__legend ${className}`}>
      {names.map((name, i) => (
        <li key={i} className={`baps-chart__legend-item ${chartSeriesClass(i)}`}>
          <span className="baps-chart__swatch" />
          {name}
        </li>
      ))}
    </ul>
  );
}

export function ChartTooltip({
  x,
  y,
  title,
  rows,
}: {
  x: number;
  y: number;
  title?: string | undefined;
  rows: ReadonlyArray<{ name: string; value: string; cls: string }>;
}): ReactElement {
  return (
    <div className="baps-chart__tooltip" aria-hidden={true} style={{ left: `${x}px`, top: `${y}px` }}>
      {title !== undefined && <span className="baps-chart__tooltip-title">{title}</span>}
      {rows.map((row, i) => (
        <span key={i} className={`baps-chart__tooltip-row ${row.cls}`}>
          <span className="baps-chart__swatch" />
          <span>{row.name}</span>
          <span>{row.value}</span>
        </span>
      ))}
    </div>
  );
}

/** The hint, the live region and the visually hidden data table. */
export function ChartAccessibleData({
  id,
  hint,
  live,
  caption,
  head,
  rows,
}: {
  id: string;
  hint: string;
  live: string;
  caption: string;
  head: readonly string[];
  rows: ReadonlyArray<readonly string[]>;
}): ReactElement {
  return (
    <>
      <span className="baps-chart__sr-only" id={`${id}-hint`}>
        {hint}
      </span>
      <span className="baps-chart__sr-only" aria-live="polite">
        {live}
      </span>
      <table className="baps-chart__sr-only">
        <caption>{caption}</caption>
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) =>
                c === 0 ? (
                  <th key={c} scope="row">
                    {cell}
                  </th>
                ) : (
                  <td key={c}>{cell}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

/** Table rows for a categories x series chart: category, then each series value. */
export function seriesTable(labels: readonly string[], series: readonly BapsChartSeries[], format: (v: number) => string) {
  return labels.map((label, i) => [label, ...series.map((s) => seriesValue(s, i, format))]);
}

/** Live-region sentence for one category. */
export function seriesLive(labels: readonly string[], series: readonly BapsChartSeries[], index: number, format: (v: number) => string) {
  if (index < 0) return '';
  return `${labels[index] ?? ''}: ${series.map((s) => `${s.name} ${seriesValue(s, index, format)}`).join(', ')}`;
}

export function tooltipRows(series: readonly BapsChartSeries[], index: number, format: (v: number) => string) {
  return series.map((s, k) => ({ name: s.name, value: seriesValue(s, index, format), cls: chartSeriesClass(k) }));
}

export const clampTooltipX = (x: number, width: number) => Math.min(Math.max(x, 64), Math.max(64, width - 64));
