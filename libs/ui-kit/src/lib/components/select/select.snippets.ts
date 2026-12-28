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

/* Untitled UI parity examples: one volunteer list, one useState each. */
const VOLUNTEER_SETUP = (imports: string) => `${setupFor('select', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { ${imports} } from '@org/ui-kit-react';

const volunteers = [
  { label: 'Hari Patel', value: 'hp', handle: '@hari', online: true },
  { label: 'Meera Shah', value: 'ms', handle: '@meera', online: false },
  { label: 'Anil Desai', value: 'ad', handle: '@anil', online: true },
];`;

const volunteerPick = (name: string, imports: string, props: string, setup = VOLUNTEER_SETUP(imports), initial = "'hp'") => {
  const body = `export function ${name}() {
  const [value, setValue] = useState<string | null>(${initial});
  return (
    <BapsSelect
      ariaLabel="Volunteer"
      options={volunteers}
      value={value}
      onValueChange={(next) => setValue(next)}
      checkmark${props}
    />
  );
}`;
  return {
    react: `${setup}\n\n${body}`,
    next: "'use client';\n\n" + `${setup}\n\n${body.replace('export function', 'export default function')}`,
  };
};

const SEVA_SETUP = `${setupFor('select', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsIcon, BapsSelect } from '@org/ui-kit-react';

const sevas = [
  { label: 'Kitchen seva', value: 'kitchen', icon: 'home' },
  { label: 'Parking seva', value: 'parking', icon: 'map-pin' },
  { label: 'Sabha setup', value: 'sabha', icon: 'calendar' },
] as const;`;

const forSevas = (set: { react: string; next: string }) => {
  const swap = (code: string) => code.replace('ariaLabel="Volunteer"', 'ariaLabel="Seva"').replace('options={volunteers}', 'options={sevas}');
  return { react: swap(set.react), next: swap(set.next) };
};

const ROW_STYLE = `{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }`;

const UNTITLED: Record<string, SnippetSet> = {
  Checkmark: {
    ...volunteerPick('Checkmark', 'BapsSelect', ''),
    primeng: `<baps-select ariaLabel="Mandal lead" appendTo="body" [options]="volunteers" optionLabel="name" optionValue="code" [checkmark]="true" [(ngModel)]="value" />`,
  },
  LeadingIcon: {
    ...forSevas(volunteerPick('LeadingIcon', 'BapsIcon, BapsSelect', `
      renderOption={(option) => (
        <span style={${ROW_STYLE}}>
          <BapsIcon name={option.icon} size={20} />
          {option.label}
        </span>
      )}`, SEVA_SETUP, "'kitchen'")),
    primeng: `<baps-select ariaLabel="Seva" appendTo="body" [options]="sevas" optionLabel="name" optionValue="code" [checkmark]="true" [(ngModel)]="value">
  <ng-template pTemplate="selectedItem" let-option>
    @if (option) { <span class="seva-row"><baps-icon [name]="option.icon" [size]="20" />{{ option.name }}</span> }
  </ng-template>
  <ng-template pTemplate="item" let-option>
    <span class="seva-row"><baps-icon [name]="option.icon" [size]="20" />{{ option.name }}</span>
  </ng-template>
</baps-select>`,
  },
  AvatarOption: {
    ...volunteerPick('AvatarOption', 'BapsAvatar, BapsSelect', `
      renderOption={(option) => (
        <span style={${ROW_STYLE}}>
          <BapsAvatar size="xs" label={option.value.toUpperCase()} aria-hidden />
          {option.label} <span style={{ color: 'var(--color-mybky-text-muted)' }}>{option.handle}</span>
        </span>
      )}`),
    primeng: `<baps-select ariaLabel="Volunteer" appendTo="body" [options]="volunteers" optionLabel="name" optionValue="code" [checkmark]="true" [(ngModel)]="value">
  <ng-template pTemplate="selectedItem" let-option>
    @if (option) {
      <span class="volunteer-row"><baps-avatar size="xs" [label]="option.code.toUpperCase()" aria-hidden="true" />{{ option.name }} <span class="volunteer-handle">{{ option.handle }}</span></span>
    }
  </ng-template>
  <ng-template pTemplate="item" let-option>
    <span class="volunteer-row"><baps-avatar size="xs" [label]="option.code.toUpperCase()" aria-hidden="true" />{{ option.name }} <span class="volunteer-handle">{{ option.handle }}</span></span>
  </ng-template>
</baps-select>`,
  },
  DotOption: {
    ...volunteerPick('DotOption', 'BapsIndicator, BapsSelect', `
      renderOption={(option) => (
        <span style={${ROW_STYLE}}>
          <BapsIndicator size="s" severity={option.online ? 'success' : 'grey'} aria-label={option.online ? 'Online' : 'Offline'} />
          {option.label}
        </span>
      )}`),
    primeng: `<baps-select ariaLabel="Volunteer" appendTo="body" [options]="volunteers" optionLabel="name" optionValue="code" [checkmark]="true" [(ngModel)]="value">
  <ng-template pTemplate="selectedItem" let-option>
    @if (option) { <span class="volunteer-row"><baps-indicator size="s" [severity]="option.online ? 'success' : 'grey'" [ariaLabel]="option.online ? 'Online' : 'Offline'" />{{ option.name }}</span> }
  </ng-template>
  <ng-template pTemplate="item" let-option>
    <span class="volunteer-row"><baps-indicator size="s" [severity]="option.online ? 'success' : 'grey'" [ariaLabel]="option.online ? 'Online' : 'Offline'" />{{ option.name }}</span>
  </ng-template>
</baps-select>`,
  },
  LabelAndHint: (() => {
    const body = `export function LabelAndHint() {
  const [value, setValue] = useState<string | null>(null);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1-5)' }}>
      <span id="lead-label">Mandal lead</span>
      <BapsSelect
        ariaLabelledBy="lead-label lead-hint"
        options={volunteers}
        placeholder="Select a volunteer"
        value={value}
        onValueChange={(next) => setValue(next)}
        checkmark
      />
      <span id="lead-hint">They get the weekly sabha reminders.</span>
    </div>
  );
}`;
    const setup = VOLUNTEER_SETUP('BapsSelect');
    return {
      react: `${setup}\n\n${body}`,
      next: "'use client';\n\n" + `${setup}\n\n${body.replace('export function', 'export default function')}`,
      primeng: `<div class="field">
  <span id="lead-label">Mandal lead</span>
  <baps-select ariaLabelledBy="lead-label lead-hint" appendTo="body" [options]="volunteers" optionLabel="name" optionValue="code" placeholder="Select a volunteer" [checkmark]="true" [(ngModel)]="value" />
  <span id="lead-hint">They get the weekly sabha reminders.</span>
</div>`,
    };
  })(),
};

