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

export type { SnippetSet };

const SETUP = `${setupFor('listbox', false, '@org/ui-kit-react/styles')}

import { BapsListbox } from '@org/ui-kit-react';

const cities = [
  { label: 'New York', value: 'NY' },
  { label: 'Rome', value: 'RM' },
  { label: 'London', value: 'LDN' },
  { label: 'Istanbul', value: 'IST' },
  { label: 'Paris', value: 'PRS' },
];`;

const component = (props: string) => `${SETUP}

export function Example() {
  return <BapsListbox ariaLabel="Cities" options={cities} ${props} />;
}`;

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example()', 'export default function Example()')}`;


/* Airport examples, uncontrolled unless the example needs state. */
const AIRPORT_SETUP = (state: boolean) => `${setupFor('listbox', false, '@org/ui-kit-react/styles')}

${state ? "import { useState } from 'react';\n" : ''}import { BapsListbox${state ? ', type BapsListboxOption' : ''} } from '@org/ui-kit-react';

const airports = [
  { label: 'John F. Kennedy', value: 'JFK' },
  { label: 'Heathrow', value: 'LHR' },
  { label: 'Charles de Gaulle', value: 'CDG' },
  { label: 'Frankfurt', value: 'FRA' },
  { label: 'Schiphol', value: 'AMS' },
];`;

const airport = (name: string, body: string, state = false) => {
  const src = `${AIRPORT_SETUP(state)}

export function ${name}() {
${body}
}`;
  return { react: src, next: next(src.replace(`export function ${name}()`, 'export function Example()')) };
};

const RX = {
  Checkmark: airport('Checkmark', `  return <BapsListbox ariaLabel="Airport" options={airports} defaultValue="LHR" checkmark highlightOnSelect={false} />;`),
  MultipleAndMetaKey: airport('MultipleAndMetaKey', `  return (
    <>
      <BapsListbox ariaLabel="Airports" options={airports} multiple metaKeySelection={false} />
      <BapsListbox ariaLabel="Airports" options={airports} multiple metaKeySelection />
    </>
  );`),
  VirtualScroll: airport('VirtualScroll', `  const items = Array.from({ length: 10000 }, (_, i) => ({ label: 'Item #' + i, value: i }));
  return (
    <BapsListbox
      ariaLabel="Items"
      options={items}
      multiple
      checkbox
      filter
      metaKeySelection={false}
      virtualScroll
      virtualScrollItemSize={40}
      maxHeight="250px"
      striped
    />
  );`),
  DragDrop: airport('DragDrop', `  const [options, setOptions] = useState<BapsListboxOption[]>(airports);
  return <BapsListbox ariaLabel="Airports" options={options} dragdrop onReorder={setOptions} />;`, true),
  FocusBehavior: airport('FocusBehavior', `  return <BapsListbox ariaLabel="Airport" options={airports} autoOptionFocus selectOnFocus focusOnHover={false} />;`),
  EmptyMessages: airport('EmptyMessages', `  return (
    <>
      <BapsListbox ariaLabel="Nothing" options={[]} emptyMessage="No airports yet" />
      <BapsListbox ariaLabel="Airport" options={airports} filter emptyFilterMessage="No airport matches" />
    </>
  );`),
  InvalidAndFluid: airport('InvalidAndFluid', `  return (
    <>
      <BapsListbox ariaLabel="Airport" options={airports} invalid />
      <BapsListbox ariaLabel="Airport" options={airports} fluid />
    </>
  );`),
};

const SEVA = `${setupFor('listbox', false, '@org/ui-kit-react/styles')}

import { BapsListbox } from '@org/ui-kit-react';

const sevaTeams = [
  { label: 'Kitchen', value: 'kitchen' },
  { label: 'Parking', value: 'parking' },
  { label: 'Registration desk', value: 'registration' },
  { label: 'Sound and lighting', value: 'sound' },
  { label: 'Cleanup', value: 'cleanup' },
];

export function Example() {
  return (
    <div style={{ maxWidth: 320 }}>
      <BapsListbox ariaLabel="Seva teams" options={sevaTeams} multiple checkbox defaultValue={['kitchen', 'registration']} />
    </div>
  );
}`;

