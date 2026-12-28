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

const SETUP = `${setupFor('select', false, '@org/ui-kit-react/styles')}

import { BapsMultiSelect } from '@org/ui-kit-react';

const cities = [
  { label: 'Ahmedabad', value: 'AMD' },
  { label: 'London', value: 'LDN' },
  { label: 'Nairobi', value: 'NBO' },
  { label: 'Toronto', value: 'TOR' },
];`;

const component = (props: string) => `${SETUP}

export function Example() {
  return <BapsMultiSelect ariaLabel="Select cities" options={cities} ${props} />;
}`;

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example()', 'export default function Example()')}`;


/* Sampark examples with state, as [(ngModel)]. */
const STATE_SETUP = (extra = '') => `${setupFor('select', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsMultiSelect${extra} } from '@org/ui-kit-react';

const cities = [
  { label: 'Ahmedabad', value: 'AMD' },
  { label: 'London', value: 'LDN' },
  { label: 'Nairobi', value: 'NBO' },
  { label: 'New Jersey', value: 'NJ' },
  { label: 'Toronto', value: 'TOR' },
];`;

/* Untitled parity: the seva list, one useState per example. */
const sevaful = (name: string, imports: string, body: string): Pick<SnippetSet, 'react' | 'next'> => {
  const setup = `${setupFor('select', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { ${imports} } from '@org/ui-kit-react';

const sevas = [
  { label: 'Kitchen seva', value: 'kitchen', icon: 'home' },
  { label: 'Parking seva', value: 'parking', icon: 'map-pin' },
  { label: 'Sabha setup', value: 'sabha', icon: 'calendar' },
  { label: 'Welcome desk', value: 'welcome', icon: 'user' },
] as const;`;
  const src = `${setup}\n\nexport function ${name}() {\n${body}\n}`;
  return { react: src, next: next(src.replace(`export function ${name}()`, 'export function Example()')) };
};

const stateful = (name: string, body: string, extra = '') => {
  const src = `${STATE_SETUP(extra)}

export function ${name}() {
${body}
}`;
  return { react: src, next: next(src.replace(`export function ${name}()`, 'export function Example()')) };
};

const RM = {
  ItemTemplate: stateful('ItemTemplate', `  const [selected, setSelected] = useState<readonly string[]>([]);
  return (
    <BapsMultiSelect
      brand="sampark"
      ariaLabel="Select cities"
      options={cities}
      value={selected}
      onValueChange={setSelected}
      renderOption={(option) => (
        <span>
          <strong>{option.value}</strong> · {option.label}
        </span>
      )}
    />
  );`),
  LockedValues: stateful('LockedValues', `  const [locked, setLocked] = useState<readonly string[]>(['AMD', 'LDN']);
  const [atLeastOne, setAtLeastOne] = useState<readonly string[]>(['LDN']);
  return (
    <>
      <BapsMultiSelect brand="sampark" ariaLabel="Locked cities" display="chip" options={cities} lockedValues={['AMD']} value={locked} onValueChange={setLocked} />
      <BapsMultiSelect brand="sampark" ariaLabel="At least one city" options={cities} keepOneSelected value={atLeastOne} onValueChange={setAtLeastOne} />
    </>
  );`),
  ChipOverflow: stateful('ChipOverflow', `  const [selected, setSelected] = useState<readonly string[]>(['AMD', 'LDN', 'NBO', 'NJ']);
  return (
    <BapsMultiSelect
      brand="sampark"
      ariaLabel="Cities"
      display="chip"
      chipOverflow
      maxSelectedLabels={2}
      options={cities}
      lockedValues={['AMD']}
      value={selected}
      onValueChange={setSelected}
    />
  );`),
  SamparkScrimCatchesOutsideClick: stateful('SamparkScrimCatchesOutsideClick', `  // On a Sampark page (<html class="baps-ds-sampark">) the kit CSS puts a
  // scrim behind the open panel, so a click outside closes only the panel.
  const [selected, setSelected] = useState<readonly string[]>(['AMD']);
  return <BapsMultiSelect brand="sampark" ariaLabel="Cities on a Sampark page" options={cities} value={selected} onValueChange={setSelected} />;`),
  SamparkFilterSelectAllFooter: stateful('SamparkFilterSelectAllFooter', `  const [fields, setFields] = useState<readonly string[]>([]);
  return (
    <>
      <BapsMultiSelect
        brand="sampark"
        ariaLabel="Then by"
        placeholder="Select field(s)"
        filter
        filterPlaceholder="Search"
        showToggleAll
        options={cities}
        value={fields}
        onValueChange={setFields}
        footer={<BapsButton brand="sampark" label="Add field(s)" disabled={!fields.length} />}
      />
      <BapsMultiSelect brand="sampark" ariaLabel="Locked field" placeholder="Select field(s)" options={cities} disabled />
    </>
  );`, ', BapsButton'),
};

