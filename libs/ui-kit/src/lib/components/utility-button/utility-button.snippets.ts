/**
 * Framework snippets for the Utility button docs page (utility button and
 * close button).
 *
 *   color="tertiary"  -> baps-utility-button--tertiary   secondary | tertiary
 *   size="xs"         -> baps-utility-button--xs         xs | sm
 *   theme="dark"      -> baps-close-button--dark         light | dark
 *   size="lg"         -> baps-close-button--lg           xs | sm | md | lg
 *
 * No Custom tab: the tooltip is behaviour. The React port renders the same
 * host classes.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP_U = `${setupFor('utility-button', false, '@org/ui-kit-react/styles')}

import { BapsUtilityButton } from '@org/ui-kit-react';`;

const SETUP_C = `${setupFor('utility-button', false, '@org/ui-kit-react/styles')}

import { BapsCloseButton } from '@org/ui-kit-react';`;

const examples = (name: string, jsx: string): Pick<SnippetSet, 'react' | 'next'> => ({
  react: `${SETUP_U}

export function ${name}() {
  return (
${jsx}
  );
}`,
  next: `'use client';

${SETUP_U}

export default function ${name}() {
  return (
${jsx}
  );
}`,
});

const closeExamples = (name: string, jsx: string): Pick<SnippetSet, 'react' | 'next'> => ({
  react: `${SETUP_C}

export function ${name}() {
  return (
${jsx}
  );
}`,
  next: `'use client';

${SETUP_C}

export default function ${name}() {
  return (
${jsx}
  );
}`,
});

export const utilityButtonSnippets: Record<string, SnippetSet> = {
  Playground: {
    primeng: `<baps-utility-button icon="copy" tooltip="Copy receipt number" (click)="copy()" />`,
    ...examples('CopyButton', `    <BapsUtilityButton icon="copy" tooltip="Copy receipt number" onClick={() => navigator.clipboard.writeText('BAPS-2026-04417')} />`),
  },
  Example: {
    primeng: `<strong>Receipt BAPS-2026-04417</strong>
<span>₹ 5,100 to Annadan Seva, 12 April 2026</span>
<baps-utility-button icon="copy" tooltip="Copy receipt number" color="tertiary" />
<baps-utility-button icon="download" tooltip="Download receipt" color="tertiary" />
<baps-utility-button icon="share" tooltip="Share receipt" color="tertiary" />`,
    ...examples(
      'ReceiptActions',
      `    <>
      <strong>Receipt BAPS-2026-04417</strong>
      <span>₹ 5,100 to Annadan Seva, 12 April 2026</span>
      <BapsUtilityButton icon="copy" tooltip="Copy receipt number" color="tertiary" />
      <BapsUtilityButton icon="download" tooltip="Download receipt" color="tertiary" />
      <BapsUtilityButton icon="share" tooltip="Share receipt" color="tertiary" />
    </>`,
    ),
  },
  Default: {
    primeng: `<baps-utility-button icon="copy" tooltip="Copy receipt number" />`,
    ...examples('DefaultUtilityButton', `    <BapsUtilityButton icon="copy" tooltip="Copy receipt number" />`),
  },
  Secondary: {
    primeng: `<baps-utility-button icon="copy" tooltip="Copy" />
<baps-utility-button icon="edit" tooltip="Edit" />
<baps-utility-button icon="download" tooltip="Download" />
<baps-utility-button icon="trash" tooltip="Delete" />`,
    ...examples(
      'SecondaryActions',
      `    <>
      <BapsUtilityButton icon="copy" tooltip="Copy" />
      <BapsUtilityButton icon="edit" tooltip="Edit" />
      <BapsUtilityButton icon="download" tooltip="Download" />
      <BapsUtilityButton icon="trash" tooltip="Delete" />
    </>`,
    ),
  },
  Tertiary: {
    primeng: `<baps-utility-button icon="copy" tooltip="Copy" color="tertiary" />
<baps-utility-button icon="edit" tooltip="Edit" color="tertiary" />
<baps-utility-button icon="download" tooltip="Download" color="tertiary" />
<baps-utility-button icon="trash" tooltip="Delete" color="tertiary" />`,
    ...examples(
      'TertiaryActions',
      `    <>
      <BapsUtilityButton icon="copy" tooltip="Copy" color="tertiary" />
      <BapsUtilityButton icon="edit" tooltip="Edit" color="tertiary" />
      <BapsUtilityButton icon="download" tooltip="Download" color="tertiary" />
      <BapsUtilityButton icon="trash" tooltip="Delete" color="tertiary" />
    </>`,
    ),
  },
  Sizes: {
    primeng: `<baps-utility-button icon="edit" tooltip="Edit seva" size="xs" />
<baps-utility-button icon="edit" tooltip="Edit seva" size="sm" />
<baps-utility-button icon="edit" tooltip="Edit seva" size="xs" color="tertiary" />
<baps-utility-button icon="edit" tooltip="Edit seva" size="sm" color="tertiary" />`,
    ...examples(
      'UtilityButtonSizes',
      `    <>
      <BapsUtilityButton icon="edit" tooltip="Edit seva" size="xs" />
      <BapsUtilityButton icon="edit" tooltip="Edit seva" size="sm" />
      <BapsUtilityButton icon="edit" tooltip="Edit seva" size="xs" color="tertiary" />
      <BapsUtilityButton icon="edit" tooltip="Edit seva" size="sm" color="tertiary" />
    </>`,
    ),
  },
  Disabled: {
    primeng: `<baps-utility-button icon="download" tooltip="Download receipt" [disabled]="true" />
<baps-utility-button icon="download" tooltip="Download receipt" color="tertiary" [disabled]="true" />`,
    ...examples(
      'DisabledUtilityButtons',
      `    <>
      <BapsUtilityButton icon="download" tooltip="Download receipt" disabled />
      <BapsUtilityButton icon="download" tooltip="Download receipt" color="tertiary" disabled />
    </>`,
    ),
  },
  AsLink: {
    primeng: `<baps-utility-button icon="download" tooltip="Download sabha notes" href="/files/sabha-notes.pdf" />`,
    ...examples('DownloadLink', `    <BapsUtilityButton icon="download" tooltip="Download sabha notes" href="/files/sabha-notes.pdf" />`),
  },
  CloseLight: {
    primeng: `<baps-close-button (click)="closeDialog()" />`,
    ...closeExamples('CloseDialogButton', `    <BapsCloseButton onClick={() => window.history.back()} />`),
  },
  CloseDark: {
    primeng: `<div style="display:inline-flex; padding:var(--space-4); background:var(--color-accent-slate-800)">
  <baps-close-button theme="dark" label="Close video" />
</div>`,
    ...closeExamples(
      'CloseVideoButton',
      `    <div style={{ display: 'inline-flex', padding: 'var(--space-4)', background: 'var(--color-accent-slate-800)' }}>
      <BapsCloseButton theme="dark" label="Close video" />
    </div>`,
    ),
  },
  CloseSizes: {
    primeng: `<baps-close-button size="xs" />
<baps-close-button size="sm" />
<baps-close-button size="md" />
<baps-close-button size="lg" />`,
    ...closeExamples(
      'CloseButtonSizes',
      `    <>
      <BapsCloseButton size="xs" />
      <BapsCloseButton size="sm" />
      <BapsCloseButton size="md" />
      <BapsCloseButton size="lg" />
    </>`,
    ),
  },
};
