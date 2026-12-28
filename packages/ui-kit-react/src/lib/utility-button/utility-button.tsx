import { createElement, type ButtonHTMLAttributes, type ReactElement, type Ref } from 'react';
import { BapsIcon, type BapsIconName } from '../icon/icon.js';
import { BapsTooltip } from '../tooltip/tooltip.js';

export type BapsUtilityButtonColor = 'secondary' | 'tertiary';
export type BapsUtilityButtonSize = 'xs' | 'sm';
export type BapsUtilityButtonBrand = 'mybky' | 'sampark';

export type BapsUtilityButtonProps = Omit<ButtonHTMLAttributes<HTMLElement>, 'children' | 'color'> & {
  icon: BapsIconName;
  /** Tooltip text and the accessible name. */
  tooltip: string;
  tooltipPosition?: 'top' | 'bottom' | 'left' | 'right';
  color?: BapsUtilityButtonColor;
  size?: BapsUtilityButtonSize;
  /** Renders an <a>; with disabled it renders a disabled <button> instead. */
  href?: string;
  target?: string;
  brand?: BapsUtilityButtonBrand;
  rootClassName?: string;
  ref?: Ref<HTMLElement>;
};

/** Icon-only utility button; same host contract and CSS as the Angular component. */
export function BapsUtilityButton({
  icon,
  tooltip,
  tooltipPosition = 'top',
  color = 'secondary',
  size = 'sm',
  href,
  target,
  disabled = false,
  brand = 'mybky',
  rootClassName,
  className,
  ref,
  ...nativeProps
}: BapsUtilityButtonProps): ReactElement {
  const hostClassName = [
    `baps-utility-button--${color}`,
    `baps-utility-button--${size}`,
    brand === 'sampark' && 'baps-sampark',
    disabled && 'baps-utility-button--disabled',
    rootClassName,
  ]
    .filter(Boolean)
    .join(' ');
  const glyph = <BapsIcon name={icon} size={size === 'xs' ? 16 : 20} />;
  const controlClassName = ['baps-utility-button__control', className].filter(Boolean).join(' ');
  const control =
    href && !disabled ? (
      <a {...nativeProps} ref={ref as Ref<HTMLAnchorElement>} className={controlClassName} href={href} target={target} aria-label={tooltip}>
        {glyph}
      </a>
    ) : (
      <button
        {...nativeProps}
        ref={ref as Ref<HTMLButtonElement>}
        type="button"
        className={controlClassName}
        disabled={disabled}
        aria-label={tooltip}
      >
        {glyph}
      </button>
    );

  return createElement(
    'baps-utility-button',
    { className: hostClassName },
    disabled ? control : <BapsTooltip content={tooltip} tooltipPosition={tooltipPosition} brand={brand}>{control}</BapsTooltip>,
  );
}

BapsUtilityButton.displayName = 'BapsUtilityButton';

export type BapsCloseButtonTheme = 'light' | 'dark';
export type BapsCloseButtonSize = 'xs' | 'sm' | 'md' | 'lg';

export type BapsCloseButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  theme?: BapsCloseButtonTheme;
  size?: BapsCloseButtonSize;
  /** Accessible name. Defaults to "Close". */
  label?: string;
  brand?: BapsUtilityButtonBrand;
  rootClassName?: string;
  ref?: Ref<HTMLButtonElement>;
};

const CLOSE_ICON_PX: Record<BapsCloseButtonSize, number> = { xs: 16, sm: 20, md: 20, lg: 24 };

/** The close X; same host contract and CSS as the Angular component. */
export function BapsCloseButton({
  theme = 'light',
  size = 'sm',
  label = 'Close',
  brand = 'mybky',
  rootClassName,
  className,
  ref,
  ...nativeProps
}: BapsCloseButtonProps): ReactElement {
  const hostClassName = [`baps-close-button--${theme}`, `baps-close-button--${size}`, brand === 'sampark' && 'baps-sampark', rootClassName]
    .filter(Boolean)
    .join(' ');
  return createElement(
    'baps-close-button',
    { className: hostClassName },
    <button
      {...nativeProps}
      ref={ref}
      type="button"
      className={['baps-close-button__control', className].filter(Boolean).join(' ')}
      aria-label={label}
    >
      <BapsIcon name="x" size={CLOSE_ICON_PX[size]} />
    </button>,
  );
}

BapsCloseButton.displayName = 'BapsCloseButton';
