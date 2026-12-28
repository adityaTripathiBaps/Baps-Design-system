import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, ViewEncapsulation } from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsButton } from '../button/button.component';

/** simple: text and Send. toolbar: adds attach, emoji, mention. formatting: adds bold, italic, link and lists above the field. */
export type BapsMessageComposerVariant = 'simple' | 'toolbar' | 'formatting';

export type BapsMessageFormat = 'bold' | 'italic' | 'link' | 'bulleted-list' | 'numbered-list';

export interface BapsMessageFormatResult {
  value: string;
  selectionStart: number;
  selectionEnd: number;
}

const FORMATS: { format: BapsMessageFormat; label: string }[] = [
  { format: 'bold', label: 'Bold' },
  { format: 'italic', label: 'Italic' },
  { format: 'link', label: 'Link' },
  { format: 'bulleted-list', label: 'Bulleted list' },
  { format: 'numbered-list', label: 'Numbered list' },
];

/**
 * Applies Markdown formatting to the selected text, the way the toolbar does.
 * Wraps the selection (**bold**, _italic_, [text](url)) or prefixes each
 * selected line (- item, 1. item). Pure, for the spec and the React port.
 */
export function bapsApplyMessageFormat(value: string, start: number, end: number, format: BapsMessageFormat): BapsMessageFormatResult {
  const selected = value.slice(start, end);
  const before = value.slice(0, start);
  const after = value.slice(end);
  if (format === 'bulleted-list' || format === 'numbered-list') {
    const lineStart = before.lastIndexOf('\n') + 1;
    const lines = value.slice(lineStart, end).split('\n');
    const prefixed = lines.map((line, i) => (format === 'bulleted-list' ? '- ' : `${i + 1}. `) + line).join('\n');
    const next = value.slice(0, lineStart) + prefixed + after;
    return { value: next, selectionStart: lineStart, selectionEnd: lineStart + prefixed.length };
  }
  const [open, close] = format === 'bold' ? ['**', '**'] : format === 'italic' ? ['_', '_'] : ['[', '](https://)'];
  return {
    value: before + open + selected + close + after,
    selectionStart: start + open.length,
    selectionEnd: start + open.length + selected.length,
  };
}

/**
 * baps-message-composer — the field under a message thread.
 *
 * Untitled UI "Message input" geometry: one framed field (1px ring, 8px
 * radius, xs shadow, focus ring on the frame), the text area 12px 14px at
 * 16px text, two to six rows; the action row 8px 12px with 32px icon
 * buttons and a small primary Send. `formatting` adds a row of format
 * buttons above the text, separated by a hairline.
 *
 *   <baps-message-composer variant="toolbar" [(value)]="draft" (send)="post($event)" (attach)="pick()" />
 *
 * Enter sends, Shift + Enter starts a new line. Send is disabled while the
 * text is blank and the field clears after sending. The text area is a
 * native textarea inside the frame: the frame, not the field, carries the
 * border, because it also holds the buttons.
 */
@Component({
  selector: 'baps-message-composer',
  imports: [BapsButton],
  template: `
    <div class="baps-message-composer__field">
      @if (variant === 'formatting') {
        <div class="baps-message-composer__formats" role="group" aria-label="Formatting">
          @for (f of formats; track f.format) {
            <baps-button [icon]="f.format" [text]="true" severity="secondary" size="small" [ariaLabel]="f.label" [brand]="brand" [disabled]="disabled" (click)="format(f.format, input)" />
          }
        </div>
      }
      <textarea
        #input
        class="baps-message-composer__input"
        rows="2"
        [attr.aria-label]="ariaLabel"
        [placeholder]="placeholder"
        [value]="value"
        [disabled]="disabled"
        (input)="setValue(input.value)"
        (keydown.enter)="onEnter($event)"
      ></textarea>
      <div class="baps-message-composer__actions">
        @if (variant !== 'simple') {
          <div class="baps-message-composer__tools" role="group" aria-label="Add to message">
            <baps-button icon="paperclip" [text]="true" severity="secondary" size="small" ariaLabel="Attach a file" [brand]="brand" [disabled]="disabled" (click)="attach.emit()" />
            <baps-button icon="smile" [text]="true" severity="secondary" size="small" ariaLabel="Add emoji" [brand]="brand" [disabled]="disabled" (click)="emoji.emit()" />
            <baps-button icon="mention-square" [text]="true" severity="secondary" size="small" ariaLabel="Mention someone" [brand]="brand" [disabled]="disabled" (click)="mention.emit()" />
          </div>
        }
        <baps-button class="baps-message-composer__send" [label]="sendLabel" icon="send" iconPos="right" size="small" [brand]="brand" [disabled]="disabled || !value.trim()" (click)="submit()" />
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/messaging/_message-composer.scss'],
  host: {
    '[class]': "'baps-message-composer--' + variant",
    '[class.baps-sampark]': "brand === 'sampark'",
  },
})
export class BapsMessageComposer {
  @Input() variant: BapsMessageComposerVariant = 'simple';
  @Input() value = '';
  @Input() placeholder = 'Send a message';
  @Input() sendLabel = 'Send';
  /** The text area's accessible name. */
  @Input() ariaLabel = 'Message';
  @Input() disabled = false;
  /** Visual skin. Defaults to the app's provided brand, else mybky. */
  @Input() brand: BapsBrand = injectBapsBrand();

  @Output() valueChange = new EventEmitter<string>();
  /** The trimmed text. The field clears itself. */
  @Output() send = new EventEmitter<string>();
  @Output() attach = new EventEmitter<void>();
  @Output() emoji = new EventEmitter<void>();
  @Output() mention = new EventEmitter<void>();

  readonly formats = FORMATS;

  setValue(value: string): void {
    this.value = value;
    this.valueChange.emit(value);
  }

  onEnter(event: Event): void {
    if ((event as KeyboardEvent).shiftKey) return;
    event.preventDefault();
    this.submit();
  }

  submit(): void {
    const text = this.value.trim();
    if (!text || this.disabled) return;
    this.send.emit(text);
    this.setValue('');
  }

  format(format: BapsMessageFormat, input: HTMLTextAreaElement): void {
    const result = bapsApplyMessageFormat(input.value, input.selectionStart, input.selectionEnd, format);
    input.value = result.value;
    this.setValue(result.value);
    input.focus();
    input.setSelectionRange(result.selectionStart, result.selectionEnd);
  }
}
