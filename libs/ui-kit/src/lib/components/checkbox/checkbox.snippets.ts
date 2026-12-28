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
  // The page's opening example: the availability step of a sign-up form.
  Example: {
    primeng: `<fieldset style="border: 0; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.75rem; align-items: flex-start">
  <legend style="padding: 0; margin-bottom: 0.75rem">Which days can you help?</legend>
  <baps-checkbox label="Friday, 6:00 PM to 9:00 PM" [(ngModel)]="friday" />
  <baps-checkbox label="Saturday, all day" [(ngModel)]="saturday" />
  <baps-checkbox label="Sunday, all day" [(ngModel)]="sunday" />
</fieldset>`,
    ...examples(
      'VolunteerAvailability',
      `(
    <fieldset style={{ border: 0, padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'flex-start' }}>
      <legend style={{ padding: 0, marginBottom: '0.75rem' }}>Which days can you help?</legend>
      <BapsCheckbox id="friday" label="Friday, 6:00 PM to 9:00 PM" />
      <BapsCheckbox id="saturday" label="Saturday, all day" defaultChecked />
      <BapsCheckbox id="sunday" label="Sunday, all day" defaultChecked />
    </fieldset>
  )`,
    ),
  },
  Default: {
    primeng: `<baps-checkbox label="I accept the terms" [(ngModel)]="accepted" />`,
    ...examples(
      'DefaultCheckbox',
      '<BapsCheckbox id="terms" label="I accept the terms" />',
    ),
  },
  Base: {
    primeng: `<baps-checkbox ariaLabel="Select row" [(ngModel)]="rowSelected" />`,
    ...examples(
      'RowSelectCheckbox',
      '<BapsCheckbox aria-label="Select row" />',
    ),
  },
  WithHint: {
    primeng: `<baps-checkbox
  label="Remember me"
  hint="Save my login details for next time."
  [(ngModel)]="remember"
/>`,
    ...examples(
      'RememberMeCheckbox',
      `<BapsCheckbox
      id="remember"
      label="Remember me"
      hint="Save my login details for next time."
    />`,
    ),
  },
  CheckCircle: {
    primeng: `<baps-checkbox shape="circle" label="Evening seva" [(ngModel)]="evening" />
<baps-checkbox shape="circle" size="large" label="Diwali assembly" [(ngModel)]="assembly" />`,
    ...examples(
      'SevaCheckCircles',
      `<>
      <BapsCheckbox id="evening" shape="circle" label="Evening seva" defaultChecked />
      <BapsCheckbox id="assembly" shape="circle" checkboxSize="large" label="Diwali assembly" />
    </>`,
    ),
  },
  Sizes: {
    primeng: `<baps-checkbox label="Small" size="small" [(ngModel)]="small" />
<baps-checkbox label="Large" size="large" [(ngModel)]="large" />`,
    ...examples(
      'CheckboxSizes',
      `<>
      <BapsCheckbox id="small" label="Small" checkboxSize="small" />
      <BapsCheckbox id="large" label="Large" checkboxSize="large" />
    </>`,
    ),
  },
  States: {
    primeng: `<baps-checkbox label="Available" [(ngModel)]="available" />
<baps-checkbox label="Selected" [(ngModel)]="selected" />
<baps-checkbox label="Partially selected" [indeterminate]="true" [(ngModel)]="mixed" />
<baps-checkbox label="Read only" [readonly]="true" [(ngModel)]="locked" />
<baps-checkbox label="Disabled" [disabled]="true" [(ngModel)]="off" />`,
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
