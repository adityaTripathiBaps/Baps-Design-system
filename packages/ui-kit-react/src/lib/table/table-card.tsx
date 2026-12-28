import {
  createElement,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import {
  BapsFeaturedIcon,
  type BapsFeaturedIconSeverity,
  type BapsFeaturedIconTheme,
} from '../featured-icon/featured-icon.js';
import type { BapsIconName } from '../icon/icon.js';

export type BapsTableCardBrand = 'mybky' | 'sampark';

type NativeProps = Omit<HTMLAttributes<HTMLElement>, 'title' | 'children'>;

export type BapsTableCardProps = NativeProps & {
  title: ReactNode;
  description?: ReactNode;
  /** Beside the title, e.g. a rounded BapsTag. */
  badge?: ReactNode;
  /** Trailing header actions. */
  actions?: ReactNode;
  /** Under the table, usually a BapsPaginationBar type="card". */
  footer?: ReactNode;
  /** The table. */
  children?: ReactNode;
  size?: 'sm' | 'md';
  /** Heading level the title announces; the element stays an h2. */
  headingLevel?: number;
  brand?: BapsTableCardBrand;
  ref?: Ref<HTMLElement>;
};

/** Untitled UI TableCard; same host contract as Angular's baps-table-card. */
export function BapsTableCard({
  title,
  description,
  badge,
  actions,
  footer,
  children,
  size = 'md',
  headingLevel = 2,
  brand = 'mybky',
  className,
  ref,
  ...nativeProps
}: BapsTableCardProps): ReactElement {
  return createElement(
    'baps-table-card',
    {
      ...nativeProps,
      ref,
      className: [size === 'sm' && 'baps-table-card--sm', brand === 'sampark' && 'baps-sampark', className]
        .filter(Boolean)
        .join(' ') || undefined,
    },
    <div className="baps-table-card__header">
      <div className="baps-table-card__heading">
        <div className="baps-table-card__title-row">
          <h2 className="baps-table-card__title" aria-level={headingLevel === 2 ? undefined : headingLevel}>
            {title}
          </h2>
          {badge}
        </div>
        {description != null && <p className="baps-table-card__description">{description}</p>}
      </div>
      <div className="baps-table-card__actions">{actions}</div>
    </div>,
    <div className="baps-table-card__body">{children}</div>,
    footer,
  );
}

BapsTableCard.displayName = 'BapsTableCard';

export type BapsTableStateProps = Omit<HTMLAttributes<HTMLElement>, 'title' | 'children'> & {
  icon?: BapsIconName;
  severity?: BapsFeaturedIconSeverity;
  theme?: BapsFeaturedIconTheme;
  title: ReactNode;
  description?: ReactNode;
  /** Buttons under the text. */
  children?: ReactNode;
  brand?: BapsTableCardBrand;
  ref?: Ref<HTMLElement>;
};

/** Table empty / error / offline message; same host contract as Angular's baps-table-state. */
export function BapsTableState({
  icon = 'search-2',
  severity = 'grey',
  theme = 'modern',
  title,
  description,
  children,
  brand = 'mybky',
  className,
  ref,
  ...nativeProps
}: BapsTableStateProps): ReactElement {
  return createElement(
    'baps-table-state',
    {
      role: 'status',
      ...nativeProps,
      ref,
      className: [brand === 'sampark' && 'baps-sampark', className].filter(Boolean).join(' ') || undefined,
    },
    <BapsFeaturedIcon icon={icon} severity={severity} theme={theme} size="lg" brand={brand} />,
    <div className="baps-table-state__text">
      <p className="baps-table-state__title">{title}</p>
      {description != null && <p className="baps-table-state__description">{description}</p>}
    </div>,
    <div className="baps-table-state__actions">{children}</div>,
  );
}

BapsTableState.displayName = 'BapsTableState';
