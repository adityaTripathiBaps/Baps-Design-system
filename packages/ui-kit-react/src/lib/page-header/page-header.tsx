import {
  createElement,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { BapsAvatar, type BapsAvatarSize } from '../avatar/avatar.js';

export type BapsPageHeaderBrand = 'mybky' | 'sampark';

export type BapsPageHeaderProps = Omit<HTMLAttributes<HTMLElement>, 'title'> & {
  title: ReactNode;
  description?: ReactNode;
  /** Untitled "Centered". */
  centered?: boolean;
  /** Untitled "Banner": a 240px band above the title. */
  banner?: boolean;
  /** Cover image for the banner; decorative. */
  bannerImage?: string;
  avatarImage?: string;
  /** Initials when there is no image. */
  avatarLabel?: string;
  /** Leave unset: xl, or profile-md on a banner. */
  avatarSize?: BapsAvatarSize;
  divider?: boolean;
  /** Level the title announces; the element stays an h1. */
  headingLevel?: number;
  breadcrumbs?: ReactNode;
  search?: ReactNode;
  actions?: ReactNode;
  tabs?: ReactNode;
  brand?: BapsPageHeaderBrand;
  ref?: Ref<HTMLElement>;
};

/** Page title block; same host contract as Angular's baps-page-header. */
export function BapsPageHeader({
  title,
  description,
  centered = false,
  banner = false,
  bannerImage,
  avatarImage,
  avatarLabel,
  avatarSize,
  divider = false,
  headingLevel = 1,
  breadcrumbs,
  search,
  actions,
  tabs,
  brand = 'mybky',
  className,
  children,
  ref,
  ...nativeProps
}: BapsPageHeaderProps): ReactElement {
  const avatarShared = {
    className: 'baps-page-header__avatar',
    size: avatarSize ?? (banner ? 'profile-md' : 'xl'),
    shape: 'circle',
    border: banner,
    brand,
  } as const;

  return createElement(
    'baps-page-header',
    {
      ...nativeProps,
      ref,
      className: [
        centered && 'baps-page-header--centered',
        banner && 'baps-page-header--banner',
        divider && 'baps-page-header--divider',
        brand === 'sampark' && 'baps-sampark',
        className,
      ]
        .filter(Boolean)
        .join(' ') || undefined,
    },
    banner && (
      <div
        className="baps-page-header__banner"
        style={bannerImage ? { backgroundImage: `url(${bannerImage})` } : undefined}
      />
    ),
    breadcrumbs,
    <div className="baps-page-header__main">
      {avatarImage ? (
        <BapsAvatar {...avatarShared} image={avatarImage} imageAlt="" />
      ) : avatarLabel ? (
        <BapsAvatar {...avatarShared} label={avatarLabel} />
      ) : null}
      <div className="baps-page-header__heading">
        <h1
          className="baps-page-header__title"
          aria-level={headingLevel === 1 ? undefined : headingLevel}
        >
          {title}
        </h1>
        {description && <p className="baps-page-header__description">{description}</p>}
        {children}
      </div>
      {(search || actions) && (
        <div className="baps-page-header__end">
          {search}
          {actions}
        </div>
      )}
    </div>,
    tabs,
  );
}

BapsPageHeader.displayName = 'BapsPageHeader';
