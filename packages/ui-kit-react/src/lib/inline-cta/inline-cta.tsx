import {
  createElement,
  type HTMLAttributes,
  type MouseEventHandler,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { BapsButton } from '../button/button.js';
import {
  BapsFeaturedIcon,
  type BapsFeaturedIconSeverity,
  type BapsFeaturedIconTheme,
} from '../featured-icon/featured-icon.js';
import type { BapsIconName } from '../icon/icon.js';

export type BapsInlineCtaBrand = 'mybky' | 'sampark';
export type BapsInlineCtaLayout = 'row' | 'column';

export type BapsInlineCtaProps = Omit<HTMLAttributes<HTMLElement>, 'title'> & {
  title?: ReactNode;
  description?: ReactNode;
  icon?: BapsIconName;
  iconSeverity?: BapsFeaturedIconSeverity;
  iconTheme?: BapsFeaturedIconTheme;
  /** Image URL; wins over icon. */
  image?: string;
  imageAlt?: string;
  /** Custom media, e.g. a card tile; replaces icon and image. */
  media?: ReactNode;
  actions?: ReactNode;
  layout?: BapsInlineCtaLayout;
  tinted?: boolean;
  /** Renders the corner X when set; hiding the CTA is yours. */
  onDismiss?: MouseEventHandler<HTMLButtonElement>;
  dismissLabel?: string;
  brand?: BapsInlineCtaBrand;
  ref?: Ref<HTMLElement>;
};

/** Inline call to action; same host contract as Angular's baps-inline-cta. */
export function BapsInlineCta({
  title,
  description,
  icon,
  iconSeverity = 'primary',
  iconTheme = 'light',
  image,
  imageAlt = '',
  media,
  actions,
  layout = 'row',
  tinted = false,
  onDismiss,
  dismissLabel = 'Dismiss',
  brand = 'mybky',
  className,
  children,
  ref,
  ...nativeProps
}: BapsInlineCtaProps): ReactElement {
  const ownMedia = image ? (
    <img className="baps-inline-cta__image" src={image} alt={imageAlt} />
  ) : icon ? (
    <BapsFeaturedIcon icon={icon} severity={iconSeverity} theme={iconTheme} size="md" brand={brand} />
  ) : null;

  return createElement(
    'baps-inline-cta',
    {
      ...nativeProps,
      ref,
      className:
        [
          layout === 'column' && 'baps-inline-cta--column',
          tinted && 'baps-inline-cta--tinted',
          onDismiss && 'baps-inline-cta--dismissible',
          brand === 'sampark' && 'baps-sampark',
          className,
        ]
          .filter(Boolean)
          .join(' ') || undefined,
    },
    (media || ownMedia) && <div className="baps-inline-cta__media">{media ?? ownMedia}</div>,
    <div className="baps-inline-cta__body">
      {(title || description) && (
        <div className="baps-inline-cta__text">
          {title && <p className="baps-inline-cta__title">{title}</p>}
          {description && <p className="baps-inline-cta__description">{description}</p>}
        </div>
      )}
      {children}
      {actions && <div className="baps-inline-cta__actions">{actions}</div>}
    </div>,
    onDismiss && (
      <BapsButton
        className="baps-inline-cta__dismiss"
        icon="x"
        size="small"
        variant="ghost"
        severity="secondary"
        brand={brand}
        aria-label={dismissLabel}
        onClick={onDismiss}
      />
    ),
  );
}

BapsInlineCta.displayName = 'BapsInlineCta';
