import { createElement, type ReactElement, type Ref } from 'react';
import {
  BAPS_ACTIVITY_GAUGE_GEOMETRY,
  type BapsActivityGaugeSize,
  type BapsChartDatum,
  activityGaugeRings,
  chartSeriesClass,
  formatChartNumber,
} from '../line-chart/chart-math.js';

export type BapsActivityGaugeLegend = 'right' | 'bottom' | 'none';
export type BapsActivityGaugeBrand = 'mybky' | 'sampark';

export type BapsActivityGaugeProps = {
  /** One ring per measure, outermost first. */
  data: BapsChartDatum[];
  /** The goal every value is measured against. */
  max?: number;
  size?: BapsActivityGaugeSize;
  label?: string;
  value?: string;
  legend?: BapsActivityGaugeLegend;
  /** Accessible name; the ring values are appended. */
  'aria-label'?: string;
  /** Default: a percentage of max. */
  valueFormatter?: (value: number) => string;
  brand?: BapsActivityGaugeBrand;
  className?: string;
  ref?: Ref<HTMLElement>;
};

/** Concentric-ring gauge; same markup as Angular baps-activity-gauge. */
export function BapsActivityGauge({
  data,
  max = 100,
  size = 'md',
  label,
  value,
  legend = 'bottom',
  valueFormatter,
  brand = 'mybky',
  className,
  ref,
  'aria-label': ariaLabel,
}: BapsActivityGaugeProps): ReactElement {
  const { px, stroke } = BAPS_ACTIVITY_GAUGE_GEOMETRY[size];
  const c = px / 2;
  const valueText = (v: number) =>
    valueFormatter ? valueFormatter(v) : max === 100 ? `${formatChartNumber(v)}%` : `${formatChartNumber(v)} of ${formatChartNumber(max)}`;
  const head = [ariaLabel ?? label, value].filter(Boolean).join(' ');
  const parts = data.map((d) => `${d.label} ${valueText(d.value)}`).join(', ');
  const summary = [head, parts].filter(Boolean).join(': ');

  return createElement(
    'baps-activity-gauge',
    {
      ref,
      className: [
        'baps-chart baps-activity-gauge',
        `baps-activity-gauge--${size}`,
        `baps-activity-gauge--legend-${legend}`,
        brand === 'sampark' && 'baps-sampark',
        className,
      ]
        .filter(Boolean)
        .join(' '),
    },
    <div key="figure" className="baps-activity-gauge__figure" role="img" aria-label={summary} style={{ width: `${px}px`, height: `${px}px` }}>
      <svg viewBox={`0 0 ${px} ${px}`} width={px} height={px} aria-hidden={true} focusable="false">
        {activityGaugeRings(data, size, max).map((ring, i) => (
          <g key={i} className={ring.cls}>
            <circle className="baps-activity-gauge__track" cx={c} cy={c} r={ring.r} strokeWidth={stroke} />
            <circle
              className="baps-activity-gauge__fill"
              cx={c}
              cy={c}
              r={ring.r}
              strokeWidth={stroke}
              pathLength={100}
              strokeDasharray={ring.dash}
              transform={`rotate(-90 ${c} ${c})`}
            />
          </g>
        ))}
      </svg>
      {(label || value) && (
        <span className="baps-activity-gauge__center" aria-hidden={true}>
          {label && <span className="baps-activity-gauge__label">{label}</span>}
          {value && <span className="baps-activity-gauge__value">{value}</span>}
        </span>
      )}
    </div>,
    legend !== 'none' && (
      <ul key="legend" className="baps-chart__legend baps-activity-gauge__legend" aria-hidden={true}>
        {data.map((d, i) => (
          <li key={i} className={`baps-chart__legend-item ${chartSeriesClass(i)}`}>
            <span className="baps-chart__swatch" />
            {d.label}
            <span className="baps-chart__legend-value">{valueText(d.value)}</span>
          </li>
        ))}
      </ul>
    ),
  );
}

BapsActivityGauge.displayName = 'BapsActivityGauge';
