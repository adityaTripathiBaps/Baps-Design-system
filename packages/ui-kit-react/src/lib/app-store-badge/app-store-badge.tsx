import {
  createElement,
  type AnchorHTMLAttributes,
  type ReactElement,
  type Ref,
} from 'react';
import { APP_STORE_BADGES } from './app-store-badges.js';

export type BapsAppStore = 'google-play' | 'app-store' | 'galaxy-store' | 'app-gallery' | 'f-droid';
export type BapsAppStoreBadgeTheme = 'brand' | 'black-outline' | 'white-outline';
export type BapsAppStoreBadgeSize = 'md' | 'lg';

const LABEL: Readonly<Record<BapsAppStore, string>> = {
  'google-play': 'Get it on Google Play',
  'app-store': 'Download on the App Store',
  'galaxy-store': 'Available on Galaxy Store',
  'app-gallery': 'Explore it on AppGallery',
  'f-droid': 'Get it on F-Droid',
};

export type BapsAppStoreBadgeProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'children' | 'href'
> & {
  store: BapsAppStore;
  /** The app's listing on that store. */
  href: string;
  theme?: BapsAppStoreBadgeTheme;
  size?: BapsAppStoreBadgeSize;
  /** Accessible name. Defaults to the store's wording, e.g. "Get it on Google Play". */
  label?: string;
  /** Class on the <baps-app-store-badge> host; className goes on the link. */
  rootClassName?: string;
  ref?: Ref<HTMLAnchorElement>;
};

/** Store badge link; same markup and CSS as the Angular component. */
export function BapsAppStoreBadge({
  store,
  href,
  theme = 'brand',
  size = 'md',
  label,
  rootClassName,
  className,
  target,
  rel,
  ref,
  ...nativeProps
}: BapsAppStoreBadgeProps): ReactElement {
  return createElement(
    'baps-app-store-badge',
    {
      className: [
        `baps-app-store-badge--${store}`,
        `baps-app-store-badge--${theme}`,
        `baps-app-store-badge--${size}`,
        rootClassName,
      ]
        .filter(Boolean)
        .join(' '),
    },
    <a
      {...nativeProps}
      ref={ref}
      href={href}
      target={target}
      rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
      aria-label={label || LABEL[store]}
      className={['baps-app-store-badge__link', className].filter(Boolean).join(' ')}
    >
      <span
        className="baps-app-store-badge__art"
        aria-hidden="true"
        // Constant, build-time SVG from app-store-badges.ts; never user input.
        dangerouslySetInnerHTML={{ __html: APP_STORE_BADGES[`${store}-${theme}`] }}
      />
    </a>,
  );
}

BapsAppStoreBadge.displayName = 'BapsAppStoreBadge';
