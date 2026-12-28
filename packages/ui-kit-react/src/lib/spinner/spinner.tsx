import {
  createElement,
  type HTMLAttributes,
  type ReactElement,
  type Ref,
} from 'react';

const CIRCUMFERENCE = 2 * Math.PI * 14;

/**
 * Untitled dot-circle (loading-indicator.tsx, 36-unit viewBox): two dotted
 * half rings, r=16, dash "0.1 8" with round 4-unit caps (= r 2 dots every 8.1
 * units, centred 0.05 in), faded by two linear gradients. Resolved here to the 12 dots and the
 * gradient's opacity at each, as [cx, cy, opacity], so the drawing needs no
 * per-instance gradient id.
 */
const DOTS: readonly (readonly [number, number, number])[] = [
  [34, 17.95, 1],
  [31.97, 10.2, 0.97],
  [26.43, 4.4, 0.88],
  [18.78, 2.02, 0.76],
  [10.94, 3.64, 0.64],
  [4.86, 8.87, 0.54],
  [2.08, 16.39, 0.5],
  [3.24, 24.17, 0.48],
  [8.08, 30.55, 0.4],
  [15.41, 33.79, 0.28],
  [23.39, 33.06, 0.16],
  [30.02, 28.56, 0.05],
];

export type BapsSpinnerSize = 'small' | 'large' | 'sm' | 'md' | 'lg' | 'xl';
/** Untitled loading indicator types; ignored when `value` is set. */
export type BapsSpinnerType = 'line-simple' | 'line-spinner' | 'dot-circle';
export type BapsSpinnerBrand = 'mybky' | 'sampark';

export interface BapsSpinnerProps extends HTMLAttributes<HTMLElement> {
  value?: number;
  size?: BapsSpinnerSize;
  type?: BapsSpinnerType;
  /** Visible text under the spinner; when set it is also the accessible name. */
  label?: string;
  ariaLabel?: string;
  brand?: BapsSpinnerBrand;
  ref?: Ref<HTMLElement>;
}

/** Circular determinate or indeterminate loader using the canonical shared spinner CSS. */
export function BapsSpinner({
  value,
  size = 'large',
  type = 'line-simple',
  label,
  ariaLabel = 'Loading',
  brand = 'mybky',
  className,
  ref,
  'aria-label': nativeAriaLabel,
  ...nativeProps
}: BapsSpinnerProps): ReactElement {
  const isDeterminate = value !== undefined && Number.isFinite(value);
  const normalizedValue = isDeterminate
    ? Math.min(100, Math.max(0, value ?? 0))
    : 0;
  const dashArray = isDeterminate
    ? `${CIRCUMFERENCE}`
    : `${CIRCUMFERENCE / 4} ${CIRCUMFERENCE}`;
  const dashOffset = isDeterminate
    ? (CIRCUMFERENCE * (100 - normalizedValue)) / 100
    : 0;

  const graphic =
    !isDeterminate && type === 'line-spinner' ? (
      <svg
        className="baps-spinner-svg"
        viewBox="0 0 32 32"
        aria-hidden="true"
        focusable="false"
      >
        <circle
          className="baps-spinner-arc"
          cx="16"
          cy="16"
          r="14"
          strokeDasharray="100"
          strokeDashoffset="40"
        />
      </svg>
    ) : !isDeterminate && type === 'dot-circle' ? (
      <svg
        className="baps-spinner-svg baps-spinner-dots"
        viewBox="0 0 36 36"
        aria-hidden="true"
        focusable="false"
      >
        {DOTS.map(([cx, cy, opacity], i) => (
          <circle key={i} cx={cx} cy={cy} r="2" opacity={opacity} />
        ))}
      </svg>
    ) : (
      <svg
        className="baps-spinner-svg"
        viewBox="0 0 32 32"
        aria-hidden="true"
        focusable="false"
      >
        <circle className="baps-spinner-track" cx="16" cy="16" r="14" />
        <circle
          className="baps-spinner-arc"
          cx="16"
          cy="16"
          r="14"
          strokeDasharray={dashArray}
          strokeDashoffset={dashOffset}
        />
      </svg>
    );

  return createElement(
    'baps-spinner',
    {
      ...nativeProps,
      ref,
      role: isDeterminate ? 'progressbar' : 'status',
      'aria-label': nativeAriaLabel ?? (label || ariaLabel),
      'aria-valuemin': isDeterminate ? 0 : undefined,
      'aria-valuemax': isDeterminate ? 100 : undefined,
      'aria-valuenow': isDeterminate ? normalizedValue : undefined,
      className:
        [
          brand === 'sampark' && 'baps-sampark',
          size !== 'large' && `baps-spinner-${size}`,
          label && 'baps-spinner--labelled',
          !isDeterminate && 'baps-spinner-indeterminate',
          className,
        ]
          .filter(Boolean)
          .join(' ') || undefined,
    },
    label ? (
      <>
        {graphic}
        <span className="baps-spinner__label" aria-hidden="true">
          {label}
        </span>
      </>
    ) : (
      graphic
    ),
  );
}

BapsSpinner.displayName = 'BapsSpinner';
