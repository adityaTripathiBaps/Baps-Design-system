import { createElement, type PointerEvent, type ReactElement, type Ref } from 'react';
import { type BapsChartSeries, barLayout, categoryAt } from '../line-chart/chart-math.js';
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
} from '../line-chart/chart-parts.js';

export type BapsBarChartOrientation = 'vertical' | 'horizontal';

export type BapsBarChartProps = BapsChartCommonProps & {
  labels: string[];
  series: BapsChartSeries[];
  orientation?: BapsBarChartOrientation;
  stacked?: boolean;
  /** Height in px, axes included. */
  height?: number;
  showGrid?: boolean;
  showValueAxis?: boolean;
  showCategoryAxis?: boolean;
  valueAxisTitle?: string;
  categoryAxisTitle?: string;
  /** Unset: shown only for two or more series. */
  showLegend?: boolean;
  legendPosition?: 'top' | 'bottom';
  ref?: Ref<HTMLElement>;
};

/** Pure-SVG bar chart (vertical, stacked, horizontal); same markup and keyboard model as Angular baps-bar-chart. */
export function BapsBarChart({
  labels,
  series,
  orientation = 'vertical',
  stacked = false,
  height = 240,
  showGrid = true,
  showValueAxis = true,
  showCategoryAxis = true,
  valueAxisTitle,
  categoryAxisTitle,
  showLegend,
  legendPosition = 'top',
  valueFormatter,
  brand = 'mybky',
  className,
  ref,
  'aria-label': ariaLabel,
}: BapsBarChartProps): ReactElement {
  const format = formatWith(valueFormatter);
  const horizontal = orientation === 'horizontal';
  const { width, active, setActive, id, plotProps } = useChartInteraction(labels.length);
  const layout = barLayout({
    width,
    height,
    labels,
    series,
    horizontal,
    stacked,
    showValueAxis,
    showCategoryAxis,
    valueTitle: !!valueAxisTitle,
    categoryTitle: !!categoryAxisTitle,
    format,
  });
  const { frame } = layout;
  const tip = layout.tips[active] ?? { x: 0, y: 0 };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setActive(
      horizontal
        ? categoryAt(event.clientY - rect.top - frame.top, frame.plotH, labels.length, false)
        : categoryAt(event.clientX - rect.left - frame.left, frame.plotW, labels.length, false),
    );
  };
  const sideTitle = (text: string) => (
    <text className="baps-chart__axis-title" transform={`translate(10 ${frame.top + frame.plotH / 2}) rotate(-90)`} textAnchor="middle">
      {text}
    </text>
  );
  const bottomTitle = (text: string) => (
    <text className="baps-chart__axis-title" x={frame.left + frame.plotW / 2} y={height - 4} textAnchor="middle">
      {text}
    </text>
  );

  return createElement(
    'baps-bar-chart',
    {
      ref,
      className: chartHostClass('baps-bar-chart', brand, legendPosition === 'bottom' && 'baps-bar-chart--legend-bottom', className),
    },
    (showLegend ?? series.length > 1) && (
      <ChartLegend key="legend" names={series.map((s) => s.name)} className="baps-bar-chart__legend" />
    ),
    <div key="plot" className="baps-chart__plot baps-bar-chart__plot" aria-label={ariaLabel} onPointerMove={onPointerMove} {...plotProps}>
      <svg width={width} height={height} aria-hidden={true} focusable="false">
        {layout.valueTicks.map((t) => (
          <g key={t.value}>
            {showGrid &&
              (horizontal ? (
                <line className="baps-chart__grid" x1={t.pos} x2={t.pos} y1={frame.top} y2={frame.top + frame.plotH} />
              ) : (
                <line className="baps-chart__grid" x1={frame.left} x2={width - frame.right} y1={t.pos} y2={t.pos} />
              ))}
            {showValueAxis &&
              (horizontal ? (
                <text className="baps-chart__tick" x={t.pos} y={frame.top + frame.plotH + 20} textAnchor="middle">
                  {t.label}
                </text>
              ) : (
                <text className="baps-chart__tick" x={frame.left - 8} y={t.pos} textAnchor="end" dominantBaseline="middle">
                  {t.label}
                </text>
              ))}
          </g>
        ))}
        {showCategoryAxis &&
          layout.categoryTicks.map((c) =>
            horizontal ? (
              <text key={c.index} className="baps-chart__tick" x={frame.left - 8} y={c.pos} textAnchor="end" dominantBaseline="middle">
                {c.label}
              </text>
            ) : (
              <text key={c.index} className="baps-chart__tick" x={c.pos} y={frame.top + frame.plotH + 20} textAnchor="middle">
                {c.label}
              </text>
            ),
          )}
        {valueAxisTitle && (horizontal ? bottomTitle(valueAxisTitle) : sideTitle(valueAxisTitle))}
        {categoryAxisTitle && (horizontal ? sideTitle(categoryAxisTitle) : bottomTitle(categoryAxisTitle))}
        {layout.bars.map((b, i) => (
          <path
            key={i}
            className={`baps-chart__fill baps-chart__mark ${b.cls}${active >= 0 && b.category !== active ? ' baps-chart__mark--dim' : ''}`}
            d={b.d}
          />
        ))}
      </svg>
      {active >= 0 && (
        <ChartTooltip x={clampTooltipX(tip.x, width)} y={Math.max(0, tip.y)} title={labels[active]} rows={tooltipRows(series, active, format)} />
      )}
    </div>,
    <ChartAccessibleData
      key="data"
      id={id}
      hint="Use the arrow keys to move between categories."
      live={seriesLive(labels, series, active, format)}
      caption={ariaLabel}
      head={[categoryAxisTitle || 'Category', ...series.map((s) => s.name)]}
      rows={seriesTable(labels, series, format)}
    />,
  );
}

BapsBarChart.displayName = 'BapsBarChart';
