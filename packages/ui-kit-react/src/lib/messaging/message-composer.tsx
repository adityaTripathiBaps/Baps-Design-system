import { createElement, useRef, useState, type HTMLAttributes, type KeyboardEvent, type ReactElement } from 'react';

import { BapsButton } from '../button/button.js';
import { FORMATS, bapsApplyMessageFormat, type BapsMessageComposerVariant, type BapsMessageFormat } from './message-format.js';

export type BapsMessageComposerBrand = 'mybky' | 'sampark';

export type BapsMessageComposerProps = Omit<HTMLAttributes<HTMLElement>, 'children' | 'onChange'> & {
  variant?: BapsMessageComposerVariant;
  /** Controlled draft; leave unset to let the composer keep its own. */
  value?: string;
  placeholder?: string;
  sendLabel?: string;
  /** The text area's accessible name. */
  messageLabel?: string;
  disabled?: boolean;
  brand?: BapsMessageComposerBrand;
  onValueChange?: (value: string) => void;
  /** The trimmed text. An uncontrolled field clears itself. */
  onSend?: (text: string) => void;
  onAttach?: () => void;
  onEmoji?: () => void;
  onMention?: () => void;
};

/** BapsButton discriminates its props on a literal brand. */
const buttonBrand = (brand: BapsMessageComposerBrand) => (brand === 'sampark' ? ({ brand: 'sampark' } as const) : ({ brand: 'mybky' } as const));

/** The field under a message thread; same markup and CSS as the Angular baps-message-composer. */
export function BapsMessageComposer({
  variant = 'simple',
  value: valueProp,
  placeholder = 'Send a message',
  sendLabel = 'Send',
  messageLabel = 'Message',
  disabled = false,
  brand = 'mybky',
  onValueChange,
  onSend,
  onAttach,
  onEmoji,
  onMention,
  className,
  ...nativeProps
}: BapsMessageComposerProps): ReactElement {
  const [own, setOwn] = useState('');
  const value = valueProp ?? own;
  const input = useRef<HTMLTextAreaElement>(null);
  const b = buttonBrand(brand);

  const setValue = (next: string) => {
    setOwn(next);
    onValueChange?.(next);
  };
  const submit = () => {
    const text = value.trim();
    if (!text || disabled) return;
    onSend?.(text);
    setValue('');
  };
  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== 'Enter' || event.shiftKey) return;
    event.preventDefault();
    submit();
  };
  const format = (f: BapsMessageFormat) => {
    const el = input.current;
    if (!el) return;
    const result = bapsApplyMessageFormat(el.value, el.selectionStart, el.selectionEnd, f);
    setValue(result.value);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(result.selectionStart, result.selectionEnd);
    });
  };

  return createElement(
    'baps-message-composer',
    { ...nativeProps, className: [`baps-message-composer--${variant}`, brand === 'sampark' && 'baps-sampark', className].filter(Boolean).join(' ') },
    <div className="baps-message-composer__field">
      {variant === 'formatting' && (
        <div className="baps-message-composer__formats" role="group" aria-label="Formatting">
          {FORMATS.map((f) => (
            <BapsButton key={f.format} {...b} variant="ghost" severity="secondary" size="small" icon={f.format} aria-label={f.label} disabled={disabled} onClick={() => format(f.format)} />
          ))}
        </div>
      )}
      <textarea
        ref={input}
        className="baps-message-composer__input"
        rows={2}
        aria-label={messageLabel}
        placeholder={placeholder}
        value={value}
        disabled={disabled}
        onChange={(e) => setValue(e.currentTarget.value)}
        onKeyDown={onKeyDown}
      />
      <div className="baps-message-composer__actions">
        {variant !== 'simple' && (
          <div className="baps-message-composer__tools" role="group" aria-label="Add to message">
            <BapsButton {...b} variant="ghost" severity="secondary" size="small" icon="paperclip" aria-label="Attach a file" disabled={disabled} onClick={onAttach} />
            <BapsButton {...b} variant="ghost" severity="secondary" size="small" icon="smile" aria-label="Add emoji" disabled={disabled} onClick={onEmoji} />
            <BapsButton {...b} variant="ghost" severity="secondary" size="small" icon="mention-square" aria-label="Mention someone" disabled={disabled} onClick={onMention} />
          </div>
        )}
        <BapsButton {...b} className="baps-message-composer__send" size="small" label={sendLabel} icon="send" iconPosition="right" disabled={disabled || !value.trim()} onClick={submit} />
      </div>
    </div>,
  );
}

BapsMessageComposer.displayName = 'BapsMessageComposer';
