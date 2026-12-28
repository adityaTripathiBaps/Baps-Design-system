import {
  createElement,
  type HTMLAttributes,
  type MouseEventHandler,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { BapsAvatar } from '../avatar/avatar.js';
import { BapsButton } from '../button/button.js';

export type BapsCardHeaderBrand = 'mybky' | 'sampark';

export type BapsCardHeaderProps = Omit<HTMLAttributes<HTMLElement>, 'title' | 'children'> & {
  title: ReactNode;
  description?: ReactNode;
  /** Beside the title, e.g. a rounded BapsTag. */
  badge?: ReactNode;
  avatarImage?: string;
  avatarLabel?: string;
  actions?: ReactNode;
  /** Renders the trailing dots button when set. */
  onMenuClick?: MouseEventHandler<HTMLButtonElement>;
  menuLabel?: string;
  /** Hairline under the header; on by default. */
  divider?: boolean;
  /** Level the title announces; the element stays an h3. */
  headingLevel?: number;
  brand?: BapsCardHeaderBrand;
  ref?: Ref<HTMLElement>;
};

/** Card heading strip; same host contract as Angular's baps-card-header. */
export function BapsCardHeader({
  title,
  description,
  badge,
  avatarImage,
  avatarLabel,
  actions,
  onMenuClick,
  menuLabel = 'More actions',
  divider = true,
  headingLevel = 3,
  brand = 'mybky',
  className,
  ref,
  ...nativeProps
}: BapsCardHeaderProps): ReactElement {
  const avatarShared = { className: 'baps-card-header__avatar', size: 'l', shape: 'circle', brand } as const;
  return createElement(
    'baps-card-header',
    {
      ...nativeProps,
      ref,
      className:
        [!divider && 'baps-card-header--plain', brand === 'sampark' && 'baps-sampark', className]
          .filter(Boolean)
          .join(' ') || undefined,
    },
    avatarImage ? (
      <BapsAvatar {...avatarShared} image={avatarImage} imageAlt="" />
    ) : avatarLabel ? (
      <BapsAvatar {...avatarShared} label={avatarLabel} />
    ) : null,
    <div className="baps-card-header__heading">
      <div className="baps-card-header__title-line">
        <h3 className="baps-card-header__title" aria-level={headingLevel === 3 ? undefined : headingLevel}>
          {title}
        </h3>
        {badge}
      </div>
      {description && <p className="baps-card-header__description">{description}</p>}
    </div>,
    (actions || onMenuClick) && (
      <div className="baps-card-header__end">
        {actions}
        {onMenuClick && (
          <BapsButton
            className="baps-card-header__menu"
            icon="more"
            variant="ghost"
            severity="secondary"
            brand={brand}
            aria-label={menuLabel}
            onClick={onMenuClick}
          />
        )}
      </div>
    ),
  );
}

BapsCardHeader.displayName = 'BapsCardHeader';
