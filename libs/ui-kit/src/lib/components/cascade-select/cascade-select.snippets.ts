/**
 * Framework snippets for the CascadeSelect docs page, keyed by story export name.
 *
 * Angular: every example assumes `countries` shaped as
 * `{ name, states: [{ name, cities: [{ cname, code }] }] }` and a `value` field.
 *
 * React / Next: BapsCascadeSelect from @org/ui-kit-react, PrimeNG
 * CascadeSelect's markup and behaviour, styled by cascade-select.css.
 *
 * Custom: the field, and where it matters the open panel, as static markup.
 * The panel goes on <body>, positioned under the field. Opening, the nested
 * lists, arrow keys, Enter, Escape and aria-activedescendant are yours to wire.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

/* ── React ──────────────────────────────────────────────────────────── */

const COUNTRIES = `const COUNTRIES = [
  {
    name: 'United States',
    states: [
      { name: 'New Jersey', cities: [{ cname: 'Robbinsville', code: 'RB' }, { cname: 'Edison', code: 'ED' }] },
      { name: 'Georgia', cities: [{ cname: 'Atlanta', code: 'AT' }] },
    ],
  },
  {
    name: 'India',
    states: [{ name: 'Gujarat', cities: [{ cname: 'Ahmedabad', code: 'AM' }, { cname: 'Sarangpur', code: 'SA' }] }],
  },
];`;

const tree = `      options={COUNTRIES}
      optionLabel="cname"
      optionGroupLabel="name"
      optionGroupChildren={['states', 'cities']}`;

const one = (label: string, props: string, state = 'value') => `    <BapsCascadeSelect
      ariaLabel="${label}"
${tree}${props}
      value={${state}}
      onValueChange={set${state[0]?.toUpperCase()}${state.slice(1)}}
    />`;

const react = (fields: Array<[label: string, props: string, state?: string]>, opts: { imports?: string; wrap?: (body: string) => string; initial?: string } = {}) => {
  const states = fields.map(([, , s = 'value']) => s);
  const body = fields.map(([l, p, s]) => one(l, p, s)).join('\n');
  return `${setupFor('cascade-select', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsCascadeSelect } from '@org/ui-kit-react';${opts.imports ?? ''}

${COUNTRIES}

export function Example() {
${states.map((s) => `  const [${s}, set${s[0]?.toUpperCase()}${s.slice(1)}] = useState<unknown>(${opts.initial ?? 'null'});`).join('\n')}
  return (
${opts.wrap ? opts.wrap(body) : fields.length > 1 ? `    <div style={{ display: 'grid', gap: 'var(--space-3)', maxWidth: '18rem' }}>\n${body.replace(/^/gm, '  ')}\n    </div>` : body}
  );
}`;
};

const set = (reactSrc: string, primeng: string, custom: string): SnippetSet => ({
  react: reactSrc,
  next: `'use client';\n\n${reactSrc.replace('export function Example()', 'export default function Example()')}`,
  primeng,
  custom,
  interactive: true,
});

/* ── Custom ─────────────────────────────────────────────────────────── */

const glyph = (name: string, cls = 'p-icon') =>
  `<svg class="${cls}" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" focusable="false"><!-- ${name} glyph --></svg>`;

interface FieldOpts {
  label?: string;
  value?: string;
  placeholder?: string;
  clear?: boolean;
  loading?: boolean;
  size?: 'sm' | 'lg';
  filled?: boolean;
  invalid?: boolean;
  disabled?: boolean;
  fluid?: boolean;
  open?: boolean;
}

const fieldMarkup = (o: FieldOpts = {}) => {
  const root = [
    'p-cascadeselect p-component p-inputwrapper',
    o.clear && 'p-cascadeselect-clearable',
    o.disabled && 'p-disabled',
    o.invalid && 'p-invalid',
    o.open && 'p-focus',
    o.value && 'p-inputwrapper-filled',
    o.filled && 'p-variant-filled',
    o.open && 'p-inputwrapper-focus p-cascadeselect-open',
    o.fluid && 'p-cascadeselect-fluid',
    o.size && `p-cascadeselect-${o.size} p-inputfield-${o.size}`,
  ].filter(Boolean).join(' ');
  return `<baps-cascade-select>
  <div class="${root}">
    <div class="p-hidden-accessible">
      <input readonly type="text" role="combobox" aria-label="${o.label ?? 'City'}" aria-haspopup="tree" aria-expanded="${o.open ? 'true' : 'false'}"${o.open ? ' aria-controls="city_tree" aria-activedescendant="city_0_0_0"' : ''}${o.invalid ? ' aria-invalid="true"' : ''}${o.placeholder ? ` placeholder="${o.placeholder}"` : ''}${o.disabled ? ' disabled tabindex="-1"' : ' tabindex="0"'}>
    </div>
    <span class="p-cascadeselect-label${o.value ? '' : ' p-placeholder'}">${o.value ?? o.placeholder ?? ''}</span>${
      o.clear && o.value && !o.disabled ? `\n    <button type="button" class="p-cascadeselect-clear-icon baps-selection-clear" aria-label="Clear">${glyph('times')}</button>` : ''
    }
    <div class="p-cascadeselect-dropdown" aria-hidden="true">${o.loading ? glyph('spinner', 'p-cascadeselect-loading-icon p-icon') : glyph('chevron-down', 'p-cascadeselect-dropdown-icon p-icon')}</div>
  </div>
</baps-cascade-select>`;
};

