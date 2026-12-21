'use client';

import { createElement, useEffect, useRef, useState, type ReactElement } from 'react';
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
  /** Figma's two bars: the full row, or the compact one with dropdowns. */
  toolbar?: 'default' | 'compact';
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

const Toolbar = ({ compact, disabled, onAttach }: { compact: boolean; disabled: boolean; onAttach?: (() => void) | undefined }) => (
  <>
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
  return <EditorField key={props.toolbar ?? 'default'} {...props} />;
}
BapsEditor.displayName = 'BapsEditor';

function EditorField({
  value,
  defaultValue = null,
  onChange,
  placeholder = '',
  toolbar = 'default',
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
  // Latest props for Quill's listeners, which are bound once.
  const latest = useRef({ onChange, onFocus, onBlur, onInit, value, defaultValue, disabled, ariaLabel, ariaLabelledBy, invalid });
  latest.current = { onChange, onFocus, onBlur, onInit, value, defaultValue, disabled, ariaLabel, ariaLabelledBy, invalid };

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

  return createElement(
    'baps-editor',
    {
      className: ['baps-editor', brand === 'sampark' && 'baps-sampark', invalid && 'baps-editor--invalid', disabled && 'baps-editor--disabled', className]
        .filter(Boolean)
        .join(' '),
    },
    <div className="p-editor">
      <div ref={toolbarRef} className="p-editor-toolbar">
        <Toolbar compact={toolbar === 'compact'} disabled={disabled} onAttach={onAttach} />
      </div>
      <div ref={contentRef} className="p-editor-content" />
    </div>,
    maxLength ? (
      <span className="baps-editor__count" aria-live="polite">
        {length} / {maxLength}
      </span>
    ) : null,
  );
}
