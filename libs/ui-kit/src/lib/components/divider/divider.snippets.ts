/*
 * Route B: the docs page sets hideCustom, so the Custom tab shows a
 * parity-review note.
 *
 * This component's look is delivered by the PrimeNG preset at runtime; the
 * kit's stylesheet is a delta over it, so raw markup renders wrong while
 * looking plausible. Measured 2026-12-18: the live story DOM, with Angular removed, replayed on a
 * bare page carrying only tokens.css and the whole kit bundle, both brands. What differed:
 *
 * - the host is display:inline live and block from the kit bundle;
 * - vertical and content boxes differ in size (e.g. a 56px vertical
 *   separator renders 1px wide), because PrimeNG's runtime base rules size
 *   them.
 *
 * The React component emits the same class names, so a consuming app that
 * loads the kit's CSS gets both layers.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

const SETUP = `${setupFor('divider', false, '@org/ui-kit-react/styles')}

import { BapsDivider } from '@org/ui-kit-react';`;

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

const SETUP_BUTTONS = `${setupFor('divider', false, '@org/ui-kit-react/styles')}

import { BapsButton, BapsButtonGroup, BapsDivider } from '@org/ui-kit-react';`;

const buttonExamples = (name: string, jsx: string): Pick<SnippetSet, 'react' | 'next'> => ({
  react: `${SETUP_BUTTONS}

export function ${name}() {
  return ${jsx};
}`,
  next: `${SETUP_BUTTONS}

export default function ${name}() {
  return ${jsx};
}`,
});

export const dividerSnippets: Record<string, SnippetSet> = {
  Example: {
    primeng: `<div style="display:flex; flex-direction:column; gap:0.25rem; width:20rem">
  <strong>Diwali Annakut</strong>
  <span>8 November 2026 · 5:30 PM</span>
  <baps-divider />
  <strong>Volunteers</strong>
  <span>36 confirmed, 4 pending</span>
</div>`,
    ...examples(
      'EventSummary',
      `(
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, width: 320 }}>
      <strong>Diwali Annakut</strong>
      <span>8 November 2026 · 5:30 PM</span>
      <BapsDivider />
      <strong>Volunteers</strong>
      <span>36 confirmed, 4 pending</span>
    </div>
  )`,
    ),
  },
  Default: {
    primeng: `<baps-divider align="center">OR</baps-divider>`,
    ...examples(
      'DefaultDivider',
      '<BapsDivider align="center">OR</BapsDivider>',
    ),
  },
  SamparkHeaderSeparator: {
    primeng: `<baps-divider layout="vertical" brand="sampark" />`,
    ...examples(
      'SamparkHeaderSeparator',
      '<BapsDivider layout="vertical" brand="sampark" />',
    ),
  },
  ToolbarSeparator: {
    primeng: `<baps-divider layout="vertical" brand="sampark" />`,
    ...examples(
      'ToolbarSeparator',
      '<BapsDivider layout="vertical" brand="sampark" aria-label="Action separator" />',
    ),
  },
  SamparkHorizontalInColumn: {
    primeng: `<span>Default project creation</span>
<baps-divider brand="sampark" />
<span>Turn this on to auto-create the project.</span>`,
    ...examples(
      'SamparkHorizontalInColumn',
      `(
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <span>Default project creation</span>
      <BapsDivider brand="sampark" />
      <span>Turn this on to auto-create the project.</span>
    </div>
  )`,
    ),
  },
  SingleLine: {
    primeng: `<baps-divider variant="single-line">Today</baps-divider>`,
    ...examples('SingleLineDivider', '<BapsDivider variant="single-line">Today</BapsDivider>'),
  },
  DualLine: {
    primeng: `<baps-divider variant="dual-line">Today</baps-divider>`,
    ...examples('DualLineDivider', '<BapsDivider variant="dual-line">Today</BapsDivider>'),
  },
  BackgroundFill: {
    primeng: `<baps-divider variant="background-fill">Today</baps-divider>`,
    ...examples('BackgroundFillDivider', '<BapsDivider variant="background-fill">Today</BapsDivider>'),
  },
  WithButton: {
    primeng: `<baps-divider variant="single-line">
  <baps-button label="Show earlier sabhas" icon="arrow-down" severity="secondary" [outlined]="true" size="small" />
</baps-divider>`,
    ...buttonExamples(
      'ShowEarlierSabhas',
      `(
    <BapsDivider variant="single-line">
      <BapsButton label="Show earlier sabhas" icon="arrow-down" severity="secondary" outlined size="small" />
    </BapsDivider>
  )`,
    ),
  },
  WithButtonGroup: {
    primeng: `<baps-divider variant="single-line">
  <baps-button-group ariaLabel="Sabha actions">
    <baps-button label="Add sabha" icon="plus" severity="secondary" [outlined]="true" size="small" />
    <baps-button label="Filter" icon="filter" severity="secondary" [outlined]="true" size="small" />
    <baps-button label="Calendar" icon="calendar" severity="secondary" [outlined]="true" size="small" />
  </baps-button-group>
</baps-divider>`,
    ...buttonExamples(
      'SabhaActionsDivider',
      `(
    <BapsDivider variant="single-line">
      <BapsButtonGroup aria-label="Sabha actions">
        <BapsButton label="Add sabha" icon="plus" severity="secondary" outlined size="small" />
        <BapsButton label="Filter" icon="filter" severity="secondary" outlined size="small" />
        <BapsButton label="Calendar" icon="calendar" severity="secondary" outlined size="small" />
      </BapsButtonGroup>
    </BapsDivider>
  )`,
    ),
  },
};
