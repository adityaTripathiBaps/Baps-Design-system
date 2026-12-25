/**
 * Framework snippets for the AutoComplete docs page, keyed by story export name.
 *
 * Angular: every example assumes the host component has `items`, `value`
 * and a `search(query)` that returns the matching suggestions (strings for
 * Basic, `{ name, code }` objects otherwise).
 *
 * React / Next: BapsAutocomplete from @org/ui-kit-react, PrimeNG
 * AutoComplete's markup and behaviour, styled by autocomplete.css. The
 * consumer filters in `onComplete` and passes `suggestions`.
 *
 * Custom: the field, and where it matters the open panel, as static markup.
 * The panel goes on <body>, positioned under the field. Asking for matches,
 * arrow keys, Enter, Escape and aria-activedescendant are yours to wire.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

/* ── React ──────────────────────────────────────────────────────────── */

const CITIES = `const CITIES = [
  { name: 'Robbinsville', code: 'C0' },
  { name: 'Edison', code: 'C1' },
  { name: 'Atlanta', code: 'C4' },
  { name: 'Toronto', code: 'C9' },
  { name: 'London', code: 'C10' },
];
type City = (typeof CITIES)[number];

const search = (query: string) =>
  CITIES.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()));`;

const react = (props: string, opts: { body?: string; data?: string; type?: string } = {}) => `${setupFor('autocomplete', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsAutocomplete } from '@org/ui-kit-react';

${opts.data ?? CITIES}

export function Example() {
  const [items, setItems] = useState<${opts.type ?? 'City'}[]>([]);
  const [value, setValue] = useState<${opts.type ?? 'City'} | string | null>(null);
  return (
${opts.body ?? `    <BapsAutocomplete
      ariaLabel="City"${props}
      suggestions={items}
      onComplete={({ query }) => setItems(search(query))}
      value={value}
      onValueChange={setValue}
    />`}
  );
}`;

const reactCity = (props: string) => react(`\n      optionLabel="name"${props}`);

/* ── Custom ─────────────────────────────────────────────────────────── */

const CHEVRON = `<svg class="p-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" focusable="false"><!-- chevron-down glyph --></svg>`;
const TIMES = `<svg class="p-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" focusable="false"><!-- times glyph --></svg>`;

interface FieldOpts {
  label?: string;
  value?: string;
  placeholder?: string;
  dropdown?: boolean;
  clear?: boolean;
  size?: 'sm' | 'lg';
  filled?: boolean;
  invalid?: boolean;
  disabled?: boolean;
  fluid?: boolean;
  open?: boolean;
}

const fieldMarkup = (o: FieldOpts = {}) => {
  const input = [
    'p-autocomplete-input p-component p-inputtext',
    o.value && 'p-filled',
    o.invalid && 'p-invalid',
    o.filled && 'p-variant-filled',
    o.size && `p-inputtext-${o.size}`,
    o.fluid && 'p-inputtext-fluid',
  ].filter(Boolean).join(' ');
  const root = ['p-autocomplete p-component p-inputwrapper', o.fluid && 'p-autocomplete-fluid', o.value && 'p-inputwrapper-filled', o.open && 'p-focus p-inputwrapper-focus p-autocomplete-open'].filter(Boolean).join(' ');
  return `<baps-autocomplete>
  <div class="${root}" style="position: relative">
    <input type="text" role="combobox" aria-autocomplete="list" aria-label="${o.label ?? 'City'}" aria-expanded="${o.open ? 'true' : 'false'}"${o.open ? ' aria-controls="city-list"' : ''}${o.invalid ? ' aria-invalid="true"' : ''} autocomplete="off" class="${input}" value="${o.value ?? ''}"${o.placeholder ? ` placeholder="${o.placeholder}"` : ''}${o.disabled ? ' disabled' : ''}>${
      o.clear && o.value ? `\n    <button type="button" class="p-autocomplete-clear-icon baps-selection-clear" aria-label="Clear">${TIMES}</button>` : ''
    }${o.dropdown ? `\n    <button type="button" class="p-autocomplete-dropdown" aria-label="Show suggestions"${o.disabled ? ' disabled' : ''}>${CHEVRON}</button>` : ''}
  </div>
</baps-autocomplete>`;
};

const option = (label: string, i: number, n: number, focus = false) =>
  `      <li id="city-option-${i}" role="option" class="p-autocomplete-option${focus ? ' p-focus' : ''}" aria-label="${label}" aria-selected="false" aria-setsize="${n}" aria-posinset="${i + 1}"><span>${label}</span></li>`;

