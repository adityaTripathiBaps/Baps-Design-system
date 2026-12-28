import {
  createElement,
  type HTMLAttributes,
  type ReactElement,
  type Ref,
} from 'react';
import { STAR_PATH, WREATH_PATHS } from './rating-badge-art.js';

export type BapsRatingBadgeTheme = 'dark' | 'light';
export type BapsRatingBadgeBrand = 'mybky' | 'sampark';

export type BapsRatingBadgeProps = Omit<
  HTMLAttributes<HTMLElement>,
  'children'
> & {
  /** The award or claim, e.g. "Best seva app". */
  heading: string;
  /** Supporting line under the heading, e.g. "2,000+ reviews". */
  subtitle?: string;
  /** Score out of 5 that fills the stars; fractions fill part of a star. */
  rating?: number;
  /** `dark` ink for a light surface (default), `light` ink for a dark surface. */
  theme?: BapsRatingBadgeTheme;
  brand?: BapsRatingBadgeBrand;
  ref?: Ref<HTMLElement>;
};

/** 0–100: how much of star `index` (0-based) a rating out of 5 fills. */
export function ratingStarProgress(
  index: number,
  rating: number,
  stars = 5,
): number {
  const diff = Math.min(Math.max(rating, 0), stars) - index;
  if (diff >= 1) return 100;
  if (diff <= 0) return 0;
  return Math.round(diff * 100);
}

const wreath = (end: boolean): ReactElement => (
  <svg
    key={end ? 'wreath-end' : 'wreath'}
    className={
      end
        ? 'baps-rating-badge__wreath baps-rating-badge__wreath--end'
        : 'baps-rating-badge__wreath'
    }
    width="36"
    height="81"
    viewBox="0 0 36 81"
    aria-hidden="true"
    focusable="false"
  >
    {WREATH_PATHS.map((d, i) => (
      <path
        key={i}
        fillRule="evenodd"
        clipRule="evenodd"
        d={d}
        fill="currentColor"
      />
    ))}
  </svg>
);

/** Laurel-framed review score; same host contract and CSS as the Angular baps-rating-badge. */
export function BapsRatingBadge({
  heading,
  subtitle,
  rating = 5,
  theme = 'dark',
  brand = 'mybky',
  className,
  ref,
  ...nativeProps
}: BapsRatingBadgeProps): ReactElement {
  const stars = [0, 1, 2, 3, 4].map((i) => {
    const fill = ratingStarProgress(i, rating);
    return (
      <span key={i} className="baps-rating-badge__star">
        <svg
          className="baps-rating-badge__star-off"
          viewBox="0 0 20 20"
          aria-hidden="true"
          focusable="false"
        >
          <path d={STAR_PATH} />
        </svg>
        {fill > 0 && (
          <svg
            className="baps-rating-badge__star-on"
            viewBox="0 0 20 20"
            aria-hidden="true"
            focusable="false"
            style={{ clipPath: `inset(0 ${100 - fill}% 0 0)` }}
          >
            <path d={STAR_PATH} />
          </svg>
        )}
      </span>
    );
  });

  return createElement(
    'baps-rating-badge',
    {
      ...nativeProps,
      ref,
      className: [
        `baps-rating-badge--${theme}`,
        brand === 'sampark' && 'baps-sampark',
        className,
      ]
        .filter(Boolean)
        .join(' '),
    },
    wreath(false),
    <span key="body" className="baps-rating-badge__body">
      <span
        className="baps-rating-badge__stars"
        role="img"
        aria-label={`Rated ${Math.min(Math.max(rating, 0), 5)} out of 5`}
      >
        {stars}
      </span>
      <span className="baps-rating-badge__heading">{heading}</span>
      {subtitle && (
        <span className="baps-rating-badge__subtitle">{subtitle}</span>
      )}
    </span>,
    wreath(true),
  );
}

BapsRatingBadge.displayName = 'BapsRatingBadge';