const item = (id: string, label: string, level: number, pos: number, size: number, cls = '', children = '') =>
  `<li id="city_${id}" role="treeitem" aria-level="${level}" aria-setsize="${size}" aria-posinset="${pos}" aria-label="${label}"${children ? ` aria-expanded="${cls.includes('active') ? 'true' : 'false'}"` : ' aria-selected="false"'} class="p-cascadeselect-option${children ? ' p-cascadeselect-option-group' : ''}${cls}">
  <div class="p-cascadeselect-option-content"><span class="p-cascadeselect-option-text">${label}</span>${children ? `<span class="p-cascadeselect-group-icon">${glyph('angle-right')}</span>` : ''}</div>${children && cls.includes('active') ? `\n  <ul role="group" class="p-cascadeselect-list p-cascadeselect-option-list p-cascadeselect-overlay">\n${children}\n  </ul>` : ''}
</li>`;

/** United States › New Jersey open, Robbinsville highlighted. */
const OPEN_TREE = [
  item(
    '0',
    'United States',
    1,
    1,
    2,
    ' p-cascadeselect-option-active',
    [
      item('0_0', 'New Jersey', 2, 1, 2, ' p-cascadeselect-option-active', [item('0_0_0', 'Robbinsville', 3, 1, 2, ' p-focus'), item('0_0_1', 'Edison', 3, 2, 2)].join('\n')),
      item('0_1', 'Georgia', 2, 2, 2, '', 'x'),
    ].join('\n'),
  ),
  item('1', 'India', 1, 2, 2, '', 'x'),
].join('\n');

const panel = `

<!-- On <body>, positioned under the field while it is open. -->
<div class="p-cascadeselect-overlay p-component-overlay p-component" style="position: absolute; z-index: 1001">
  <div class="p-cascadeselect-list-container">
    <ul id="city_tree" role="tree" aria-orientation="horizontal" class="p-cascadeselect-list">
${OPEN_TREE}
    </ul>
  </div>
</div>`;

const customOpen = (o: FieldOpts = {}) => fieldMarkup({ placeholder: 'Select a city', open: true, ...o }) + panel;
const stack = (...fields: string[]) => fields.join('\n\n');

/* ── Angular ────────────────────────────────────────────────────────── */

const field = (label: string, extra: string, model = 'value') => `<baps-cascade-select
  ariaLabel="${label}"
  [options]="countries"
  optionLabel="cname"
  optionGroupLabel="name"
  [optionGroupChildren]="['states', 'cities']"
${extra}
  [(ngModel)]="${model}"
/>`;

const EXAMPLE_REACT = `${setupFor('cascade-select', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsCascadeSelect } from '@org/ui-kit-react';

const SEVA = [
  { name: 'Kitchen', teams: [{ label: 'Prasad prep' }, { label: 'Serving' }, { label: 'Cleanup' }] },
  { name: 'Parking', teams: [{ label: 'North lot' }, { label: 'Shuttle' }] },
  { name: 'Registration', teams: [{ label: 'Check-in desk' }, { label: 'Badge printing' }] },
];

export function Example() {
  const [value, setValue] = useState<unknown>(null);
  return (
    <label style={{ display: 'grid', gap: 'var(--space-1)', maxWidth: '18rem' }}>
      <span>Seva team</span>
      <BapsCascadeSelect
        ariaLabel="Seva team"
        options={SEVA}
        optionLabel="label"
        optionGroupLabel="name"
        optionGroupChildren={['teams']}
        placeholder="Choose a team"
        value={value}
        onValueChange={setValue}
      />
    </label>
  );
}`;

