import {
  createElement,
  type HTMLAttributes,
  type MouseEventHandler,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { BapsButton } from '../button/button.js';

export type BapsSectionHeaderBrand = 'mybky' | 'sampark';

export type BapsSectionHeaderProps = Omit<HTMLAttributes<HTMLElement>, 'title' | 'children'> & {
  title: ReactNode;
  description?: ReactNode;
  search?: ReactNode;
  /** Buttons or a BapsButtonGroup. */
  actions?: ReactNode;
  /** Under the heading row. */
  tabs?: ReactNode;
  /** Renders the trailing dots button when set. */
  onMenuClick?: MouseEventHandler<HTMLButtonElement>;
  menuLabel?: string;
  divider?: boolean;
  /** Level the title announces; the element stays an h2. */
  headingLevel?: number;
  brand?: BapsSectionHeaderBrand;
  ref?: Ref<HTMLElement>;
};

/** Section heading row; same host contract as Angular's baps-section-header. */
export function BapsSectionHeader({
  title,
  description,
  search,
  actions,
  tabs,
  onMenuClick,
  menuLabel = 'More actions',
  divider = false,
  headingLevel = 2,
  brand = 'mybky',
  className,
  ref,
  ...nativeProps
}: BapsSectionHeaderProps): ReactElement {
  return createElement(
    'baps-section-header',
    {
      ...nativeProps,
      ref,
      className:
        [divider && 'baps-section-header--divider', brand === 'sampark' && 'baps-sampark', className]
          .filter(Boolean)
          .join(' ') || undefined,
    },
    <div className="baps-section-header__main">
      <div className="baps-section-header__heading">
        <h2
          className="baps-section-header__title"
          aria-level={headingLevel === 2 ? undefined : headingLevel}
        >
          {title}
        </h2>
        {description && <p className="baps-section-header__description">{description}</p>}
      </div>
      {(search || actions || onMenuClick) && (
        <div className="baps-section-header__end">
          {search}
          {actions}
          {onMenuClick && (
            <BapsButton
              className="baps-section-header__menu"
              icon="more"
              variant="ghost"
              severity="secondary"
              brand={brand}
              aria-label={menuLabel}
              onClick={onMenuClick}
            />
          )}
        </div>
      )}
    </div>,
    tabs,
  );
}

BapsSectionHeader.displayName = 'BapsSectionHeader';
