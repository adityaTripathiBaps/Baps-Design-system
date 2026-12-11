import {
  createElement,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';

export interface MeterItem {
  label?: string;
  value?: number;
  /** Any CSS colour; the kit's `var(--baps-meter-group-primary)` etc. follow the brand. */
  color?: string;
  /** Icon class(es) for the legend, e.g. `pi pi-table` (needs PrimeIcons CSS). */
  icon?: string;
}

/** What the `label`, `start` and `end` render props receive. */
export interface BapsMeterGroupContext {
  value: MeterItem[];
  totalPercent: number;
  /** Running totals, one per item, as PrimeNG passes them. */
  percentages: number[];
}

type Slot = (context: BapsMeterGroupContext) => ReactNode;

export type BapsMeterGroupProps = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
  value?: MeterItem[];
  min?: number;
  max?: number;
  orientation?: 'horizontal' | 'vertical';
  labelPosition?: 'start' | 'end';
  labelOrientation?: 'horizontal' | 'vertical';
  /** Replaces the built-in legend. */
  label?: Slot;
  /** Rendered before the bar. */
  start?: Slot;
  /** Rendered after the bar. */
  end?: Slot;
  brand?: 'mybky' | 'sampark';
  ref?: Ref<HTMLElement>;
};

/**
 * Several values as segments of one bar, with a legend. Same markup as
 * PrimeNG MeterGroup inside baps-meter-group, styled by meter-group.css.
 * Name it with aria-label or aria-labelledby; both land on the role="meter".
 * Server-renderable.
 */
export function BapsMeterGroup({
  value = [],
  min = 0,
  max = 100,
  orientation = 'horizontal',
  labelPosition = 'end',
  labelOrientation = 'horizontal',
  label,
  start,
  end,
  brand = 'mybky',
  className,
  ref,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  ...nativeProps
}: BapsMeterGroupProps): ReactElement {
  // PrimeNG's percent(): share of the range, clamped and rounded.
  const percent = (n = 0) =>
    Math.round(Math.max(0, Math.min(100, ((n - min) / (max - min)) * 100)));
  let sum = 0;
  const percentages = value.map((item) => (sum += item.value || 0));
  const context: BapsMeterGroupContext = {
    value,
    totalPercent: percent(sum),
    percentages,
  };

  // PrimeNG wraps the list in a p-metergrouplabel host; it is a flex item of
  // the meter, so keeping it keeps the vertical layout identical.
  const legend = label ? (
    label(context)
  ) : createElement(
    'p-metergrouplabel',
    null,
    <ol
      className={`p-metergroup-label-list p-metergroup-label-list-${labelOrientation}`}
    >
      {value.map((item, i) => (
        <li key={i} className="p-metergroup-label">
          {item.icon ? (
            <i
              className={`${item.icon} p-metergroup-label-icon`}
              style={{ color: item.color }}
              aria-hidden="true"
            />
          ) : (
            <span
              className="p-metergroup-label-marker"
              style={{ backgroundColor: item.color }}
            />
          )}
          <span className="p-metergroup-label-text">
            {item.label} ({percent(item.value)}%)
          </span>
        </li>
      ))}
    </ol>,
  );

  return createElement(
    'baps-meter-group',
    {
      ...nativeProps,
      ref,
      className: [brand === 'sampark' && 'baps-sampark', className]
        .filter(Boolean)
        .join(' ') || undefined,
    },
    <div
      role="meter"
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={context.totalPercent}
      className={`p-metergroup p-component p-metergroup-${orientation}`}
    >
      {labelPosition === 'start' && legend}
      {start?.(context)}
      <div className="p-metergroup-meters">
        {value.map((item, i) =>
          (item.value ?? 0) > 0 ? (
            <span
              key={i}
              className="p-metergroup-meter"
              style={{
                backgroundColor: item.color,
                [orientation === 'horizontal' ? 'width' : 'height']:
                  `${percent(item.value)}%`,
              }}
            />
          ) : null,
        )}
      </div>
      {end?.(context)}
      {labelPosition === 'end' && legend}
    </div>,
  );
}
