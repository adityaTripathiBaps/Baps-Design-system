import {
  createElement,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { BapsAvatar } from '../avatar/avatar.js';
import {
  BapsFeaturedIcon,
  type BapsFeaturedIconSeverity,
} from '../featured-icon/featured-icon.js';
import { BapsIcon, type BapsIconName } from '../icon/icon.js';
import { BapsProgressBar } from '../progress-bar/progress-bar.js';

export type BapsNotificationColor =
  'default' | 'brand' | 'gray' | 'error' | 'warning' | 'success';
export type BapsNotificationBrand = 'mybky' | 'sampark';

const ICON: Readonly<Record<BapsNotificationColor, BapsIconName>> = {
  default: 'info-circle',
  brand: 'info-circle',
  gray: 'info-circle',
  error: 'alert-circle',
  warning: 'alert-circle',
  success: 'check-circle',
};

const SEVERITY: Readonly<Record<BapsNotificationColor, BapsFeaturedIconSeverity>> = {
  default: 'grey',
  brand: 'primary',
  gray: 'grey',
  error: 'error',
  warning: 'warning',
  success: 'success',
};

type NativeProps = Omit<HTMLAttributes<HTMLElement>, 'title' | 'role' | 'color'>;

export type BapsNotificationProps = NativeProps & {
  color?: BapsNotificationColor;
  /** Title, or the person's name on an avatar card. */
  title: ReactNode;
  description?: ReactNode;
  /** Relative time after the title, e.g. "2 mins ago". */
  timestamp?: ReactNode;
  confirmLabel?: ReactNode;
  /** Pass '' to hide the action; the close X stays. */
  dismissLabel?: ReactNode;
  icon?: BapsIconName;
  /** 0–100. Adds a progress bar under the text. */
  progress?: number;
  /** Caption under the bar. Defaults to "<n>% uploaded...". */
  progressLabel?: string;
  /** Avatar card: photo URL (needs avatarAlt). */
  avatarImage?: string;
  avatarAlt?: string;
  /** Avatar card: initials, used when there is no photo. */
  avatarLabel?: string;
  /** Image card: thumbnail URL. The card widens to 496px. */
  imageSrc?: string;
  /** Leave empty when the thumbnail is decorative. */
  imageAlt?: string;
  closeLabel?: string;
  brand?: BapsNotificationBrand;
  /** The close X or the dismiss action was used. */
  onDismiss?: () => void;
  onConfirm?: () => void;
  ref?: Ref<HTMLElement>;
};

/** Untitled UI Notifications card; same host contract as Angular `baps-notification`. */
export function BapsNotification({
  color = 'default',
  title,
  description,
  timestamp,
  confirmLabel,
  dismissLabel = 'Dismiss',
  icon,
  progress,
  progressLabel,
  avatarImage,
  avatarAlt = '',
  avatarLabel,
  imageSrc,
  imageAlt = '',
  closeLabel = 'Close',
  brand = 'mybky',
  onDismiss,
  onConfirm,
  className,
  children,
  ref,
  ...nativeProps
}: BapsNotificationProps): ReactElement {
  const isAvatar = Boolean(avatarImage || avatarLabel);
  const type = imageSrc ? 'image' : isAvatar ? 'avatar' : 'icon';

  let leading: ReactElement;
  if (imageSrc) {
    leading = <img className="baps-notification__image" src={imageSrc} alt={imageAlt} />;
  } else if (avatarImage) {
    leading = (
      <BapsAvatar
        className="baps-notification__leading"
        image={avatarImage}
        imageAlt={avatarAlt}
        shape="circle"
        size="m"
        statusDot="online"
        statusLabel="Online"
        brand={brand}
      />
    );
  } else if (avatarLabel) {
    leading = (
      <BapsAvatar
        className="baps-notification__leading"
        label={avatarLabel}
        aria-hidden="true"
        shape="circle"
        size="m"
        statusDot="online"
        statusLabel="Online"
        brand={brand}
      />
    );
  } else {
    leading = (
      <BapsFeaturedIcon
        className="baps-notification__leading"
        icon={icon ?? ICON[color]}
        severity={SEVERITY[color]}
        theme={color === 'default' ? 'modern' : 'outline'}
        brand={brand}
        size="md"
      />
    );
  }

  return createElement(
    'baps-notification',
    {
      ...nativeProps,
      ref,
      role: color === 'error' ? 'alert' : 'status',
      className: [
        `baps-notification--${type}`,
        `baps-notification--${color}`,
        brand === 'sampark' && 'baps-sampark',
        className,
      ]
        .filter(Boolean)
        .join(' '),
    },
    leading,
    <div className="baps-notification__content">
      <div className="baps-notification__text">
        <p className="baps-notification__heading">
          <span className="baps-notification__title">{title}</span>
          {timestamp ? <span className="baps-notification__time">{timestamp}</span> : null}
        </p>
        {description ? <p className="baps-notification__description">{description}</p> : null}
        {children}
      </div>
      {progress !== undefined && progress !== null ? (
        <BapsProgressBar
          className="baps-notification__progress"
          value={progress}
          labelLayout="detailed"
          label={progressLabel ?? `${progress}% uploaded...`}
          aria-label={typeof title === 'string' ? title : undefined}
          brand={brand}
        />
      ) : null}
      {dismissLabel || confirmLabel ? (
        <div className="baps-notification__actions">
          {dismissLabel ? (
            <button type="button" className="baps-notification__link baps-notification__link--gray" onClick={onDismiss}>
              {dismissLabel}
            </button>
          ) : null}
          {confirmLabel ? (
            <button type="button" className="baps-notification__link baps-notification__link--color" onClick={onConfirm}>
              {confirmLabel}
            </button>
          ) : null}
        </div>
      ) : null}
    </div>,
    <button type="button" className="baps-notification__close" aria-label={closeLabel} onClick={onDismiss}>
      <BapsIcon name="x" size={20} />
    </button>,
  );
}

BapsNotification.displayName = 'BapsNotification';
