import {
  createElement,
  type HTMLAttributes,
  type ReactElement,
  type Ref,
} from 'react';

export type BapsProgressCircleSize = 'xxs' | 'xs' | 'sm' | 'md' | 'lg';
export type BapsProgressCircleShape = 'circle' | 'half';
export type BapsProgressCircleBrand = 'mybky' | 'sampark';

/** Box edge and stroke in px (SVG user units), Untitled 1154:89981. Mirrors Angular. */
const GEOMETRY: Readonly<
  Record<BapsProgressCircleSize, { box: number; stroke: number }>
> = {
  xxs: { box: 64, stroke: 6 },
  xs: { box: 160, stroke: 16 },
  sm: { box: 200, stroke: 20 },
  md: { box: 240, stroke: 24 },
  lg: { box: 280, stroke: 28 },
};

/** Same geometry as Angular's progressCircleGeometry. */
export function progressCircleGeometry(
  size: BapsProgressCircleSize,
  shape: BapsProgressCircleShape,
): { viewBox: string; path: string; stroke: number } {
  const { box, stroke } = GEOMETRY[size] ?? GEOMETRY.md;
  const c = box / 2;
  const r = (box - stroke) / 2;
  const left = stroke / 2;
  const right = box - stroke / 2;
  const path =
    shape === 'half'
      ? `M ${left} ${c} A ${r} ${r} 0 0 1 ${right} ${c}`
      : `M ${c} ${left} A ${r} ${r} 0 0 1 ${c} ${right} A ${r} ${r} 0 0 1 ${c} ${left}`;
  const height = shape === 'half' ? c + stroke / 2 : box;
  return { viewBox: `0 0 ${box} ${height}`, path, stroke };
}

export type BapsProgressCircleProps = Omit<
  HTMLAttributes<HTMLElement>,
  'children' | 'role'
> & {
  /** Progress, 0–100. Values outside are clamped. */
  value?: number;
  size?: BapsProgressCircleSize;
  shape?: BapsProgressCircleShape;
  /** Caption above the value; the accessible name when aria-label is unset. */
  label?: string;
  brand?: BapsProgressCircleBrand;
  ref?: Ref<HTMLElement>;
};

/** Ring or half-ring gauge; same host contract as Angular's baps-progress-circle. */
export function BapsProgressCircle({
  value = 0,
  size = 'md',
  shape = 'circle',
  label,
  brand = 'mybky',
  className,
  ref,
  'aria-label': ariaLabel,
  ...nativeProps
}: BapsProgressCircleProps): ReactElement {
  const clamped = Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0;
  const g = progressCircleGeometry(size, shape);
  const caption = label ? (
    <span className="baps-progress-circle__caption" aria-hidden="true">
      {label}
    </span>
  ) : null;

  return createElement(
    'baps-progress-circle',
    {
      ...nativeProps,
      ref,
      className: [
        `baps-progress-circle--${size}`,
        `baps-progress-circle--${shape}`,
        brand === 'sampark' && 'baps-sampark',
        className,
      ]
        .filter(Boolean)
        .join(' '),
      role: 'progressbar',
      'aria-valuemin': 0,
      'aria-valuemax': 100,
      'aria-valuenow': clamped,
      'aria-label': ariaLabel ?? label,
    },
    <span className="baps-progress-circle__ring">
      <svg viewBox={g.viewBox} aria-hidden="true" focusable="false">
        <path
          className="baps-progress-circle__track"
          d={g.path}
          strokeWidth={g.stroke}
          pathLength={100}
        />
        {clamped > 0 && (
          <path
            className="baps-progress-circle__fill"
            d={g.path}
            strokeWidth={g.stroke}
            pathLength={100}
            strokeDasharray={`${clamped} 100`}
          />
        )}
      </svg>
      <span className="baps-progress-circle__content" aria-hidden="true">
        {size !== 'xxs' && caption}
        <span className="baps-progress-circle__value">{`${Math.round(clamped)}%`}</span>
      </span>
    </span>,
    size === 'xxs' ? caption : null,
  );
}

BapsProgressCircle.displayName = 'BapsProgressCircle';
