/**
 * Framework snippets for the Checkbox Card docs page.
 *
 * ## Inputs become classes
 *
 *   type="checkbox"       -> baps-checkbox-card--checkbox  checkbox | radio
 *   indicator="leading"   -> baps-checkbox-card--leading   leading | trailing
 *   size="sm"             -> baps-checkbox-card--sm        sm | md
 *   brand="sampark"       -> baps-sampark (or a page-wide .baps-ds-sampark)
 *
 * `_checkbox-card.scss` has no `.p-*` selector, and selected styling reads
 * `:has(input:checked)`, so the Custom markup is exactly what the component
 * renders and needs no script to toggle.
 *
 * React cards are uncontrolled here (defaultChecked, a shared name): the
 * browser keeps one radio checked. Pass checked + onChange to control them.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('checkbox-card', false, '@org/ui-kit-react/styles')}

import { BapsCheckboxCard } from '@org/ui-kit-react';`;

const SETUP_WITH = (extra: string) => `${setupFor('checkbox-card', false, '@org/ui-kit-react/styles')}

import { BapsCheckboxCard, ${extra} } from '@org/ui-kit-react';`;

const examples = (
  name: string,
  jsx: string,
  setup = SETUP,
): Pick<SnippetSet, 'react' | 'next'> => ({
  react: `${setup}

export function ${name}() {
  return (
${jsx}
  );
}`,
  next: `${setup}

/* No 'use client': uncontrolled inputs need no state. */
export default function ${name}() {
  return (
${jsx}
  );
}`,
});

const TICK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5" /></svg>`;

/** Raw markup for one card, as the component renders it. */
const raw = (
  id: string,
  classes: string,
  label: string,
  hint: string,
  input = '',
) => `<baps-checkbox-card class="${classes}">
  <label class="baps-checkbox-card__body" for="${id}">
    <input class="baps-checkbox-card__input" type="${classes.includes('--radio') ? 'radio' : 'checkbox'}" id="${id}"${input}
      aria-labelledby="${id}-label" aria-describedby="${id}-hint" />
    <span class="baps-checkbox-card__control" aria-hidden="true">${TICK}</span>
    <span class="baps-checkbox-card__text">
      <span class="baps-checkbox-card__label" id="${id}-label">${label}</span>
      <span class="baps-checkbox-card__hint" id="${id}-hint">${hint}</span>
    </span>
  </label>
</baps-checkbox-card>`;

const FIELDSET = `style="border:0; margin:0; padding:0; display:flex; flex-direction:column; gap:0.75rem; max-width:32rem"`;
const FIELDSET_JSX = `style={{ border: 0, margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', maxWidth: '32rem' }}`;

