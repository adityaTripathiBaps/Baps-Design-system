/*
 * Route B: no Custom tab.
 *
 * Angular relies on PrimeNG for locale-aware parsing and the spinbutton input,
 * while React owns equivalent stateful parsing. A raw-markup sample would
 * copy behaviour that belongs in those implementations and drift immediately.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

const SETUP = `${setupFor('input-number', false, '@org/ui-kit-react/styles')}

import { BapsInputNumber } from '@org/ui-kit-react';`;

const example = (name: string, props: string) => ({
  react: `${SETUP}

export function ${name}() {
  return <label>Attendance <BapsInputNumber ${props} /></label>;
}`,
  next: `'use client';

${SETUP}

export default function ${name}() {
  return <label>Attendance <BapsInputNumber ${props} /></label>;
}`,
});


/* Several fields per example: each keeps its own state, as [(ngModel)] does. */
const FIELD_SETUP = `${setupFor('input-number', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsInputNumber, type BapsInputNumberProps } from '@org/ui-kit-react';

type FieldProps = Omit<BapsInputNumberProps, 'value' | 'onInput'> & {
  label: string;
  initial: number | null;
};

function Field({ label, initial, ...props }: FieldProps) {
  const [value, setValue] = useState(initial);
  return (
    <label style={{ display: 'grid', gap: 4 }}>
      {label}
      <BapsInputNumber {...props} value={value} onInput={(e) => setValue(e.value)} />
    </label>
  );
}`;

/** React and Next.js for a list of <Field …/> lines. */
const fields = (name: string, lines: string[]) => {
  const body = `export function ${name}() {
  return (
    <>
${lines.map((l) => `      <Field ${l} />`).join('\n')}
    </>
  );
}`;
  return {
    react: `${FIELD_SETUP}\n\n${body}`,
    next: "'use client';\n\n" + `${FIELD_SETUP}\n\n${body.replace('export function', 'export default function')}`,
  };
};

const R = {
  Example: fields('GuestCount', ['label="Number of guests" initial={2} buttonLayout="horizontal" min={1} max={10}']),
  Numerals: fields('Numerals', [
    'label="Integer only" initial={42723} showButtons={false}',
    'label="Without grouping" initial={58151} showButtons={false} useGrouping={false}',
    'label="Min-max fraction digits" initial={2351.35} showButtons={false} minFractionDigits={2} maxFractionDigits={5}',
    'label="Min-max boundaries" initial={50} showButtons={false} min={0} max={100}',
  ]),
  Locale: fields('Locale', [
    'label="User locale" initial={151351} showButtons={false} minFractionDigits={2}',
    'label="United States" initial={115744} showButtons={false} locale="en-US" minFractionDigits={2}',
    'label="German" initial={635524} showButtons={false} locale="de-DE" minFractionDigits={2}',
    'label="Indian" initial={732762} showButtons={false} locale="en-IN" minFractionDigits={2}',
  ]),
  Currency: fields('Currency', [
    'label="United States" initial={1500} showButtons={false} mode="currency" currency="USD" locale="en-US"',
    'label="Germany" initial={2500} showButtons={false} mode="currency" currency="EUR" locale="de-DE"',
    'label="India" initial={4250} showButtons={false} mode="currency" currency="INR" currencyDisplay="code" locale="en-IN"',
    'label="Japan" initial={5002} showButtons={false} mode="currency" currency="JPY" locale="ja-JP"',
  ]),
  PrefixSuffix: fields('PrefixSuffix', [
    'label="Mile" initial={20} showButtons={false} suffix=" mi"',
    'label="Percent" initial={50} showButtons={false} prefix="%"',
    'label="Expiry" initial={10} showButtons={false} prefix="Expires in " suffix=" days"',
    'label="Temperature" initial={20} showButtons={false} prefix="↑ " suffix="℃" min={0} max={40}',
  ]),
  Buttons: fields('Buttons', [
    'label="Stacked" initial={20} mode="currency" currency="USD" locale="en-US"',
    'label="Min-max boundaries" initial={25} min={0} max={100}',
    'label="Horizontal with step" initial={10.5} buttonLayout="horizontal" step={0.25} mode="currency" currency="EUR" locale="de-DE"',
  ]),
  Vertical: fields('Vertical', ['label="Vertical" initial={50} buttonLayout="vertical" inputStyle={{ width: \'3rem\' }}']),
  ClearIcon: fields('ClearIcon', ['label="Price" initial={1250} showButtons={false} showClear mode="currency" currency="USD" locale="en-US"']),
  Sizes: fields('Sizes', [
    'label="Small" initial={null} size="small" showButtons={false} placeholder="Small"',
    'label="Normal" initial={null} showButtons={false} placeholder="Normal"',
    'label="Large" initial={null} size="large" showButtons={false} placeholder="Large"',
  ]),
  Fluid: fields('Fluid', ['label="Fluid" initial={1250} fluid mode="currency" currency="USD" locale="en-US"']),
  Filled: fields('Filled', ['label="Filled" initial={1250} variant="filled" showButtons={false}']),
  Invalid: fields('Invalid', [
    'label="Amount" initial={null} invalid showButtons={false} minFractionDigits={2} placeholder="Amount"',
    'label="Amount (filled)" initial={null} invalid variant="filled" showButtons={false} minFractionDigits={2} placeholder="Amount"',
  ]),
  Readonly: fields('Readonly', ['label="Readonly" initial={1250} readOnly']),
};

