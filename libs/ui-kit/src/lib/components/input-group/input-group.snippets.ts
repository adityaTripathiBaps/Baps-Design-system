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

/* Untitled parity examples: a component body with its own imports. */
const untitled = (
  name: string,
  imports: string,
  body: string,
): Pick<SnippetSet, 'react' | 'next'> => {
  const react = body.includes('useState(') ? "\nimport { useState } from 'react';" : '';
  const setup = `${setupFor('input-group', false, '@org/ui-kit-react/styles')}
${react}
import { ${imports} } from '@org/ui-kit-react';`;
  const fn = `function ${name}() {
  ${body}
}`;
  return {
    react: `${setup}\n\nexport ${fn}`,
    next: `'use client';\n\n${setup}\n\nexport default ${fn}`,
  };
};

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
  LeadingDropdown: {
    primeng: `<label for="seva-phone">Phone number for seva updates</label>
<baps-input-group>
  <baps-select input-group-leading-control [options]="codes" optionLabel="label" optionValue="value"
    [(ngModel)]="code" ariaLabel="Country code" appendTo="body" />
  <input pInputText id="seva-phone" type="tel" autocomplete="tel-national" placeholder="98765 43210" [(ngModel)]="phone" />
</baps-input-group>`,
    ...examples(
      'SevaPhoneInputGroup',
      `<>
      <label htmlFor="seva-phone">Phone number for seva updates</label>
      <BapsInputGroup
        leadingControl={
          <select aria-label="Country code" defaultValue="+91">
            <option value="+91">IN</option>
            <option value="+1">US</option>
            <option value="+44">UK</option>
          </select>
        }
      >
        <BapsInputText id="seva-phone" type="tel" autoComplete="tel-national" placeholder="98765 43210" />
      </BapsInputGroup>
    </>`,
    ),
  },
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
  LeadingText: {
    primeng: `<label for="mandir-site">Mandir website</label>
<baps-input-group prefix="https://">
  <input pInputText id="mandir-site" type="text" inputmode="url" placeholder="www.baps.org" [(ngModel)]="site" />
</baps-input-group>`,
    ...examples(
      'MandirWebsite',
      `<>
      <label htmlFor="mandir-site">Mandir website</label>
      <BapsInputGroup prefix="https://">
        <BapsInputText id="mandir-site" type="text" inputMode="url" placeholder="www.baps.org" />
      </BapsInputGroup>
    </>`,
    ),
  },
  TrailingDropdown: {
    primeng: `<label for="seva-amount">Annadan seva amount</label>
<baps-input-group>
  <input pInputText id="seva-amount" type="text" inputmode="decimal" placeholder="2,100.00" [(ngModel)]="amount" />
  <baps-select input-group-trailing-control [options]="currencies" optionLabel="label" optionValue="value"
    [(ngModel)]="currency" ariaLabel="Currency" appendTo="body" />
</baps-input-group>`,
    ...examples(
      'SevaAmount',
      `<>
      <label htmlFor="seva-amount">Annadan seva amount</label>
      <BapsInputGroup
        trailingControl={
          <select aria-label="Currency" defaultValue="INR">
            <option value="INR">INR</option>
            <option value="USD">USD</option>
            <option value="GBP">GBP</option>
          </select>
        }
      >
        <BapsInputText id="seva-amount" type="text" inputMode="decimal" placeholder="2,100.00" />
      </BapsInputGroup>
    </>`,
    ),
  },
  TrailingButton: {
    primeng: `<label for="sabha-link">Yuva sabha link</label>
<baps-input-group>
  <input pInputText id="sabha-link" type="text" readonly [(ngModel)]="link" />
  <button input-group-control type="button" (click)="copyLink()">
    <baps-icon name="copy" size="sm" aria-hidden="true" />Copy
  </button>
</baps-input-group>`,
    ...untitled(
      'SabhaLink',
      'BapsIcon, BapsInputGroup, BapsInputText',
      `const link = 'baps.org/sabha/yuva-2027';
  return (
    <>
      <label htmlFor="sabha-link">Yuva sabha link</label>
      <BapsInputGroup>
        <BapsInputText id="sabha-link" type="text" readOnly value={link} />
        {/* input-group-control: the button is its own segment after the field. */}
        <button input-group-control="" type="button" onClick={() => navigator.clipboard.writeText(link)}>
          <BapsIcon name="copy" size="sm" aria-hidden />
          Copy
        </button>
      </BapsInputGroup>
    </>
  );`,
    ),
  },
  Shortcut: {
    primeng: `<baps-input-group>
  <baps-icon input-group-leading-control name="search" size="md" aria-hidden="true" />
  <input pInputText type="search" aria-label="Search sevas" placeholder="Search sevas" [(ngModel)]="query" />
  <kbd input-group-trailing-control class="baps-input-group__shortcut">⌘K</kbd>
</baps-input-group>`,
    ...untitled(
      'SevaSearch',
      'BapsIcon, BapsInputGroup, BapsInputText',
      `return (
    <BapsInputGroup
      leadingControl={<BapsIcon name="search" size="md" aria-hidden />}
      trailingControl={<kbd className="baps-input-group__shortcut">⌘K</kbd>}
    >
      <BapsInputText type="search" aria-label="Search sevas" placeholder="Search sevas" />
    </BapsInputGroup>
  );`,
    ),
  },
  PaymentInput: {
    primeng: `<label for="card-number">Card number</label>
<baps-input-group>
  <baps-icon input-group-leading-control name="card-send" size="md" aria-hidden="true" />
  <input pInputText id="card-number" type="text" inputmode="numeric" autocomplete="cc-number"
    placeholder="1234 1234 1234 1234" [(ngModel)]="card" />
</baps-input-group>`,
    ...untitled(
      'CardNumber',
      'BapsIcon, BapsInputGroup, BapsInputText',
      `return (
    <>
      <label htmlFor="card-number">Card number</label>
      <BapsInputGroup leadingControl={<BapsIcon name="card-send" size="md" aria-hidden />}>
        <BapsInputText id="card-number" type="text" inputMode="numeric" autoComplete="cc-number" placeholder="1234 1234 1234 1234" />
      </BapsInputGroup>
    </>
  );`,
    ),
  },
  DateInput: {
    primeng: `<label for="shibir-date">Shibir date</label>
<baps-input-group>
  <input pInputText id="shibir-date" type="date" [(ngModel)]="date" />
</baps-input-group>`,
    ...untitled(
      'ShibirDate',
      'BapsInputGroup, BapsInputText',
      `return (
    <>
      <label htmlFor="shibir-date">Shibir date</label>
      <BapsInputGroup>
        <BapsInputText id="shibir-date" type="date" />
      </BapsInputGroup>
    </>
  );`,
    ),
  },
  TagInput: {
    primeng: `<label for="seva-skills">Seva skills</label>
<baps-input-group>
  <input pInputText id="seva-skills" type="text" placeholder="Type a skill, then press Enter"
    aria-describedby="seva-skills-hint" [(ngModel)]="draft" (keydown.enter)="add($event)" />
</baps-input-group>
<small id="seva-skills-hint" class="input-hint">Press Enter to add a skill.</small>
<baps-tag-group ariaLabel="Seva skills" [removable]="true" (tagRemove)="remove($event)">
  @for (skill of skills; track skill) {
    <baps-tag [value]="skill" />
  }
</baps-tag-group>`,
    ...untitled(
      'SevaSkills',
      'BapsInputGroup, BapsInputText, BapsTag, BapsTagGroup',
      `const [draft, setDraft] = useState('');
  const [skills, setSkills] = useState(['Kitchen', 'Parking']);
  return (
    <>
      <label htmlFor="seva-skills">Seva skills</label>
      <BapsInputGroup>
        <BapsInputText
          id="seva-skills"
          placeholder="Type a skill, then press Enter"
          aria-describedby="seva-skills-hint"
          value={draft}
          onChange={(event) => setDraft(event.currentTarget.value)}
          onKeyDown={(event) => {
            if (event.key !== 'Enter') return;
            event.preventDefault();
            const skill = draft.trim();
            if (skill && !skills.includes(skill)) setSkills([...skills, skill]);
            setDraft('');
          }}
        />
      </BapsInputGroup>
      <small id="seva-skills-hint" className="input-hint">Press Enter to add a skill.</small>
      <BapsTagGroup ariaLabel="Seva skills" onRemove={(key) => setSkills(skills.filter((s) => s !== key))}>
        {skills.map((skill) => (
          <BapsTag key={skill} value={skill} />
        ))}
      </BapsTagGroup>
    </>
  );`,
    ),
  },
  Invalid: {
    primeng: `<label for="karyakar-email">Email</label>
<baps-input-group>
  <input pInputText id="karyakar-email" type="email" class="p-invalid" aria-invalid="true"
    aria-describedby="karyakar-email-error" [(ngModel)]="email" />
  <baps-icon input-group-trailing-control class="baps-input-group__error-icon" name="alert-circle" size="md" aria-hidden="true" />
</baps-input-group>
<small id="karyakar-email-error" class="input-hint p-error">Enter an email address like name@baps.org.</small>`,
    ...untitled(
      'KaryakarEmail',
      'BapsIcon, BapsInputGroup, BapsInputText',
      `return (
    <>
      <label htmlFor="karyakar-email">Email</label>
      <BapsInputGroup
        trailingControl={<BapsIcon className="baps-input-group__error-icon" name="alert-circle" size="md" aria-hidden />}
      >
        <BapsInputText id="karyakar-email" type="email" invalid aria-describedby="karyakar-email-error" defaultValue="harikrishna@baps" />
      </BapsInputGroup>
      <small id="karyakar-email-error" className="input-hint p-error">Enter an email address like name@baps.org.</small>
    </>
  );`,
    ),
  },
};
