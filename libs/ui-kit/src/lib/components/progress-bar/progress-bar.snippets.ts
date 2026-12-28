/*
 * Route B: the docs page sets hideCustom, so the Custom tab shows a
 * parity-review note.
 *
 * This component's look is delivered by the PrimeNG preset at runtime; the
 * kit's stylesheet is a delta over it, so raw markup renders wrong while
 * looking plausible. Measured 2026-12-18: the live story DOM, with Angular removed, replayed on a
 * bare page carrying only tokens.css and the whole kit bundle, both brands. What differed:
 *
 * - p-progressbar is display:block live and inline from the kit bundle;
 * - the 8px track collapses to 0px, so the bar does not show at all.
 * PrimeNG's runtime base stylesheet draws the track.
 *
 * The React component emits the same class names, so a consuming app that
 * loads the kit's CSS gets both layers.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

const SETUP = `${setupFor('progress-bar', false, '@org/ui-kit-react/styles')}

import { BapsProgressBar } from '@org/ui-kit-react';`;

const examples = (
  name: string,
  jsx: string,
): Pick<SnippetSet, 'react' | 'next'> => ({
  react: `${SETUP}

export function ${name}() {
  return ${jsx};
}`,
  next: `${SETUP}

export default function ${name}() {
  return ${jsx};
}`,
});

export const progressBarSnippets: Record<string, SnippetSet> = {
  Example: {
    primeng: `<div style="display:flex; flex-direction:column; gap:0.5rem; width:24rem;">
  <div style="display:flex; justify-content:space-between;">
    <span>Uploading photos</span>
    <span>{{ uploaded }} of {{ total }}</span>
  </div>
  <baps-progressbar [value]="(uploaded / total) * 100" ariaLabel="Photo upload" />
</div>`,
    ...examples(
      'PhotoUploadProgress',
      `(
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '24rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span>Uploading photos</span>
        <span>3 of 8</span>
      </div>
      <BapsProgressBar value={38} aria-label="Photo upload" />
    </div>
  )`,
    ),
  },
  Default: {
    primeng: `<baps-progressbar [value]="64" ariaLabel="Upload progress" />`,
    ...examples(
      'DefaultProgressBar',
      '<BapsProgressBar value={64} showValue aria-label="Upload progress" />',
    ),
  },
  SeveritiesMyBKY: {
    primeng: `<baps-progressbar [value]="72" severity="success" ariaLabel="Upload progress" />`,
    ...examples(
      'MyBkyProgressSeverities',
      `<>
      <BapsProgressBar value={72} severity="success" aria-label="Success progress" />
      <BapsProgressBar value={56} severity="info" aria-label="Information progress" />
      <BapsProgressBar value={40} severity="warning" aria-label="Warning progress" />
      <BapsProgressBar value={24} severity="error" aria-label="Error progress" />
    </>`,
    ),
  },
  Severities: {
    primeng: `<baps-progressbar brand="sampark" [value]="72" severity="success" ariaLabel="Upload progress" />`,
    ...examples(
      'SamparkProgressSeverities',
      `<>
      <BapsProgressBar brand="sampark" value={72} severity="success" aria-label="Success progress" />
      <BapsProgressBar brand="sampark" value={56} severity="info" aria-label="Information progress" />
      <BapsProgressBar brand="sampark" value={40} severity="warning" aria-label="Warning progress" />
      <BapsProgressBar brand="sampark" value={24} severity="error" aria-label="Error progress" />
    </>`,
    ),
  },
  TableCellProgress: {
    primeng: `<baps-progressbar [value]="82" [showValue]="false" ariaLabel="Upload progress" />`,
    ...examples(
      'TableCellProgress',
      '<BapsProgressBar value={82} aria-label="82 percent complete" />',
    ),
  },
  LabelLayouts: {
    primeng: `<baps-progressbar labelLayout="compact" [value]="40" ariaLabel="Profile completion" />
<baps-progressbar labelLayout="detailed" [value]="40" label="40% uploaded..." ariaLabel="Upload progress" />`,
    ...examples(
      'ProgressLabelLayouts',
      `<>
      <BapsProgressBar labelLayout="compact" value={40} aria-label="Profile completion" />
      <BapsProgressBar labelLayout="detailed" value={40} label="40% uploaded..." aria-label="Upload progress" />
    </>`,
    ),
  },
  FloatingLabels: {
    primeng: `<baps-progressbar labelLayout="top-floating" [value]="40" ariaLabel="Diwali registrations" />
<baps-progressbar labelLayout="bottom-floating" [value]="40" ariaLabel="Diwali registrations" />`,
    ...examples(
      'FloatingProgressLabels',
      `<>
      <BapsProgressBar labelLayout="top-floating" value={40} aria-label="Diwali registrations" />
      <BapsProgressBar labelLayout="bottom-floating" value={40} aria-label="Diwali registrations" />
    </>`,
    ),
  },
};
