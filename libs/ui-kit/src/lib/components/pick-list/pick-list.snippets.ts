/**
 * Framework snippets for the PickList docs page, keyed by story export name.
 *
 * Angular: every example assumes `source: { id, name, center }[]` and
 * `target = []`. PickList moves items between the two arrays.
 *
 * React / Next: BapsPickList from @org/ui-kit-react, PrimeNG PickList's
 * markup and behaviour, styled by pick-list.css. Controlled with
 * `source` / `target` and their change callbacks.
 *
 * Custom: the pick list at rest as static markup, nothing selected, so every
 * button but "Move All to Target" is disabled. Selection, the buttons, the
 * filter and drag-and-drop are yours to wire. tools/check-pick-list-drift.mjs
 * diffs this markup against the live Angular story in both brands.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const KARYAKARS: ReadonlyArray<readonly [string, string]> = [
  ['Hari Patel', 'Robbinsville'],
  ['Mira Shah', 'Edison'],
  ['Dev Joshi', 'Atlanta'],
  ['Asha Desai', 'Chicago'],
  ['Nilesh Rao', 'Houston'],
  ['Kavya Mehta', 'Toronto'],
];

/* ── React ──────────────────────────────────────────────────────────── */

const react = (props: string) => `${setupFor('pick-list', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsPickList } from '@org/ui-kit-react';

const KARYAKARS = [
${KARYAKARS.map(([name, center], i) => `  { id: ${i + 1}, name: '${name}', center: '${center}' },`).join('\n')}
];

export function Example() {
  const [source, setSource] = useState(KARYAKARS);
  const [target, setTarget] = useState(KARYAKARS.slice(0, 0)); // empty, typed like the source
  return (
    <BapsPickList
      source={source}
      onSourceChange={setSource}
      target={target}
      onTargetChange={setTarget}
      dataKey="id"
      sourceHeader="Available"
      targetHeader="Assigned"${props}
      renderItem={(k) => (
        <>
          <span>{k.name}</span>
          <small>{k.center}</small>
        </>
      )}
    />
  );
}`;

const set = (reactSrc: string, primeng: string, custom: string): SnippetSet => ({
  react: reactSrc,
  next: `'use client';\n\n${reactSrc.replace('export function Example()', 'export default function Example()')}`,
  primeng,
  custom,
  interactive: true,
});

/* ── Custom ─────────────────────────────────────────────────────────── */

const glyph = (name: string) =>
  `<svg class="p-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" focusable="false"><!-- ${name} glyph --></svg>`;

const buttons = (list: ReadonlyArray<readonly [string, string, boolean]>) =>
  list
    .map(
      ([label, icon, disabled]) =>
        `    <button type="button" class="baps-button baps-button--secondary baps-button--icon-only" aria-label="${label}"${disabled ? ' disabled' : ''}>${glyph(icon)}</button>`,
    )
    .join('\n');

const REORDER = buttons([
  ['Move Up', 'angle-up', true],
  ['Move Top', 'angle-double-up', true],
  ['Move Down', 'angle-down', true],
  ['Move Bottom', 'angle-double-down', true],
]);

const TRANSFER = buttons([
  ['Move to Target', 'angle-right', true],
  ['Move All to Target', 'angle-double-right', false],
  ['Move to Source', 'angle-left', true],
  ['Move All to Source', 'angle-double-left', true],
]);

const ROWS = KARYAKARS.map(
  ([name, center], i) =>
    `          <li id="available_${i}" role="option" class="p-listbox-option" aria-label="${name}" aria-selected="false" aria-setsize="${KARYAKARS.length}" aria-posinset="${i + 1}">
            <span>${name}</span>
            <small>${center}</small>
          </li>`,
).join('\n');

const filterRow = (id: string, placeholder: string) => `
      <div class="p-listbox-header">
        <p-iconfield class="p-iconfield p-iconfield-left">
          <input type="text" role="searchbox" class="p-listbox-filter p-inputtext p-component" placeholder="${placeholder}" aria-owns="${id}_list">
          <span class="p-inputicon">${glyph('search')}</span>
        </p-iconfield>
      </div>`;

const listbox = (id: string, header: string, body: string, filter?: string) => `
    <div class="p-listbox p-component">
      <div class="p-listbox-header"><div>${header}</div></div>${filter ? filterRow(id, filter) : ''}
      <div class="p-listbox-list-container" style="max-height: 14rem">
${body}
      </div>
    </div>`;

