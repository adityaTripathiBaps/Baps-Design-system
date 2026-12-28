import { createElement, type ReactElement, type ReactNode, type Ref } from 'react';

import { BapsProgressBar } from '../progress-bar/progress-bar.js';
import { BapsCloseButton } from '../utility-button/utility-button.js';

export type BapsSidebarCardBrand = 'mybky' | 'sampark';
export type BapsSidebarCardTone = 'default' | 'brand' | 'outline';
export type BapsSidebarCardLayout = 'stack' | 'row';

export interface BapsSidebarCardProps {
  heading?: ReactNode;
  text?: ReactNode;
  /** 0-100: a progress bar under the text. */
  progress?: number;
  /** The progress bar's accessible name. Default: the heading when it is a string. */
  progressLabel?: string;
  image?: string;
  imageAlt?: string;
  /** Above the text: an icon, avatar or QR code. */
  media?: ReactNode;
  /** Row of link buttons at the bottom. */
  actions?: ReactNode;
  /** Shows the X; called when it is pressed. */
  onDismiss?: () => void;
  dismissLabel?: string;
  tone?: BapsSidebarCardTone;
  layout?: BapsSidebarCardLayout;
  brand?: BapsSidebarCardBrand;
  className?: string;
  children?: ReactNode;
  ref?: Ref<HTMLElement>;
}

/** Sidebar footer featured card; same host contract and CSS as Angular's baps-sidebar-card. */
export function BapsSidebarCard({
  heading,
  text,
  progress,
  progressLabel,
  image,
  imageAlt = '',
  media,
  actions,
  onDismiss,
  dismissLabel = 'Dismiss',
  tone = 'default',
  layout = 'stack',
  brand = 'mybky',
  className,
  children,
  ref,
}: BapsSidebarCardProps): ReactElement {
  const hostClass = [
    `baps-sidebar-card--${tone}`,
    `baps-sidebar-card--${layout}`,
    brand === 'sampark' && 'baps-sampark',
    onDismiss && 'baps-sidebar-card--dismissible',
    className,
  ]
    .filter(Boolean)
    .join(' ');
  return createElement(
    'baps-sidebar-card',
    { ref, className: hostClass },
    <>
      {image && <img className="baps-sidebar-card__image" src={image} alt={imageAlt} />}
      {media && <div className="baps-sidebar-card__media">{media}</div>}
      {(heading || text) && (
        <div className="baps-sidebar-card__text">
          {heading && <p className="baps-sidebar-card__heading">{heading}</p>}
          {text && <p className="baps-sidebar-card__supporting">{text}</p>}
        </div>
      )}
      {progress !== undefined && (
        <BapsProgressBar
          className="baps-sidebar-card__progress"
          value={progress}
          showValue={false}
          aria-label={progressLabel || (typeof heading === 'string' ? heading : 'Progress')}
          brand={brand}
        />
      )}
      {children && <div className="baps-sidebar-card__content">{children}</div>}
      {actions && <div className="baps-sidebar-card__actions">{actions}</div>}
      {onDismiss && (
        <BapsCloseButton rootClassName="baps-sidebar-card__dismiss" size="xs" label={dismissLabel} brand={brand} onClick={onDismiss} />
      )}
    </>,
  );
}

BapsSidebarCard.displayName = 'BapsSidebarCard';
