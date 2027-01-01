/**
 * Framework snippets for the ContextMenu docs page, keyed by story export name.
 *
 * React / Next use BapsContextMenu from @org/ui-kit-react: the same markup,
 * keyboard model and pointer placement. Interactive, so Next needs
 * 'use client'.
 *
 * Route B: no Custom tab. PrimeNG listens for the right-click, places the
 * panel at the pointer and runs keyboard navigation at runtime.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('context-menu', false, '@org/ui-kit-react/styles')}

import { BapsContextMenu, type BapsMenuTreeItem } from '@org/ui-kit-react';`;

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example(', 'export default function Example(')}`;

const BASIC_REACT = `import { useRef } from 'react';
${SETUP}

const items: BapsMenuTreeItem[] = [
  { label: 'Copy', icon: 'pi pi-copy' },
  { label: 'Delete', icon: 'pi pi-trash' },
];

export function Example() {
  const image = useRef<HTMLImageElement>(null);
  return (
    <>
      <img ref={image} src="/photo.jpg" alt="Canal and townhouses at night" width={250} />
      <BapsContextMenu target={image} model={items} ariaLabel="Image actions" />
    </>
  );
}`;

const ADVANCED_REACT = `import { useRef, useState } from 'react';
${SETUP.replace('type BapsMenuTreeItem', 'type BapsContextMenuItem')}

export function Example() {
  const card = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(true);
  const [compact, setCompact] = useState(false);
  const [sort, setSort] = useState<'date' | 'name'>('date');
  // Ask for confirmation first; deleting cannot be undone.
  const deleteTask = () => window.confirm('Delete "Book the shibir hall"?');
  const items: BapsContextMenuItem[] = [
    { label: 'Share', sectionHeader: true },
    { label: 'Copy link', icon: 'pi pi-link', shortcut: '⌘C' },
    { separator: true },
    { label: 'View', sectionHeader: true },
    { label: 'Pin to top', checked: pinned, command: () => setPinned(!pinned) },
    { label: 'Compact view', checked: compact, selectionIndicator: 'toggle', command: () => setCompact(!compact) },
    {
      label: 'Sort by',
      items: [
        { label: 'Due date', checked: sort === 'date', selectionIndicator: 'radio', command: () => setSort('date') },
        { label: 'Name', checked: sort === 'name', selectionIndicator: 'radio', command: () => setSort('name') },
      ],
    },
    { separator: true },
    { label: 'Delete task', icon: 'pi pi-trash', shortcut: '⌫', styleClass: 'baps-menu-item--danger', command: () => deleteTask() },
  ];
  return (
    <>
      <div ref={card} tabIndex={0}>Book the shibir hall</div>
      <BapsContextMenu target={card} model={items} ariaLabel="Task actions" />
    </>
  );
}`;

const GLOBAL_REACT = `${SETUP}

const items: BapsMenuTreeItem[] = [
  { label: 'Back', icon: 'pi pi-arrow-left' },
  { label: 'Forward', icon: 'pi pi-arrow-right' },
  { separator: true },
  { label: 'Share', icon: 'pi pi-share-alt', items: [{ label: 'Email', icon: 'pi pi-envelope' }] },
];

export function Example() {
  return <BapsContextMenu global model={items} ariaLabel="Page actions" />;
}`;

const ROWS_REACT = `import { useRef, useState } from 'react';
${SETUP.replace('type BapsMenuTreeItem', 'type BapsContextMenuRef, type BapsMenuTreeItem')}

export function Example() {
  const menu = useRef<BapsContextMenuRef>(null);
  const [rows, setRows] = useState(['Ahmedabad', 'Vadodara', 'Surat']);
  const [selected, setSelected] = useState<string | null>(null);
  const items: BapsMenuTreeItem[] = [
    { label: 'Remove', icon: 'pi pi-trash', command: () => setRows(rows.filter((r) => r !== selected)) },
  ];
  return (
    <>
      <ul>
        {rows.map((row) => (
          <li
            key={row}
            onContextMenu={(event) => {
              event.preventDefault();
              setSelected(row);
              menu.current?.show(event);
            }}
          >
            {row}
          </li>
        ))}
      </ul>
      <BapsContextMenu ref={menu} model={items} ariaLabel="Row actions" />
    </>
  );
}`;

const EXAMPLE_REACT = `import { useRef } from 'react';
${SETUP}

const taskItems: BapsMenuTreeItem[] = [
  { label: 'Mark complete', icon: 'pi pi-check' },
  { label: 'Assign', icon: 'pi pi-user' },
  { label: 'Move to next week', icon: 'pi pi-calendar' },
  { separator: true },
  { label: 'Delete task', icon: 'pi pi-trash' },
];

export function Example() {
  const task = useRef<HTMLDivElement>(null);
  return (
    <>
      <div
        ref={task}
        style={{ width: '18rem', padding: '0.75rem 1rem', border: '1px solid var(--p-content-border-color)', borderRadius: '0.5rem' }}
      >
        <div style={{ fontWeight: 'var(--font-weight-bold)' }}>Book the shibir hall</div>
        <div>Due 20 April · Logistics</div>
      </div>
      <BapsContextMenu target={task} model={taskItems} ariaLabel="Task actions" />
    </>
  );
}`;

export const contextMenuSnippets: Record<string, SnippetSet> = {
  // The page's opening example: actions on a project task card.
  Example: {
    react: EXAMPLE_REACT,
    next: next(EXAMPLE_REACT),
    primeng: `<div #task style="width: 18rem; padding: 0.75rem 1rem; border: 1px solid var(--p-content-border-color); border-radius: 0.5rem">
  <div style="font-weight: var(--font-weight-bold)">Book the shibir hall</div>
  <div>Due 20 April · Logistics</div>
</div>
<baps-context-menu [target]="task" [model]="taskItems" ariaLabel="Task actions" />

// taskItems: MenuItem[] = [
//   { label: 'Mark complete', icon: 'pi pi-check' },
//   { label: 'Assign', icon: 'pi pi-user' },
//   { label: 'Move to next week', icon: 'pi pi-calendar' },
//   { separator: true },
//   { label: 'Delete task', icon: 'pi pi-trash' },
// ];`,
  },
  Playground: {
    react: BASIC_REACT,
    next: next(BASIC_REACT),
    primeng: `<img #img src="…" alt="…" />
<baps-context-menu [target]="img" [model]="items" ariaLabel="Image actions" />`,
  },
  Basic: {
    react: BASIC_REACT,
    next: next(BASIC_REACT),
    primeng: `<img #img src="…" alt="…" />
<baps-context-menu [target]="img" [model]="items" ariaLabel="Image actions" />

// items: MenuItem[] = [
//   { label: 'Copy', icon: 'pi pi-copy' },
//   { label: 'Delete', icon: 'pi pi-trash' },
// ];`,
  },
  Global: {
    react: GLOBAL_REACT,
    next: next(GLOBAL_REACT),
    primeng: `<baps-context-menu [global]="true" [model]="items" ariaLabel="Page actions" />`,
  },
  Rows: {
    react: ROWS_REACT,
    next: next(ROWS_REACT),
    primeng: `@for (row of rows; track row) {
  <li (contextmenu)="selected = row; $event.preventDefault(); menu.show($event)">{{ row }}</li>
}
<baps-context-menu #menu [model]="items" ariaLabel="Row actions" />

// items: MenuItem[] = [
//   { label: 'Remove', icon: 'pi pi-trash', command: () => this.remove(this.selected) },
// ];`,
  },
  Advanced: {
    react: ADVANCED_REACT,
    next: next(ADVANCED_REACT),
    primeng: `<div #card tabindex="0">Book the shibir hall</div>
<baps-context-menu [target]="card" [model]="items" ariaLabel="Task actions" />

// items: BapsContextMenuItem[] = [
//   { label: 'Share', sectionHeader: true },
//   { label: 'Copy link', icon: 'pi pi-link', shortcut: '⌘C' },
//   { separator: true },
//   { label: 'View', sectionHeader: true },
//   { label: 'Pin to top', checked: this.pinned, command: () => this.togglePin() },
//   { label: 'Compact view', checked: this.compact, selectionIndicator: 'toggle', command: () => this.toggleCompact() },
//   { label: 'Sort by', items: [
//     { label: 'Due date', checked: this.sort === 'date', selectionIndicator: 'radio', command: () => this.sortBy('date') },
//     { label: 'Name', checked: this.sort === 'name', selectionIndicator: 'radio', command: () => this.sortBy('name') },
//   ] },
//   { separator: true },
//   { label: 'Delete task', icon: 'pi pi-trash', shortcut: '⌫', styleClass: 'baps-menu-item--danger', command: () => this.deleteTask() },
// ];
// Rebuild items after each command so the new checked values show.`,
  },
};
