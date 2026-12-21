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
  // Angular only: the React BapsProgressBar has no labelLayout yet.
  LabelLayouts: {
    primeng: `<baps-progressbar labelLayout="compact" [value]="40" ariaLabel="Profile completion" />
<baps-progressbar labelLayout="detailed" [value]="40" label="40% uploaded..." ariaLabel="Upload progress" />`,
  },
};