const panel = (rows: string, extra: { header?: string; footer?: string; height?: string } = {}) => `

<!-- On <body>, positioned under the field while it is open. -->
<div class="p-autocomplete-overlay p-component p-component-overlay" style="position: absolute; z-index: 1001">${extra.header ? `\n  ${extra.header}` : ''}
  <div class="p-autocomplete-list-container" style="max-height: ${extra.height ?? '200px'}">
    <ul role="listbox" id="city-list" class="p-autocomplete-list" aria-label="Option List">
${rows}
    </ul>
  </div>${extra.footer ? `\n  ${extra.footer}` : ''}
</div>`;

const NAMES = ['Atlanta', 'Toronto', 'Ahmedabad'];
const openList = NAMES.map((n, i) => option(n, i, NAMES.length, i === 0)).join('\n');
const customOpen = (o: FieldOpts = {}, extra?: Parameters<typeof panel>[1], rows = openList) =>
  fieldMarkup({ value: 'a', open: true, ...o }) + panel(rows, extra);

/* ── Angular ────────────────────────────────────────────────────────── */

const field = (attrs: string) => `<baps-autocomplete
  ariaLabel="City"
${attrs}
  [suggestions]="items"
  (completeMethod)="items = search($event.query)"
  [(ngModel)]="value"
/>`;

const set = (react: string, primeng: string, custom: string): SnippetSet => ({
  react,
  next: `'use client';\n\n${react.replace('export function Example()', 'export default function Example()')}`,
  primeng,
  custom,
  interactive: true,
});

const GROUP_DATA = `const GROUPS = [
  { label: 'United States', items: [{ label: 'Atlanta', value: 'C4' }, { label: 'Edison', value: 'C1' }] },
  { label: 'India', items: [{ label: 'Ahmedabad', value: 'C13' }, { label: 'Sarangpur', value: 'C14' }] },
];
type Group = (typeof GROUPS)[number];

const search = (query: string) =>
  GROUPS.map((g) => ({ ...g, items: g.items.filter((i) => i.label.toLowerCase().includes(query.toLowerCase())) }))
    .filter((g) => g.items.length);`;

const groupRows = [
  '      <li class="p-autocomplete-option-group" role="option" aria-selected="false"><span>United States</span></li>',
  option('Atlanta', 0, 3, true),
  '      <li class="p-autocomplete-option-group" role="option" aria-selected="false"><span>India</span></li>',
  option('Ahmedabad', 1, 3),
  option('Sarangpur', 2, 3),
].join('\n');

const sizesReact = react('', {
  body: `    <div style={{ display: 'grid', gap: 'var(--space-3)' }}>
      {(['small', undefined, 'large'] as const).map((size) => (
        <BapsAutocomplete
          key={size ?? 'normal'}
          ariaLabel={size ?? 'normal'}
          optionLabel="name"
          size={size}
          suggestions={items}
          onComplete={({ query }) => setItems(search(query))}
          value={value}
          onValueChange={setValue}
        />
      ))}
    </div>`,
});

const statesReact = react('', {
  body: `    <div style={{ display: 'grid', gap: 'var(--space-3)' }}>
      <BapsAutocomplete ariaLabel="Filled" optionLabel="name" variant="filled"
        suggestions={items} onComplete={({ query }) => setItems(search(query))} value={value} onValueChange={setValue} />
      <BapsAutocomplete ariaLabel="Invalid" optionLabel="name" invalid placeholder="Search"
        suggestions={items} onComplete={({ query }) => setItems(search(query))} />
      <BapsAutocomplete ariaLabel="Disabled" optionLabel="name" disabled placeholder="Disabled" suggestions={[]} />
    </div>`,
});

const VOLUNTEERS = `const VOLUNTEERS = [
  { name: 'Nilesh Patel' },
  { name: 'Priya Shah' },
  { name: 'Ketan Desai' },
  { name: 'Anjali Mehta' },
  { name: 'Ravi Joshi' },
];
type Volunteer = (typeof VOLUNTEERS)[number];

const search = (query: string) =>
  VOLUNTEERS.filter((v) => v.name.toLowerCase().includes(query.toLowerCase()));`;

const exampleReact = react('', {
  data: VOLUNTEERS,
  type: 'Volunteer',
  body: `    <label style={{ display: 'grid', gap: 'var(--space-1)', maxWidth: '20rem' }}>
      <span>Shift lead</span>
      <BapsAutocomplete
        ariaLabel="Shift lead"
        optionLabel="name"
        placeholder="Search by name"
        forceSelection
        suggestions={items}
        onComplete={({ query }) => setItems(search(query))}
        value={value}
        onValueChange={setValue}
      />
    </label>`,
});

