import {
  type AriaAttributes,
  type HTMLAttributes,
  type ImgHTMLAttributes,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';

export type BapsAvatarBrand = 'mybky' | 'sampark';
export type BapsAvatarSize =
  | 'xs'
  | 's'
  | 'm'
  | 'l'
  | 'xl'
  | '2xl'
  | 'profile-md'
  | 'profile-lg'
  | 'normal'
  | 'large'
  | 'xlarge';
/**
 * `true`: the legacy dot (top-right under Sampark, the Untitled indicator
 * under MyBKY). `'online'` / `'offline'`: Untitled's indicator, bottom-right,
 * in both brands, with a visually hidden status for screen readers.
 */
export type BapsAvatarStatus = boolean | 'online' | 'offline';
export type BapsAvatarShape = 'square' | 'circle';
export type BapsAvatarVariant =
  'primary' | 'secondary' | 'warning' | 'success' | 'error' | 'info';

type NativeAvatarProps = Omit<
  HTMLAttributes<HTMLSpanElement>,
  'aria-hidden' | 'aria-label' | 'children'
>;

type NamedAvatarContent = {
  label: string;
  image?: never;
  imageAlt?: never;
  imageProps?: never;
  children?: never;
  'aria-label'?: string;
  'aria-hidden'?: AriaAttributes['aria-hidden'];
};

type ImageAvatarContent = {
  image: string;
  imageAlt: string;
  imageProps?: Omit<
    ImgHTMLAttributes<HTMLImageElement>,
    'alt' | 'children' | 'src'
  >;
  label?: never;
  children?: never;
  'aria-label'?: string;
  'aria-hidden'?: AriaAttributes['aria-hidden'];
};

type AccessibleIconAvatarContent = {
  children: ReactNode;
  label?: never;
  image?: never;
  imageAlt?: never;
  imageProps?: never;
  'aria-label': string;
  'aria-hidden'?: false | 'false';
};

/** Untitled "Placeholder": no content renders the BAPS user glyph. */
type PlaceholderAvatarContent = {
  label?: never;
  image?: never;
  imageAlt?: never;
  imageProps?: never;
  children?: never;
  'aria-label'?: string;
  'aria-hidden'?: AriaAttributes['aria-hidden'];
};

type DecorativeIconAvatarContent = {
  children: ReactNode;
  label?: never;
  image?: never;
  imageAlt?: never;
  imageProps?: never;
  'aria-label'?: never;
  'aria-hidden': true | 'true';
};

export type BapsAvatarProps = NativeAvatarProps &
  (
    | NamedAvatarContent
    | ImageAvatarContent
    | AccessibleIconAvatarContent
    | DecorativeIconAvatarContent
    | PlaceholderAvatarContent
  ) & {
    brand?: BapsAvatarBrand;
    shape?: BapsAvatarShape;
    size?: BapsAvatarSize;
    variant?: BapsAvatarVariant;
    statusDot?: BapsAvatarStatus;
    /** Screen-reader text for `statusDot="online" | "offline"`. */
    statusLabel?: string;
    iconBadge?: boolean;
    /** Company logo in a small ringed circle, bottom-right. */
    companyImage?: string;
    /** Alt text for `companyImage`; decorative (empty) by default. */
    companyAlt?: string;
    /** Verified tick, bottom-right. A status wins over it; it wins over companyImage. */
    verified?: boolean;
    /** Screen-reader text for `verified`. */
    verifiedLabel?: string;
    /** Untitled group ring: 1.5px (2px from l) in the page surface colour. */
    border?: boolean;
    ref?: Ref<HTMLSpanElement>;
  };

const normalizeSize = (
  size: BapsAvatarSize,
): Exclude<BapsAvatarSize, 'normal' | 'large' | 'xlarge'> => {
  if (size === 'normal') return 'm';
  if (size === 'large') return 'l';
  if (size === 'xlarge') return 'xl';
  return size;
};

const joinClassNames = (
  ...names: Array<string | false | null | undefined>
): string => names.filter(Boolean).join(' ');

/** The BAPS user glyph, same artwork as the Angular placeholder. */
const PLACEHOLDER = (
  <svg className="baps-avatar-html__placeholder" viewBox="0 0 24 24" fill="none" focusable="false">
    <g
      transform="translate(-115.000 -3019.000) scale(3.427979)"
      strokeWidth="0.291717"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M38.2149 882.445C38.2149 883.089 37.6925 883.611 37.0481 883.611C36.4036 883.611 35.8812 883.089 35.8812 882.445C35.8812 881.8 36.4036 881.278 37.0481 881.278C37.6925 881.278 38.2149 881.8 38.2149 882.445Z" />
      <path d="M39.3818 885.799C39.3818 886.524 39.3818 887.112 37.0481 887.112C34.7143 887.112 34.7143 886.524 34.7143 885.799C34.7143 885.074 35.7592 884.487 37.0481 884.487C38.337 884.487 39.3818 885.074 39.3818 885.799Z" />
    </g>
  </svg>
);

/** Untitled verified tick: scalloped brand badge with an inverse check. */
const VERIFIED = (
  <svg className="baps-avatar-wrap__verified" viewBox="0 0 10 10" focusable="false" aria-hidden={true}>
    <path
      className="baps-avatar-wrap__verified-badge"
      d="M5.00 0.00L5.48 0.14L5.90 0.49L6.25 0.87L6.61 1.12L7.04 1.19L7.56 1.18L8.10 1.23L8.54 1.46L8.77 1.90L8.82 2.44L8.81 2.96L8.88 3.39L9.13 3.75L9.51 4.10L9.86 4.52L10.00 5.00L9.86 5.48L9.51 5.90L9.13 6.25L8.88 6.61L8.81 7.04L8.82 7.56L8.77 8.10L8.54 8.54L8.10 8.77L7.56 8.82L7.04 8.81L6.61 8.88L6.25 9.13L5.90 9.51L5.48 9.86L5.00 10.00L4.52 9.86L4.10 9.51L3.75 9.13L3.39 8.88L2.96 8.81L2.44 8.82L1.90 8.77L1.46 8.54L1.23 8.10L1.18 7.56L1.19 7.04L1.12 6.61L0.87 6.25L0.49 5.90L0.14 5.48L0.00 5.00L0.14 4.52L0.49 4.10L0.87 3.75L1.12 3.39L1.19 2.96L1.18 2.44L1.23 1.90L1.46 1.46L1.90 1.23L2.44 1.18L2.96 1.19L3.39 1.12L3.75 0.87L4.10 0.49L4.52 0.14Z"
    />
    <path
      className="baps-avatar-wrap__verified-tick"
      d="M3.1 5.1L4.4 6.4L6.9 3.8"
      fill="none"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Framework-free avatar backed by the canonical shared BAPS avatar CSS. */
export function BapsAvatar({
  brand = 'mybky',
  shape,
  size = 'm',
  variant = 'primary',
  statusDot = false,
  statusLabel,
  iconBadge = false,
  companyImage,
  companyAlt = '',
  verified = false,
  verifiedLabel = 'Verified',
  border = false,
  label,
  image,
  imageAlt,
  imageProps,
  children,
  className,
  ref,
  'aria-label': ariaLabel,
  'aria-hidden': ariaHidden,
  ...nativeProps
}: BapsAvatarProps): ReactElement {
  const normalizedSize = normalizeSize(size);
  const computedShape = shape ?? (brand === 'sampark' ? 'square' : 'circle');
  const statusText =
    statusDot === 'online'
      ? (statusLabel ?? 'Online')
      : statusDot === 'offline'
        ? (statusLabel ?? 'Offline')
        : undefined;
  const showVerified = verified && !statusDot;
  return (
    <span
      {...nativeProps}
      ref={ref}
      className={joinClassNames(
        'baps-avatar-wrap',
        `baps-avatar-wrap--${normalizedSize}`,
        statusDot && 'baps-avatar-wrap--dot',
        iconBadge && 'baps-avatar-wrap--icon-badge',
        border && 'baps-avatar-wrap--border',
        className,
      )}
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaHidden}
    >
      <span
        className={joinClassNames(
          'baps-avatar-html',
          `baps-avatar-html--${normalizedSize}`,
          `baps-avatar-html--${variant}`,
          computedShape === 'circle' && 'baps-avatar-html--circle',
          brand === 'sampark' && 'baps-sampark',
        )}
      >
        {image !== undefined ? (
          <img {...imageProps} src={image} alt={imageAlt} />
        ) : label !== undefined ? (
          label
        ) : (
          <span className="baps-avatar-html__icon" aria-hidden={true}>
            {children ?? PLACEHOLDER}
          </span>
        )}
      </span>
      {(statusDot || iconBadge) && (
        <span className="baps-avatar-wrap__markers" aria-hidden={true}>
          {statusDot && (
            <span
              className={joinClassNames(
                'baps-avatar-wrap__status-dot',
                typeof statusDot === 'string' &&
                  `baps-avatar-wrap__status-dot--${statusDot}`,
              )}
            />
          )}
          {iconBadge && <span className="baps-avatar-wrap__icon-badge" />}
        </span>
      )}
      {companyImage && !showVerified && (
        <img
          className="baps-avatar-wrap__company"
          src={companyImage}
          alt={companyAlt}
        />
      )}
      {statusText && <span className="baps-avatar-wrap__sr">{statusText}</span>}
      {showVerified && VERIFIED}
      {showVerified && <span className="baps-avatar-wrap__sr">{verifiedLabel}</span>}
    </span>
  );
}

BapsAvatar.displayName = 'BapsAvatar';
