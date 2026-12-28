'use client';

import { Fragment, createElement, useEffect, useRef, useState, type ReactElement } from 'react';
import type QuillType from 'quill';

export interface BapsEditorChange {
  /** Quill's semantic HTML, or null when the editor is empty. */
  htmlValue: string | null;
  /** The plain text, trimmed. */
  textValue: string;
}

type AccessibleName =
  | { ariaLabel: string; ariaLabelledBy?: string }
  | { ariaLabel?: undefined; ariaLabelledBy: string };

export type BapsEditorProps = AccessibleName & {
  /** HTML. Controlled with `onChange`, or seed `defaultValue`. */
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (html: string | null, event: BapsEditorChange) => void;
  placeholder?: string;
  /** Figma's two bars, or Untitled's advanced bar (default plus font, link, image). */
  toolbar?: 'default' | 'compact' | 'advanced';
  /** Untitled sizes: sm 14px text, 32px buttons; md 16px, 36px. Unset keeps the Figma field. */
  size?: 'sm' | 'md';
  /** The toolbar as a card above the text (Untitled "Floating toolbar"). */
  floatingToolbar?: boolean;
  /** Bold, italic, underline, align and link beside selected text. */
  bubbleMenu?: boolean;
  /** Shows "n characters left" under the text. A hint, not enforced. */
  characterLimit?: number;
  /** Shows the "n / max" count. Counts characters of text, not of HTML. */
  maxLength?: number;
  invalid?: boolean;
  /** Read-only, and the toolbar is hidden, as in Figma's disabled state. */
  disabled?: boolean;
  /** The attach button was pressed; the app decides what attaching means. */
  onAttach?: () => void;
  onFocus?: () => void;
  onBlur?: () => void;
  /** The Quill instance, once loaded, for anything the props do not cover. */
  onInit?: (quill: QuillType) => void;
  className?: string;
  brand?: 'mybky' | 'sampark';
};

const EMPTY = '<p><br></p>';

/** One bubble-menu button: a Quill format, and for align its value. */
export interface BapsEditorBubbleButton {
  label: string;
  format: 'bold' | 'italic' | 'underline' | 'align' | 'link';
  value?: string;
  /** Lucide path data, 24px grid. */
  icon: string;
}

/** Untitled UI's bubble menu: bold, italic, underline, align, link. Same list as Angular. */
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

const Toolbar = ({
  compact,
  advanced,
  disabled,
  onAttach,
}: {
  compact: boolean;
  advanced: boolean;
  disabled: boolean;
  onAttach?: (() => void) | undefined;
}) => (
  <>
    {advanced && (
      <span className="ql-formats">
        <select className="ql-font" aria-label="Font" />
      </span>
    )}
    {compact ? (
      <>
        <span className="ql-formats">
          <button type="button" className="ql-bold" aria-label="Bold" />
          <button type="button" className="ql-italic" aria-label="Italic" />
          <button type="button" className="ql-underline" aria-label="Underline" />
        </span>
        <span className="ql-formats">
          <select className="ql-size" aria-label="Font size" />
          <select className="ql-color" aria-label="Font colour" />
        </span>
        <span className="ql-formats">
          <select className="ql-align" aria-label="Alignment" />
          {/* Quill has no icon picker for lists; compact keeps one bulleted-list toggle. */}
          <button type="button" className="ql-list" value="bullet" aria-label="Bulleted list" />
        </span>
      </>
    ) : (
      <>
        <span className="ql-formats">
          <button type="button" className="ql-bold" aria-label="Bold" />
          <button type="button" className="ql-italic" aria-label="Italic" />
          <button type="button" className="ql-underline" aria-label="Underline" />
          <button type="button" className="ql-strike" aria-label="Strikethrough" />
        </span>
        <span className="ql-formats">
          <select className="ql-size" aria-label="Font size" />
          <select className="ql-color" aria-label="Font colour" />
        </span>
        <span className="ql-formats">
          <button type="button" className="ql-align" value="" aria-label="Align left" />
          <button type="button" className="ql-align" value="center" aria-label="Align centre" />
          <button type="button" className="ql-align" value="right" aria-label="Align right" />
        </span>
        <span className="ql-formats">
          <button type="button" className="ql-list" value="bullet" aria-label="Bulleted list" />
          <button type="button" className="ql-list" value="ordered" aria-label="Numbered list" />
        </span>
      </>
    )}
    {advanced && (
      <span className="ql-formats">
        <button type="button" className="ql-link" aria-label="Link" />
        <button type="button" className="ql-image" aria-label="Insert image" />
      </span>
    )}
    <span className="ql-formats">
      <button type="button" className="baps-editor__attach" aria-label="Attach file" disabled={disabled} onClick={onAttach}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path
            d="M21 11.5 12.5 20a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4L15.5 7.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </span>
  </>
);

