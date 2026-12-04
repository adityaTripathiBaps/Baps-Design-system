'use client';

import {
  createElement,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type FocusEvent,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
  type SyntheticEvent,
} from 'react';

export type BapsInputMaskBrand = 'mybky' | 'sampark';

export interface BapsInputMaskRef {
  focus(): void;
  clear(): void;
  input: HTMLInputElement | null;
}

export type BapsInputMaskProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'value' | 'defaultValue' | 'onChange'
> & {
  /** `9` digit, `a` letter, `*` letter or digit, other characters literal; text after `?` is optional. */
  mask: string;
  value?: string | null;
  /** The masked text, or the raw characters with `unmask`. */
  onValueChange?: (value: string | null, event: SyntheticEvent) => void;
  /** Every required slot is filled. */
  onComplete?: () => void;
  onClear?: () => void;
  /** Placeholder for each unfilled slot. */
  slotChar?: string;
  /** Clear an incomplete value on blur. */
  autoClear?: boolean;
  unmask?: boolean;
  keepBuffer?: boolean;
  /** Regex class for `a`. */
  characterPattern?: string;
  showClear?: boolean;
  clearIcon?: ReactNode;
  invalid?: boolean;
  pSize?: 'small' | 'large';
  variant?: 'outlined' | 'filled';
  fluid?: boolean;
  brand?: BapsInputMaskBrand;
  /** Class on the baps-input-mask host. */
  hostClassName?: string;
  ref?: Ref<BapsInputMaskRef>;
};

/** PrimeNG InputMask's engine (primeng-inputmask.mjs), on a plain input element. */
function createEngine(mask: string, slotChar: string, characterPattern: string) {
  const defs: Record<string, string> = { '9': '[0-9]', a: characterPattern, '*': `${characterPattern}|[0-9]` };
  const tests: (RegExp | null)[] = [];
  let partialPosition = mask.length;
  let len = mask.length;
  let firstNonMaskPos: number | null = null;
  let lastRequiredNonMaskPos = 0;
  const chars = mask.split('');
  chars.forEach((c, i) => {
    if (c === '?') {
      len--;
      partialPosition = i;
    } else if (defs[c]) {
      tests.push(new RegExp(defs[c]));
      if (firstNonMaskPos === null) firstNonMaskPos = tests.length - 1;
      if (i < partialPosition) lastRequiredNonMaskPos = tests.length - 1;
    } else tests.push(null);
  });
  const placeholder = (i: number) => (i < slotChar.length ? slotChar.charAt(i) : slotChar.charAt(0));
  const buffer: string[] = [];
  chars.forEach((c, i) => {
    if (c !== '?') buffer.push(defs[c] ? placeholder(i) : c);
  });
  return { tests, partialPosition, len, firstNonMaskPos: firstNonMaskPos ?? 0, lastRequiredNonMaskPos, placeholder, buffer, defaultBuffer: buffer.join('') };
}

/**
 * A text field that takes input in a fixed format (phone, date, serial), with
 * PrimeNG InputMask's behaviour and the kit input skin; same markup and
 * stylesheets as baps-input-mask.
 */
