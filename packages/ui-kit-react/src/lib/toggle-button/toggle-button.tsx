'use client';

import {
  createElement,
  useState,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';

export type BapsToggleButtonBrand = 'mybky' | 'sampark';

type NativeProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'defaultValue' | 'onChange' | 'value' | 'type'
>;

export type BapsToggleButtonProps = NativeProps & {
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean, event: MouseEvent<HTMLButtonElement>) => void;
  onLabel?: string;
  offLabel?: string;
  /** Icon class for each state, e.g. "pi pi-lock" (same as PrimeNG). */
  onIcon?: string;
  offIcon?: string;
  iconPos?: 'left' | 'right';
  size?: 'small' | 'large';
  fluid?: boolean;
  /** Whether a pressed button may be released back to off (default: yes). */
  allowEmpty?: boolean;
  invalid?: boolean;
  brand?: BapsToggleButtonBrand;
  /** Replaces icon and label; gets the pressed state. */
  content?: (pressed: boolean) => ReactNode;
  ref?: Ref<HTMLButtonElement>;
};

/** Button that stays pressed, using the shared p-togglebutton markup and BAPS skin. */
export function BapsToggleButton({
  pressed: controlled,
  defaultPressed = false,
  onPressedChange,
  onLabel = 'Yes',
  offLabel = 'No',
  onIcon,
  offIcon,
  iconPos = 'left',
  size,
  fluid = false,
  allowEmpty = true,
  invalid = false,
  disabled = false,
  brand = 'mybky',
  content,
  className,
  onClick,
  ref,
  ...nativeProps
}: BapsToggleButtonProps): ReactElement {
  const [uncontrolled, setUncontrolled] = useState(defaultPressed);
  const pressed = controlled ?? uncontrolled;
  const icon = pressed ? onIcon : offIcon;

  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (disabled || event.defaultPrevented) return;
    if (pressed && !allowEmpty) return;
    const next = !pressed;
    if (controlled === undefined) setUncontrolled(next);
    onPressedChange?.(next, event);
  };

  const iconEl = icon ? (
    <span
      className={`p-togglebutton-icon p-togglebutton-icon-${iconPos} ${icon}`}
      aria-hidden="true"
    />
  ) : null;

  return createElement(
    'baps-toggle-button',
    { className: brand === 'sampark' ? 'baps-sampark' : undefined },
    <button
      {...nativeProps}
      ref={ref}
      type="button"
      aria-pressed={pressed}
      disabled={disabled}
      className={[
        'p-togglebutton',
        pressed && 'p-togglebutton-checked',
        size === 'small' && 'p-togglebutton-sm',
        size === 'large' && 'p-togglebutton-lg',
        fluid && 'p-togglebutton-fluid',
        invalid && 'p-invalid',
        disabled && 'p-disabled',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={toggle}
    >
      <span className="p-togglebutton-content">
        {content ? (
          content(pressed)
        ) : (
          <>
            {iconPos === 'left' && iconEl}
            <span className="p-togglebutton-label">{pressed ? onLabel : offLabel}</span>
            {iconPos === 'right' && iconEl}
          </>
        )}
      </span>
    </button>,
  );
}
