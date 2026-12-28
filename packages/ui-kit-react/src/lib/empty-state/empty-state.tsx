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
  type BapsFeaturedIconSize,
  type BapsFeaturedIconTheme,
} from '../featured-icon/featured-icon.js';
import type { BapsIconName } from '../icon/icon.js';

export type BapsEmptyStateBrand = 'mybky' | 'sampark';
export type BapsEmptyStateSize = 'sm' | 'md' | 'lg';
export type BapsEmptyStatePattern = 'none' | 'grid' | 'circles';

const ICON_SIZE: Readonly<Record<BapsEmptyStateSize, BapsFeaturedIconSize>> = {
  sm: 'md',
  md: 'lg',
  lg: 'xl',
};

export type BapsEmptyStateProps = Omit<HTMLAttributes<HTMLElement>, 'title'> & {
  title: ReactNode;
  description?: ReactNode;
  size?: BapsEmptyStateSize;
  icon?: BapsIconName;
  iconSeverity?: BapsFeaturedIconSeverity;
  iconTheme?: BapsFeaturedIconTheme;
  /** A file icon with this label, e.g. "CSV"; wins over icon. */
  fileType?: string;
  /** Illustration or avatars; wins over fileType and icon. */
  media?: ReactNode;
  pattern?: BapsEmptyStatePattern;
  brand?: BapsEmptyStateBrand;
  ref?: Ref<HTMLElement>;
};

/** Empty state; same host contract as Angular's baps-empty-state. children = the action row. */
export function BapsEmptyState({
  title,
  description,
  size = 'md',
  icon,
  iconSeverity = 'grey',
  iconTheme = 'modern',
  fileType,
  media,
  pattern = 'none',
  brand = 'mybky',
  className,
  children,
  ref,
  ...nativeProps
}: BapsEmptyStateProps): ReactElement {
  const ownMedia = fileType ? (
    <span className="baps-empty-state__file" aria-hidden={true}>
      <svg viewBox="0 0 40 40" fill="none" focusable="false">
        <path
          className="baps-empty-state__file-page"
          d="M7.75 4A3.25 3.25 0 0 1 11 .75h16L35.25 9v27A3.25 3.25 0 0 1 32 39.25H11A3.25 3.25 0 0 1 7.75 36z"
        />
        <path className="baps-empty-state__file-fold" d="M27 .75V6a3 3 0 0 0 3 3h5.25" />
      </svg>
      <span className="baps-empty-state__file-label">{fileType}</span>
    </span>
  ) : icon ? (
    <BapsFeaturedIcon
      icon={icon}
      severity={iconSeverity}
      theme={iconTheme}
      size={ICON_SIZE[size]}
      brand={brand}
    />
  ) : null;

  return createElement(
    'baps-empty-state',
    {
      ...nativeProps,
      ref,
      className: [
        `baps-empty-state--${size}`,
        `baps-empty-state--pattern-${pattern}`,
        brand === 'sampark' && 'baps-sampark',
        className,
      ]
        .filter(Boolean)
        .join(' '),
    },
    (media || ownMedia) && <div className="baps-empty-state__media">{media ?? ownMedia}</div>,
    <div className="baps-empty-state__text">
      <p className="baps-empty-state__title">{title}</p>
      {description && <p className="baps-empty-state__description">{description}</p>}
    </div>,
    children && <div className="baps-empty-state__actions">{children}</div>,
  );
}

BapsEmptyState.displayName = 'BapsEmptyState';