export function BapsInputMask({
  mask,
  value,
  onValueChange,
  onComplete,
  onClear,
  slotChar = '_',
  autoClear = true,
  unmask = false,
  keepBuffer = false,
  characterPattern = '[A-Za-z]',
  showClear = false,
  clearIcon,
  invalid = false,
  pSize,
  variant,
  fluid = false,
  brand = 'mybky',
  hostClassName,
  className,
  readOnly,
  disabled,
  onFocus,
  onBlur,
  onKeyDown,
  ref,
  ...inputProps
}: BapsInputMaskProps): ReactElement {
  const input = useRef<HTMLInputElement>(null);
  const e = useMemo(() => createEngine(mask, slotChar, characterPattern), [mask, slotChar, characterPattern]);
  const state = useRef({ focusText: '', oldVal: '', caretTimer: 0 as ReturnType<typeof setTimeout> | 0 });
  const model = useRef<string | null | undefined>(value);
  const [filled, setFilled] = useState(value != null && value !== '');
  const el = () => input.current!;
  const { tests, len, placeholder, buffer } = e;

  const caret = (first?: number, last?: number) => {
    const i = input.current;
    if (!i || !i.offsetParent || i !== i.ownerDocument.activeElement) return undefined;
    if (typeof first === 'number') {
      i.setSelectionRange(first, typeof last === 'number' ? last : first);
      return undefined;
    }
    return { begin: i.selectionStart ?? 0, end: i.selectionEnd ?? 0 };
  };
  const seekNext = (pos: number) => {
    while (++pos < len && !tests[pos]);
    return pos;
  };
  const seekPrev = (pos: number) => {
    while (--pos >= 0 && !tests[pos]);
    return pos;
  };
  const writeBuffer = () => {
    if (input.current) input.current.value = buffer.join('');
  };
  const clearBuffer = (start: number, end: number) => {
    if (keepBuffer) return;
    for (let i = start; i < end && i < len; i++) if (tests[i]) buffer[i] = placeholder(i);
  };
  const isCompleted = () => {
    for (let i = e.firstNonMaskPos; i <= e.lastRequiredNonMaskPos; i++) if (tests[i] && buffer[i] === placeholder(i)) return false;
    return true;
  };
  const shiftL = (begin: number, end: number) => {
    if (begin < 0) return;
    for (let i = begin, j = seekNext(end); i < len; i++) {
      if (tests[i]) {
        const next = buffer[j] ?? '';
        if (j < len && tests[i]!.test(next)) {
          buffer[i] = next;
          buffer[j] = placeholder(j);
        } else break;
        j = seekNext(j);
      }
    }
    writeBuffer();
    caret(Math.max(e.firstNonMaskPos, begin));
  };
  const shiftR = (pos: number) => {
    for (let i = pos, c = placeholder(pos); i < len; i++) {
      if (tests[i]) {
        const j = seekNext(i);
        const t = buffer[i] ?? '';
        buffer[i] = c;
        if (j < len && tests[j]!.test(t)) c = t;
        else break;
      }
    }
  };
  const checkVal = (allow = false) => {
    const test = el().value;
    let lastMatch = -1;
    let i: number;
    let pos: number;
    for (i = 0, pos = 0; i < len; i++) {
      if (tests[i]) {
        buffer[i] = placeholder(i);
        while (pos++ < test.length) {
          const c = test.charAt(pos - 1);
          if (tests[i]!.test(c)) {
            if (!keepBuffer) buffer[i] = c;
            lastMatch = i;
            break;
          }
        }
        if (pos > test.length) {
          clearBuffer(i + 1, len);
          break;
        }
      } else {
        if (buffer[i] === test.charAt(pos)) pos++;
        if (i < e.partialPosition) lastMatch = i;
      }
    }
    if (allow) writeBuffer();
    else if (lastMatch + 1 < e.partialPosition) {
      if (autoClear || buffer.join('') === e.defaultBuffer) {
        if (el().value) el().value = '';
        clearBuffer(0, len);
      } else writeBuffer();
    } else {
      writeBuffer();
      el().value = el().value.substring(0, lastMatch + 1);
    }
    return e.partialPosition ? i : e.firstNonMaskPos;
  };
  const unmasked = () => buffer.filter((c, i) => tests[i] && c !== placeholder(i)).join('');
  const updateModel = (event: SyntheticEvent) => {
    const next = unmask ? unmasked() : el().value;
    model.current = next;
    setFilled(next !== '');
    onValueChange?.(next, event);
  };

  // writeControlValue: an outside value is written through the mask.
  useEffect(() => {
    if (!input.current || value === model.current) return;
    model.current = value;
    setFilled(value != null && value !== '');
    input.current.value = value ?? '';
    checkVal();
    state.current.focusText = input.current.value;
  }, [value, e]);
  useEffect(() => {
    if (!input.current) return;
    input.current.value = model.current ?? '';
    checkVal();
    state.current.focusText = input.current.value;
  }, [e]);
  useEffect(() => () => clearTimeout(state.current.caretTimer || undefined), []);

  const clear = () => {
    if (input.current) input.current.value = '';
    clearBuffer(0, len);
    model.current = null;
    setFilled(false);
    onValueChange?.(null, { target: input.current } as unknown as SyntheticEvent);
    onClear?.();
  };
  useImperativeHandle(ref, () => ({ focus: () => input.current?.focus(), clear, input: input.current }), [e]);

  const handleFocus = (event: FocusEvent<HTMLInputElement>) => {
    onFocus?.(event);
    if (readOnly) return;
    clearTimeout(state.current.caretTimer || undefined);
    state.current.focusText = el().value;
    const pos = keepBuffer ? el().value.length : checkVal();
    state.current.caretTimer = setTimeout(() => {
      if (input.current !== input.current?.ownerDocument.activeElement) return;
      writeBuffer();
      if (pos === mask.replace('?', '').length) caret(0, pos);
      else caret(pos);
    }, 10);
  };
  const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
    if (!keepBuffer) checkVal();
    onBlur?.(event);
    const current = unmask ? unmasked() : el().value;
    if (model.current !== state.current.focusText || model.current !== current) updateModel(event);
  };
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event);
    if (readOnly) return;
    state.current.oldVal = el().value;
    const k = event.key;
    if (k === 'Backspace' || k === 'Delete') {
      const pos = caret() ?? { begin: 0, end: 0 };
      let { begin, end } = pos;
      if (end - begin === 0) {
        begin = k !== 'Delete' ? seekPrev(begin) : (end = seekNext(begin - 1));
        end = k === 'Delete' ? seekNext(end) : end;
      }
      clearBuffer(begin, end);
      shiftL(begin, keepBuffer ? end - 2 : end - 1);
      updateModel(event);
      event.preventDefault();
    } else if (k === 'Enter') {
      handleBlur(event as unknown as FocusEvent<HTMLInputElement>);
      updateModel(event);
    } else if (k === 'Escape') {
      el().value = state.current.focusText;
      caret(0, checkVal());
      updateModel(event);
      event.preventDefault();
    }
  };
  const handleKeyPress = (event: KeyboardEvent<HTMLInputElement>) => {
    if (readOnly) return;
    const k = event.charCode || event.keyCode;
    const pos = caret() ?? { begin: 0, end: 0 };
    let completed = false;
    if (event.ctrlKey || event.altKey || event.metaKey || k < 32 || (k > 34 && k < 41)) return;
    if (k && k !== 13) {
      if (pos.end - pos.begin !== 0) {
        clearBuffer(pos.begin, pos.end);
        shiftL(pos.begin, pos.end - 1);
      }
      const p = seekNext(pos.begin - 1);
      if (p < len) {
        const c = String.fromCharCode(k);
        if (tests[p]!.test(c)) {
          shiftR(p);
          buffer[p] = c;
          writeBuffer();
          caret(seekNext(p));
          if (pos.begin <= e.lastRequiredNonMaskPos) completed = isCompleted();
        }
      }
      event.preventDefault();
    }
    updateModel(event);
    if (completed) onComplete?.();
  };
  // Paste, autofill, IME: re-read the field through the mask.
  const handleInput = (event: SyntheticEvent<HTMLInputElement>) => {
    if (readOnly) return;
    setTimeout(() => {
      if (!input.current) return;
      caret(checkVal(true));
      updateModel(event);
      if (isCompleted()) onComplete?.();
    }, 0);
  };

  const sampark = brand === 'sampark' ? 'baps-sampark' : undefined;
  return createElement(
    'baps-input-mask',
    { className: [sampark, hostClassName].filter(Boolean).join(' ') || undefined },
    <span className={['p-inputmask p-component p-inputwrapper', variant === 'filled' && 'p-variant-filled'].filter(Boolean).join(' ')}>
      <input
        type="text"
        {...inputProps}
        ref={input}
        readOnly={readOnly}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        className={[
          'p-component p-inputtext',
          pSize && `p-inputtext-${pSize === 'small' ? 'sm' : 'lg'}`,
          variant === 'filled' && 'p-variant-filled',
          invalid && 'p-invalid',
          fluid && 'p-inputtext-fluid',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        onKeyPress={handleKeyPress}
        onInput={handleInput}
      />
      {showClear && filled && !disabled && (
        <span className="p-inputmask-clear-icon" onClick={clear} aria-hidden="true">
          {clearIcon ?? (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path
                d="M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z"
                fill="currentColor"
              />
            </svg>
          )}
        </span>
      )}
    </span>,
  );
}
