'use client';

import {
  createElement,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { createPortal } from 'react-dom';
import { useAnchoredOverlay, type BapsPortalTarget } from '../internal/overlay.js';

export type BapsPasswordBrand = 'mybky' | 'sampark';
export type BapsPasswordStrength = 'weak' | 'medium' | 'strong';

type NativeProps = Omit<HTMLAttributes<HTMLElement>, 'defaultValue' | 'onChange' | 'onFocus' | 'onBlur'>;

export type BapsPasswordProps = NativeProps & {
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  /** Strength meter in a popup while typing. PrimeNG default: true. */
  feedback?: boolean;
  /** Eye icon that shows or hides the password. */
  toggleMask?: boolean;
  promptLabel?: string;
  weakLabel?: string;
  mediumLabel?: string;
  strongLabel?: string;
  mediumRegex?: string;
  strongRegex?: string;
  maxLength?: number;
  showClear?: boolean;
  onClear?: () => void;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  pSize?: 'small' | 'large';
  variant?: 'outlined' | 'filled';
  fluid?: boolean;
  inputId?: string;
  name?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  autoComplete?: string;
  autoFocus?: boolean;
  inputClassName?: string;
  /** Overlay host. Default 'body'. */
  appendTo?: BapsPortalTarget;
  brand?: BapsPasswordBrand;
  /** Above the meter in the overlay. */
  header?: ReactNode;
  /** Below the meter in the overlay. */
  footer?: ReactNode;
  /** Replaces the meter and its text. */
  content?: ReactNode;
  onFocus?: (event: FocusEvent<HTMLInputElement>) => void;
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
  ref?: Ref<HTMLInputElement>;
};

/* PrimeNG's own defaults (primeng-password.mjs). */
const MEDIUM_REGEX =
  '^(((?=.*[a-z])(?=.*[A-Z]))|((?=.*[a-z])(?=.*[0-9]))|((?=.*[A-Z])(?=.*[0-9])))(?=.{6,})';
const STRONG_REGEX = '^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.{8,})';

const METER_WIDTH: Record<BapsPasswordStrength, string> = { weak: '33.33%', medium: '66.66%', strong: '100%' };

/** PrimeNG testStrength(): strong regex, then medium, then any text is weak. */
export function getPasswordStrength(
  value: string,
  mediumRegex = MEDIUM_REGEX,
  strongRegex = STRONG_REGEX,
): BapsPasswordStrength | null {
  if (new RegExp(strongRegex).test(value)) return 'strong';
  if (new RegExp(mediumRegex).test(value)) return 'medium';
  return value.length ? 'weak' : null;
}

/* PrimeNG EyeIcon / EyeSlashIcon / TimesIcon path data (primeng/icons). */
const EYE =
  'M0.0535499 7.25213C0.208567 7.59162 2.40413 12.4 7 12.4C11.5959 12.4 13.7914 7.59162 13.9465 7.25213C13.9487 7.2471 13.9506 7.24304 13.952 7.24001C13.9837 7.16396 14 7.08239 14 7.00001C14 6.91762 13.9837 6.83605 13.952 6.76001C13.9506 6.75697 13.9487 6.75292 13.9465 6.74788C13.7914 6.4084 11.5959 1.60001 7 1.60001C2.40413 1.60001 0.208567 6.40839 0.0535499 6.74788C0.0512519 6.75292 0.0494023 6.75697 0.048 6.76001C0.0163137 6.83605 0 6.91762 0 7.00001C0 7.08239 0.0163137 7.16396 0.048 7.24001C0.0494023 7.24304 0.0512519 7.2471 0.0535499 7.25213ZM7 11.2C3.664 11.2 1.736 7.92001 1.264 7.00001C1.736 6.08001 3.664 2.80001 7 2.80001C10.336 2.80001 12.264 6.08001 12.736 7.00001C12.264 7.92001 10.336 11.2 7 11.2ZM5.55551 9.16182C5.98308 9.44751 6.48576 9.6 7 9.6C7.68891 9.59789 8.349 9.32328 8.83614 8.83614C9.32328 8.349 9.59789 7.68891 9.59999 7C9.59999 6.48576 9.44751 5.98308 9.16182 5.55551C8.87612 5.12794 8.47006 4.7947 7.99497 4.59791C7.51988 4.40112 6.99711 4.34963 6.49276 4.44995C5.98841 4.55027 5.52513 4.7979 5.16152 5.16152C4.7979 5.52513 4.55027 5.98841 4.44995 6.49276C4.34963 6.99711 4.40112 7.51988 4.59791 7.99497C4.7947 8.47006 5.12794 8.87612 5.55551 9.16182ZM6.2222 5.83594C6.45243 5.6821 6.7231 5.6 7 5.6C7.37065 5.6021 7.72553 5.75027 7.98762 6.01237C8.24972 6.27446 8.39789 6.62934 8.4 7C8.4 7.27689 8.31789 7.54756 8.16405 7.77779C8.01022 8.00802 7.79157 8.18746 7.53575 8.29343C7.27994 8.39939 6.99844 8.42711 6.72687 8.37309C6.4553 8.31908 6.20584 8.18574 6.01005 7.98994C5.81425 7.79415 5.68091 7.54469 5.6269 7.27312C5.57288 7.00155 5.6006 6.72006 5.70656 6.46424C5.81253 6.20842 5.99197 5.98977 6.2222 5.83594Z';
const EYE_SLASH =
  'M13.9414 6.74792C13.9437 6.75295 13.9455 6.757 13.9469 6.76003C13.982 6.8394 14.0001 6.9252 14.0001 7.01195C14.0001 7.0987 13.982 7.1845 13.9469 7.26386C13.6004 8.00059 13.1711 8.69549 12.6674 9.33515C12.6115 9.4071 12.54 9.46538 12.4582 9.50556C12.3765 9.54574 12.2866 9.56678 12.1955 9.56707C12.0834 9.56671 11.9737 9.53496 11.8788 9.47541C11.7838 9.41586 11.7074 9.3309 11.6583 9.23015C11.6092 9.12941 11.5893 9.01691 11.6008 8.90543C11.6124 8.79394 11.6549 8.68793 11.7237 8.5994C12.1065 8.09726 12.4437 7.56199 12.7313 6.99995C12.2595 6.08027 10.3402 2.8014 6.99732 2.8014C6.63723 2.80218 6.27816 2.83969 5.92569 2.91336C5.77666 2.93304 5.62568 2.89606 5.50263 2.80972C5.37958 2.72337 5.29344 2.59398 5.26125 2.44714C5.22907 2.30031 5.2532 2.14674 5.32885 2.01685C5.40451 1.88696 5.52618 1.79021 5.66978 1.74576C6.10574 1.64961 6.55089 1.60134 6.99732 1.60181C11.5916 1.60181 13.7864 6.40856 13.9414 6.74792ZM2.20333 1.61685C2.35871 1.61411 2.5091 1.67179 2.6228 1.77774L12.2195 11.3744C12.3318 11.4869 12.3949 11.6393 12.3949 11.7983C12.3949 11.9572 12.3318 12.1097 12.2195 12.2221C12.107 12.3345 11.9546 12.3976 11.7956 12.3976C11.6367 12.3976 11.4842 12.3345 11.3718 12.2221L10.5081 11.3584C9.46549 12.0426 8.24432 12.4042 6.99729 12.3981C2.403 12.3981 0.208197 7.59135 0.0532336 7.25198C0.0509364 7.24694 0.0490875 7.2429 0.0476856 7.23986C0.0162332 7.16518 3.05176e-05 7.08497 3.05176e-05 7.00394C3.05176e-05 6.92291 0.0162332 6.8427 0.0476856 6.76802C0.631261 5.47831 1.46902 4.31959 2.51084 3.36119L1.77509 2.62545C1.66914 2.51175 1.61146 2.36136 1.61421 2.20597C1.61695 2.05059 1.6799 1.90233 1.78979 1.79244C1.89968 1.68254 2.04794 1.6196 2.20333 1.61685ZM7.45314 8.35147L5.68574 6.57609V6.5361C5.5872 6.78938 5.56498 7.06597 5.62183 7.33173C5.67868 7.59749 5.8121 7.84078 6.00563 8.03158C6.19567 8.21043 6.43052 8.33458 6.68533 8.39089C6.94014 8.44721 7.20543 8.43359 7.45314 8.35147ZM1.26327 6.99994C1.7351 7.91163 3.64645 11.1985 6.99729 11.1985C7.9267 11.2048 8.8408 10.9618 9.64438 10.4947L8.35682 9.20718C7.86027 9.51441 7.27449 9.64491 6.69448 9.57752C6.11446 9.51014 5.57421 9.24881 5.16131 8.83592C4.74842 8.42303 4.4871 7.88277 4.41971 7.30276C4.35232 6.72274 4.48282 6.13697 4.79005 5.64041L3.35855 4.2089C2.4954 5.00336 1.78523 5.94935 1.26327 6.99994Z';
const TIMES =
  'M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z';

const icon = (
  path: string,
  className: string,
  label: string,
  onClick: () => void,
  evenOdd = false,
) => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    // PrimeNG's icons are click-only; these are reachable by keyboard too.
    role="button"
    tabIndex={0}
    aria-label={label}
    className={className + ' p-icon'}
    onKeyDown={(event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        onClick();
      }
    }}
    // Keep focus in the field: a mousedown on the icon would blur the input
    // and close the strength overlay before the click lands.
    onMouseDown={(event) => event.preventDefault()}
    onClick={onClick}
  >
    <path
      d={path}
      fill="currentColor"
      {...(evenOdd ? { fillRule: 'evenodd' as const, clipRule: 'evenodd' as const } : {})}
    />
  </svg>
);

