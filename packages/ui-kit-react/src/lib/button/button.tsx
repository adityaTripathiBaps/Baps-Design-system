import {
  type ButtonHTMLAttributes,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { BapsIcon, type BapsIconName } from '../icon/icon.js';

export type BapsButtonBrand = 'mybky' | 'sampark';
export type BapsButtonSize = 'small' | 'medium' | 'large' | 'xlarge';
export type BapsButtonSeverity = 'primary' | 'secondary' | 'danger' | 'warn';
export type BapsButtonVariant = 'solid' | 'ghost' | 'link';
export type BapsButtonIconPosition = 'left' | 'right';

type BapsButtonAppearanceProps =
  | {
      brand?: 'mybky';
      severity?: BapsButtonSeverity;
      variant?: 'solid';
    }
  | {
      brand: 'sampark';
      severity?: 'primary' | 'secondary';
      variant?: 'solid';
    }
  | {
      /** Ghost and link in both brands: primary, secondary (Untitled "Link gray") or danger (destructive). */
      brand?: BapsButtonBrand;
      severity?: 'primary' | 'secondary' | 'danger';
      variant: 'ghost' | 'link';
    };

/**
 * Drops the fill and keeps the severity's border and ink — the same thing
 * PrimeNG's `[outlined]` does, by omitting `background`.
 *
 * A boolean rather than a `variant` value, because it COMPOSES with a
 * severity in the CSS (`baps-button baps-button--secondary
 * baps-button--outlined`), which is also how the Angular component models it.
 *
 * Ignored for ghost and link, which have no fill to drop.
 */
type BapsButtonOutlinedProp = { outlined?: boolean };

type NativeButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'aria-label' | 'children' | 'type'
>;

type AccessibleContent =
  | {
      label: ReactNode;
      children?: ReactNode;
      'aria-label'?: string;
    }
  | {
      label?: undefined;
      children: ReactNode;
      'aria-label'?: string;
    }
  | {
      label?: undefined;
      children?: undefined;
      'aria-label': string;
    };

export type BapsButtonProps = NativeButtonProps &
  AccessibleContent & {
    /** Defaults to button so the component never submits a form accidentally. */
    type?: 'button' | 'submit' | 'reset';
    size?: BapsButtonSize;
    icon?: BapsIconName | ReactElement;
    iconPosition?: BapsButtonIconPosition;
    loading?: boolean;
    loadingIndicator?: ReactElement;
    /**
     * Untitled UI "Icon=Dot": a status dot before the label (success colour;
     * the label's ink on a filled button). Decorative: say the status in the
     * label too. For a toggle, pass aria-pressed; in BapsButtonGroup a pressed
     * button wears Untitled's "Current" style.
     */
    dot?: boolean;
    ref?: Ref<HTMLButtonElement>;
  } & BapsButtonAppearanceProps &
  BapsButtonOutlinedProp;

const BUTTON_ICON_SIZE: Readonly<Record<BapsButtonSize, number>> = {
  small: 16,
  medium: 18,
  large: 20,
  xlarge: 24,
};

const SIZE_CLASS: Readonly<Partial<Record<BapsButtonSize, string>>> = {
  small: 'baps-button--s',
  large: 'baps-button--l',
  xlarge: 'baps-button--xl',
};

const joinClassNames = (
  ...names: Array<string | false | null | undefined>
): string => names.filter(Boolean).join(' ');

const appearanceClass = (
  severity: BapsButtonSeverity,
  variant: BapsButtonVariant,
): string => {
  if (variant === 'link') {
    return severity === 'secondary' || severity === 'danger'
      ? `baps-button--link baps-button--link-${severity}`
      : 'baps-button--link';
  }
  if (variant === 'ghost') {
    const ghostSeverity =
      severity === 'secondary' || severity === 'danger' ? severity : 'primary';
    return `baps-button--ghost-${ghostSeverity}`;
  }
  return `baps-button--${severity}`;
};

/**
 * Native-button React implementation using the canonical standalone BAPS
 * button classes. Native semantics supply focus, Enter/Space activation and
 * correctly typed React refs/events without any framework runtime adapter.
 */
export function BapsButton({
  type = 'button',
  brand = 'mybky',
  severity = 'primary',
  variant = 'solid',
  outlined = false,
  size = 'medium',
  icon,
  iconPosition = 'left',
  loading = false,
  loadingIndicator,
  dot = false,
  label,
  children,
  disabled = false,
  className,
  ref,
  ...nativeProps
}: BapsButtonProps): ReactElement {
  const content = label ?? children;
  const iconOnly = content === undefined || content === null;
  const resolvedIcon = loading ? (
    (loadingIndicator ?? (
      <BapsIcon name="loading" size={BUTTON_ICON_SIZE[size]} />
    ))
  ) : typeof icon === 'string' ? (
    <BapsIcon name={icon} size={BUTTON_ICON_SIZE[size]} />
  ) : (
    icon
  );
  const iconBefore = iconPosition === 'left';

  return (
    <button
      {...nativeProps}
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={joinClassNames(
        'baps-button',
        brand === 'sampark' && 'baps-sampark',
        appearanceClass(severity, variant),
        outlined && variant === 'solid' && 'baps-button--outlined',
        SIZE_CLASS[size],
        iconOnly && 'baps-button--icon-only',
        dot && 'baps-button--dot',
        loading && 'baps-button--loading',
        className,
      )}
    >
      {iconBefore && resolvedIcon}
      {!iconOnly && <span className="baps-button__label">{content}</span>}
      {!iconBefore && resolvedIcon}
    </button>
  );
}

BapsButton.displayName = 'BapsButton';
