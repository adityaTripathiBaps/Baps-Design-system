/*
 * Route B: no Custom tab.
 *
 * This component's stylesheet is a DELTA over the rules PrimeNG generates at
 * runtime from the preset — it restyles PrimeNG's own class names rather than
 * defining the whole look. Raw markup would pick up the delta and none of the
 * base, so it would render wrong while looking plausible. That is worse than
 * having no Custom tab, so there is none.
 *
 * The React component emits the same class names, so a consuming app that
 * loads the kit's CSS gets both layers.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

const SETUP = `${setupFor('input-group', false, '@org/ui-kit-react/styles')}

import { BapsInputGroup, BapsInputText } from '@org/ui-kit-react';`;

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

export const inputGroupSnippets: Record<string, SnippetSet> = {
  Default: {
    primeng: `<baps-input-group prefix="min" suffix="day/s">
  <input bapsInputText type="number" aria-label="Minimum days" />
</baps-input-group>`,
    ...examples(
      'DefaultInputGroup',
      `<BapsInputGroup prefix="min" suffix="day/s">
      <BapsInputText type="number" aria-label="Minimum days" />
    </BapsInputGroup>`,
    ),
  },
  Example: {
    primeng: `<div style="width:240px">
  <baps-input-group prefix="₹" suffix="per guest">
    <input bapsInputText type="number" aria-label="Registration fee" />
  </baps-input-group>
</div>`,
    ...examples(
      'EventFeeInputGroup',
      `<div style={{ width: 240 }}>
      <BapsInputGroup prefix="₹" suffix="per guest">
        <BapsInputText type="number" aria-label="Registration fee" />
      </BapsInputGroup>
    </div>`,
    ),
  },
  SuffixOnly: {
    primeng: `<baps-input-group suffix="kg">
  <input bapsInputText type="number" aria-label="Weight" />
</baps-input-group>`,
    ...examples(
      'SuffixInputGroup',
      `<BapsInputGroup suffix="kg">
      <BapsInputText type="number" aria-label="Weight" />
    </BapsInputGroup>`,
    ),
  },
  ProjectedAddons: {
    primeng: `<baps-input-group prefix="Unused fallback" suffix="Unused fallback">
  <i input-group-prefix class="pi pi-search" aria-hidden="true"></i>
  <input bapsInputText aria-label="Member search" />
  <span input-group-suffix>name</span>
</baps-input-group>`,
    ...examples(
      'ProjectedInputGroupAddons',
      `<BapsInputGroup
      prefix="Unused fallback"
      suffix="Unused fallback"
      prefixContent={<i className="pi pi-search" aria-hidden="true" />}
      suffixContent={<span>name</span>}
    >
      <BapsInputText aria-label="Member search" />
    </BapsInputGroup>`,
    ),
  },
  MinMaxRow: {
    primeng: `<baps-input-group prefix="min"><input bapsInputText type="number" aria-label="Minimum" /></baps-input-group>
<baps-input-group prefix="max"><input bapsInputText type="number" aria-label="Maximum" /></baps-input-group>`,
    ...examples(
      'MinMaxInputGroups',
      `<>
      <BapsInputGroup prefix="min"><BapsInputText type="number" aria-label="Minimum" /></BapsInputGroup>
      <BapsInputGroup prefix="max"><BapsInputText type="number" aria-label="Maximum" /></BapsInputGroup>
    </>`,
    ),
  },
  Brands: {
    primeng: `<baps-input-group brand="sampark" prefix="min" suffix="day/s">
  <input bapsInputText type="number" aria-label="Minimum days" />
</baps-input-group>`,
    ...examples(
      'InputGroupBrands',
      `<>
      <BapsInputGroup prefix="min" suffix="day/s"><BapsInputText type="number" aria-label="MyBKY minimum days" /></BapsInputGroup>
      <BapsInputGroup brand="sampark" prefix="min" suffix="day/s"><BapsInputText type="number" aria-label="Sampark minimum days" /></BapsInputGroup>
    </>`,
    ),
  },
  WithInputNumber: {
    primeng: `<baps-input-group brand="sampark" prefix="min" suffix="days">
  <baps-input-number brand="sampark" [(ngModel)]="count" [showButtons]="true" buttonLayout="stacked" [min]="1" [max]="100" />
</baps-input-group>
<baps-input-group brand="sampark" prefix="max" suffix="days">
  <baps-input-number brand="sampark" [(ngModel)]="locked" [showButtons]="false" [disabled]="true" />
</baps-input-group>`,
    react: `${setupFor('input-group', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsInputGroup, BapsInputNumber } from '@org/ui-kit-react';

/* The group drops the number field's own frame and joins its spinner to
   the addons, the same as the Angular host. */
