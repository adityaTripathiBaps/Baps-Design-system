/**
 * Framework snippets for the Menubar docs page, keyed by story export name.
 *
 * React / Next use BapsMenubar from @org/ui-kit-react: the same markup,
 * keyboard model and collapsed menu button. Interactive, so Next needs
 * 'use client'.
 *
 * Route B: no Custom tab. PrimeNG builds the dropdowns, the collapsed menu
 * button below the breakpoint and the keyboard navigation at runtime.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const model = `items: MenuItem[] = [
  { label: 'Home', icon: 'pi pi-home' },
  { label: 'Features', icon: 'pi pi-star' },
  {
    label: 'Projects',
    icon: 'pi pi-search',
    items: [
      { label: 'Components', icon: 'pi pi-bolt' },
      { label: 'Templates', icon: 'pi pi-palette', items: [{ label: 'Apollo' }, { label: 'Ultima' }] },
    ],
  },
  { label: 'Contact', icon: 'pi pi-envelope' },
];`;

const SETUP = `${setupFor('menubar', false, '@org/ui-kit-react/styles')}

import { BapsMenubar, type BapsMenuTreeItem } from '@org/ui-kit-react';

const items: BapsMenuTreeItem[] = [
  { label: 'Home', icon: 'pi pi-home' },
  { label: 'Features', icon: 'pi pi-star' },
  {
    label: 'Projects',
    icon: 'pi pi-search',
    items: [
      { label: 'Components', icon: 'pi pi-bolt' },
      { label: 'Templates', icon: 'pi pi-palette', items: [{ label: 'Apollo' }, { label: 'Ultima' }] },
    ],
  },
  { label: 'Contact', icon: 'pi pi-envelope' },
];`;

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example(', 'export default function Example(')}`;

const BASIC_REACT = `${SETUP}

export function Example() {
  return <BapsMenubar model={items} ariaLabel="Main" />;
}`;

const TEMPLATE_REACT = `${SETUP.replace('import { BapsMenubar,', 'import { BapsAvatar, BapsMenubar,')}

export function Example() {
  return (
    <BapsMenubar
      model={items}
      ariaLabel="Main"
      start={<strong>BAPS</strong>}
      end={<BapsAvatar label="A" shape="circle" size="s" />}
    />
  );
}`;

const TASK_MODEL = `[
  {
    label: 'Task',
    icon: 'pi pi-check-square',
    items: [
      { label: 'New task', icon: 'pi pi-plus' },
      { label: 'Duplicate', icon: 'pi pi-copy' },
      { label: 'Archive', icon: 'pi pi-inbox' },
    ],
  },
  {
    label: 'View',
    icon: 'pi pi-eye',
    items: [
      { label: 'Board', icon: 'pi pi-th-large' },
      { label: 'List', icon: 'pi pi-list' },
      { label: 'Calendar', icon: 'pi pi-calendar' },
    ],
  },
  { label: 'Export', icon: 'pi pi-download' },
];`;

const EXAMPLE_REACT = `${setupFor('menubar', false, '@org/ui-kit-react/styles')}

import { BapsMenubar, type BapsMenuTreeItem } from '@org/ui-kit-react';

const items: BapsMenuTreeItem[] = ${TASK_MODEL}

export function Example() {
  return <BapsMenubar model={items} ariaLabel="Project tasks" />;
}`;

export const menubarSnippets: Record<string, SnippetSet> = {
  Example: {
    react: EXAMPLE_REACT,
    next: next(EXAMPLE_REACT),
    primeng: `<baps-menubar [model]="items" ariaLabel="Project tasks" />

// items: MenuItem[] = ${TASK_MODEL}`,
  },
  Playground: {
    react: BASIC_REACT,
    next: next(BASIC_REACT),
    primeng: `<baps-menubar [model]="items" ariaLabel="Main" />

// ${model}`,
  },
  Basic: {
    react: BASIC_REACT,
    next: next(BASIC_REACT),
    primeng: `<baps-menubar [model]="items" ariaLabel="Main" />

// ${model}`,
  },
  Template: {
    react: TEMPLATE_REACT,
    next: next(TEMPLATE_REACT),
    primeng: `<baps-menubar [model]="items" ariaLabel="Main">
  <ng-template pTemplate="start"><strong>BAPS</strong></ng-template>
  <ng-template pTemplate="end"><baps-avatar label="A" shape="circle" size="s" /></ng-template>
</baps-menubar>`,
  },
};
