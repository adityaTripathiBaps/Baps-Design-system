'use client';

import {
  createElement,
  type ChangeEvent,
  type CSSProperties,
  type HTMLAttributes,
  type MouseEvent,
  type ReactElement,
  useState,
} from 'react';

import { BapsIcon } from '../icon/icon.js';

export type BapsInputNumberBrand = 'mybky' | 'sampark';
export type BapsInputNumberSize = 'small' | 'large';
export type BapsInputNumberMode = 'decimal' | 'currency';
export type BapsInputNumberButtonLayout = 'stacked' | 'horizontal' | 'vertical';

type BapsInputNumberNativeProps = Omit<
  HTMLAttributes<HTMLElement>,
  'defaultValue' | 'onInput' | 'onBlur'
>;

type InputNumberEvent =
  | ChangeEvent<HTMLInputElement>
  | MouseEvent<HTMLButtonElement>
  | MouseEvent<SVGSVGElement>;

export type BapsInputNumberProps = BapsInputNumberNativeProps & {
  value?: number | null;
  showButtons?: boolean;
  /**
   * Where the spinner buttons sit, as Angular's baps-input-number:
   * `horizontal` [-][field][+] (the default), `stacked` both on the right,
   * `vertical` [+] over the field over [-].
   */
  buttonLayout?: BapsInputNumberButtonLayout;
  /** Added or taken away by the spinner buttons. Default 1. */
  step?: number;
  min?: number;
  max?: number;
  maxLength?: number;
  minFractionDigits?: number;
  maxFractionDigits?: number;
  /** BCP 47 locale for separators and currency; default the user's. */
  locale?: string;
  /** ISO 4217 code, required with `mode="currency"`. */
  currency?: string;
  currencyDisplay?: 'symbol' | 'code' | 'name';
  prefix?: string;
  suffix?: string;
  inputStyleClass?: string;
  /** Inline style for the input; its `width` sizes the field in the vertical layout. */
  inputStyle?: CSSProperties;
  styleClass?: string;
  useGrouping?: boolean;
  mode?: BapsInputNumberMode;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  invalid?: boolean;
  /** Fills the width of its container. */
  fluid?: boolean;
  variant?: 'outlined' | 'filled';
  /** A clear icon inside the field while it has a value. */
  showClear?: boolean;
  onClear?: () => void;
  size?: BapsInputNumberSize;
  inputId?: string;
  name?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  brand?: BapsInputNumberBrand;
  onInput?: (detail: {
    originalEvent: InputNumberEvent;
    value: number | null;
    formattedValue: string;
  }) => void;
};

const joinClassNames = (
  ...names: Array<string | false | null | undefined>
): string => names.filter(Boolean).join(' ');

function normaliseValue(
  value: number | null,
  min: number | undefined,
  max: number | undefined,
  maxFractionDigits: number | undefined,
): number | null {
  if (value == null || Number.isNaN(value)) return null;

  let next = value;
  if (min != null) next = Math.max(min, next);
  if (max != null) next = Math.min(max, next);
  if (maxFractionDigits != null) {
    const factor = 10 ** maxFractionDigits;
    next = Math.round((next + Number.EPSILON) * factor) / factor;
  }
  return next;
}

/** The format props as resolved inside the component, where each may still be undefined. */
type FormatOptions = { [K in keyof FormatProps]: FormatProps[K] | undefined };
type FormatProps = Pick<
  BapsInputNumberProps,
  | 'locale'
  | 'mode'
  | 'currency'
  | 'currencyDisplay'
  | 'useGrouping'
  | 'minFractionDigits'
  | 'maxFractionDigits'
  | 'prefix'
  | 'suffix'
>;