export const listboxSnippets: Record<string, SnippetSet> = {
  Example: {
    react: SEVA,
    next: next(SEVA),
    primeng: `<div style="max-width: 320px;">
  <baps-listbox
    ariaLabel="Seva teams"
    [options]="sevaTeams"
    optionLabel="label"
    optionValue="value"
    [multiple]="true"
    [checkbox]="true"
    [(ngModel)]="selectedTeams"
  />
</div>`,
  },
  ListboxPlayground: {
    react: component('defaultValue="NY"'),
    next: next(component('defaultValue="NY"')),
    primeng: `<baps-listbox ariaLabel="Cities" [options]="cities" optionLabel="name" optionValue="code" [(ngModel)]="selected" />`,
  },
  MultiSelectWithCheckboxes: {
    react: component('multiple checkbox defaultValue={["NY", "LDN"]}'),
    next: next(component('multiple checkbox defaultValue={["NY", "LDN"]}')),
    primeng: `<baps-listbox ariaLabel="Cities" [multiple]="true" [checkbox]="true" [options]="cities" optionLabel="name" optionValue="code" [(ngModel)]="selected" />`,
  },
  WithFiltering: {
    react: component('filter filterPlaceholder="Search cities"'),
    next: next(component('filter filterPlaceholder="Search cities"')),
    primeng: `<baps-listbox ariaLabel="Cities" [filter]="true" filterPlaceholder="Search cities" [options]="cities" optionLabel="name" />`,
  },
  Grouped: {
    react: `${SETUP}

const groupedCities = [
  { label: 'Germany', options: [{ label: 'Berlin', value: 'BER' }, { label: 'Frankfurt', value: 'FRA' }] },
  { label: 'USA', options: [{ label: 'Chicago', value: 'CHI' }, { label: 'Los Angeles', value: 'LAX' }] },
];

export function Example() {
  return <BapsListbox ariaLabel="Cities" options={groupedCities} />;
}`,
    next: next(`${SETUP}

const groupedCities = [
  { label: 'Germany', options: [{ label: 'Berlin', value: 'BER' }, { label: 'Frankfurt', value: 'FRA' }] },
  { label: 'USA', options: [{ label: 'Chicago', value: 'CHI' }, { label: 'Los Angeles', value: 'LAX' }] },
];

export function Example() {
  return <BapsListbox ariaLabel="Cities" options={groupedCities} />;
}`),
    primeng: `<baps-listbox ariaLabel="Cities" [group]="true" optionGroupLabel="label" optionGroupChildren="items" [options]="groups" />`,
  },
  RichTemplatePanelList: {
    react: `${SETUP}

const members = [
  { label: 'Ghanshyam Pandey', value: 'gp', title: 'Ghanshyam Pandey', subtitle: 'Nation Leader', avatarLabel: 'GP' },
  { label: 'Nilesh Patel', value: 'np', title: 'Nilesh Patel', subtitle: 'Regional Admin', avatarLabel: 'NP' },
];

export function Example() {
  return <BapsListbox ariaLabel="Members" options={members} />;
}`,
    next: next(`${SETUP}

const members = [
  { label: 'Ghanshyam Pandey', value: 'gp', title: 'Ghanshyam Pandey', subtitle: 'Nation Leader', avatarLabel: 'GP' },
  { label: 'Nilesh Patel', value: 'np', title: 'Nilesh Patel', subtitle: 'Regional Admin', avatarLabel: 'NP' },
];

export function Example() {
  return <BapsListbox ariaLabel="Members" options={members} />;
}`),
    primeng: `<!-- members is a field on your component; title, subtitle and avatarLabel (or avatarIcon)
     switch each row to the rich panel-list layout:
     members = [
       { title: 'Ghanshyam Pandey', subtitle: 'Nation Leader', avatarLabel: 'GP', value: 'user1' },
       { title: 'Nilesh Patel', subtitle: 'Regional Admin', avatarLabel: 'NP', value: 'user2' },
       { title: 'Vimal Shah', subtitle: 'Satsang Coordinator', avatarLabel: 'VS', value: 'user3', disabled: true },
       { title: 'Sanjay Sharma', subtitle: 'Donation Auditor', avatarLabel: 'SS', value: 'user4' },
       { title: 'Anish Mehta', subtitle: 'Event Volunteer', avatarIcon: 'pi-user', value: 'user5' },
     ] -->
<baps-listbox ariaLabel="Select an option" [options]="members" [(ngModel)]="selected" />`,
  },
  CustomTemplatesUsingPTemplate: {
    react: `${SETUP}

export function Example() {
  return (
    <BapsListbox
      ariaLabel="Cities"
      options={cities}
      renderOption={(option) => <strong>{option.label}</strong>}
    />
  );
}`,
    next: next(`${SETUP}

export function Example() {
  return (
    <BapsListbox
      ariaLabel="Cities"
      options={cities}
      renderOption={(option) => <strong>{option.label}</strong>}
    />
  );
}`),
    primeng: `<baps-listbox ariaLabel="Cities" [options]="cities">
  <ng-template pTemplate="item" let-city><strong>{{ city.name }}</strong></ng-template>
</baps-listbox>`,
  },
  DisabledAndInvalid: {
    react: `${SETUP}

export function Example() {
  return <>
    <BapsListbox ariaLabel="Invalid cities" options={cities} invalid />
    <BapsListbox ariaLabel="Disabled cities" options={cities} disabled />
  </>;
}`,
    next: next(`${SETUP}

export function Example() {
  return <>
    <BapsListbox ariaLabel="Invalid cities" options={cities} invalid />
    <BapsListbox ariaLabel="Disabled cities" options={cities} disabled />
  </>;
}`),
    primeng: `<baps-listbox ariaLabel="Invalid cities" styleClass="p-invalid" [options]="cities" />
<baps-listbox ariaLabel="Disabled cities" [disabled]="true" [options]="cities" />`,
  },
  Checkmark: {
    ...RX.Checkmark,
    primeng: `<baps-listbox ariaLabel="Airport" [options]="airports" optionLabel="label" optionValue="value" [checkmark]="true" [highlightOnSelect]="false" [(ngModel)]="selected" />`,
  },
  MultipleAndMetaKey: {
    ...RX.MultipleAndMetaKey,
    primeng: `<baps-listbox ariaLabel="Airports" [options]="airports" optionLabel="label" optionValue="value" [multiple]="true" [metaKeySelection]="false" [(ngModel)]="selected" />
<baps-listbox ariaLabel="Airports" [options]="airports" optionLabel="label" optionValue="value" [multiple]="true" [metaKeySelection]="true" [(ngModel)]="selectedWithMetaKey" />`,
  },
  VirtualScroll: {
    ...RX.VirtualScroll,
    primeng: `<!-- items is a field on your component, e.g.
     items = Array.from({ length: 10000 }, (_, i) => ({ label: 'Item #' + i, value: i })) -->
<baps-listbox ariaLabel="Items" [options]="items" optionLabel="label" optionValue="value" [multiple]="true" [checkbox]="true" [filter]="true" [metaKeySelection]="false" [virtualScroll]="true" [virtualScrollItemSize]="40" scrollHeight="250px" [striped]="true" [(ngModel)]="selected" />`,
  },
  DragDrop: {
    ...RX.DragDrop,
    primeng: `<baps-listbox ariaLabel="Airports" [options]="airports" optionLabel="label" optionValue="value" [dragdrop]="true" [(ngModel)]="selected" />`,
  },
  FocusBehavior: {
    ...RX.FocusBehavior,
    primeng: `<baps-listbox ariaLabel="Airport" [options]="airports" optionLabel="label" optionValue="value" [autoOptionFocus]="true" [selectOnFocus]="true" [focusOnHover]="false" [(ngModel)]="selected" />`,
  },
  EmptyMessages: {
    ...RX.EmptyMessages,
    primeng: `<baps-listbox ariaLabel="Airport" [options]="[]" emptyMessage="No airports yet" [(ngModel)]="selected" />
<baps-listbox ariaLabel="Airport" [options]="airports" optionLabel="label" optionValue="value" [filter]="true" emptyFilterMessage="No airport matches" [(ngModel)]="selected" />`,
  },
  InvalidAndFluid: {
    ...RX.InvalidAndFluid,
    primeng: `<baps-listbox ariaLabel="Airport" [options]="airports" optionLabel="label" optionValue="value" [invalid]="true" [(ngModel)]="selected" />
<baps-listbox ariaLabel="Airport" [options]="airports" optionLabel="label" optionValue="value" [fluid]="true" [(ngModel)]="selected" />`,
  },
};
