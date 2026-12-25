/**
 * Framework snippets for the OrderList docs page, keyed by story export name.
 *
 * Angular: every example assumes `steps: { id, name, duration }[]`.
 * OrderList reorders that array in place.
 *
 * React / Next: BapsOrderList from @org/ui-kit-react, PrimeNG OrderList's
 * markup and behaviour, styled by order-list.css. Controlled with
 * `value` + `onReorder`.
 *
 * Custom: the list as static markup, one row selected. Selection, the move
 * buttons, the filter and drag-and-drop are yours to wire.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

/* ── React ──────────────────────────────────────────────────────────── */

const react = (props: string) => `${setupFor('order-list', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsOrderList } from '@org/ui-kit-react';

const STEPS = [
  { id: 1, name: 'Welcome', duration: '5 min' },
  { id: 2, name: 'Family details', duration: '10 min' },
  { id: 3, name: 'Satsang activity', duration: '8 min' },
  { id: 4, name: 'Seva interests', duration: '6 min' },
];

export function Example() {
  const [steps, setSteps] = useState(STEPS);
  return (
    <BapsOrderList
      ariaLabel="Visit steps"
      value={steps}
      onReorder={setSteps}
      dataKey="id"${props}
      header="Visit steps"
      renderItem={(step) => (
        <>
          <span>{step.name}</span>
          <small>{step.duration}</small>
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

const BUTTONS = (
  [
    ['Move Up', 'angle-up'],
    ['Move Top', 'angle-double-up'],
    ['Move Down', 'angle-down'],
    ['Move Bottom', 'angle-double-down'],
  ] as const
)
  .map(([label, icon]) => `    <button type="button" class="baps-button baps-button--secondary baps-button--icon-only" aria-label="${label}">${glyph(icon)}</button>`)
  .join('\n');

const ROWS = [
  ['Welcome', '5 min'],
  ['Family details', '10 min'],
  ['Satsang activity', '8 min'],
  ['Seva interests', '6 min'],
]
  .map(
    ([name, duration], i) =>
      `        <li id="steps_${i}" role="option" class="p-listbox-option${i === 1 ? ' p-listbox-option-selected' : ''}" aria-label="${name}" aria-selected="${i === 1}" aria-setsize="4" aria-posinset="${i + 1}"${i === 1 ? '' : ''}>
          <span>${name}</span>
          <small>${duration}</small>
        </li>`,
  )
  .join('\n');

const custom = (o: { filter?: boolean; draggable?: boolean; right?: boolean } = {}) => `<baps-orderlist>
  <div class="p-orderlist p-component${o.right ? ' baps-orderlist-controls-right' : ''}">
  <div class="p-orderlist-controls">
${BUTTONS}
  </div>
  <div class="p-listbox p-component">
    <div class="p-listbox-header"><span>Visit steps</span></div>${
      o.filter
        ? `
    <div class="p-listbox-header">
      <!-- PrimeNG's p-iconfield element, as Angular and React render it: the
           kit input skin keys the filter's icon padding on the tag. -->
      <p-iconfield class="p-iconfield p-iconfield-left">
        <input type="text" role="searchbox" class="p-listbox-filter p-inputtext p-component" placeholder="Search steps" aria-owns="steps_list">
        <span class="p-inputicon">${glyph('search')}</span>
      </p-iconfield>
    </div>`
        : ''
    }
    <div class="p-listbox-list-container" style="max-height: 14rem">
      <ul id="steps_list" role="listbox" class="p-listbox-list" tabindex="0" aria-multiselectable="true" aria-label="Visit steps">
${o.draggable ? ROWS.replace(/<li /g, '<li draggable="true" ') : ROWS}
      </ul>
    </div>
  </div>
  </div>
</baps-orderlist>`;

/* ── Angular ────────────────────────────────────────────────────────── */

const TEMPLATES = `  <ng-template pTemplate="header">Visit steps</ng-template>
  <ng-template pTemplate="item" let-step>
    <span>{{ step.name }}</span>
    <small>{{ step.duration }}</small>
  </ng-template>`;

const list = (attrs: string) => `<baps-order-list
  ariaLabel="Visit steps"
  [value]="steps"
  dataKey="id"${attrs}
>
${TEMPLATES}
</baps-order-list>`;

const EXAMPLE_REACT = `${setupFor('order-list', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsOrderList } from '@org/ui-kit-react';

const PROGRAMME = [
  { id: 1, name: 'Welcome and prayer', duration: '10 min' },
  { id: 2, name: 'Bhajan', duration: '20 min' },
  { id: 3, name: 'Youth drama', duration: '25 min' },
  { id: 4, name: 'Pravachan', duration: '30 min' },
  { id: 5, name: 'Aarti', duration: '10 min' },
];

export function Example() {
  const [programme, setProgramme] = useState(PROGRAMME);
  return (
    <BapsOrderList
      ariaLabel="Evening programme"
      value={programme}
      onReorder={setProgramme}
      dataKey="id"
      dragdrop
      header="Evening programme"
      renderItem={(slot) => (
        <>
          <span>{slot.name}</span>
          <small>{slot.duration}</small>
        </>
      )}
    />
  );
}`;

export const orderListSnippets: Record<string, SnippetSet> = {
  Example: {
    react: EXAMPLE_REACT,
    next: `'use client';\n\n${EXAMPLE_REACT.replace('export function Example()', 'export default function Example()')}`,
    primeng: `<baps-order-list
  ariaLabel="Evening programme"
  [value]="programme"
  dataKey="id"
  [dragdrop]="true"
>
  <ng-template pTemplate="header">Evening programme</ng-template>
  <ng-template pTemplate="item" let-slot>
    <span>{{ slot.name }}</span>
    <small>{{ slot.duration }}</small>
  </ng-template>
</baps-order-list>`,
    interactive: true,
  },
  Basic: set(react(''), list(''), custom()),
  DragDrop: set(react('\n      dragdrop'), list('\n  [dragdrop]="true"'), custom({ draggable: true })),
  Filter: set(
    react('\n      filterBy="name"\n      filterPlaceholder="Search steps"'),
    list('\n  filterBy="name"\n  filterPlaceholder="Search steps"'),
    custom({ filter: true }),
  ),
  ControlsRight: set(react('\n      controlsPosition="right"'), list('\n  controlsPosition="right"'), custom({ right: true })),
};
