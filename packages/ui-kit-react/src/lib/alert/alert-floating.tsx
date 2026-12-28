import {
  createElement,
  type HTMLAttributes,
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
import { BapsIcon, type BapsIconName } from '../icon/icon.js';

export type BapsAlertColor =
  'default' | 'brand' | 'gray' | 'error' | 'warning' | 'success';
export type BapsAlertFloatingBrand = 'mybky' | 'sampark';

const ICON: Readonly<Record<BapsAlertColor, BapsIconName>> = {
  default: 'info-circle',
  brand: 'info-circle',
  gray: 'info-circle',
  error: 'alert-circle',
  warning: 'alert-circle',
  success: 'check-circle',
};

const SEVERITY: Readonly<Record<BapsAlertColor, BapsFeaturedIconSeverity>> = {
  default: 'grey',
  brand: 'primary',
  gray: 'grey',
  error: 'error',
  warning: 'warning',
  success: 'success',
};

/** Featured-icon props and the default glyph for an alert colour. */
export function bapsAlertIcon(color: BapsAlertColor): {
  icon: BapsIconName;
  severity: BapsFeaturedIconSeverity;
  theme: BapsFeaturedIconTheme;
} {
  return {
    icon: ICON[color],
    severity: SEVERITY[color],
    theme: color === 'default' ? 'modern' : 'outline',
  };
}

type NativeProps = Omit<HTMLAttributes<HTMLElement>, 'title' | 'role' | 'color'>;

export type BapsAlertFloatingProps = NativeProps & {
  color?: BapsAlertColor;
  title: ReactNode;
  description?: ReactNode;
  /** Confirm action label. Omit to hide the action. */
  confirmLabel?: ReactNode;
  /** Dismiss action label. Pass '' to hide it; the close X stays. */
  dismissLabel?: ReactNode;
  icon?: BapsIconName;
  closeLabel?: string;
  brand?: BapsAlertFloatingBrand;
  /** The close X or the dismiss action was used. */
  onDismiss?: () => void;
  onConfirm?: () => void;
  ref?: Ref<HTMLElement>;
};

export type BapsAlertFullWidthProps = BapsAlertFloatingProps & {
  /** `button`: secondary + primary buttons. `link`: grey + colour text links. */
  actionType?: 'button' | 'link';
};

const join = (...names: Array<string | false | null | undefined>): string =>
  names.filter(Boolean).join(' ');

function Featured({
  color,
  icon,
  brand,
}: {
  color: BapsAlertColor;
  icon?: BapsIconName | undefined;
  brand: BapsAlertFloatingBrand;
}): ReactElement {
  const featured = bapsAlertIcon(color);
  return (
    <BapsFeaturedIcon
      className="baps-alert-floating__icon"
      icon={icon ?? featured.icon}
      severity={featured.severity}
      theme={featured.theme}
      brand={brand}
      size="md"
    />
  );
}

function Close({ label, onClick }: { label: string; onClick?: (() => void) | undefined }): ReactElement {
  return (
    <button type="button" className="baps-alert-floating__close" aria-label={label} onClick={onClick}>
      <BapsIcon name="x" size={20} />
    </button>
  );
}

function Links({
  dismissLabel,
  confirmLabel,
  onDismiss,
  onConfirm,
}: {
  dismissLabel?: ReactNode;
  confirmLabel?: ReactNode;
  onDismiss?: (() => void) | undefined;
  onConfirm?: (() => void) | undefined;
}): ReactElement {
  return (
    <>
      {dismissLabel ? (
        <button type="button" className="baps-alert-floating__link baps-alert-floating__link--gray" onClick={onDismiss}>
          {dismissLabel}
        </button>
      ) : null}
      {confirmLabel ? (
        <button type="button" className="baps-alert-floating__link baps-alert-floating__link--color" onClick={onConfirm}>
          {confirmLabel}
        </button>
      ) : null}
    </>
  );
}

/** Untitled UI AlertFloating; same host contract as Angular `baps-alert-floating`. */
export function BapsAlertFloating({
  color = 'default',
  title,
  description,
  confirmLabel,
  dismissLabel = 'Dismiss',
  icon,
  closeLabel = 'Close',
  brand = 'mybky',
  onDismiss,
  onConfirm,
  className,
  children,
  ref,
  ...nativeProps
}: BapsAlertFloatingProps): ReactElement {
  return createElement(
    'baps-alert-floating',
    {
      ...nativeProps,
      ref,
      role: color === 'error' ? 'alert' : 'status',
      className: join(`baps-alert-floating--${color}`, brand === 'sampark' && 'baps-sampark', className),
    },
    <Featured color={color} icon={icon} brand={brand} />,
    <div className="baps-alert-floating__content">
      <div className="baps-alert-floating__text">
        <p className="baps-alert-floating__title">{title}</p>
        {description ? <p className="baps-alert-floating__description">{description}</p> : null}
        {children}
      </div>
      {dismissLabel || confirmLabel ? (
        <div className="baps-alert-floating__actions">
          <Links dismissLabel={dismissLabel} confirmLabel={confirmLabel} onDismiss={onDismiss} onConfirm={onConfirm} />
        </div>
      ) : null}
    </div>,
    <Close label={closeLabel} onClick={onDismiss} />,
  );
}

BapsAlertFloating.displayName = 'BapsAlertFloating';

/** Untitled UI AlertFullWidth; same host contract as Angular `baps-alert-full-width`. */
export function BapsAlertFullWidth({
  color = 'default',
  title,
  description,
  confirmLabel,
  dismissLabel = 'Dismiss',
  icon,
  closeLabel = 'Close',
  brand = 'mybky',
  actionType = 'button',
  onDismiss,
  onConfirm,
  className,
  ref,
  ...nativeProps
}: BapsAlertFullWidthProps): ReactElement {
  const button = (severity: 'primary' | 'secondary', label: ReactNode, onClick?: () => void) =>
    brand === 'sampark' ? (
      <BapsButton brand="sampark" severity={severity} size="small" label={label} onClick={onClick} />
    ) : (
      <BapsButton severity={severity} size="small" label={label} onClick={onClick} />
    );

  return createElement(
    'baps-alert-full-width',
    {
      ...nativeProps,
      ref,
      role: color === 'error' ? 'alert' : 'status',
      className: join(
        `baps-alert-floating--${color}`,
        `baps-alert-full-width--${actionType}`,
        brand === 'sampark' && 'baps-sampark',
        className,
      ),
    },
    <div className="baps-alert-full-width__inner">
      <div className="baps-alert-full-width__body">
        <Featured color={color} icon={icon} brand={brand} />
        <div className="baps-alert-full-width__text">
          <p className="baps-alert-floating__title">{title}</p>
          {description ? (
            <p
              className="baps-alert-floating__description"
              title={typeof description === 'string' ? description : undefined}
            >
              {description}
            </p>
          ) : null}
        </div>
      </div>
      <div className="baps-alert-floating__actions">
        {actionType === 'button' ? (
          <>
            {dismissLabel ? button('secondary', dismissLabel, onDismiss) : null}
            {confirmLabel ? button('primary', confirmLabel, onConfirm) : null}
          </>
        ) : (
          <Links dismissLabel={dismissLabel} confirmLabel={confirmLabel} onDismiss={onDismiss} onConfirm={onConfirm} />
        )}
        <Close label={closeLabel} onClick={onDismiss} />
      </div>
    </div>,
  );
}

BapsAlertFullWidth.displayName = 'BapsAlertFullWidth';