export const cascadeSelectSnippets: Record<string, SnippetSet> = {
  // The page's opening example: department, then team. No `custom`.
  Example: {
    react: EXAMPLE_REACT,
    next: `'use client';\n\n${EXAMPLE_REACT.replace('export function Example()', 'export default function Example()')}`,
    primeng: `<label style="display:grid; gap:var(--space-1); max-width:18rem">
  <span>Seva team</span>
  <baps-cascade-select
    ariaLabel="Seva team"
    [options]="seva"
    optionLabel="label"
    optionGroupLabel="name"
    [optionGroupChildren]="['teams']"
    placeholder="Choose a team"
    [(ngModel)]="value"
  />
</label>`,
    interactive: true,
  },
  Playground: set(
    react([['City', '\n      placeholder="Select a city"\n      variant="outlined"']]),
    field('City', '  placeholder="Select a city"\n  variant="outlined"'),
    customOpen(),
  ),
  Basic: set(react([['City', '\n      placeholder="Select a city"']]), field('City', '  placeholder="Select a city"'), customOpen()),
  Template: set(
    react([
      [
        'City',
        `\n      placeholder="Select a city"\n      renderOption={(option, { level }) => (\n        <span style={{ display: 'flex', gap: 'var(--space-2)', alignItems: 'center' }}>\n          <i className={\`pi \${['pi-globe', 'pi-map', 'pi-map-marker'][level]}\`} aria-hidden="true" />\n          {String((option as { cname?: string; name?: string }).cname ?? (option as { name?: string }).name)}\n        </span>\n      )}`,
      ],
    ]),
    `<baps-cascade-select
  ariaLabel="City"
  [options]="countries"
  optionLabel="cname"
  optionGroupLabel="name"
  [optionGroupChildren]="['states', 'cities']"
  placeholder="Select a city"
  [(ngModel)]="value"
>
  <ng-template pTemplate="option" let-option>
    <i class="pi" [class.pi-globe]="option.states" [class.pi-map]="option.cities" [class.pi-map-marker]="option.cname"></i>
    {{ option.cname || option.name }}
  </ng-template>
</baps-cascade-select>`,
    customOpen().replace(
      /<span class="p-cascadeselect-option-text">([^<]+)<\/span>/g,
      '<span style="display: flex; gap: var(--space-2); align-items: center"><i class="pi pi-map-marker" aria-hidden="true"></i>$1</span>',
    ),
  ),
  LoadingAndClear: set(
    react(
      [
        ['Loading', '\n      loading\n      placeholder="Loading…"', 'loadingValue'],
        ['Clear icon', '\n      showClear', 'value'],
      ],
      { initial: 'null' },
    ).replace("const [value, setValue] = useState<unknown>(null);", "const [value, setValue] = useState<unknown>({ cname: 'Edison', code: 'ED' });"),
    `${field('Loading', '  [loading]="true"\n  placeholder="Loading…"', 'loadingValue')}

${field('Clear icon', '  [showClear]="true"')}`,
    stack(fieldMarkup({ label: 'Loading', placeholder: 'Loading…', loading: true }), fieldMarkup({ label: 'Clear icon', value: 'Edison', clear: true })),
  ),
  Sizes: set(
    react([
      ['Small', '\n      size="small"\n      placeholder="Small"', 'small'],
      ['Normal', '\n      placeholder="Normal"', 'normal'],
      ['Large', '\n      size="large"\n      placeholder="Large"', 'large'],
    ]),
    `${field('Small', '  size="small"\n  placeholder="Small"', 'small')}

${field('Normal', '  placeholder="Normal"', 'normal')}

${field('Large', '  size="large"\n  placeholder="Large"', 'large')}`,
    stack(
      fieldMarkup({ label: 'Small', placeholder: 'Small', size: 'sm' }),
      fieldMarkup({ label: 'Normal', placeholder: 'Normal' }),
      fieldMarkup({ label: 'Large', placeholder: 'Large', size: 'lg' }),
    ),
  ),
  States: set(
    react([
      ['Filled', '\n      variant="filled"\n      placeholder="Select a city"', 'filled'],
      ['Invalid', '\n      invalid\n      placeholder="Select a city"', 'invalid'],
      ['Disabled', '\n      disabled\n      placeholder="Disabled"', 'disabled'],
    ]),
    `${field('Filled', '  variant="filled"\n  placeholder="Select a city"', 'filled')}

${field('Invalid', '  [invalid]="true"\n  placeholder="Select a city"', 'invalid')}

${field('Disabled', '  [disabled]="true"\n  placeholder="Disabled"', 'disabled')}`,
    stack(
      fieldMarkup({ label: 'Filled', placeholder: 'Select a city', filled: true }),
      fieldMarkup({ label: 'Invalid', placeholder: 'Select a city', invalid: true }),
      fieldMarkup({ label: 'Disabled', placeholder: 'Disabled', disabled: true }),
    ),
  ),
  Fluid: set(
    react([['City', '\n      fluid\n      placeholder="Select a city"']]),
    field('City', '  [fluid]="true"\n  placeholder="Select a city"'),
    fieldMarkup({ placeholder: 'Select a city', fluid: true }),
  ),
  ReactiveForm: set(
    `${setupFor('cascade-select', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsCascadeSelect } from '@org/ui-kit-react';

${COUNTRIES}

export function Example() {
  const [value, setValue] = useState<unknown>(null);
  const [touched, setTouched] = useState(false);
  const invalid = touched && value === null;
  return (
    <div onBlur={() => setTouched(true)}>
      <BapsCascadeSelect
        ariaLabel="City"
${tree.replace(/^/gm, '  ')}
        placeholder="Select a city"
        invalid={invalid}
        value={value}
        onValueChange={setValue}
      />
      {invalid && <small>City is required</small>}
    </div>
  );
}`,
    `<!-- city = new FormControl(null, Validators.required) -->
<baps-cascade-select
  ariaLabel="City"
  [options]="countries"
  optionLabel="cname"
  optionGroupLabel="name"
  [optionGroupChildren]="['states', 'cities']"
  placeholder="Select a city"
  [formControl]="city"
/>
@if (city.invalid && city.touched) {
  <small>City is required</small>
}`,
    `${fieldMarkup({ placeholder: 'Select a city', invalid: true })}
<small>City is required</small>`,
  ),
};