const EXAMPLE_REACT = `${setupFor('select', false, '@org/ui-kit-react/styles')}

import { BapsMultiSelect } from '@org/ui-kit-react';

const volunteers = [
  { label: 'Nilesh Patel', value: 'NP' },
  { label: 'Priya Shah', value: 'PS' },
  { label: 'Ketan Desai', value: 'KD' },
  { label: 'Meera Joshi', value: 'MJ' },
  { label: 'Rahul Mehta', value: 'RM' },
];

export function Example() {
  return (
    <div style={{ maxWidth: '22rem', display: 'flex', flexDirection: 'column', gap: 8 }}>
      <span id="shift-volunteers">Morning shift volunteers</span>
      <BapsMultiSelect
        ariaLabelledBy="shift-volunteers"
        options={volunteers}
        display="chip"
        placeholder="Add volunteers"
        defaultValue={['NP', 'PS']}
      />
    </div>
  );
}`;

export const multiSelectSnippets: Record<string, SnippetSet> = {
  Example: {
    react: EXAMPLE_REACT,
    next: next(EXAMPLE_REACT),
    primeng: `<div style="max-width: 22rem; display:flex; flex-direction:column; gap:8px;">
  <span id="shift-volunteers">Morning shift volunteers</span>
  <baps-multi-select
    ariaLabelledBy="shift-volunteers"
    appendTo="body"
    display="chip"
    optionLabel="name"
    placeholder="Add volunteers"
    [options]="volunteers"
    [(ngModel)]="selected"
  />
</div>`,
  },
  Default: {
    react: component('placeholder="Select cities"'),
    next: next(component('placeholder="Select cities"')),
    primeng: `<baps-multi-select ariaLabel="Select cities" appendTo="body" [options]="cities" optionLabel="name" placeholder="Select cities" />`,
  },
  Chips: {
    react: component('display="chip" defaultValue={["AMD", "NBO"]}'),
    next: next(component('display="chip" defaultValue={["AMD", "NBO"]}')),
    primeng: `<baps-multi-select ariaLabel="Select cities" appendTo="body" display="chip" [options]="cities" optionLabel="name" [(ngModel)]="selected" />`,
  },
  FilterAndSelectAll: {
    react: component('filter filterPlaceholder="Search cities" showToggleAll'),
    next: next(
      component('filter filterPlaceholder="Search cities" showToggleAll'),
    ),
    primeng: `<baps-multi-select ariaLabel="Select cities" appendTo="body" [filter]="true" filterPlaceholder="Search cities" [showToggleAll]="true" [options]="cities" optionLabel="name" />`,
  },
  Grouped: {
    react: `${SETUP}

const groupedCities = [
  { label: 'India', options: [{ label: 'Ahmedabad', value: 'AMD' }, { label: 'Mumbai', value: 'BOM' }] },
  { label: 'UK', options: [{ label: 'London', value: 'LDN' }, { label: 'Leicester', value: 'LEI' }] },
];

export function Example() {
  return <BapsMultiSelect ariaLabel="Select cities" options={groupedCities} />;
}`,
    next: next(`${SETUP}

const groupedCities = [
  { label: 'India', options: [{ label: 'Ahmedabad', value: 'AMD' }, { label: 'Mumbai', value: 'BOM' }] },
  { label: 'UK', options: [{ label: 'London', value: 'LDN' }, { label: 'Leicester', value: 'LEI' }] },
];

export function Example() {
  return <BapsMultiSelect ariaLabel="Select cities" options={groupedCities} />;
}`),
    primeng: `<baps-multi-select ariaLabel="Select cities" appendTo="body" [group]="true" optionGroupLabel="region" optionGroupChildren="cities" optionLabel="name" [options]="groups" />`,
  },
  Sizes: {
    primeng: `<baps-multi-select ariaLabel="Select cities" appendTo="body" size="small" [options]="cities" optionLabel="name" placeholder="Small" [(ngModel)]="small" />
<baps-multi-select ariaLabel="Select cities" appendTo="body" [options]="cities" optionLabel="name" placeholder="Default" [(ngModel)]="medium" />
<baps-multi-select ariaLabel="Select cities" appendTo="body" size="large" [options]="cities" optionLabel="name" placeholder="Large" [(ngModel)]="large" />`,
    react: `${SETUP}

export function Example() {
  return <>
    <BapsMultiSelect ariaLabel="Small cities" options={cities} size="small" />
    <BapsMultiSelect ariaLabel="Default cities" options={cities} />
    <BapsMultiSelect ariaLabel="Large cities" options={cities} size="large" />
  </>;
}`,
    next: next(`${SETUP}

export function Example() {
  return <>
    <BapsMultiSelect ariaLabel="Small cities" options={cities} size="small" />
    <BapsMultiSelect ariaLabel="Default cities" options={cities} />
    <BapsMultiSelect ariaLabel="Large cities" options={cities} size="large" />
  </>;
}`),
  },
  Brands: {
    primeng: `<baps-multi-select ariaLabel="Select cities" appendTo="body" brand="mybky" [options]="cities" optionLabel="name" placeholder="MyBKY" [(ngModel)]="mybky" />
<baps-multi-select ariaLabel="Select cities" appendTo="body" brand="sampark" [options]="cities" optionLabel="name" placeholder="Sampark" [(ngModel)]="sampark" />`,
    react: `${SETUP}

export function Example() {
  return <>
    <BapsMultiSelect ariaLabel="MyBKY cities" options={cities} brand="mybky" />
    <BapsMultiSelect ariaLabel="Sampark cities" options={cities} brand="sampark" />
  </>;
}`,
    next: next(`${SETUP}

export function Example() {
  return <>
    <BapsMultiSelect ariaLabel="MyBKY cities" options={cities} brand="mybky" />
    <BapsMultiSelect ariaLabel="Sampark cities" options={cities} brand="sampark" />
  </>;
}`),
  },
  Disabled: {
    react: component('disabled defaultValue={["AMD"]}'),
    next: next(component('disabled defaultValue={["AMD"]}')),
    primeng: `<baps-multi-select ariaLabel="Select cities" [disabled]="true" [options]="cities" optionLabel="name" [(ngModel)]="selected" />`,
  },
  ItemTemplate: {
    ...RM.ItemTemplate,
    primeng: `<baps-multi-select brand="sampark" ariaLabel="Select cities" appendTo="body" optionLabel="name" optionValue="code" [options]="cities" [(ngModel)]="selected">
  <ng-template pTemplate="item" let-option>
    <span><strong>{{ option.code }}</strong> · {{ option.name }}</span>
  </ng-template>
</baps-multi-select>`,
  },
  LockedValues: {
    ...RM.LockedValues,
    primeng: `<baps-multi-select brand="sampark" ariaLabel="Locked cities" appendTo="body" display="chip" optionLabel="name" optionValue="code" [options]="cities" [lockedValues]="['AMD']" [(ngModel)]="selected" />
<baps-multi-select brand="sampark" ariaLabel="At least one city" appendTo="body" optionLabel="name" optionValue="code" [options]="cities" [keepOneSelected]="true" [(ngModel)]="selected" />`,
  },
  ChipOverflow: {
    ...RM.ChipOverflow,
    primeng: `<baps-multi-select brand="sampark" ariaLabel="Cities" appendTo="body" display="chip" [chipOverflow]="true" [maxSelectedLabels]="2" optionLabel="name" optionValue="code" [options]="cities" [lockedValues]="['AMD']" [(ngModel)]="selected" />`,
  },
  SamparkScrimCatchesOutsideClick: {
    ...RM.SamparkScrimCatchesOutsideClick,
    primeng: `<baps-multi-select brand="sampark" ariaLabel="Cities on a Sampark page" appendTo="body" optionLabel="name" optionValue="code" [options]="options" [(ngModel)]="model" />`,
  },
  // pTemplate needs SharedModule from primeng/api in the host's imports.
  SamparkFilterSelectAllFooter: {
    ...RM.SamparkFilterSelectAllFooter,
    primeng: `<baps-multi-select brand="sampark" ariaLabel="Then by" appendTo="body" optionLabel="name" placeholder="Select field(s)" [filter]="true" filterPlaceholder="Search" [showToggleAll]="true" [options]="options" [(ngModel)]="model">
  <ng-template pTemplate="footer">
    <baps-button brand="sampark" label="Add field(s)" [disabled]="!model?.length" />
  </ng-template>
</baps-multi-select>

<baps-multi-select brand="sampark" ariaLabel="Locked field" optionLabel="name" placeholder="Select field(s)" [options]="options" [disabled]="true" />`,
  },
  IconLeading: {
    ...sevaful('IconLeading', 'BapsIcon, BapsMultiSelect', `  const [value, setValue] = useState<readonly string[]>(['kitchen']);
  return (
    <BapsMultiSelect
      ariaLabel="Seva areas"
      placeholder="Select sevas"
      options={sevas}
      value={value}
      onValueChange={setValue}
      renderOption={(option) => (
        <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <BapsIcon name={option.icon} size="md" aria-hidden />
          {option.label}
        </span>
      )}
    />
  );`),
    primeng: `<baps-multi-select ariaLabel="Seva areas" appendTo="body" placeholder="Select sevas"
  [options]="sevas" optionLabel="name" optionValue="code" [(ngModel)]="value">
  <ng-template pTemplate="item" let-option>
    <span class="seva-row"><baps-icon [name]="option.icon" size="md" aria-hidden="true" />{{ option.name }}</span>
  </ng-template>
</baps-multi-select>`,
  },
  CustomFooter: {
    ...sevaful('SevaAreas', 'BapsButton, BapsMultiSelect', `  const [value, setValue] = useState<readonly string[]>(['kitchen']);
  return (
    <BapsMultiSelect
      ariaLabel="Seva areas"
      placeholder="Select sevas"
      showHeader={false}
      options={sevas}
      value={value}
      onValueChange={setValue}
      footer={
        <div className="baps-select-footer">
          <BapsButton label="Reset" variant="link" severity="secondary" size="small" onClick={() => setValue([])} />
          <BapsButton label="Select all" severity="secondary" outlined size="small" onClick={() => setValue(sevas.map((s) => s.value))} />
        </div>
      }
    />
  );`),
    primeng: `<baps-multi-select ariaLabel="Seva areas" appendTo="body" placeholder="Select sevas" [showHeader]="false"
  [options]="sevas" optionLabel="name" optionValue="code" [(ngModel)]="value">
  <ng-template pTemplate="footer">
    <div class="baps-select-footer">
      <baps-button label="Reset" [link]="true" severity="secondary" size="small" (click)="value = []" />
      <baps-button label="Select all" severity="secondary" [outlined]="true" size="small" (click)="value = allSevaCodes" />
    </div>
  </ng-template>
</baps-multi-select>`,
  },
};
