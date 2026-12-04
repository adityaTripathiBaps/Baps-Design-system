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

export const inputNumberSnippets: Record<string, SnippetSet> = {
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
    primeng: `<label>Integer only <baps-input-number [showButtons]="false" [(ngModel)]="integerValue" /></label>
<label>Without grouping <baps-input-number [showButtons]="false" [useGrouping]="false" [(ngModel)]="ungroupedValue" /></label>
<label>Min-max fraction digits <baps-input-number [showButtons]="false" [minFractionDigits]="2" [maxFractionDigits]="5" [(ngModel)]="fractionValue" /></label>
<label>Min-max boundaries <baps-input-number [showButtons]="false" [min]="0" [max]="100" [(ngModel)]="boundedValue" /></label>`,
  },
  Locale: {
    primeng: `<label>User locale <baps-input-number [showButtons]="false" [minFractionDigits]="2" [(ngModel)]="userLocaleValue" /></label>
<label>United States <baps-input-number [showButtons]="false" locale="en-US" [minFractionDigits]="2" [(ngModel)]="usValue" /></label>
<label>German <baps-input-number [showButtons]="false" locale="de-DE" [minFractionDigits]="2" [(ngModel)]="germanValue" /></label>
<label>Indian <baps-input-number [showButtons]="false" locale="en-IN" [minFractionDigits]="2" [(ngModel)]="indianValue" /></label>`,
  },
  Currency: {
    primeng: `<label>United States <baps-input-number [showButtons]="false" mode="currency" currency="USD" locale="en-US" [(ngModel)]="usdAmount" /></label>
<label>Germany <baps-input-number [showButtons]="false" mode="currency" currency="EUR" locale="de-DE" [(ngModel)]="eurAmount" /></label>
<label>India <baps-input-number [showButtons]="false" mode="currency" currency="INR" currencyDisplay="code" locale="en-IN" [(ngModel)]="inrAmount" /></label>
<label>Japan <baps-input-number [showButtons]="false" mode="currency" currency="JPY" locale="ja-JP" [(ngModel)]="jpyAmount" /></label>`,
  },
  PrefixSuffix: {
    primeng: `<label>Mile <baps-input-number [showButtons]="false" suffix=" mi" [(ngModel)]="miles" /></label>
<label>Percent <baps-input-number [showButtons]="false" prefix="%" [(ngModel)]="percent" /></label>
<label>Expiry <baps-input-number [showButtons]="false" prefix="Expires in " suffix=" days" [(ngModel)]="expiryDays" /></label>
<label>Temperature <baps-input-number [showButtons]="false" prefix="↑ " suffix="℃" [min]="0" [max]="40" [(ngModel)]="temperature" /></label>`,
  },
  Buttons: {
    primeng: `<label>Stacked <baps-input-number mode="currency" currency="USD" locale="en-US" [(ngModel)]="stackedAmount" /></label>
<label>Min-max boundaries <baps-input-number [min]="0" [max]="100" [(ngModel)]="boundedValue" /></label>
<label>Horizontal with step <baps-input-number buttonLayout="horizontal" [step]="0.25" mode="currency" currency="EUR" locale="de-DE" [(ngModel)]="steppedAmount" /></label>`,
  },
  Vertical: {
    primeng: `<label>Vertical <baps-input-number buttonLayout="vertical" [inputStyle]="{ width: '3rem' }" [(ngModel)]="quantity" /></label>`,
  },
  ClearIcon: {
    primeng: `<label>Price <baps-input-number [showButtons]="false" [showClear]="true" mode="currency" currency="USD" locale="en-US" [(ngModel)]="price" /></label>`,
  },
  Sizes: {
    primeng: `<label>Small <baps-input-number size="small" [showButtons]="false" placeholder="Small" [(ngModel)]="smallValue" /></label>
<label>Normal <baps-input-number [showButtons]="false" placeholder="Normal" [(ngModel)]="normalValue" /></label>
<label>Large <baps-input-number size="large" [showButtons]="false" placeholder="Large" [(ngModel)]="largeValue" /></label>`,
  },
  Fluid: {
    primeng: `<label>Fluid <baps-input-number [fluid]="true" mode="currency" currency="USD" locale="en-US" [(ngModel)]="amount" /></label>`,
  },
  Filled: {
    primeng: `<label>Filled <baps-input-number variant="filled" [showButtons]="false" [(ngModel)]="attendance" /></label>`,
  },
  Invalid: {
    primeng: `<label>Amount <baps-input-number [invalid]="true" [showButtons]="false" [minFractionDigits]="2" placeholder="Amount" [(ngModel)]="amount" /></label>
<label>Amount (filled) <baps-input-number [invalid]="true" variant="filled" [showButtons]="false" [minFractionDigits]="2" placeholder="Amount" [(ngModel)]="filledAmount" /></label>`,
  },
  Readonly: {
    primeng: `<label>Readonly <baps-input-number [readonly]="true" [(ngModel)]="attendance" /></label>`,
  },
};
