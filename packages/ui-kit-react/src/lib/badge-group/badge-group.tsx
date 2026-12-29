import {
  createElement,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { BapsIcon } from '../icon/icon.js';

export type BapsBadgeGroupColor = 'primary' | 'gray' | 'error' | 'warning' | 'success';
export type BapsBadgeGroupSize = 'md' | 'lg';
export type BapsBadgeGroupPosition = 'leading' | 'trailing';
export type BapsBadgeGroupBrand = 'mybky' | 'sampark';
/** light: the tinted pill · modern: a neutral pill with a coloured dot in the badge. */
export type BapsBadgeGroupTheme = 'light' | 'modern';

export type BapsBadgeGroupProps = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
  /** Text of the inner badge, e.g. "New". */
  badge: ReactNode;
  /** The announcement itself. */
  message: ReactNode;
  badgePosition?: BapsBadgeGroupPosition;
  color?: BapsBadgeGroupColor;
  size?: BapsBadgeGroupSize;
  /** A decorative arrow after the message (leading) or in the badge (trailing). */
  arrow?: boolean;
  /** light (default) or modern (white pill, grey ring, coloured dot in the badge). */
  theme?: BapsBadgeGroupTheme;
  brand?: BapsBadgeGroupBrand;
  ref?: Ref<HTMLElement>;
};

/** Badge + message pill; same host contract and CSS as the Angular component. */
export function BapsBadgeGroup({
  badge,
  message,
  badgePosition = 'leading',
  color = 'primary',
  size = 'md',
  arrow = false,
  theme = 'light',
  brand = 'mybky',
  className,
  ref,
  ...nativeProps
}: BapsBadgeGroupProps): ReactElement {
  const hostClassName = [
    `baps-badge-group--${color}`,
    `baps-badge-group--${size}`,
    `baps-badge-group--${badgePosition}`,
    brand === 'sampark' && 'baps-sampark',
    theme === 'modern' && 'baps-badge-group--modern',
    className,
  ]
    .filter(Boolean)
    .join(' ');
  // Light keeps the badge text as the only child, so the markup is unchanged.
  const badgeContent =
    theme === 'modern' ? (
      <>
        <span className="baps-badge-group__dot" aria-hidden="true" />
        {badge}
      </>
    ) : (
      badge
    );
  const messageEl = (
    <span key="message" className="baps-badge-group__message">
      {message}
    </span>
  );

  const children =
    badgePosition === 'trailing'
      ? [
          // Untitled modern trailing: the dot leads the pill, not the badge.
          ...(theme === 'modern'
            ? [<span key="dot" className="baps-badge-group__dot" aria-hidden="true" />]
            : []),
          messageEl,
          <span key="badge" className="baps-badge-group__badge">
            {badge}
            {arrow && (
              <BapsIcon className="baps-badge-group__arrow" name="arrow-right" size={12} />
            )}
          </span>,
        ]
      : [
          <span key="badge" className="baps-badge-group__badge">
            {badgeContent}
          </span>,
          <span key="content" className="baps-badge-group__content">
            {messageEl}
            {arrow && (
              <BapsIcon className="baps-badge-group__arrow" name="arrow-right" size={16} />
            )}
          </span>,
        ];

  return createElement(
    'baps-badge-group',
    { ...nativeProps, ref, className: hostClassName },
    ...children,
  );
}

BapsBadgeGroup.displayName = 'BapsBadgeGroup';
