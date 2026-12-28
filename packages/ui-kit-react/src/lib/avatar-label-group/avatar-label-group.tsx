import {
  createElement,
  type HTMLAttributes,
  type ReactElement,
  type Ref,
} from 'react';
import {
  BapsAvatar,
  type BapsAvatarBrand,
  type BapsAvatarSize,
  type BapsAvatarStatus,
} from '../avatar/avatar.js';

export type BapsAvatarLabelGroupSize = 'sm' | 'md' | 'lg' | 'xl';

const AVATAR_SIZE: Readonly<Record<BapsAvatarLabelGroupSize, BapsAvatarSize>> = {
  sm: 's',
  md: 'm',
  lg: 'l',
  xl: 'xl',
};

/** "Nilesh Patel" -> "NP": the fallback when neither label nor image is set. */
export function initialsOf(name: string | undefined): string {
  return (name ?? '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');
}

export type BapsAvatarLabelGroupProps = Omit<
  HTMLAttributes<HTMLElement>,
  'children'
> & {
  /** The person's name. */
  name: string;
  /** Second line: an email, a role or a mandal. */
  supportingText?: string;
  size?: BapsAvatarLabelGroupSize;
  /** Initials; defaults to the first letters of the first two words of `name`. */
  label?: string;
  /** Photo URL; wins over `label`. */
  image?: string;
  statusDot?: BapsAvatarStatus;
  /** Screen-reader text for `statusDot="online" | "offline"`. */
  statusLabel?: string;
  companyImage?: string;
  brand?: BapsAvatarBrand;
  ref?: Ref<HTMLElement>;
};

/** Avatar beside a name and a supporting line; same host contract as Angular. */
export function BapsAvatarLabelGroup({
  name,
  supportingText,
  size = 'md',
  label,
  image,
  statusDot = false,
  statusLabel,
  companyImage,
  brand = 'mybky',
  className,
  ref,
  ...nativeProps
}: BapsAvatarLabelGroupProps): ReactElement {
  const statusText =
    statusDot === 'online'
      ? (statusLabel ?? 'Online')
      : statusDot === 'offline'
        ? (statusLabel ?? 'Offline')
        : undefined;
  const shared = {
    size: AVATAR_SIZE[size],
    statusDot,
    ...(companyImage !== undefined ? { companyImage } : {}),
    brand,
    'aria-hidden': true,
  } as const;

  return createElement(
    'baps-avatar-label-group',
    {
      ...nativeProps,
      ref,
      className: [
        `baps-avatar-label-group--${size}`,
        brand === 'sampark' && 'baps-sampark',
        className,
      ]
        .filter(Boolean)
        .join(' '),
    },
    image ? (
      <BapsAvatar {...shared} image={image} imageAlt="" />
    ) : (
      <BapsAvatar {...shared} label={label ?? initialsOf(name)} />
    ),
    <span className="baps-avatar-label-group__text">
      <span className="baps-avatar-label-group__title">{name}</span>
      {supportingText && (
        <span className="baps-avatar-label-group__supporting">
          {supportingText}
        </span>
      )}
      {statusText && (
        <span className="baps-avatar-label-group__sr">{statusText}</span>
      )}
    </span>,
  );
}

BapsAvatarLabelGroup.displayName = 'BapsAvatarLabelGroup';
