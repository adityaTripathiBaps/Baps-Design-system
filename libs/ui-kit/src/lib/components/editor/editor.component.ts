import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  Output,
  ViewEncapsulation,
  forwardRef,
  inject,
} from '@angular/core';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Editor } from 'primeng/editor';
import type { EditorInitEvent, EditorTextChangeEvent } from 'primeng/types/editor';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';

/** The part of the Quill 2 API the bubble menu uses. */
interface BapsQuill {
  container: HTMLElement;
  getSelection(): BapsQuillRange | null;
  getBounds(index: number, length?: number): { left: number; top: number; width: number } | null;
  getFormat(index?: number, length?: number): Record<string, unknown>;
  format(name: string, value: unknown, source?: string): unknown;
  getModule(name: string): unknown;
  on(event: string, handler: (name: string, ...args: unknown[]) => void): unknown;
}
interface BapsQuillRange {
  index: number;
  length: number;
}

/** One bubble-menu button: a Quill format, and for align its value. */
export interface BapsEditorBubbleButton {
  label: string;
  format: 'bold' | 'italic' | 'underline' | 'align' | 'link';
  value?: string;
  /** Lucide path data, 24px grid. */
  icon: string;
}

/** Untitled UI's bubble menu: bold, italic, underline, align, link. */
export const BAPS_EDITOR_BUBBLE_BUTTONS: readonly BapsEditorBubbleButton[] = [
  { label: 'Bold', format: 'bold', icon: 'M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8' },
  { label: 'Italic', format: 'italic', icon: 'M19 4h-9M14 20H5M15 4 9 20' },
  { label: 'Underline', format: 'underline', icon: 'M6 4v6a6 6 0 0 0 12 0V4M4 20h16' },
  { label: 'Align left', format: 'align', value: '', icon: 'M15 12H3M17 18H3M21 6H3' },
  { label: 'Align centre', format: 'align', value: 'center', icon: 'M17 12H7M19 18H5M21 6H3' },
  { label: 'Align right', format: 'align', value: 'right', icon: 'M21 12H9M21 18H7M21 6H3' },
  {
    label: 'Link',
    format: 'link',
    icon: 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71',
  },
];

/** Whether a bubble button reads as on for the selection's formats. */
export function bubbleButtonOn(button: BapsEditorBubbleButton, formats: Record<string, unknown>): boolean {
  if (button.format === 'align') return (formats['align'] ?? '') === button.value;
  return !!formats[button.format];
}

/** "275 characters left", or how far past the limit. Not enforced. */
export function editorLimitHint(limit: number, length: number): string {
  const left = limit - length;
  if (left >= 0) return `${left} ${left === 1 ? 'character' : 'characters'} left`;
  return `${-left} ${left === -1 ? 'character' : 'characters'} over the limit`;
}

/**
 * baps-editor: a rich-text field with a formatting toolbar, wrapping PrimeNG
 * Editor (Quill 2).
 *
 * Figma "🟢 Component Library" Web Input Text Area with the Richtext Bar
 * (585:4268, bar 585:5287). One bordered field holds three parts, top to
 * bottom: the text, an optional "n / max" count, and the toolbar.
 *   - toolbar="default": B I U S | size colour | left centre right |
 *     bullets numbers | attach
 *   - toolbar="compact": B I U | size colour | align list | attach, where
 *     align is a dropdown and list is one bulleted-list toggle (Quill has no
 *     icon dropdown for lists).
 * A disabled editor hides the toolbar, as Figma's disabled state does.
 *
 * Requires the optional peer `quill` (^2.0.3). PrimeNG loads it lazily, so
 * apps that never render a baps-editor do not need it installed.
 *
 * The attach button has no Quill format behind it. It emits `attach`, and the
 * app decides what attaching means.
 *
 * ## Usage
 *   <label id="notes-label">Notes</label>
 *   <baps-editor ariaLabelledBy="notes-label" [(ngModel)]="html" [maxLength]="200" (attach)="pickFile()" />
 *
 * The editable area is a contenteditable <div>, which a <label for> cannot
 * name, so it is named with ariaLabelledBy or ariaLabel instead.
 *
 * Untitled UI "Text editors", all opt-in (unset keeps the Figma field above):
 *   - size sm / md: Untitled text and toolbar sizes;
 *   - toolbar="advanced": the default bar plus font, link and image;
 *   - floatingToolbar: the bar as a card above the text;
 *   - bubbleMenu: bold, italic, underline, align and link beside a selection;
 *   - characterLimit: "n characters left", turning to the error colour past
 *     the limit. It is a hint: typing past it is allowed.
 */