export const checkboxCardSnippets: Record<string, SnippetSet> = {
  Playground: {
    primeng: `<baps-checkbox-card
  label="Parking seva"
  labelMeta="4 to 8 PM"
  hint="Guide cars into the north lot from gate 2."
  [(ngModel)]="parking"
/>`,
    custom: raw(
      'parking',
      'baps-checkbox-card--checkbox baps-checkbox-card--leading baps-checkbox-card--sm',
      'Parking seva',
      'Guide cars into the north lot from gate 2.',
      ' checked',
    ),
    ...examples(
      'ParkingCard',
      `    <BapsCheckboxCard
      id="parking"
      label="Parking seva"
      labelMeta="4 to 8 PM"
      hint="Guide cars into the north lot from gate 2."
      defaultChecked
    />`,
    ),
  },

  Example: {
    primeng: `<fieldset ${FIELDSET}>
  <legend>Choose your shift</legend>
  <baps-checkbox-card type="radio" name="shift" value="morning" icon="clock" indicator="trailing"
    label="Morning" labelMeta="8 AM to 12 PM" hint="Set up the stage and the shoe racks." [(ngModel)]="shift" />
  <baps-checkbox-card type="radio" name="shift" value="evening" icon="clock" indicator="trailing"
    label="Evening" labelMeta="4 to 8 PM" hint="Guide families to the fireworks area." [(ngModel)]="shift" />
  <baps-checkbox-card type="radio" name="shift" value="night" icon="clock" indicator="trailing"
    label="Night" labelMeta="8 to 11 PM" hint="Clear the hall and stack the chairs." [(ngModel)]="shift" />
</fieldset>`,
    ...examples(
      'ShiftPicker',
      `    <fieldset ${FIELDSET_JSX}>
      <legend>Choose your shift</legend>
      <BapsCheckboxCard id="shift-morning" type="radio" name="shift" value="morning" icon="clock" indicator="trailing"
        label="Morning" labelMeta="8 AM to 12 PM" hint="Set up the stage and the shoe racks." />
      <BapsCheckboxCard id="shift-evening" type="radio" name="shift" value="evening" icon="clock" indicator="trailing"
        label="Evening" labelMeta="4 to 8 PM" hint="Guide families to the fireworks area." defaultChecked />
      <BapsCheckboxCard id="shift-night" type="radio" name="shift" value="night" icon="clock" indicator="trailing"
        label="Night" labelMeta="8 to 11 PM" hint="Clear the hall and stack the chairs." />
    </fieldset>`,
    ),
  },

  Checkboxes: {
    primeng: `<fieldset ${FIELDSET}>
  <legend>Where can you help?</legend>
  <baps-checkbox-card label="Parking" hint="Guide cars into the north lot." [(ngModel)]="parking" />
  <baps-checkbox-card label="Kitchen" hint="Serve prasad after the arti." [(ngModel)]="kitchen" />
</fieldset>`,
    custom: `<fieldset ${FIELDSET}>
  <legend>Where can you help?</legend>
  ${raw('help-parking', 'baps-checkbox-card--checkbox baps-checkbox-card--leading baps-checkbox-card--sm', 'Parking', 'Guide cars into the north lot.', ' checked')}
  ${raw('help-kitchen', 'baps-checkbox-card--checkbox baps-checkbox-card--leading baps-checkbox-card--sm', 'Kitchen', 'Serve prasad after the arti.')}
</fieldset>`,
    ...examples(
      'HelpAreas',
      `    <fieldset ${FIELDSET_JSX}>
      <legend>Where can you help?</legend>
      <BapsCheckboxCard id="help-parking" label="Parking" hint="Guide cars into the north lot." defaultChecked />
      <BapsCheckboxCard id="help-kitchen" label="Kitchen" hint="Serve prasad after the arti." />
    </fieldset>`,
    ),
  },

  Radios: {
    primeng: `<fieldset ${FIELDSET}>
  <legend>Pass type</legend>
  <baps-checkbox-card type="radio" name="pass" value="single" label="Single" hint="One person." [(ngModel)]="pass" />
  <baps-checkbox-card type="radio" name="pass" value="family" label="Family" hint="Up to six people from one home." [(ngModel)]="pass" />
</fieldset>`,
    custom: `<fieldset ${FIELDSET}>
  <legend>Pass type</legend>
  ${raw('pass-single', 'baps-checkbox-card--radio baps-checkbox-card--leading baps-checkbox-card--sm', 'Single', 'One person.', ' name="pass" value="single"')}
  ${raw('pass-family', 'baps-checkbox-card--radio baps-checkbox-card--leading baps-checkbox-card--sm', 'Family', 'Up to six people from one home.', ' name="pass" value="family" checked')}
</fieldset>`,
    ...examples(
      'PassType',
      `    <fieldset ${FIELDSET_JSX}>
      <legend>Pass type</legend>
      <BapsCheckboxCard id="pass-single" type="radio" name="pass" value="single" label="Single" hint="One person." />
      <BapsCheckboxCard id="pass-family" type="radio" name="pass" value="family" label="Family" hint="Up to six people from one home." defaultChecked />
    </fieldset>`,
    ),
  },

  WithAvatar: {
    primeng: `<baps-checkbox-card type="radio" name="lead" value="nilesh" indicator="trailing"
  label="Nilesh Patel" labelMeta="Parking" hint="Leads 12 volunteers." [(ngModel)]="lead">
  <baps-avatar bapsCardMedia label="NP" size="s" aria-hidden="true" />
</baps-checkbox-card>`,
    ...examples(
      'TeamLead',
      `    <BapsCheckboxCard id="lead-nilesh" type="radio" name="lead" value="nilesh" indicator="trailing"
      label="Nilesh Patel" labelMeta="Parking" hint="Leads 12 volunteers."
      media={<BapsAvatar label="NP" size="s" aria-hidden="true" />} defaultChecked />`,
      SETUP_WITH('BapsAvatar'),
    ),
  },

  WithContent: {
    primeng: `<baps-checkbox-card type="radio" name="plan" value="yearly" icon="calendar" indicator="trailing" size="md"
  label="Yearly" labelMeta="₹1,000 a year" hint="Two months free." [(ngModel)]="plan">
  <baps-tag value="Best value" severity="success" />
</baps-checkbox-card>`,
    ...examples(
      'YearlyPlan',
      `    <BapsCheckboxCard id="plan-yearly" type="radio" name="plan" value="yearly" icon="calendar" indicator="trailing" size="md"
      label="Yearly" labelMeta="₹1,000 a year" hint="Two months free." defaultChecked>
      <BapsTag value="Best value" severity="success" />
    </BapsCheckboxCard>`,
      SETUP_WITH('BapsTag'),
    ),
  },

  Sizes: {
    primeng: `<baps-checkbox-card size="sm" label="Small" hint="14px text, 16px control." [(ngModel)]="a" />
<baps-checkbox-card size="md" label="Medium" hint="16px text, 22px control." [(ngModel)]="b" />`,
    custom: `${raw('size-sm', 'baps-checkbox-card--checkbox baps-checkbox-card--leading baps-checkbox-card--sm', 'Small', '14px text, 16px control.', ' checked')}
${raw('size-md', 'baps-checkbox-card--checkbox baps-checkbox-card--leading baps-checkbox-card--md', 'Medium', '16px text, 22px control.', ' checked')}`,
    ...examples(
      'CardSizes',
      `    <>
      <BapsCheckboxCard id="size-sm" size="sm" label="Small" hint="14px text, 16px control." defaultChecked />
      <BapsCheckboxCard id="size-md" size="md" label="Medium" hint="16px text, 22px control." defaultChecked />
    </>`,
    ),
  },

  States: {
    primeng: `<baps-checkbox-card label="Available" hint="Not selected." />
<baps-checkbox-card label="Selected" hint="Accent border and tint." [checked]="true" />
<baps-checkbox-card label="Disabled" hint="Cannot be changed." [disabled]="true" />
<baps-checkbox-card label="Disabled, selected" hint="Kept, cannot be changed." [disabled]="true" [checked]="true" />
<!-- the same four with indicator="trailing" icon="home" -->`,
    custom: `${raw('st-available', 'baps-checkbox-card--checkbox baps-checkbox-card--leading baps-checkbox-card--sm', 'Available', 'Not selected.')}
${raw('st-selected', 'baps-checkbox-card--checkbox baps-checkbox-card--leading baps-checkbox-card--sm', 'Selected', 'Accent border and tint.', ' checked')}
${raw('st-disabled', 'baps-checkbox-card--checkbox baps-checkbox-card--leading baps-checkbox-card--sm', 'Disabled', 'Cannot be changed.', ' disabled')}
${raw('st-disabled-on', 'baps-checkbox-card--checkbox baps-checkbox-card--leading baps-checkbox-card--sm', 'Disabled, selected', 'Kept, cannot be changed.', ' checked disabled')}`,
    ...examples(
      'CardStates',
      `    <>
      <BapsCheckboxCard id="st-available" label="Available" hint="Not selected." />
      <BapsCheckboxCard id="st-selected" label="Selected" hint="Accent border and tint." defaultChecked />
      <BapsCheckboxCard id="st-disabled" label="Disabled" hint="Cannot be changed." disabled />
      <BapsCheckboxCard id="st-disabled-on" label="Disabled, selected" hint="Kept, cannot be changed." disabled defaultChecked />
    </>`,
    ),
  },
};
