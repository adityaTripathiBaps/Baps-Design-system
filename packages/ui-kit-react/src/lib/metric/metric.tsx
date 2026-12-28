import { createElement, type MouseEventHandler, type ReactElement, type Ref } from 'react';
import { BapsButton } from '../button/button.js';
import { BapsFeaturedIcon } from '../featured-icon/featured-icon.js';
import { BapsIcon, type BapsIconName } from '../icon/icon.js';
import { metricSparkline } from '../line-chart/chart-math.js';

export type BapsMetricLayout =
  | 'simple'
  | 'icon-01'
  | 'icon-02'
  | 'icon-03'
  | 'icon-04'
  | 'chart-01'
  | 'chart-02'
  | 'chart-03'
  | 'chart-04';
export type BapsMetricTrend = 'up' | 'down' | 'neutral';
export type BapsMetricBrand = 'mybky' | 'sampark';

export type BapsMetricProps = {
  label: string;
  /** Already formatted, e.g. "2,420". */
  value: string;
  /** Already formatted, e.g. "12%". */
  change?: string;
  trend?: BapsMetricTrend;
  /** e.g. "vs last month". */
  changeLabel?: string;
  layout?: BapsMetricLayout;
  icon?: BapsIconName;
  /** Values for the chart layouts, oldest first. */
  chartData?: readonly number[];
  /** Shows the more-options button. */
  onMenuClick?: MouseEventHandler<HTMLButtonElement>;
  menuLabel?: string;
  /** Footer button label, e.g. "View report". */
  actionLabel?: string;
  onActionClick?: MouseEventHandler<HTMLButtonElement>;
  brand?: BapsMetricBrand;
  className?: string;
  ref?: Ref<HTMLElement>;
};

/** KPI card; same markup and classes as Angular baps-metric. */
export function BapsMetric({
  label,
  value,
  change,
  trend = 'up',
  changeLabel,
  layout = 'simple',
  icon,
  chartData = [],
  onMenuClick,
  menuLabel = 'More options',
  actionLabel,
  onActionClick,
  brand = 'mybky',
  className,
  ref,
}: BapsMetricProps): ReactElement {
  const spark = metricSparkline(chartData);
  const sideChart = (layout === 'chart-01' || layout === 'chart-03' || layout === 'chart-04') && chartData.length > 1;
  const trendWord = trend === 'up' ? 'Up' : trend === 'down' ? 'Down' : 'Change';

  return createElement(
    'baps-metric',
    {
      ref,
      className: [
        'baps-chart baps-metric',
        `baps-metric--${layout}`,
        `baps-metric--trend-${trend}`,
        brand === 'sampark' && 'baps-sampark',
        className,
      ]
        .filter(Boolean)
        .join(' '),
    },
    <div key="body" className="baps-metric__body">
      {layout === 'icon-01' && icon && (
        <BapsFeaturedIcon className="baps-metric__icon" icon={icon} theme="modern" size="lg" severity="grey" brand={brand} />
      )}
      <div className="baps-metric__header">
        {layout === 'icon-03' && icon && <BapsFeaturedIcon className="baps-metric__icon" icon={icon} size="sm" brand={brand} />}
        <span className="baps-metric__label">{label}</span>
        {layout === 'icon-04' && icon && (
          <BapsFeaturedIcon className="baps-metric__icon baps-metric__icon--end" icon={icon} theme="dark" size="md" brand={brand} />
        )}
        {onMenuClick && (
          <button type="button" className="baps-metric__menu" aria-label={`${menuLabel}, ${label}`} onClick={onMenuClick}>
            <BapsIcon name="more" size="md" />
          </button>
        )}
      </div>
      <div className="baps-metric__main">
        {layout === 'icon-02' && icon && <BapsFeaturedIcon className="baps-metric__icon" icon={icon} size="xl" brand={brand} />}
        <div className="baps-metric__figures">
          <span className="baps-metric__value">{value}</span>
          {change && (
            <span className={`baps-metric__change baps-metric__change--${trend}`}>
              {trend !== 'neutral' && <BapsIcon name={trend === 'up' ? 'trend-up' : 'trend-down'} size="sm" />}
              <span className="baps-chart__sr-only">{trendWord}</span>
              <span className="baps-metric__change-value">{change}</span>
              {changeLabel && <span className="baps-metric__change-label">{changeLabel}</span>}
            </span>
          )}
        </div>
        {sideChart && (
          <svg className="baps-metric__chart" viewBox="0 0 120 48" preserveAspectRatio="none" aria-hidden={true} focusable="false">
            {layout === 'chart-04' ? (
              spark.bars.map((d, i) => <path key={i} className="baps-metric__bar" d={d} />)
            ) : (
              <>
                {layout === 'chart-01' && <path className="baps-metric__area" d={spark.area} />}
                <path className="baps-metric__line" d={spark.line} />
              </>
            )}
          </svg>
        )}
      </div>
      {layout === 'chart-02' && spark.line && (
        <svg className="baps-metric__chart baps-metric__chart--wide" viewBox="0 0 120 48" preserveAspectRatio="none" aria-hidden={true} focusable="false">
          <path className="baps-metric__area" d={spark.area} />
          <path className="baps-metric__line" d={spark.line} />
        </svg>
      )}
    </div>,
    actionLabel && (
      <div key="footer" className="baps-metric__footer">
        <BapsButton label={actionLabel} severity="secondary" outlined size="small" {...(brand === 'sampark' ? ({ brand: 'sampark' } as const) : ({ brand: 'mybky' } as const))} {...(onActionClick ? { onClick: onActionClick } : {})} />
      </div>
    ),
  );
}

BapsMetric.displayName = 'BapsMetric';
