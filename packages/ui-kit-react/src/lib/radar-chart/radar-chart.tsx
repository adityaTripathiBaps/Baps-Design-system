import { createElement, type ReactElement, type Ref } from 'react';
import { type BapsChartSeries, radarLayout } from '../line-chart/chart-math.js';
import {
  type BapsChartCommonProps,
  ChartAccessibleData,
  ChartLegend,
  ChartTooltip,
  chartHostClass,
  formatWith,
  seriesLive,
  seriesTable,
  tooltipRows,
  useChartInteraction,
} from '../line-chart/chart-parts.js';

export type BapsRadarChartProps = BapsChartCommonProps & {
  /** One label per spoke. */
  labels: string[];
  series: BapsChartSeries[];
  /** Height in px; the web is centred in the measured width. */
  height?: number;
  /** Top of the scale; unset = a round number above the largest value. */
  max?: number;
  levels?: number;
  /** Unset: shown only for two or more series. */
  showLegend?: boolean;
  ref?: Ref<HTMLElement>;
};

/** Pure-SVG radar chart; same markup and keyboard model as Angular baps-radar-chart. */
export function BapsRadarChart({
  labels,
  series,
  height = 300,
  max,
  levels = 4,
  showLegend,
  valueFormatter,
  brand = 'mybky',
  className,
  ref,
  'aria-label': ariaLabel,
}: BapsRadarChartProps): ReactElement {
  const format = formatWith(valueFormatter);
  const { width, active, setActive, id, plotProps } = useChartInteraction(labels.length);
  const layout = radarLayout({ width, height, labels, series, max, levels });
  const axis = layout.axes[active];

  return createElement(
    'baps-radar-chart',
    { ref, className: chartHostClass('baps-radar-chart', brand, className) },
    (showLegend ?? series.length > 1) && (
      <ChartLegend key="legend" names={series.map((s) => s.name)} className="baps-radar-chart__legend" />
    ),
    <div key="plot" className="baps-chart__plot baps-radar-chart__plot" aria-label={ariaLabel} {...plotProps}>
      <svg width={width} height={height} aria-hidden={true} focusable="false">
        {layout.rings.map((d, i) => (
          <path key={i} className="baps-chart__grid baps-radar-chart__ring" d={d} />
        ))}
        {layout.axes.map((a, i) => (
          <g key={i}>
            <line className="baps-chart__grid" x1={layout.cx} y1={layout.cy} x2={a.x} y2={a.y} />
            <text
              className={`baps-chart__tick baps-radar-chart__label${i === active ? ' baps-radar-chart__label--active' : ''}`}
              x={a.lx}
              y={a.ly}
              textAnchor={a.anchor}
              dominantBaseline="middle"
              onPointerEnter={() => setActive(i)}
            >
              {labels[i]}
            </text>
          </g>
        ))}
        {layout.series.map((s, k) => (
          <g key={k} className={`baps-chart__mark ${s.cls}`}>
            <path className="baps-chart__area" d={s.d} />
            <path className="baps-chart__line" d={s.d} />
          </g>
        ))}
        {active >= 0 &&
          layout.series.map((s, k) => {
            const p = s.points[active];
            return p ? <circle key={k} className={`baps-chart__dot ${s.cls}`} cx={p[0]} cy={p[1]} r={5} /> : null;
          })}
      </svg>
      {axis && <ChartTooltip x={axis.x} y={axis.y} title={labels[active]} rows={tooltipRows(series, active, format)} />}
    </div>,
    <ChartAccessibleData
      key="data"
      id={id}
      hint="Use the arrow keys to move between measures."
      live={seriesLive(labels, series, active, format)}
      caption={ariaLabel}
      head={['Measure', ...series.map((s) => s.name)]}
      rows={seriesTable(labels, series, format)}
    />,
  );
}

BapsRadarChart.displayName = 'BapsRadarChart';
