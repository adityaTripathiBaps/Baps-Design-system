/**
 * Framework snippets for the PanelMenu docs page, keyed by story export name.
 *
 * React / Next use BapsPanelMenu from @org/ui-kit-react: the same markup
 * and keyboard model. Interactive, so Next needs 'use client'.
 *
 * Route B: no Custom tab. PrimeNG builds the panels, their open state and
 * the keyboard navigation at runtime.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const model = `items: MenuItem[] = [
  {
    label: 'Files',
    icon: 'pi pi-file',
    items: [
      { label: 'Documents', icon: 'pi pi-file', items: [{ label: 'Invoices', icon: 'pi pi-file-pdf' }] },
      { label: 'Images', icon: 'pi pi-image' },
    ],
  },
  { label: 'Cloud', icon: 'pi pi-cloud', items: [{ label: 'Upload', icon: 'pi pi-cloud-upload' }] },
];`;

const SETUP = `${setupFor('panel-menu', false, '@org/ui-kit-react/styles')}

import { BapsPanelMenu, type BapsPanelMenuItem } from '@org/ui-kit-react';

const items: BapsPanelMenuItem[] = [
  {
    label: 'Files',
    icon: 'pi pi-file',
    items: [
      { label: 'Documents', icon: 'pi pi-file', items: [{ label: 'Invoices', icon: 'pi pi-file-pdf' }] },
      { label: 'Images', icon: 'pi pi-image' },
    ],
  },
  { label: 'Cloud', icon: 'pi pi-cloud', items: [{ label: 'Upload', icon: 'pi pi-cloud-upload' }] },
];`;

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example(', 'export default function Example(')}`;

const BASIC_REACT = `${SETUP}

export function Example() {
  return <BapsPanelMenu model={items} style={{ width: '20rem' }} />;
}`;

const MULTIPLE_REACT = `${SETUP}

export function Example() {
  return <BapsPanelMenu model={items} multiple style={{ width: '20rem' }} />;
}`;

const TEMPLATE_REACT = `${SETUP}

export function Example() {
  return (
    <BapsPanelMenu
      model={items}
      style={{ width: '20rem' }}
      item={(item) => (
        <a style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-2) var(--space-3)' }}>
          <span className={item.icon} />
          <span>{item.label}</span>
          {item.badge && <span style={{ marginInlineStart: 'auto' }}>{item.badge}</span>}
        </a>
      )}
    />
  );
}`;

const EXAMPLE_MODEL = `[
  {
    label: 'Events',
    icon: 'pi pi-calendar',
    expanded: true,
    items: [
      { label: 'Upcoming', icon: 'pi pi-clock' },
      { label: 'Past events', icon: 'pi pi-history' },
    ],
  },
  {
    label: 'Volunteers',
    icon: 'pi pi-users',
    items: [
      { label: 'Rosters', icon: 'pi pi-list' },
      { label: 'Attendance', icon: 'pi pi-check-square' },
    ],
  },
  { label: 'Reports', icon: 'pi pi-chart-bar', items: [{ label: 'Monthly summary', icon: 'pi pi-file' }] },
]`;

const EXAMPLE_REACT = `${setupFor('panel-menu', false, '@org/ui-kit-react/styles')}

import { BapsPanelMenu, type BapsPanelMenuItem } from '@org/ui-kit-react';

const items: BapsPanelMenuItem[] = ${EXAMPLE_MODEL};

export function Example() {
  return <BapsPanelMenu model={items} style={{ width: '20rem' }} />;
}`;

export const panelMenuSnippets: Record<string, SnippetSet> = {
  Playground: {
    react: BASIC_REACT,
    next: next(BASIC_REACT),
    primeng: `<baps-panel-menu [model]="items" />

// ${model}`,
  },
  Example: {
    react: EXAMPLE_REACT,
    next: next(EXAMPLE_REACT),
    primeng: `<baps-panel-menu [model]="items" />

// items: MenuItem[] = ${EXAMPLE_MODEL};`,
  },
  Basic: {
    react: BASIC_REACT,
    next: next(BASIC_REACT),
    primeng: `<baps-panel-menu [model]="items" />

// ${model}`,
  },
  Multiple: {
    react: MULTIPLE_REACT,
    next: next(MULTIPLE_REACT),
    primeng: `<baps-panel-menu [model]="items" [multiple]="true" />`,
  },
  Template: {
    react: TEMPLATE_REACT,
    next: next(TEMPLATE_REACT),
    primeng: `<baps-panel-menu [model]="items">
  <ng-template pTemplate="item" let-item>
    <a>
      <span [class]="item.icon"></span>
      <span>{{ item.label }}</span>
      @if (item.badge) { <span>{{ item.badge }}</span> }
    </a>
  </ng-template>
</baps-panel-menu>`,
  },
};
