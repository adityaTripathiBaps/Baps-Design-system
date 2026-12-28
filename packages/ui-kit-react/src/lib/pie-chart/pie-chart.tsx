import { createElement, type ReactElement, type Ref } from 'react';
import {
  BAPS_PIE_CHART_PX,
  type BapsChartDatum,
  type BapsPieChartSize,
  chartSeriesClass,
  pieLayout,
} from '../line-chart/chart-math.js';
import {
  type BapsChartCommonProps,
  ChartAccessibleData,
  ChartTooltip,
  chartHostClass,
  formatWith,
  useChartInteraction,
} from '../line-chart/chart-parts.js';

export type BapsPieChartLegend = 'right' | 'bottom' | 'none';

export type BapsPieChartProps = BapsChartCommonProps & {
  /** The parts; up to five colours, then a neutral. */
  data: BapsChartDatum[];
  size?: BapsPieChartSize;
  donut?: boolean;
  legend?: BapsPieChartLegend;
  showShare?: boolean;
  /** Not drawn at xxs. */
  centerLabel?: string;
  /** Not drawn at xxs. */
  centerValue?: string;
  ref?: Ref<HTMLElement>;
};

/** Pure-SVG pie or donut, xxs–lg; same markup and keyboard model as Angular baps-pie-chart. */
export function BapsPieChart({
  data,
  size = 'sm',
  donut = true,
  legend = 'right',
  showShare = true,
  centerLabel,
  centerValue,
  valueFormatter,
  brand = 'mybky',
  className,
  ref,
  'aria-label': ariaLabel,
}: BapsPieChartProps): ReactElement {
  const format = formatWith(valueFormatter);
  const px = BAPS_PIE_CHART_PX[size];
  const { active, setActive, id, plotProps } = useChartInteraction(data.length);
  const { slices } = pieLayout(
    data.map((d) => d.value),
    px,
    donut,
  );
  const valueText = (i: number) => {
    const d = data[i];
    return d ? `${format(d.value)} (${slices[i]?.share ?? ''})` : '';
  };
  const current = slices[active];

  return createElement(
    'baps-pie-chart',
    {
      ref,
      className: chartHostClass('baps-pie-chart', brand, `baps-pie-chart--${size}`, `baps-pie-chart--legend-${legend}`, className),
    },
    <div
      key="plot"
      className="baps-chart__plot baps-pie-chart__plot"
      aria-label={ariaLabel}
      style={{ width: `${px}px`, height: `${px}px` }}
      {...plotProps}
    >
      <svg width={px} height={px} viewBox={`0 0 ${px} ${px}`} aria-hidden={true} focusable="false">
        {slices.map((s, i) => (
          <path
            key={i}
            className={`baps-chart__fill baps-chart__mark baps-pie-chart__slice ${s.cls}${active >= 0 && i !== active ? ' baps-chart__mark--dim' : ''}`}
            d={s.d}
            onPointerEnter={() => setActive(i)}
          />
        ))}
      </svg>
      {donut && (centerLabel || centerValue) && size !== 'xxs' && (
        <span className="baps-pie-chart__center">
          {centerLabel && <span className="baps-pie-chart__center-label">{centerLabel}</span>}
          {centerValue && <span className="baps-pie-chart__center-value">{centerValue}</span>}
        </span>
      )}
      {current && (
        <ChartTooltip x={current.tipX} y={current.tipY} rows={[{ name: data[active]?.label ?? '', value: valueText(active), cls: current.cls }]} />
      )}
    </div>,
    legend !== 'none' && (
      <ul key="legend" className="baps-chart__legend baps-pie-chart__legend">
        {data.map((d, i) => (
          <li key={i} className={`baps-chart__legend-item ${chartSeriesClass(i)}`}>
            <span className="baps-chart__swatch" />
            {d.label}
            {showShare && <span className="baps-chart__legend-value">{slices[i]?.share}</span>}
          </li>
        ))}
      </ul>
    ),
    <ChartAccessibleData
      key="data"
      id={id}
      hint="Use the arrow keys to move between slices."
      live={data[active] ? `${data[active].label}: ${valueText(active)}` : ''}
      caption={ariaLabel}
      head={['Part', 'Value', 'Share']}
      rows={data.map((d, i) => [d.label, format(d.value), slices[i]?.share ?? ''])}
    />,
  );
}

BapsPieChart.displayName = 'BapsPieChart';
