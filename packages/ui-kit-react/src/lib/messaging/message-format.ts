/* Composer formatting maths, mirrored from the Angular baps-message-composer. */
export type BapsMessageComposerVariant = 'simple' | 'toolbar' | 'formatting';

export type BapsMessageFormat = 'bold' | 'italic' | 'link' | 'bulleted-list' | 'numbered-list';

export interface BapsMessageFormatResult {
  value: string;
  selectionStart: number;
  selectionEnd: number;
}

export const FORMATS: { format: BapsMessageFormat; label: string }[] = [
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