const custom = (o: { filter?: boolean; controls?: boolean } = {}) => {
  const controls = o.controls ?? true;
  const source = listbox(
    'available',
    'Available',
    `        <ul id="available_list" role="listbox" class="p-listbox-list" tabindex="0" aria-multiselectable="true" aria-label="Available">
${ROWS}
        </ul>`,
    o.filter ? 'Search available' : undefined,
  );
  const target = listbox(
    'assigned',
    'Assigned',
    `        <div class="p-listbox-empty-message">No available options</div>`,
    o.filter ? 'Search assigned' : undefined,
  );
  return `<baps-picklist>
  <div class="p-picklist p-component">${
    controls
      ? `
  <div class="p-picklist-controls p-picklist-source-controls">
${REORDER}
  </div>`
      : ''
  }
  <div class="p-picklist-list-container p-picklist-source-list-container">${source}
  </div>
  <div class="p-picklist-controls p-picklist-transfer-controls">
${TRANSFER}
  </div>
  <div class="p-picklist-list-container p-picklist-target-list-container">${target}
  </div>${
    controls
      ? `
  <div class="p-picklist-controls p-picklist-target-controls">
${REORDER}
  </div>`
      : ''
  }
  </div>
</baps-picklist>`;
};

/* ── Angular ────────────────────────────────────────────────────────── */

const ITEM = `  <ng-template pTemplate="item" let-k>
    <span>{{ k.name }}</span>
    <small>{{ k.center }}</small>
  </ng-template>`;

const EXAMPLE_REACT = `${setupFor('pick-list', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsPickList } from '@org/ui-kit-react';

const KARYAKARS = [
${KARYAKARS.map(([name, center], i) => `  { id: ${i + 1}, name: '${name}', center: '${center}' },`).join('\n')}
];

export function Example() {
  const [source, setSource] = useState(KARYAKARS.slice(2));
  const [target, setTarget] = useState(KARYAKARS.slice(0, 2));
  return (
    <BapsPickList
      source={source}
      onSourceChange={setSource}
      target={target}
      onTargetChange={setTarget}
      dataKey="id"
      filterBy="name"
      dragdrop
      sourceHeader="Available volunteers"
      targetHeader="Parking seva"
      sourceFilterPlaceholder="Search by name"
      targetFilterPlaceholder="Search by name"
      showSourceControls={false}
      showTargetControls={false}
      renderItem={(k) => (
        <>
          <span>{k.name}</span>
          <small>{k.center}</small>
        </>
      )}
    />
  );
}`;

export const pickListSnippets: Record<string, SnippetSet> = {
  Example: {
    react: EXAMPLE_REACT,
    next: `'use client';\n\n${EXAMPLE_REACT.replace('export function Example()', 'export default function Example()')}`,
    primeng: `<!-- source: volunteers not yet placed; target: the two already on parking -->
<baps-pick-list
  [(source)]="source"
  [(target)]="target"
  dataKey="id"
  filterBy="name"
  [dragdrop]="true"
  sourceHeader="Available volunteers"
  targetHeader="Parking seva"
  sourceFilterPlaceholder="Search by name"
  targetFilterPlaceholder="Search by name"
  [showSourceControls]="false"
  [showTargetControls]="false"
>
${ITEM}
</baps-pick-list>`,
    interactive: true,
  },
  Basic: set(
    react('\n      dragdrop\n      responsive\n      breakpoint="900px"'),
    `<baps-pick-list
  [(source)]="source"
  [(target)]="target"
  dataKey="id"
  sourceHeader="Available"
  targetHeader="Assigned"
  [dragdrop]="true"
  [responsive]="true"
  breakpoint="900px"
>
${ITEM}
</baps-pick-list>`,
    custom(),
  ),
  Filter: set(
    react(
      '\n      filterBy="name"\n      sourceFilterPlaceholder="Search available"\n      targetFilterPlaceholder="Search assigned"\n      showSourceControls={false}\n      showTargetControls={false}',
    ),
    `<baps-pick-list
  [(source)]="source"
  [(target)]="target"
  dataKey="id"
  filterBy="name"
  sourceFilterPlaceholder="Search available"
  targetFilterPlaceholder="Search assigned"
  sourceHeader="Available"
  targetHeader="Assigned"
  [showSourceControls]="false"
  [showTargetControls]="false"
>
${ITEM}
</baps-pick-list>`,
    custom({ filter: true, controls: false }),
  ),
};