/**
 * PrimeNG Editor's markup and behaviour on Quill 2, styled by editor.css:
 * Figma's rich-text text area with the text, an optional "n / max" count and
 * the formatting bar. Quill is an optional peer (`quill` ^2.0.3), loaded
 * lazily on the client, as PrimeNG does.
 *
 * The editable area is a contenteditable div, which a <label for> cannot
 * name: pass `ariaLabelledBy` or `ariaLabel`.
 */
export function BapsEditor(props: BapsEditorProps): ReactElement {
  // Quill rewrites the toolbar's DOM (pickers for selects, icons in buttons),
  // so a toolbar change means a fresh editor rather than a React patch.
  // bubbleMenu binds a Quill listener at mount, so it remounts too.
  return <EditorField key={`${props.toolbar ?? 'default'}${props.bubbleMenu ? '-bubble' : ''}`} {...props} />;
}
BapsEditor.displayName = 'BapsEditor';

function EditorField({
  value,
  defaultValue = null,
  onChange,
  placeholder = '',
  toolbar = 'default',
  size,
  floatingToolbar = false,
  bubbleMenu = false,
  characterLimit,
  maxLength,
  ariaLabel,
  ariaLabelledBy,
  invalid = false,
  disabled = false,
  onAttach,
  onFocus,
  onBlur,
  onInit,
  className,
  brand = 'mybky',
}: BapsEditorProps): ReactElement {
  const toolbarRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const quillRef = useRef<QuillType | null>(null);
  const [length, setLength] = useState(0);
  const [bubble, setBubble] = useState<{ left: number; top: number; formats: Record<string, unknown> } | null>(null);
  // Latest props for Quill's listeners, which are bound once.
  const latest = useRef({ onChange, onFocus, onBlur, onInit, value, defaultValue, disabled, ariaLabel, ariaLabelledBy, invalid, bubbleMenu });
  latest.current = { onChange, onFocus, onBlur, onInit, value, defaultValue, disabled, ariaLabel, ariaLabelledBy, invalid, bubbleMenu };

  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    import('quill')
      .then(({ default: Quill }) => {
        const toolbarEl = toolbarRef.current;
        const contentEl = contentRef.current;
        if (cancelled || !toolbarEl || !contentEl) return;
        const quill = new Quill(contentEl, { modules: { toolbar: toolbarEl }, placeholder, readOnly: latest.current.disabled, theme: 'snow' });
        quillRef.current = quill;
        const initial = latest.current.value ?? latest.current.defaultValue;
        if (initial) quill.setContents(quill.clipboard.convert({ html: initial }));

        const root = quill.root;
        root.setAttribute('role', 'textbox');
        root.setAttribute('aria-multiline', 'true');
        const { ariaLabel: label, ariaLabelledBy: labelledBy, invalid: bad } = latest.current;
        if (labelledBy) root.setAttribute('aria-labelledby', labelledBy);
        if (label) root.setAttribute('aria-label', label);
        if (bad) root.setAttribute('aria-invalid', 'true');
        // Quill swaps each <select> for a span picker and copies the select's
        // aria-label onto the role-less span; name the focusable label instead.
        toolbarEl.querySelectorAll<HTMLElement>('.ql-picker[aria-label]').forEach((picker) => {
          const pickerLabel = picker.querySelector('.ql-picker-label');
          if (!pickerLabel) return;
          pickerLabel.setAttribute('aria-label', picker.getAttribute('aria-label') ?? '');
          picker.removeAttribute('aria-label');
        });
        setLength(Math.max(0, quill.getLength() - 1));

        quill.on('text-change', (_delta, _old, source) => {
          setLength(quill.getText().trim().length);
          if (source !== 'user') return;
          const html = quill.getSemanticHTML();
          const htmlValue = html === EMPTY ? null : html;
          latest.current.onChange?.(htmlValue, { htmlValue, textValue: quill.getText().trim() });
        });
        type Range = { index: number; length: number } | null;
        const syncBubble = (range: Range) => {
          const bounds = range?.length && !latest.current.disabled ? quill.getBounds(range.index, range.length) : null;
          setBubble(
            range && bounds
              ? {
                  left: quill.container.offsetLeft + bounds.left + bounds.width / 2,
                  top: quill.container.offsetTop + bounds.top,
                  formats: quill.getFormat(range.index, range.length),
                }
              : null,
          );
        };
        if (latest.current.bubbleMenu) {
          quill.on('editor-change', (name: string, range: unknown) =>
            syncBubble(name === 'selection-change' ? (range as Range) : quill.getSelection()),
          );
        }
        const focus = () => latest.current.onFocus?.();
        const blur = () => latest.current.onBlur?.();
        root.addEventListener('focus', focus);
        root.addEventListener('blur', blur);
        cleanup = () => {
          root.removeEventListener('focus', focus);
          root.removeEventListener('blur', blur);
        };
        latest.current.onInit?.(quill);
      })
      .catch((error: Error) => console.error(error.message));
    return () => {
      cancelled = true;
      cleanup?.();
      quillRef.current = null;
    };
    // Mount once; the placeholder is read once, as PrimeNG does.
  }, []);

  // Controlled value: push outside changes into Quill, as PrimeNG's writeValue does.
  useEffect(() => {
    const quill = quillRef.current;
    if (!quill || value === undefined) return;
    const current = quill.getSemanticHTML();
    if ((value ?? null) === (current === EMPTY ? null : current)) return;
    if (value) quill.setContents(quill.clipboard.convert({ html: value }));
    else quill.setText('');
  }, [value]);

  useEffect(() => {
    quillRef.current?.enable(!disabled);
  }, [disabled]);

  useEffect(() => {
    const root = quillRef.current?.root;
    if (!root) return;
    if (invalid) root.setAttribute('aria-invalid', 'true');
    else root.removeAttribute('aria-invalid');
  }, [invalid]);

  const applyBubble = (button: BapsEditorBubbleButton) => {
    const quill = quillRef.current;
    if (!quill?.getSelection() || !bubble) return;
    if (button.format === 'link') {
      if (bubble.formats['link']) quill.format('link', false, 'user');
      else {
        // Snow's own link handler opens its link field for the selection.
        const toolbarModule = quill.getModule('toolbar') as { handlers?: Record<string, (value: unknown) => void> };
        toolbarModule.handlers?.['link']?.call(toolbarModule, true);
      }
    } else if (button.format === 'align') quill.format('align', button.value || false, 'user');
    else quill.format(button.format, !bubble.formats[button.format], 'user');
    const range = quill.getSelection();
    if (range) setBubble({ ...bubble, formats: quill.getFormat(range.index, range.length) });
  };

  return createElement(
    'baps-editor',
    {
      className: ['baps-editor', brand === 'sampark' && 'baps-sampark', invalid && 'baps-editor--invalid', disabled && 'baps-editor--disabled', size && `baps-editor--${size}`, floatingToolbar && 'baps-editor--floating', (bubbleMenu || toolbar === 'advanced') && 'baps-editor--overlay', className]
        .filter(Boolean)
        .join(' '),
    },
    <div className="p-editor">
      <div ref={toolbarRef} className="p-editor-toolbar">
        <Toolbar compact={toolbar === 'compact'} advanced={toolbar === 'advanced'} disabled={disabled} onAttach={onAttach} />
      </div>
      <div ref={contentRef} className="p-editor-content" />
    </div>,
    maxLength ? (
      <span className="baps-editor__count" aria-live="polite">
        {length} / {maxLength}
      </span>
    ) : null,
    characterLimit ? (
      <span className={length > characterLimit ? 'baps-editor__hint baps-editor__hint--over' : 'baps-editor__hint'} aria-live="polite">
        {editorLimitHint(characterLimit, length)}
      </span>
    ) : null,
    bubble ? (
      // A pointer shortcut for the toolbar, which keyboard and screen-reader users
      // already have (Tab inside Quill types a tab), so it is hidden from the a11y tree.
      <div
        className="baps-editor__bubble"
        aria-hidden="true"
        style={{ left: bubble.left, top: bubble.top }}
        onMouseDown={(e) => e.preventDefault()}
      >
        {BAPS_EDITOR_BUBBLE_BUTTONS.map((button) => (
          <Fragment key={button.label}>
            <button
              type="button"
              tabIndex={-1}
              className={bubbleButtonOn(button, bubble.formats) ? 'baps-editor__bubble-button baps-editor__bubble-button--on' : 'baps-editor__bubble-button'}
              title={button.label}
              onClick={() => applyBubble(button)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d={button.icon} />
              </svg>
            </button>
            {(button.label === 'Underline' || button.label === 'Align right') && <span className="baps-editor__bubble-rule" />}
          </Fragment>
        ))}
      </div>
    ) : null,
  );
}