@Component({
  selector: 'baps-editor',
  imports: [Editor, FormsModule],
  template: `
    <p-editor
      [(ngModel)]="value"
      [placeholder]="placeholder ?? ''"
      [readonly]="disabled"
      (onTextChange)="onText($event)"
      (onBlur)="onTouched()"
      (onInit)="onInit($event)"
    >
      <ng-template #header>
        @if (toolbar === 'advanced') {
          <span class="ql-formats">
            <select class="ql-font" aria-label="Font"></select>
          </span>
        }
        @if (toolbar === 'compact') {
          <span class="ql-formats">
            <button type="button" class="ql-bold" aria-label="Bold"></button>
            <button type="button" class="ql-italic" aria-label="Italic"></button>
            <button type="button" class="ql-underline" aria-label="Underline"></button>
          </span>
          <span class="ql-formats">
            <select class="ql-size" aria-label="Font size"></select>
            <select class="ql-color" aria-label="Font colour"></select>
          </span>
          <span class="ql-formats">
            <select class="ql-align" aria-label="Alignment"></select>
            <!-- Quill has no icon picker for lists, so a select would draw an
                 empty label. Compact keeps one bulleted-list toggle instead. -->
            <button type="button" class="ql-list" value="bullet" aria-label="Bulleted list"></button>
          </span>
        } @else {
          <span class="ql-formats">
            <button type="button" class="ql-bold" aria-label="Bold"></button>
            <button type="button" class="ql-italic" aria-label="Italic"></button>
            <button type="button" class="ql-underline" aria-label="Underline"></button>
            <button type="button" class="ql-strike" aria-label="Strikethrough"></button>
          </span>
          <span class="ql-formats">
            <select class="ql-size" aria-label="Font size"></select>
            <select class="ql-color" aria-label="Font colour"></select>
          </span>
          <span class="ql-formats">
            <button type="button" class="ql-align" value="" aria-label="Align left"></button>
            <button type="button" class="ql-align" value="center" aria-label="Align centre"></button>
            <button type="button" class="ql-align" value="right" aria-label="Align right"></button>
          </span>
          <span class="ql-formats">
            <button type="button" class="ql-list" value="bullet" aria-label="Bulleted list"></button>
            <button type="button" class="ql-list" value="ordered" aria-label="Numbered list"></button>
          </span>
        }
        @if (toolbar === 'advanced') {
          <span class="ql-formats">
            <button type="button" class="ql-link" aria-label="Link"></button>
            <button type="button" class="ql-image" aria-label="Insert image"></button>
          </span>
        }
        <span class="ql-formats">
          <button
            type="button"
            class="baps-editor__attach"
            aria-label="Attach file"
            [disabled]="disabled"
            (click)="attach.emit()"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <path d="M21 11.5 12.5 20a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4L15.5 7.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </span>
      </ng-template>
    </p-editor>
    @if (maxLength) {
      <span class="baps-editor__count" aria-live="polite">{{ length }} / {{ maxLength }}</span>
    }
    @if (characterLimit) {
      <span
        class="baps-editor__hint"
        [class.baps-editor__hint--over]="length > characterLimit"
        aria-live="polite"
      >{{ limitHint }}</span>
    }
    @if (bubble) {
      <!-- A pointer shortcut for the toolbar, which keyboard and screen-reader
           users already have: Tab inside Quill types a tab, so the menu could
           never be reached by keyboard anyway. Hidden from the a11y tree. -->
      <div
        class="baps-editor__bubble"
        aria-hidden="true"
        [style.left.px]="bubble.left"
        [style.top.px]="bubble.top"
        (mousedown)="$event.preventDefault()"
      >
        @for (button of bubbleButtons; track button.label) {
          <button
            type="button"
            tabindex="-1"
            class="baps-editor__bubble-button"
            [class.baps-editor__bubble-button--on]="isOn(button)"
            [attr.title]="button.label"
            (click)="applyBubble(button)"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
              <path [attr.d]="button.icon" />
            </svg>
          </button>
          @if (button.label === 'Underline' || button.label === 'Align right') {
            <span class="baps-editor__bubble-rule"></span>
          }
        }
      </div>
    }
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/editor/_editor.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => BapsEditor),
      multi: true,
    },
  ],
  host: {
    class: 'baps-editor',
    '[class.baps-sampark]': "brand === 'sampark'",
    '[class.baps-editor--invalid]': 'invalid',
    '[class.baps-editor--disabled]': 'disabled',
    '[class.baps-editor--sm]': "size === 'sm'",
    '[class.baps-editor--md]': "size === 'md'",
    '[class.baps-editor--floating]': 'floatingToolbar',
    '[class.baps-editor--overlay]': "bubbleMenu || toolbar === 'advanced'",
  },
})
export class BapsEditor implements ControlValueAccessor {
  @Input() placeholder?: string;
  /** Figma's two bars: the full row, or the compact one with dropdowns. */
  @Input() toolbar: 'default' | 'compact' | 'advanced' = 'default';
  /**
   * Untitled UI sizes: sm 14px text and 32px toolbar buttons, md 16px text
   * and 36px buttons. Deliberately unset by default: unset keeps the Figma
   * field geometry this component shipped with.
   */
  @Input() size?: 'sm' | 'md';
  /** The toolbar as a card above the text (Untitled "Floating toolbar"). */
  @Input() floatingToolbar = false;
  /** Bold, italic, underline, align and link beside selected text. */
  @Input() bubbleMenu = false;
  /** Shows "n characters left" under the text. A hint, not enforced. */
  @Input() characterLimit?: number;
  /** Shows the "n / max" count. Counts characters of text, not of HTML. */
  @Input() maxLength?: number;
  /** Id of the visible label that names the editable area. */
  @Input() ariaLabelledBy?: string;
  /** Accessible name when there is no visible label. */
  @Input() ariaLabel?: string;
  @Input() invalid = false;
  @Input() disabled = false;
  @Input() brand: BapsBrand = injectBapsBrand();
  /** The attach button was pressed. */
  @Output() attach = new EventEmitter<void>();

  value: string | null = null;
  length = 0;
  readonly bubbleButtons = BAPS_EDITOR_BUBBLE_BUTTONS;
  /** Where the bubble menu sits, in px from the host; null when hidden. */
  bubble: { left: number; top: number } | null = null;
  private formats: Record<string, unknown> = {};
  private quill?: BapsQuill;
  private readonly cdr = inject(ChangeDetectorRef);

  get limitHint(): string {
    return editorLimitHint(this.characterLimit ?? 0, this.length);
  }

  isOn(button: BapsEditorBubbleButton): boolean {
    return bubbleButtonOn(button, this.formats);
  }

  applyBubble(button: BapsEditorBubbleButton): void {
    const quill = this.quill;
    if (!quill?.getSelection()) return;
    if (button.format === 'link') {
      if (this.formats['link']) quill.format('link', false, 'user');
      else {
        // Snow's own link handler opens its link field for the selection.
        const toolbar = quill.getModule('toolbar') as { handlers?: Record<string, (value: unknown) => void> };
        toolbar.handlers?.['link']?.call(toolbar, true);
      }
    } else if (button.format === 'align') {
      quill.format('align', button.value || false, 'user');
    } else {
      quill.format(button.format, !this.formats[button.format], 'user');
    }
    this.syncBubble(quill.getSelection());
  }

  /** Shows the bubble over a non-empty selection, hides it otherwise. */
  syncBubble(range: BapsQuillRange | null): void {
    const quill = this.quill;
    const bounds = quill && range?.length && !this.disabled ? quill.getBounds(range.index, range.length) : null;
    if (quill && range && bounds) {
      this.bubble = {
        left: quill.container.offsetLeft + bounds.left + bounds.width / 2,
        top: quill.container.offsetTop + bounds.top,
      };
      this.formats = quill.getFormat(range.index, range.length);
    } else {
      this.bubble = null;
    }
    this.cdr.markForCheck();
  }

  private onModelChange: (value: string | null) => void = () => {
    /* set by registerOnChange */
  };
  onTouched: () => void = () => {
    /* set by registerOnTouched */
  };

  onInit(event: EditorInitEvent): void {
    const root: HTMLElement = event.editor.root;
    if (this.bubbleMenu) {
      const quill = event.editor as BapsQuill;
      this.quill = quill;
      quill.on('editor-change', (name, range) =>
        this.syncBubble(name === 'selection-change' ? (range as BapsQuillRange | null) : quill.getSelection()),
      );
    }
    root.setAttribute('role', 'textbox');
    root.setAttribute('aria-multiline', 'true');
    if (this.ariaLabelledBy) root.setAttribute('aria-labelledby', this.ariaLabelledBy);
    if (this.ariaLabel) root.setAttribute('aria-label', this.ariaLabel);
    if (this.invalid) root.setAttribute('aria-invalid', 'true');
    // Quill swaps each <select> for a span picker and copies the select's
    // aria-label onto the role-less span, leaving the role="button" label
    // that a user actually focuses nameless. Move the name to that button.
    const toolbar: HTMLElement | undefined = event.editor.getModule('toolbar')?.container;
    toolbar?.querySelectorAll<HTMLElement>('.ql-picker[aria-label]').forEach((picker) => {
      const label = picker.querySelector('.ql-picker-label');
      if (!label) return;
      label.setAttribute('aria-label', picker.getAttribute('aria-label') ?? '');
      picker.removeAttribute('aria-label');
    });
    this.length = Math.max(0, event.editor.getLength() - 1);
  }

  onText(event: EditorTextChangeEvent): void {
    this.length = (event.textValue ?? '').replace(/\n$/, '').length;
    this.onModelChange(event.htmlValue);
  }

  writeValue(value: string | null): void {
    this.value = value ?? null;
  }
  registerOnChange(fn: (value: string | null) => void): void {
    this.onModelChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }
}
