'use client';

import {
  Fragment,
  createElement,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type ClipboardEvent,
  type FocusEvent,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactElement,
  type Ref,
} from 'react';

export type BapsInputOtpBrand = 'mybky' | 'sampark';
/** Untitled UI verification code cells: sm 64, md 80, lg 96px. Unset: the 36px BAPS cell. */
export type BapsInputOtpSize = 'sm' | 'md' | 'lg';

type NativeProps = Omit<HTMLAttributes<HTMLElement>, 'defaultValue' | 'onChange' | 'onFocus' | 'onBlur'>;

export type BapsInputOtpProps = NativeProps & {
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string) => void;
  /** Number of cells. Default 6. */
  length?: number;
  /** "-" between the two halves. Default: on for 6 cells; even lengths only. */
  separator?: boolean;
  /** Digits only, with the numeric keypad on mobile. Default true. */
  integerOnly?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  invalid?: boolean;
  /** Id of the first cell, for an external <label htmlFor>. */
  inputId?: string;
  autoFocus?: boolean;
  brand?: BapsInputOtpBrand;
  /** Untitled UI "Verification code" cell size; unset keeps the 36px cell. */
  size?: BapsInputOtpSize;
  onFocus?: (event: FocusEvent<HTMLInputElement>) => void;
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
  ref?: Ref<HTMLElement>;
};

const join = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(' ') || undefined;

/**
 * One-time-code entry, one cell per character. PrimeNG InputOtp's behaviour
 * (advance on type, Backspace and arrows move between cells, paste fills
 * every cell) on its p-inputotp markup, so the kit input skin and
 * `_input-otp.scss` style it in both frameworks.
 */
export function BapsInputOtp({
  value: controlledValue,
  defaultValue = null,
  onValueChange,
  length = 6,
  separator,
  integerOnly = true,
  disabled = false,
  readOnly = false,
  invalid = false,
  inputId,
  autoFocus,
  brand = 'mybky',
  size,
  onFocus,
  onBlur,
  className,
  ref,
  ...nativeProps
}: BapsInputOtpProps): ReactElement {
  const autoId = useId();
  const firstId = inputId ?? autoId;
  const [uncontrolled, setUncontrolled] = useState<string | null>(defaultValue);
  const value = controlledValue !== undefined ? controlledValue : uncontrolled;
  const tokens = (value ?? '').split('').slice(0, length);
  const cells = useRef<Array<HTMLInputElement | null>>([]);
  const showSeparator = length % 2 === 0 && (separator ?? length === 6);

  const commit = (next: string[]) => {
    const joined = next.join('');
    if (controlledValue === undefined) setUncontrolled(joined);
    onValueChange?.(joined);
  };

  const focusCell = (index: number) => {
    const cell = cells.current[index];
    if (!cell) return;
    cell.focus();
    cell.select();
  };

  const fill = (text: string) => {
    const code = text.slice(0, length);
    // PrimeNG: an integer-only field ignores a paste that is not a number.
    if (integerOnly && !/^\d+$/.test(code)) return;
    commit(code.split(''));
    focusCell(Math.min(code.length, length - 1));
  };

  const onInput = (index: number, event: ChangeEvent<HTMLInputElement>) => {
    const text = event.target.value;
    // The first cell accepts the whole code so SMS autofill
    // (autocomplete="one-time-code") lands in one go.
    if (index === 0 && text.length > 1) {
      fill(text);
      return;
    }
    const next = [...tokens];
    while (next.length < index) next.push('');
    next[index] = text;
    commit(next);
    const inputType = (event.nativeEvent as InputEvent).inputType;
    if (inputType === 'deleteContentBackward') focusCell(index - 1);
    else if (inputType === 'insertText' || inputType === 'deleteContentForward') focusCell(index + 1);
  };

  const onKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const target = event.currentTarget;
    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        focusCell(index - 1);
        return;
      case 'ArrowRight':
        event.preventDefault();
        focusCell(index + 1);
        return;
      case 'ArrowUp':
      case 'ArrowDown':
        event.preventDefault();
        return;
      case 'Backspace':
        if (target.value.length === 0) {
          event.preventDefault();
          focusCell(index - 1);
        }
        return;
      default: {
        if (event.key.length !== 1 && event.key !== 'Delete') return;
        const hasSelection = target.selectionStart !== target.selectionEnd;
        const full = tokens.join('').length >= length;
        const valid = integerOnly ? /^[0-9]$/.test(event.key) : true;
        if ((!valid && event.key !== 'Delete') || (full && event.key !== 'Delete' && !hasSelection)) {
          event.preventDefault();
        }
      }
    }
  };

  const onPaste = (event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    if (disabled || readOnly) return;
    const text = event.clipboardData.getData('text');
    if (text.length) fill(text);
  };

  return createElement(
    'baps-input-otp',
    { ...nativeProps, ref, className: join(brand === 'sampark' && 'baps-sampark', size && `baps-input-otp--${size}`, className) },
    <div className="p-component p-inputotp">
      {Array.from({ length }, (_, index) => (
        <Fragment key={index}>
          <input
            ref={(node) => {
              cells.current[index] = node;
            }}
            type="text"
            id={index === 0 ? firstId : undefined}
            className={join('p-inputotp-input p-component p-inputtext', invalid && 'p-invalid')}
            value={tokens[index] ?? ''}
            maxLength={index === 0 ? length : 1}
            inputMode={integerOnly ? 'numeric' : 'text'}
            autoComplete={index === 0 ? 'one-time-code' : 'off'}
            autoFocus={index === 0 ? autoFocus : undefined}
            aria-label={`Digit ${index + 1} of ${length}`}
            aria-invalid={invalid || undefined}
            disabled={disabled}
            readOnly={readOnly}
            onChange={(event) => onInput(index, event)}
            onKeyDown={(event) => onKeyDown(index, event)}
            onPaste={onPaste}
            onFocus={(event) => {
              event.currentTarget.select();
              onFocus?.(event);
            }}
            onBlur={onBlur}
          />
          {showSeparator && index + 1 === length / 2 && (
            <span className="baps-input-otp__separator" aria-hidden="true">
              -
            </span>
          )}
        </Fragment>
      ))}
    </div>,
  );
}
