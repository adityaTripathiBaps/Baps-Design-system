import {
  createElement,
  type InputHTMLAttributes,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { BapsFeaturedIcon } from '../featured-icon/featured-icon.js';
import type { BapsIconName } from '../icon/icon.js';

export type BapsCheckboxCardType = 'checkbox' | 'radio';
export type BapsCheckboxCardIndicator = 'leading' | 'trailing';
export type BapsCheckboxCardSize = 'sm' | 'md';
/** checkbox: a radio drawn as the checked box (single-select checkbox group). */
export type BapsCheckboxCardControl = 'auto' | 'checkbox';
export type BapsCheckboxCardBrand = 'mybky' | 'sampark';

type NativeInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'children' | 'id' | 'size' | 'type'
>;

export type BapsCheckboxCardProps = NativeInputProps & {
  /** Ties the title and hint to the input; required for their ids. */
  id: string;
  type?: BapsCheckboxCardType;
  /** Card title, and the input's accessible name. */
  label: string;
  /** Regular-weight text after the title, e.g. a price or a time. */
  labelMeta?: string;
  /** Supporting line under the title; read after the name. */
  hint?: string;
  /** BAPS icon in a small featured icon before the text. */
  icon?: BapsIconName;
  /** Any leading visual instead of `icon`: an avatar, a logo. */
  media?: ReactNode;
  /** Extra content under the text block: a tag, a price. */
  children?: ReactNode;
  indicator?: BapsCheckboxCardIndicator;
  size?: BapsCheckboxCardSize;
  /** checkbox: a leading radio drawn as a box with a check. Still one choice. */
  control?: BapsCheckboxCardControl;
  brand?: BapsCheckboxCardBrand;
  /** Class on the <baps-checkbox-card> host; className goes on the input. */
  rootClassName?: string;
  ref?: Ref<HTMLInputElement>;
};

/**
 * A card that selects like a checkbox or a radio; same markup as Angular.
 * Selected styling reads :has(input:checked), so controlled and uncontrolled
 * use both work without a class sync.
 */
export function BapsCheckboxCard({
  id,
  type = 'checkbox',
  label,
  labelMeta,
  hint,
  icon,
  media,
  children,
  indicator = 'leading',
  size = 'sm',
  control = 'auto',
  brand = 'mybky',
  rootClassName,
  className,
  ref,
  'aria-describedby': describedBy,
  ...nativeProps
}: BapsCheckboxCardProps): ReactElement {
  const hintId = hint ? `${id}-hint` : undefined;

  return createElement(
    'baps-checkbox-card',
    {
      className: [
        `baps-checkbox-card--${type}`,
        `baps-checkbox-card--${indicator}`,
        `baps-checkbox-card--${size}`,
        control === 'checkbox' && 'baps-checkbox-card--box',
        brand === 'sampark' && 'baps-sampark',
        rootClassName,
      ]
        .filter(Boolean)
        .join(' '),
    },
    <label className="baps-checkbox-card__body" htmlFor={id}>
      <input
        {...nativeProps}
        ref={ref}
        id={id}
        type={type}
        aria-labelledby={`${id}-label`}
        aria-describedby={
          [describedBy, hintId].filter(Boolean).join(' ') || undefined
        }
        className={['baps-checkbox-card__input', className]
          .filter(Boolean)
          .join(' ')}
      />
      <span className="baps-checkbox-card__control" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </span>
      {icon && (
        <BapsFeaturedIcon
          className="baps-checkbox-card__media"
          icon={icon}
          size="sm"
          brand={brand}
        />
      )}
      {media && <span className="baps-checkbox-card__media">{media}</span>}
      <span className="baps-checkbox-card__text">
        <span className="baps-checkbox-card__label" id={`${id}-label`}>
          {label}
          {labelMeta && (
            <span className="baps-checkbox-card__meta">{labelMeta}</span>
          )}
        </span>
        {hintId && (
          <span className="baps-checkbox-card__hint" id={hintId}>
            {hint}
          </span>
        )}
        {children}
      </span>
    </label>,
  );
}

BapsCheckboxCard.displayName = 'BapsCheckboxCard';