export const autocompleteSnippets: Record<string, SnippetSet> = {
  // The page's opening example. No `custom`: it is a use case, not an axis,
  // and the Playground's Custom tab already shows the open panel.
  Example: {
    react: exampleReact,
    next: `'use client';\n\n${exampleReact.replace('export function Example()', 'export default function Example()')}`,
    primeng: `<label style="display:grid; gap:var(--space-1); max-width:20rem">
  <span>Shift lead</span>
  <baps-autocomplete
    ariaLabel="Shift lead"
    optionLabel="name"
    placeholder="Search by name"
    [forceSelection]="true"
    [suggestions]="items"
    (completeMethod)="items = search($event.query)"
    [(ngModel)]="value"
  />
</label>`,
    interactive: true,
  },
  Playground: set(
    reactCity('\n      placeholder="Search a city"'),
    field('  optionLabel="name"\n  placeholder="Search a city"'),
    customOpen({ placeholder: 'Search a city' }),
  ),
  Basic: set(
    react('\n      placeholder="Type a city"', {
      data: `const CITIES = ['Robbinsville', 'Edison', 'Atlanta', 'Toronto', 'London'];

const search = (query: string) =>
  CITIES.filter((c) => c.toLowerCase().includes(query.toLowerCase()));`,
      type: 'string',
    }),
    `@Component({
  imports: [BapsAutocomplete, FormsModule],
  template: \`
    ${field('  placeholder="Type a city"').replace(/\n/g, '\n    ')}
  \`,
})
export class CityField {
  items: string[] = [];
  value: string | null = null;
  private readonly cities = ['Robbinsville', 'Edison', 'Atlanta', 'Toronto', 'London'];

  search(query: string): string[] {
    const q = query.toLowerCase();
    return this.cities.filter((c) => c.toLowerCase().includes(q));
  }
}`,
    customOpen({ placeholder: 'Type a city' }),
  ),
  Objects: set(
    reactCity('\n      placeholder="Search a city"'),
    field('  optionLabel="name"\n  placeholder="Search a city"'),
    customOpen({ placeholder: 'Search a city' }),
  ),
  Dropdown: set(
    reactCity('\n      dropdown\n      dropdownAriaLabel="Show all cities"'),
    field('  optionLabel="name"\n  [dropdown]="true"'),
    customOpen({ dropdown: true }),
  ),
  ForceSelection: set(
    reactCity('\n      forceSelection'),
    field('  optionLabel="name"\n  [forceSelection]="true"'),
    `<!-- On blur, text that matches no suggestion is cleared. -->\n${fieldMarkup()}`,
  ),
  Group: set(
    react(
      `\n      group\n      optionLabel="label"\n      optionGroupLabel="label"\n      optionGroupChildren="items"\n      scrollHeight="250px"`,
      { data: GROUP_DATA, type: 'Group' },
    ),
    field(`  [group]="true"
  optionLabel="label"
  optionGroupLabel="label"
  optionGroupChildren="items"
  scrollHeight="250px"`),
    customOpen({}, { height: '250px' }, groupRows),
  ),
  Template: set(
    react('', {
      body: `    <BapsAutocomplete
      ariaLabel="City"
      optionLabel="name"
      suggestions={items}
      onComplete={({ query }) => setItems(search(query))}
      value={value}
      onValueChange={setValue}
      header={<div>Available cities</div>}
      renderItem={(city) => (
        <span>
          {city.name} <small>{city.code}</small>
        </span>
      )}
      footer={<div>Type to narrow the list</div>}
    />`,
    }),
    `<baps-autocomplete
  ariaLabel="City"
  optionLabel="name"
  [suggestions]="items"
  (completeMethod)="items = search($event.query)"
  [(ngModel)]="value"
>
  <ng-template pTemplate="header">
    <div>Available cities</div>
  </ng-template>
  <ng-template pTemplate="item" let-city>
    <span>{{ city.name }} <small>{{ city.code }}</small></span>
  </ng-template>
  <ng-template pTemplate="footer">
    <div>Type to narrow the list</div>
  </ng-template>
</baps-autocomplete>`,
    customOpen({}, { header: '<div>Available cities</div>', footer: '<div>Type to narrow the list</div>' }),
  ),
  ClearIcon: set(
    reactCity('\n      showClear'),
    field('  optionLabel="name"\n  [showClear]="true"'),
    fieldMarkup({ value: 'Robbinsville', clear: true }),
  ),
  Sizes: set(
    sizesReact,
    `<baps-autocomplete ariaLabel="Small" optionLabel="name" size="small" [suggestions]="items" (completeMethod)="items = search($event.query)" [(ngModel)]="small" />
<baps-autocomplete ariaLabel="Normal" optionLabel="name" [suggestions]="items" (completeMethod)="items = search($event.query)" [(ngModel)]="normal" />
<baps-autocomplete ariaLabel="Large" optionLabel="name" size="large" [suggestions]="items" (completeMethod)="items = search($event.query)" [(ngModel)]="large" />`,
    [fieldMarkup({ label: 'Small', size: 'sm' }), fieldMarkup({ label: 'Normal' }), fieldMarkup({ label: 'Large', size: 'lg' })].join('\n'),
  ),
  States: set(
    statesReact,
    `<baps-autocomplete ariaLabel="Filled" optionLabel="name" variant="filled" [suggestions]="items" (completeMethod)="items = search($event.query)" [(ngModel)]="filled" />
<baps-autocomplete ariaLabel="Invalid" optionLabel="name" [invalid]="true" [suggestions]="items" (completeMethod)="items = search($event.query)" [(ngModel)]="invalid" />
<baps-autocomplete ariaLabel="Disabled" optionLabel="name" [disabled]="true" [suggestions]="items" [(ngModel)]="disabled" />`,
    [
      fieldMarkup({ label: 'Filled', filled: true }),
      fieldMarkup({ label: 'Invalid', invalid: true, placeholder: 'Search' }),
      fieldMarkup({ label: 'Disabled', disabled: true, placeholder: 'Disabled' }),
    ].join('\n'),
  ),
  Fluid: set(reactCity('\n      fluid'), field('  optionLabel="name"\n  [fluid]="true"'), fieldMarkup({ fluid: true })),
  VirtualScroll: set(
    react('', {
      data: `const ALL = Array.from({ length: 10000 }, (_, i) => ({ label: \`Item #\${i}\`, value: i }));
type Item = (typeof ALL)[number];

// BapsAutocomplete renders every suggestion; it has no virtual scroller.
// Cap what you return instead of handing it 10,000 rows.
const search = (query: string) => ALL.filter((x) => x.label.includes(query)).slice(0, 100);`,
      type: 'Item',
      body: `    <BapsAutocomplete
      ariaLabel="Item"
      optionLabel="label"
      dropdown
      suggestions={items}
      onComplete={({ query }) => setItems(search(query))}
      value={value}
      onValueChange={setValue}
    />`,
    }),
    `<baps-autocomplete
  ariaLabel="Item"
  optionLabel="label"
  [dropdown]="true"
  [virtualScroll]="true"
  [virtualScrollItemSize]="34"
  [suggestions]="items"
  (completeMethod)="items = search($event.query)"
  [(ngModel)]="value"
/>`,
    `<!-- Render only the rows in view, or cap the list; the markup per row is the same. -->\n${customOpen({ label: 'Item', dropdown: true }, {}, ['Item #1', 'Item #10', 'Item #11'].map((n, i) => option(n, i, 3, i === 0)).join('\n'))}`,
  ),
  FocusBehavior: set(
    reactCity('\n      autoOptionFocus\n      selectOnFocus\n      focusOnHover={false}'),
    field(`  optionLabel="name"
  [autoOptionFocus]="true"
  [selectOnFocus]="true"
  [focusOnHover]="false"`),
    customOpen(),
  ),
  ReactiveForm: set(
    react('', {
      body: `    <label style={{ display: 'grid', gap: 'var(--space-1)' }}>
      <span>City (required)</span>
      <BapsAutocomplete
        ariaLabel="City"
        optionLabel="name"
        forceSelection
        invalid={touched && !value}
        suggestions={items}
        onComplete={({ query }) => setItems(search(query))}
        value={value}
        onValueChange={(next) => {
          setValue(next);
          setTouched(true);
        }}
      />
      {touched && !value && <small>City is required</small>}
    </label>`,
    }).replace(
      "  const [value, setValue] = useState<City | string | null>(null);\n",
      "  const [value, setValue] = useState<City | string | null>(null);\n  const [touched, setTouched] = useState(false);\n",
    ),
    `<!-- city = new FormControl(null, Validators.required) -->
<baps-autocomplete
  ariaLabel="City"
  optionLabel="name"
  [suggestions]="items"
  (completeMethod)="items = search($event.query)"
  [formControl]="city"
/>
@if (city.invalid && city.touched) {
  <small>City is required</small>
}`,
    `${fieldMarkup({ invalid: true })}\n<small>City is required</small>`,
  ),
};