/** PrimeNG InputNumber's formatter: Intl.NumberFormat, then prefix and suffix. */
function numberFormat(o: FormatOptions): Intl.NumberFormat {
  return new Intl.NumberFormat(o.locale, {
    style: o.mode === 'currency' && o.currency ? 'currency' : 'decimal',
    ...(o.mode === 'currency' && o.currency
      ? { currency: o.currency, currencyDisplay: o.currencyDisplay ?? 'symbol' }
      : {}),
    useGrouping: o.useGrouping ?? true,
    ...(o.minFractionDigits == null
      ? {}
      : { minimumFractionDigits: o.minFractionDigits }),
    ...(o.maxFractionDigits == null
      ? {}
      : {
          maximumFractionDigits: Math.max(
            o.maxFractionDigits,
            o.minFractionDigits ?? 0,
          ),
        }),
  });
}

export function formatInputNumber(
  value: number | null,
  o: FormatOptions,
): string {
  if (value == null) return '';
  return `${o.prefix ?? ''}${numberFormat(o).format(value)}${o.suffix ?? ''}`;
}

const escapeRegExp = (text: string) =>
  text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Reads typed text back to a number in the same locale: drops the prefix,
 * suffix, currency and group separators, and maps the locale's decimal
 * separator to '.'. Empty or unreadable text is null.
 */
export function parseInputNumber(text: string, o: FormatOptions): number | null {
  const parts = numberFormat(o).formatToParts(-12345.6);
  const decimal = parts.find((p) => p.type === 'decimal')?.value ?? '.';
  let rest = text;
  for (const affix of [o.prefix, o.suffix]) {
    if (affix) rest = rest.split(affix).join('');
  }
  for (const p of parts) {
    if (p.type === 'group' || p.type === 'currency' || p.type === 'literal') {
      rest = rest.replace(new RegExp(escapeRegExp(p.value), 'g'), '');
    }
  }
  rest = rest
    .replace(new RegExp(escapeRegExp(decimal), 'g'), '.')
    .replace(/[^0-9.-]/g, '');
  if (rest === '' || rest === '-' || rest === '.') return null;
  const numeric = Number(rest);
  return Number.isNaN(numeric) ? null : numeric;
}

/** PrimeNG's TimesIcon, the clear glyph. */
const TIMES =
  'M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z';

/**
 * Same markup and BAPS skin as Angular's baps-input-number: the PrimeNG
 * p-inputnumber field with the kit's spinner buttons beside it (horizontal
 * by default), or stacked, or vertical. Locale, currency, prefix and suffix
 * format the text; typing keeps what was typed until the field loses focus.
 */