export function DayLimits() {
  const [count, setCount] = useState(10);

  return (
    <>
      <BapsInputGroup brand="sampark" prefix="min" suffix="days">
        <BapsInputNumber
          brand="sampark"
          ariaLabel="Minimum days"
          value={count}
          onInput={({ value }) => setCount(value)}
          showButtons
          buttonLayout="stacked"
          min={1}
          max={100}
        />
      </BapsInputGroup>
      <BapsInputGroup brand="sampark" prefix="max" suffix="days">
        <BapsInputNumber brand="sampark" ariaLabel="Maximum days" value={60} showButtons={false} disabled />
      </BapsInputGroup>
    </>
  );
}`,
    next: `'use client';

${setupFor('input-group', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsInputGroup, BapsInputNumber } from '@org/ui-kit-react';

/* The group drops the number field's own frame and joins its spinner to
   the addons, the same as the Angular host. */
export default function DayLimits() {
  const [count, setCount] = useState(10);

  return (
    <>
      <BapsInputGroup brand="sampark" prefix="min" suffix="days">
        <BapsInputNumber
          brand="sampark"
          ariaLabel="Minimum days"
          value={count}
          onInput={({ value }) => setCount(value)}
          showButtons
          buttonLayout="stacked"
          min={1}
          max={100}
        />
      </BapsInputGroup>
      <BapsInputGroup brand="sampark" prefix="max" suffix="days">
        <BapsInputNumber brand="sampark" ariaLabel="Maximum days" value={60} showButtons={false} disabled />
      </BapsInputGroup>
    </>
  );
}`,
  },
  /* Angular only, on purpose: this is PrimeNG's own p-inputgroup with no kit
     wrapper, showing what a bare PrimeNG group looks like on a Sampark page.
     React has no PrimeNG component to leave bare; use BapsInputGroup. */
  SamparkBarePInputGroup: {
    primeng: `<p-inputgroup>
  <input pInputText type="number" aria-label="Days" [(ngModel)]="days" />
  <p-inputgroup-addon>Day/s</p-inputgroup-addon>
</p-inputgroup>`,
  },
  /* The input-group-control slot. The host provides every, unit, units
     ({ id, name }[]), time and period ('AM' | 'PM'). `w-auto` on the time
     group is a kit class: the Sampark skin sizes the group to its content
     instead of the column. React shows the select addon only: its
     BapsDatepicker has no timeOnly mode, so the time group is Angular only. */
  SamparkControlAddons: {
    primeng: `<baps-input-group brand="sampark">
  <baps-input-number brand="sampark" [(ngModel)]="every" [showButtons]="false" [min]="0" />
  <baps-select input-group-control brand="sampark" [options]="units" optionLabel="name" optionValue="id" [(ngModel)]="unit" appendTo="body" />
</baps-input-group>

<baps-input-group class="w-auto" brand="sampark">
  <baps-datepicker brand="sampark" [(ngModel)]="time" [timeOnly]="true" hourFormat="12" placeholder="Select time" appendTo="body" />
  <button input-group-control type="button" (click)="period = period === 'AM' ? 'PM' : 'AM'">{{ period }}</button>
</baps-input-group>`,
    react: `${setupFor('input-group', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsInputGroup, BapsInputNumber, BapsSelect } from '@org/ui-kit-react';

const UNITS = [
  { label: 'Days', value: 'day' },
  { label: 'Weeks', value: 'week' },
  { label: 'Months', value: 'month' },
];

export function RepeatEvery() {
  const [every, setEvery] = useState(1);
  const [unit, setUnit] = useState('week');

  return (
    <BapsInputGroup brand="sampark">
      <BapsInputNumber brand="sampark" ariaLabel="Repeat every" value={every} onInput={({ value }) => setEvery(value)} showButtons={false} min={0} />
      {/* input-group-control: the select becomes the trailing addon instead
          of a second field. The attribute is the whole contract. */}
      <div input-group-control="">
        <BapsSelect
          brand="sampark"
          ariaLabel="Unit"
          options={UNITS}
          value={unit}
          onValueChange={setUnit}
          appendTo="body"
        />
      </div>
    </BapsInputGroup>
  );
}`,
    next: `'use client';

${setupFor('input-group', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsInputGroup, BapsInputNumber, BapsSelect } from '@org/ui-kit-react';

const UNITS = [
  { label: 'Days', value: 'day' },
  { label: 'Weeks', value: 'week' },
  { label: 'Months', value: 'month' },
];

export default function RepeatEvery() {
  const [every, setEvery] = useState(1);
  const [unit, setUnit] = useState('week');

  return (
    <BapsInputGroup brand="sampark">
      <BapsInputNumber brand="sampark" ariaLabel="Repeat every" value={every} onInput={({ value }) => setEvery(value)} showButtons={false} min={0} />
      {/* input-group-control: the select becomes the trailing addon instead
          of a second field. The attribute is the whole contract. */}
      <div input-group-control="">
        <BapsSelect
          brand="sampark"
          ariaLabel="Unit"
          options={UNITS}
          value={unit}
          onValueChange={setUnit}
          appendTo="body"
        />
      </div>
    </BapsInputGroup>
  );
}`,
  },
};
