/*
 * Route B: the docs page sets hideCustom, so the Custom tab shows a
 * parity-review note.
 *
 * This component's look is delivered by the PrimeNG preset at runtime; the
 * kit's stylesheet is a delta over it, so raw markup renders wrong while
 * looking plausible. Measured 2026-12-18: the live story DOM, with Angular removed, replayed on a
 * bare page carrying only tokens.css and the whole kit bundle, both brands. What differed:
 *
 * - the checkbox box radius and the input's 1px border are drawn by the
 *   PrimeNG preset at runtime; from the kit bundle they are 0.
 *
 * The React component emits the same class names, so a consuming app that
 * loads the kit's CSS gets both layers.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

const SETUP = `${setupFor('checkbox', false, '@org/ui-kit-react/styles')}

import { BapsCheckbox } from '@org/ui-kit-react';`;

const examples = (
  name: string,
  jsx: string,
): Pick<SnippetSet, 'react' | 'next'> => ({
  react: `'use client';

${SETUP}

export function ${name}() {
  return ${jsx};
}`,
  next: `'use client';

${SETUP}

export default function ${name}() {
  return ${jsx};
}`,
});

export const checkboxSnippets: Record<string, SnippetSet> = {
  Default: {
    primeng: `<baps-checkbox label="I accept the terms" [(ngModel)]="accepted" />`,
    ...examples(
      'DefaultCheckbox',
      '<BapsCheckbox id="terms" label="I accept the terms" />',
    ),
  },
  Sizes: {
    primeng: `<baps-checkbox label="Small" checkboxSize="small" />
<baps-checkbox label="Large" checkboxSize="large" />`,
    ...examples(
      'CheckboxSizes',
      `<>
      <BapsCheckbox id="small" label="Small" checkboxSize="small" />
      <BapsCheckbox id="large" label="Large" checkboxSize="large" />
    </>`,
    ),
  },
  States: {
    primeng: `<baps-checkbox label="Selected" [binary]="true" [ngModel]="true" />`,
    ...examples(
      'CheckboxStates',
      `<>
      <BapsCheckbox id="available" label="Available" />
      <BapsCheckbox id="selected" label="Selected" defaultChecked />
      <BapsCheckbox id="mixed" label="Partially selected" indeterminate />
      <BapsCheckbox id="readonly" label="Read only" readOnly defaultChecked />
      <BapsCheckbox id="disabled" label="Disabled" disabled />
    </>`,
    ),
  },
  Sampark: {
    primeng: `<baps-checkbox brand="sampark" label="Sampark" [(ngModel)]="selected" />`,
    ...examples(
      'SamparkCheckbox',
      '<BapsCheckbox id="sampark" brand="sampark" label="Sampark" defaultChecked />',
    ),
  },
  SamparkLabelTones: {
    primeng: `<baps-checkbox brand="sampark" labelTone="muted" label="Start date" [(ngModel)]="startDate" />
<baps-checkbox brand="sampark" labelTone="muted" label="Female" [(ngModel)]="female" />
<baps-checkbox brand="sampark" label="Family (locked filter option)" [(ngModel)]="family" [disabled]="true" />`,
  },
};