/* Untitled parity, second batch: each body is a whole component. */
const UNTITLED_SETUP = (imports: string, data: string) => `${setupFor('select', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { ${imports} } from '@org/ui-kit-react';

${data}`;

const VOLUNTEER_DATA = `const volunteers = [
  { label: 'Hari Patel', value: 'hp', handle: '@hari' },
  { label: 'Meera Shah', value: 'ms', handle: '@meera' },
  { label: 'Anil Desai', value: 'ad', handle: '@anil' },
];`;

const component = (name: string, setup: string, body: string): Pick<SnippetSet, 'react' | 'next'> => ({
  react: `${setup}\n\nexport function ${name}() {\n${body}\n}`,
  next: "'use client';\n\n" + `${setup}\n\nexport default function ${name}() {\n${body}\n}`,
});

const UNTITLED_MORE: Record<string, SnippetSet> = {
  Search: {
    ...component(
      'VolunteerSearch',
      UNTITLED_SETUP('BapsAutocomplete, BapsIcon, BapsInputGroup', `const volunteers = [
  { name: 'Hari Patel', handle: '@hari' },
  { name: 'Meera Shah', handle: '@meera' },
  { name: 'Anil Desai', handle: '@anil' },
];
type Volunteer = (typeof volunteers)[number];`),
      `  const [items, setItems] = useState<Volunteer[]>([]);
  const [value, setValue] = useState<Volunteer | string | null>(null);
  return (
    <BapsInputGroup
      leadingControl={<BapsIcon name="search" size="md" aria-hidden />}
      trailingControl={<kbd className="baps-input-group__shortcut">⌘K</kbd>}
    >
      <BapsAutocomplete
        ariaLabel="Search volunteers"
        placeholder="Search"
        optionLabel="name"
        suggestions={items}
        onComplete={({ query }) => setItems(volunteers.filter((v) => v.name.toLowerCase().includes(query.toLowerCase())))}
        renderItem={(v) => <span>{v.name} <span style={{ color: 'var(--color-mybky-text-muted)' }}>{v.handle}</span></span>}
        value={value}
        onValueChange={setValue}
      />
    </BapsInputGroup>
  );`,
    ),
    primeng: `<baps-input-group>
  <baps-icon input-group-leading-control name="search" size="md" aria-hidden="true" />
  <baps-autocomplete ariaLabel="Search volunteers" placeholder="Search" optionLabel="name"
    [suggestions]="items" (completeMethod)="items = find($event.query)" [(ngModel)]="value">
    <ng-template pTemplate="item" let-option>
      <span>{{ option.name }} <span class="volunteer-handle">{{ option.handle }}</span></span>
    </ng-template>
  </baps-autocomplete>
  <kbd input-group-trailing-control class="baps-input-group__shortcut">⌘K</kbd>
</baps-input-group>`,
  },
  Tags: {
    ...component(
      'SevaTags',
      UNTITLED_SETUP('BapsMultiSelect', `const sevas = [
  { label: 'Kitchen seva', value: 'kitchen' },
  { label: 'Parking seva', value: 'parking' },
  { label: 'Sabha setup', value: 'sabha' },
];`),
      `  const [value, setValue] = useState<readonly string[]>(['kitchen', 'sabha']);
  return (
    <BapsMultiSelect
      ariaLabel="Seva areas"
      display="chip"
      placeholder="Select sevas"
      options={sevas}
      value={value}
      onValueChange={setValue}
    />
  );`,
    ),
    primeng: `<baps-multi-select ariaLabel="Seva areas" appendTo="body" display="chip" placeholder="Select sevas"
  [options]="sevas" optionLabel="name" optionValue="code" [(ngModel)]="value" />`,
  },
  CustomFooter: {
    ...component(
      'MandalLead',
      UNTITLED_SETUP('BapsButton, BapsSelect', VOLUNTEER_DATA),
      `  const [value, setValue] = useState<string | null>(null);
  return (
    <BapsSelect
      ariaLabel="Mandal lead"
      placeholder="Select a volunteer"
      options={volunteers}
      value={value}
      onValueChange={(next) => setValue(next)}
      checkmark
      footer={
        <div className="baps-select-footer">
          <BapsButton label="Add a volunteer" variant="link" size="small" />
        </div>
      }
    />
  );`,
    ),
    primeng: `<baps-select ariaLabel="Mandal lead" appendTo="body" placeholder="Select a volunteer"
  [options]="volunteers" optionLabel="name" optionValue="code" [checkmark]="true" [(ngModel)]="value">
  <ng-template pTemplate="footer">
    <div class="baps-select-footer">
      <baps-button label="Add a volunteer" [link]="true" size="small" />
    </div>
  </ng-template>
</baps-select>`,
  },
  Sizes: {
    ...component(
      'Sizes',
      UNTITLED_SETUP('BapsSelect', VOLUNTEER_DATA),
      `  const [value, setValue] = useState<string | null>('hp');
  return (
    <>
      <BapsSelect size="small" ariaLabel="Small" options={volunteers} value={value} onValueChange={(next) => setValue(next)} />
      <BapsSelect ariaLabel="Default" options={volunteers} value={value} onValueChange={(next) => setValue(next)} />
      <BapsSelect size="large" ariaLabel="Large" options={volunteers} value={value} onValueChange={(next) => setValue(next)} />
    </>
  );`,
    ),
    primeng: `<baps-select size="small" ariaLabel="Small" appendTo="body" [options]="volunteers" optionLabel="name" optionValue="code" [(ngModel)]="value" />
<baps-select ariaLabel="Default" appendTo="body" [options]="volunteers" optionLabel="name" optionValue="code" [(ngModel)]="value" />
<baps-select size="large" ariaLabel="Large" appendTo="body" [options]="volunteers" optionLabel="name" optionValue="code" [(ngModel)]="value" />`,
  },
  Disabled: {
    ...component(
      'Disabled',
      UNTITLED_SETUP('BapsSelect', VOLUNTEER_DATA),
      `  const [value] = useState<string | null>('ms');
  return (
    <>
      <BapsSelect disabled ariaLabel="Mandal lead" placeholder="Select a volunteer" options={volunteers} />
      <BapsSelect disabled ariaLabel="Sabha coordinator" options={volunteers} value={value} />
    </>
  );`,
    ),
    primeng: `<baps-select [disabled]="true" ariaLabel="Mandal lead" placeholder="Select a volunteer" [options]="volunteers" optionLabel="name" optionValue="code" [(ngModel)]="empty" />
<baps-select [disabled]="true" ariaLabel="Sabha coordinator" [options]="volunteers" optionLabel="name" optionValue="code" [(ngModel)]="value" />`,
  },
};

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
  ...UNTITLED,
  ...UNTITLED_MORE,
};