export const inputNumberSnippets: Record<string, SnippetSet> = {
  Example: {
    ...R.Example,
    primeng: `<label>
  Number of guests
  <baps-input-number buttonLayout="horizontal" [min]="1" [max]="10" [(ngModel)]="guests" />
</label>`,
  },
  Default: {
    primeng: `<label>
  Attendance
  <baps-input-number
    [(ngModel)]="attendance"
    (valueChange)="handleAttendanceInput($event)"
  />
</label>`,
    ...example(
      'AttendanceInput',
      'value={1250} onInput={({ value }) => console.log(value)}',
    ),
  },
  Constrained: {
    primeng: `<label>
  Rating
  <baps-input-number
    [(ngModel)]="rating"
    [min]="1"
    [max]="10"
    [maxFractionDigits]="2"
    [useGrouping]="false"
  />
</label>`,
    ...example(
      'ConstrainedNumberInput',
      'value={5.25} min={1} max={10} maxFractionDigits={2} useGrouping={false}',
    ),
  },
  Disabled: {
    primeng: `<label>
  Attendance
  <baps-input-number [(ngModel)]="attendance" [disabled]="true" />
</label>`,
    ...example('DisabledNumberInput', 'value={1250} disabled'),
  },
  Brands: {
    primeng: `<label>MyBKY attendance <baps-input-number [(ngModel)]="mybky" /></label>
<label>Sampark attendance <baps-input-number brand="sampark" [(ngModel)]="sampark" /></label>`,
    ...example('SamparkNumberInput', 'brand="sampark" value={1250}'),
  },
  Numerals: {
    ...R.Numerals,
    primeng: `<label>Integer only <baps-input-number [showButtons]="false" [(ngModel)]="integerValue" /></label>
<label>Without grouping <baps-input-number [showButtons]="false" [useGrouping]="false" [(ngModel)]="ungroupedValue" /></label>
<label>Min-max fraction digits <baps-input-number [showButtons]="false" [minFractionDigits]="2" [maxFractionDigits]="5" [(ngModel)]="fractionValue" /></label>
<label>Min-max boundaries <baps-input-number [showButtons]="false" [min]="0" [max]="100" [(ngModel)]="boundedValue" /></label>`,
  },
  Locale: {
    ...R.Locale,
    primeng: `<label>User locale <baps-input-number [showButtons]="false" [minFractionDigits]="2" [(ngModel)]="userLocaleValue" /></label>
<label>United States <baps-input-number [showButtons]="false" locale="en-US" [minFractionDigits]="2" [(ngModel)]="usValue" /></label>
<label>German <baps-input-number [showButtons]="false" locale="de-DE" [minFractionDigits]="2" [(ngModel)]="germanValue" /></label>
<label>Indian <baps-input-number [showButtons]="false" locale="en-IN" [minFractionDigits]="2" [(ngModel)]="indianValue" /></label>`,
  },
  Currency: {
    ...R.Currency,
    primeng: `<label>United States <baps-input-number [showButtons]="false" mode="currency" currency="USD" locale="en-US" [(ngModel)]="usdAmount" /></label>
<label>Germany <baps-input-number [showButtons]="false" mode="currency" currency="EUR" locale="de-DE" [(ngModel)]="eurAmount" /></label>
<label>India <baps-input-number [showButtons]="false" mode="currency" currency="INR" currencyDisplay="code" locale="en-IN" [(ngModel)]="inrAmount" /></label>
<label>Japan <baps-input-number [showButtons]="false" mode="currency" currency="JPY" locale="ja-JP" [(ngModel)]="jpyAmount" /></label>`,
  },
  PrefixSuffix: {
    ...R.PrefixSuffix,
    primeng: `<label>Mile <baps-input-number [showButtons]="false" suffix=" mi" [(ngModel)]="miles" /></label>
<label>Percent <baps-input-number [showButtons]="false" prefix="%" [(ngModel)]="percent" /></label>
<label>Expiry <baps-input-number [showButtons]="false" prefix="Expires in " suffix=" days" [(ngModel)]="expiryDays" /></label>
<label>Temperature <baps-input-number [showButtons]="false" prefix="↑ " suffix="℃" [min]="0" [max]="40" [(ngModel)]="temperature" /></label>`,
  },
  Buttons: {
    ...R.Buttons,
    primeng: `<label>Stacked <baps-input-number mode="currency" currency="USD" locale="en-US" [(ngModel)]="stackedAmount" /></label>
<label>Min-max boundaries <baps-input-number [min]="0" [max]="100" [(ngModel)]="boundedValue" /></label>
<label>Horizontal with step <baps-input-number buttonLayout="horizontal" [step]="0.25" mode="currency" currency="EUR" locale="de-DE" [(ngModel)]="steppedAmount" /></label>`,
  },
  Vertical: {
    ...R.Vertical,
    primeng: `<label>Vertical <baps-input-number buttonLayout="vertical" [inputStyle]="{ width: '3rem' }" [(ngModel)]="quantity" /></label>`,
  },
  ClearIcon: {
    ...R.ClearIcon,
    primeng: `<label>Price <baps-input-number [showButtons]="false" [showClear]="true" mode="currency" currency="USD" locale="en-US" [(ngModel)]="price" /></label>`,
  },
  Sizes: {
    ...R.Sizes,
    primeng: `<label>Small <baps-input-number size="small" [showButtons]="false" placeholder="Small" [(ngModel)]="smallValue" /></label>
<label>Normal <baps-input-number [showButtons]="false" placeholder="Normal" [(ngModel)]="normalValue" /></label>
<label>Large <baps-input-number size="large" [showButtons]="false" placeholder="Large" [(ngModel)]="largeValue" /></label>`,
  },
  Fluid: {
    ...R.Fluid,
    primeng: `<label>Fluid <baps-input-number [fluid]="true" mode="currency" currency="USD" locale="en-US" [(ngModel)]="amount" /></label>`,
  },
  Filled: {
    ...R.Filled,
    primeng: `<label>Filled <baps-input-number variant="filled" [showButtons]="false" [(ngModel)]="attendance" /></label>`,
  },
  Invalid: {
    ...R.Invalid,
    primeng: `<label>Amount <baps-input-number [invalid]="true" [showButtons]="false" [minFractionDigits]="2" placeholder="Amount" [(ngModel)]="amount" /></label>
<label>Amount (filled) <baps-input-number [invalid]="true" variant="filled" [showButtons]="false" [minFractionDigits]="2" placeholder="Amount" [(ngModel)]="filledAmount" /></label>`,
  },
  Readonly: {
    ...R.Readonly,
    primeng: `<label>Readonly <baps-input-number [readonly]="true" [(ngModel)]="attendance" /></label>`,
  },
};