const join = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(' ') || undefined;

/**
 * Password field with an optional strength meter and show/hide toggle.
 * Renders PrimeNG's p-password markup so it wears the shared kit skin
 * (`_password.scss`, `.p-inputtext`).
 */
export function BapsPassword({
  value: controlledValue,
  defaultValue = null,
  onValueChange,
  feedback = true,
  toggleMask = false,
  promptLabel = 'Enter a password',
  weakLabel = 'Weak',
  mediumLabel = 'Medium',
  strongLabel = 'Strong',
  mediumRegex = MEDIUM_REGEX,
  strongRegex = STRONG_REGEX,
  maxLength,
  showClear = false,
  onClear,
  placeholder,
  disabled = false,
  invalid = false,
  pSize,
  variant,
  fluid = false,
  inputId,
  name,
  ariaLabel,
  ariaLabelledBy,
  autoComplete,
  autoFocus,
  inputClassName,
  appendTo = 'body',
  brand = 'mybky',
  header,
  footer,
  content,
  onFocus,
  onBlur,
  className,
  ref,
  ...nativeProps
}: BapsPasswordProps): ReactElement {
  const [uncontrolled, setUncontrolled] = useState<string | null>(defaultValue);
  const value = controlledValue !== undefined ? controlledValue : uncontrolled;
  const [open, setOpen] = useState(false);
  const [unmasked, setUnmasked] = useState(false);
  const [focused, setFocused] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const overlayId = useId();
  const overlay = useAnchoredOverlay({ open, setOpen, triggerRef: wrapperRef, overlayRef, appendTo });

  const commit = (next: string | null) => {
    if (controlledValue === undefined) setUncontrolled(next);
    onValueChange?.(next);
  };

  const strength = getPasswordStrength(value ?? '', mediumRegex, strongRegex);
  const infoText = strength
    ? { weak: weakLabel, medium: mediumLabel, strong: strongLabel }[strength]
    : promptLabel;
  const filled = value != null && value !== '';

  const panel =
    feedback && open && overlay.portalTarget
      ? createPortal(
          <div
            ref={overlayRef}
            id={overlayId}
            className={join('p-component p-password-overlay', brand === 'sampark' && 'baps-ds-sampark')}
            style={overlay.positionStyle}
            onMouseDown={(event) => event.preventDefault()}
          >
            {header}
            {content ?? (
              <div className="p-password-content">
                <div className="p-password-meter">
                  <div
                    className={join('p-password-meter-label', strength && 'p-password-meter-' + strength)}
                    style={{ width: strength ? METER_WIDTH[strength] : '' }}
                  />
                </div>
                <div className="p-password-meter-text" aria-live="polite">
                  {infoText}
                </div>
              </div>
            )}
            {footer}
          </div>,
          overlay.portalTarget,
        )
      : null;

  return createElement(
    'baps-password',
    { ...nativeProps, className: join(brand === 'sampark' && 'baps-sampark', className) },
    <div
      ref={wrapperRef}
      className={join(
        'p-component p-inputwrapper p-password',
        filled && 'p-inputwrapper-filled',
        focused && 'p-inputwrapper-focus',
        fluid && 'p-password-fluid',
      )}
    >
      <input
        ref={ref}
        id={inputId}
        name={name}
        type={unmasked ? 'text' : 'password'}
        value={value ?? ''}
        placeholder={placeholder}
        maxLength={maxLength}
        disabled={disabled}
        autoComplete={autoComplete}
        autoFocus={autoFocus}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-invalid={invalid || undefined}
        aria-controls={feedback && open ? overlayId : undefined}
        aria-expanded={feedback ? open : undefined}
        className={join(
          'p-password-input p-component p-inputtext',
          filled && 'p-filled',
          pSize && 'p-inputtext-' + (pSize === 'small' ? 'sm' : 'lg'),
          variant === 'filled' && 'p-variant-filled',
          invalid && 'p-invalid',
          fluid && 'p-fluid',
          inputClassName,
        )}
        onChange={(event: ChangeEvent<HTMLInputElement>) => commit(event.target.value)}
        onFocus={(event) => {
          setFocused(true);
          if (feedback) setOpen(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          if (feedback) setOpen(false);
          onBlur?.(event);
        }}
        onKeyUp={(event: KeyboardEvent<HTMLInputElement>) => {
          if (!feedback) return;
          setOpen(event.key !== 'Escape');
        }}
      />
      {showClear && value != null &&
        icon(TIMES, 'p-password-clear-icon', 'Clear password', () => {
          commit(null);
          onClear?.();
        })}
      {toggleMask &&
        (unmasked
          ? icon(EYE_SLASH, 'p-password-toggle-mask-icon p-password-mask-icon', 'Hide password', () => setUnmasked(false))
          : icon(EYE, 'p-password-toggle-mask-icon p-password-unmask-icon', 'Show password', () => setUnmasked(true), true))}
      {panel}
    </div>,
  );
}