export function BapsInputNumber({
  value: controlledValue,
  showButtons = true,
  buttonLayout = 'horizontal',
  step = 1,
  min,
  max,
  maxLength,
  minFractionDigits,
  maxFractionDigits,
  locale,
  currency,
  currencyDisplay,
  prefix,
  suffix,
  inputStyleClass,
  inputStyle,
  styleClass,
  useGrouping = true,
  mode = 'decimal',
  placeholder,
  disabled = false,
  readOnly = false,
  invalid = false,
  fluid = false,
  variant = 'outlined',
  showClear = false,
  onClear,
  size,
  inputId,
  name,
  ariaLabel,
  ariaLabelledBy,
  brand = 'mybky',
  onInput,
  className,
  ...nativeProps
}: BapsInputNumberProps): ReactElement {
  const fmt: FormatOptions = {
    locale,
    mode,
    currency,
    currencyDisplay,
    useGrouping,
    minFractionDigits,
    maxFractionDigits,
    prefix,
    suffix,
  };
  const [internalValue, setInternalValue] = useState<number | null>(null);
  // What the user is typing, shown verbatim until blur so "1." or "1,5"
  // survive a re-render. Dropped whenever the number was clamped.
  const [draft, setDraft] = useState<string | null>(null);
  const currentValue = normaliseValue(
    controlledValue === undefined ? internalValue : controlledValue,
    min,
    max,
    maxFractionDigits,
  );
  const formattedValue = formatInputNumber(currentValue, fmt);

  const commit = (
    nextValue: number | null,
    originalEvent: InputNumberEvent,
  ): number | null => {
    const next = normaliseValue(nextValue, min, max, maxFractionDigits);
    if (controlledValue === undefined) setInternalValue(next);
    onInput?.({
      originalEvent,
      value: next,
      formattedValue: formatInputNumber(next, fmt),
    });
    return next;
  };

  const stepBy = (direction: 1 | -1, event: MouseEvent<HTMLButtonElement>) => {
    setDraft(null);
    commit((currentValue ?? 0) + direction * step, event);
  };

  const atMaximum = currentValue != null && max != null && currentValue >= max;
  const atMinimum = currentValue != null && min != null && currentValue <= min;
  const inert = disabled || readOnly;

  const button = (direction: 1 | -1, side: boolean) => (
    <button
      type="button"
      className={joinClassNames(
        'baps-input-number__button',
        side && 'baps-input-number__button--side',
        direction === 1
          ? 'baps-input-number__button--increment'
          : 'baps-input-number__button--decrement',
      )}
      aria-label={direction === 1 ? 'Increase value' : 'Decrease value'}
      disabled={inert || (direction === 1 ? atMaximum : atMinimum)}
      onClick={(event) => stepBy(direction, event)}
    >
      <BapsIcon name={direction === 1 ? 'plus' : 'minus'} size="xs" />
    </button>
  );

  const side = showButtons && buttonLayout !== 'stacked';
  // Horizontal: [-] field [+]. Vertical: [+] over field over [-].
  const before: 1 | -1 = buttonLayout === 'vertical' ? 1 : -1;
  const filled = currentValue != null || (draft ?? '') !== '';

  return createElement(
    'baps-input-number',
    {
      ...nativeProps,
      className: joinClassNames(brand === 'sampark' && 'baps-sampark', className),
      'data-mode': mode,
    },
    <span
      className={joinClassNames(
        'baps-input-number__control',
        side && buttonLayout === 'horizontal' && 'baps-input-number__control--horizontal',
        side && buttonLayout === 'vertical' && 'baps-input-number__control--vertical',
        fluid && 'baps-input-number__control--fluid',
      )}
      style={
        inputStyle?.width != null
          ? ({ '--baps-input-number-field-width': String(inputStyle.width) } as CSSProperties)
          : undefined
      }
    >
      {side && button(before, true)}
      <span
        className={joinClassNames(
          'p-inputnumber p-component p-inputwrapper',
          filled && 'p-inputwrapper-filled',
          fluid && 'p-inputnumber-fluid',
          invalid && 'p-invalid',
          styleClass,
        )}
      >
        <input
          type="text"
          inputMode={mode === 'currency' || (maxFractionDigits ?? 0) > 0 ? 'decimal' : 'numeric'}
          role="spinbutton"
          id={inputId}
          name={name}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={currentValue ?? undefined}
          aria-invalid={invalid || undefined}
          value={draft ?? formattedValue}
          maxLength={maxLength}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readOnly}
          style={inputStyle}
          className={joinClassNames(
            'p-inputtext p-component p-inputnumber-input',
            filled && 'p-filled',
            size === 'small' && 'p-inputtext-sm',
            size === 'large' && 'p-inputtext-lg',
            invalid && 'p-invalid',
            variant === 'filled' && 'p-variant-filled',
            fluid && 'p-inputtext-fluid',
            inputStyleClass,
          )}
          onChange={(event) => {
            const text = event.currentTarget.value;
            const parsed = parseInputNumber(text, fmt);
            const next = commit(parsed, event);
            setDraft(next === parsed ? text : null);
          }}
          onBlur={() => setDraft(null)}
        />
        {showClear && currentValue != null && !inert ? (
          <svg
            className="p-inputnumber-clear-icon p-icon"
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            aria-hidden="true"
            onClick={(event) => {
              setDraft(null);
              commit(null, event);
              onClear?.();
            }}
          >
            <path d={TIMES} fill="currentColor" />
          </svg>
        ) : null}
      </span>

      {showButtons && buttonLayout === 'stacked' && (
        <span className="baps-input-number__buttons">
          {button(1, false)}
          {button(-1, false)}
        </span>
      )}
      {side && button(before === 1 ? -1 : 1, true)}
    </span>,
  );
}

BapsInputNumber.displayName = 'BapsInputNumber';
