import { createElement, type PointerEvent, type ReactElement, type Ref } from 'react';
import { type BapsChartSeries, categoryAt, lineLayout } from './chart-math.js';
import {
  type BapsChartCommonProps,
  ChartAccessibleData,
  ChartLegend,
  ChartTooltip,
  chartHostClass,
  clampTooltipX,
  formatWith,
  seriesLive,
  seriesTable,
  tooltipRows,
  useChartInteraction,
} from './chart-parts.js';

export type BapsLineChartType = 'line' | 'area';

export type BapsLineChartProps = BapsChartCommonProps & {
  /** Category labels along the x axis, one per value. */
  labels: string[];
  /** One or more series; up to five colours, then a neutral. */
  series: BapsChartSeries[];
  type?: BapsLineChartType;
  curved?: boolean;
  /** Height in px, axes included. */
  height?: number;
  showGrid?: boolean;
  showYAxis?: boolean;
  showXAxis?: boolean;
  xAxisTitle?: string;
  yAxisTitle?: string;
  /** Unset: shown only for two or more series. */
  showLegend?: boolean;
  legendPosition?: 'top' | 'bottom';
  ref?: Ref<HTMLElement>;
};

/** Pure-SVG line or area chart; same markup, classes and keyboard model as Angular baps-line-chart. */
export function BapsLineChart({
  labels,
  series,
  type = 'line',
  curved = true,
  height = 240,
  showGrid = true,
  showYAxis = true,
  showXAxis = true,
  xAxisTitle,
  yAxisTitle,
  showLegend,
  legendPosition = 'top',
  valueFormatter,
  brand = 'mybky',
  className,
  ref,
  'aria-label': ariaLabel,
}: BapsLineChartProps): ReactElement {
  const format = formatWith(valueFormatter);
  const { width, active, setActive, id, plotProps } = useChartInteraction(labels.length);
  const layout = lineLayout({
    width,
    height,
    labels,
    series,
    curved,
    showValueAxis: showYAxis,
    showCategoryAxis: showXAxis,
    valueTitle: !!yAxisTitle,
    categoryTitle: !!xAxisTitle,
    format,
  });
  const { frame } = layout;
  const activeX = layout.xs[active] ?? 0;
  const tipY = Math.max(0, Math.min(...layout.series.map((s) => s.points[active]?.[1] ?? frame.top)));
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const x = event.clientX - event.currentTarget.getBoundingClientRect().left;
    setActive(categoryAt(x - frame.left, frame.plotW, labels.length, true));
  };

  return createElement(
    'baps-line-chart',
    {
      ref,
      className: chartHostClass('baps-line-chart', brand, legendPosition === 'bottom' && 'baps-line-chart--legend-bottom', className),
    },
    (showLegend ?? series.length > 1) && (
      <ChartLegend key="legend" names={series.map((s) => s.name)} className="baps-line-chart__legend" />
    ),
    <div key="plot" className="baps-chart__plot baps-line-chart__plot" aria-label={ariaLabel} onPointerMove={onPointerMove} {...plotProps}>
      <svg width={width} height={height} aria-hidden={true} focusable="false">
        {layout.valueTicks.map((t) => (
          <g key={t.value}>
            {showGrid && <line className="baps-chart__grid" x1={frame.left} x2={width - frame.right} y1={t.pos} y2={t.pos} />}
            {showYAxis && (
              <text className="baps-chart__tick" x={frame.left - 8} y={t.pos} textAnchor="end" dominantBaseline="middle">
                {t.label}
              </text>
            )}
          </g>
        ))}
        {showXAxis &&
          layout.categoryTicks.map((t) => (
            <text key={t.index} className="baps-chart__tick" x={t.pos} y={frame.top + frame.plotH + 20} textAnchor="middle">
              {t.label}
            </text>
          ))}
        {yAxisTitle && (
          <text className="baps-chart__axis-title" transform={`translate(10 ${frame.top + frame.plotH / 2}) rotate(-90)`} textAnchor="middle">
            {yAxisTitle}
          </text>
        )}
        {xAxisTitle && (
          <text className="baps-chart__axis-title" x={frame.left + frame.plotW / 2} y={height - 4} textAnchor="middle">
            {xAxisTitle}
          </text>
        )}
        {layout.series.map((s, k) => (
          <g key={k} className={`baps-chart__mark ${s.cls}`}>
            {type === 'area' && <path className="baps-chart__area" d={s.area} />}
            <path className="baps-chart__line" d={s.line} />
          </g>
        ))}
        {active >= 0 && (
          <>
            <line className="baps-chart__crosshair" x1={activeX} x2={activeX} y1={frame.top} y2={frame.top + frame.plotH} />
            {layout.series.map((s, k) => {
              const p = s.points[active];
              return p ? <circle key={k} className={`baps-chart__dot ${s.cls}`} cx={p[0]} cy={p[1]} r={5} /> : null;
            })}
          </>
        )}
      </svg>
      {active >= 0 && (
        <ChartTooltip x={clampTooltipX(activeX, width)} y={tipY} title={labels[active]} rows={tooltipRows(series, active, format)} />
      )}
    </div>,
    <ChartAccessibleData
      key="data"
      id={id}
      hint="Use the arrow keys to move between points."
      live={seriesLive(labels, series, active, format)}
      caption={ariaLabel}
      head={[xAxisTitle || 'Category', ...series.map((s) => s.name)]}
      rows={seriesTable(labels, series, format)}
    />,
  );
}

BapsLineChart.displayName = 'BapsLineChart';
