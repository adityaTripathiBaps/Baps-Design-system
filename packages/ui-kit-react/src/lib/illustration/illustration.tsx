import { createElement, type HTMLAttributes, type ReactElement, type ReactNode, type Ref } from 'react';
import { BapsIcon, type BapsIconName } from '../icon/icon.js';

export type BapsIllustrationType = 'box' | 'cloud' | 'documents' | 'credit-card';
export type BapsIllustrationSize = 'sm' | 'md' | 'lg';
export type BapsIllustrationBrand = 'mybky' | 'sampark';

/** The badge glyph each type uses when `icon` is unset. */
export const BAPS_ILLUSTRATION_ICONS: Record<BapsIllustrationType, BapsIconName> = {
  box: 'cloud-upload',
  cloud: 'search-2',
  documents: 'cloud-upload',
  'credit-card': 'alert-circle',
};

export type BapsIllustrationProps = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
  type?: BapsIllustrationType;
  size?: BapsIllustrationSize;
  /** Badge glyph; unset = the type's default, 'none' drops the badge. */
  icon?: BapsIconName | 'none';
  /** Replaces the badge glyph. */
  children?: ReactNode;
  brand?: BapsIllustrationBrand;
  ref?: Ref<HTMLElement>;
};

function Art({ type }: { type: BapsIllustrationType }): ReactElement {
  switch (type) {
    case 'cloud':
      return (
        <>
          <path
            className="baps-illustration__surface baps-illustration__line"
            d="M72 128H156A26 26 0 0 0 160 76.3A38 38 0 0 0 88 64A34 34 0 0 0 72 128Z"
          />
          <path className="baps-illustration__accent" d="M96 92a22 22 0 0 1 30-14" strokeWidth="4" strokeLinecap="round" />
        </>
      );
    case 'documents':
      return (
        <>
          <rect className="baps-illustration__shade baps-illustration__line" x="72" y="36" width="64" height="84" rx="6" transform="rotate(-8 104 78)" />
          <rect className="baps-illustration__surface baps-illustration__line" x="88" y="44" width="64" height="84" rx="6" />
          <path className="baps-illustration__accent" d="M100 64H140M100 76H140M100 88H140M100 100H124" strokeWidth="4" strokeLinecap="round" />
        </>
      );
    case 'credit-card':
      return (
        <>
          <rect className="baps-illustration__shade baps-illustration__line" x="56" y="52" width="100" height="64" rx="8" transform="rotate(-12 106 84)" />
          <rect className="baps-illustration__surface baps-illustration__line" x="70" y="62" width="100" height="64" rx="8" />
          <rect className="baps-illustration__accent-fill" x="70" y="76" width="100" height="12" />
          <rect className="baps-illustration__shade" x="82" y="98" width="16" height="12" rx="2" />
          <path className="baps-illustration__accent" d="M108 104H156" strokeWidth="4" strokeLinecap="round" />
        </>
      );
    default:
      return (
        <>
          <path className="baps-illustration__shade baps-illustration__line" d="M54 54L110 78V140L54 116Z" />
          <path className="baps-illustration__accent-fill baps-illustration__line" d="M110 78L166 54V116L110 140Z" />
          <path className="baps-illustration__surface baps-illustration__line" d="M110 30L166 54L110 78L54 54Z" />
          <path className="baps-illustration__accent-fill" d="M80 42.9L136 66.9L144 63.4L88 39.4Z" />
        </>
      );
  }
}

/** Empty-state art with an icon badge; same host contract and CSS as the Angular component. */
export function BapsIllustration({
  type = 'box',
  size = 'lg',
  icon,
  children,
  brand = 'mybky',
  className,
  ref,
  'aria-label': ariaLabel,
  ...nativeProps
}: BapsIllustrationProps): ReactElement {
  const hostClassName = [`baps-illustration--${type}`, `baps-illustration--${size}`, brand === 'sampark' && 'baps-sampark', className]
    .filter(Boolean)
    .join(' ');
  const glyph = icon && icon !== 'none' ? icon : BAPS_ILLUSTRATION_ICONS[type];

  return createElement(
    'baps-illustration',
    {
      ...nativeProps,
      ref,
      className: hostClassName,
      role: ariaLabel ? 'img' : undefined,
      'aria-label': ariaLabel || undefined,
      'aria-hidden': ariaLabel ? undefined : 'true',
    },
    <svg key="art" className="baps-illustration__art" viewBox="0 0 220 181" fill="none" aria-hidden="true" focusable="false">
      <circle className="baps-illustration__bg" cx="110" cy="84" r="76" />
      <circle className="baps-illustration__bg" cx="30" cy="40" r="6" />
      <circle className="baps-illustration__bg" cx="24" cy="150" r="9" />
      <circle className="baps-illustration__bg" cx="202" cy="62" r="9" />
      <circle className="baps-illustration__bg" cx="190" cy="24" r="5" />
      <Art type={type} />
    </svg>,
    icon === 'none' ? null : (
      <span key="badge" className="baps-illustration__badge">
        {children ?? <BapsIcon className="baps-illustration__default-icon" name={glyph} size={size === 'sm' ? 24 : 28} />}
      </span>
    ),
  );
}

BapsIllustration.displayName = 'BapsIllustration';
