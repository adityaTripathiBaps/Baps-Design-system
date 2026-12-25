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

import { BapsSelect } from '@org/ui-kit-react';

const cities = [
  { label: 'New York', value: 'NY' },
  { label: 'Rome', value: 'RM' },
  { label: 'London', value: 'LDN' },
];`;

const EXAMPLE = `${SETUP}

export function Default() {
  return (
    <BapsSelect
      ariaLabel="City"
      options={cities}
      placeholder="Select a city"
      filter
      showClear
    />
  );
}`;


/* Role examples: one controlled select each, as [(ngModel)]="role". */
const ROLE_SETUP = `${setupFor('select', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsSelect } from '@org/ui-kit-react';

const roles = [
  { label: 'Region', value: 'R' },
  { label: 'Centre', value: 'C' },
];`;

const role = (name: string, props: string, initial = "'R'") => {
  const body = `export function ${name}() {
  const [role, setRole] = useState<string | null>(${initial});
  return (
    <BapsSelect
      brand="sampark"
      ariaLabel="Role"
      options={roles}
      value={role}
      onValueChange={(next) => setRole(next)}${props}
    />
  );
}`;
  return {
    react: `${ROLE_SETUP}\n\n${body}`,
    next: "'use client';\n\n" + `${ROLE_SETUP}\n\n${body.replace('export function', 'export default function')}`,
  };
};

const R = {
  ItemTemplate: role(
    'ItemTemplate',
    `
      renderOption={(option) => (
        <span>
          <strong>{option.value}</strong> · {option.label}
        </span>
      )}`,
  ),
  ToggleOnClick: role('ToggleOnClick', `
      toggleOnClick`),
  Loading: role('Loading', `
      placeholder="Loading roles"
      loading`, 'null'),
};

const CENTRE_EXAMPLE = `${setupFor('select', false, '@org/ui-kit-react/styles')}

import { BapsSelect } from '@org/ui-kit-react';

const centres = ['Robbinsville', 'Edison', 'Atlanta', 'Chicago', 'Houston', 'Toronto'].map((c) => ({ label: c, value: c }));

export function Example() {
  return (
    <>
      <span id="centre-label">Centre</span>
      <BapsSelect
        ariaLabelledBy="centre-label"
        options={centres}
        placeholder="Choose a centre"
        filter
        filterPlaceholder="Search centres"
      />
    </>
  );
}`;

export const selectSnippets: Record<string, SnippetSet> = {
  Example: {
    react: CENTRE_EXAMPLE,
    next: `'use client';

${CENTRE_EXAMPLE.replace('export function Example()', 'export default function Example()')}`,
    primeng: `<span id="centre-label">Centre</span>
<baps-select
  ariaLabelledBy="centre-label"
  appendTo="body"
  [options]="centres"
  placeholder="Choose a centre"
  [filter]="true"
  filterPlaceholder="Search centres"
  [(ngModel)]="centre"
/>`,
  },
  Default: {
    react: EXAMPLE,
    next: `'use client';

${EXAMPLE.replace('export function Default()', 'export default function Default()')}`,
    primeng: `<baps-select
  ariaLabel="City"
  appendTo="body"
  [options]="cities"
  optionLabel="name"
  optionValue="code"
  placeholder="Select a city"
  [filter]="true"
  [showClear]="true"
/>`,
  },
  ItemTemplate: {
    ...R.ItemTemplate,
    primeng: `<baps-select brand="sampark" ariaLabel="Role" appendTo="body" [options]="roles" optionLabel="name" optionValue="code" [(ngModel)]="role">
  <ng-template pTemplate="item" let-option>
    <span><strong>{{ option.code }}</strong> · {{ option.name }}</span>
  </ng-template>
</baps-select>`,
  },
  ToggleOnClick: {
    ...R.ToggleOnClick,
    primeng: `<baps-select brand="sampark" ariaLabel="Role" [options]="roles" optionLabel="name" optionValue="code" [toggleOnClick]="true" [(ngModel)]="role" />`,
  },
  Loading: {
    ...R.Loading,
    primeng: `<baps-select brand="sampark" ariaLabel="Role" placeholder="Loading roles" [options]="roles" optionLabel="name" [loading]="true" />`,
  },
};
