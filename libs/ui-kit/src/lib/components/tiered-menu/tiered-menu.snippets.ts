/**
 * Framework snippets for the TieredMenu docs page, keyed by story export name.
 *
 * React / Next use BapsTieredMenu from @org/ui-kit-react: the same markup,
 * keyboard model and popup behaviour. Interactive, so Next needs 'use client'.
 *
 * Route B: no Custom tab. PrimeNG builds the submenu tree, the hover and
 * keyboard navigation and the popup positioning at runtime.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const model = `items: MenuItem[] = [
  {
    label: 'File',
    icon: 'pi pi-file',
    items: [
      { label: 'New', icon: 'pi pi-plus', items: [{ label: 'Document', icon: 'pi pi-file' }] },
      { label: 'Open', icon: 'pi pi-folder-open' },
    ],
  },
  { label: 'Search', icon: 'pi pi-search' },
  { separator: true },
  { label: 'Share', icon: 'pi pi-share-alt', items: [{ label: 'Slack', icon: 'pi pi-slack' }] },
];`;

const SETUP = `${setupFor('tiered-menu', false, '@org/ui-kit-react/styles')}

import { BapsTieredMenu, type BapsMenuTreeItem } from '@org/ui-kit-react';

const items: BapsMenuTreeItem[] = [
  {
    label: 'File',
    icon: 'pi pi-file',
    items: [
      { label: 'New', icon: 'pi pi-plus', items: [{ label: 'Document', icon: 'pi pi-file' }] },
      { label: 'Open', icon: 'pi pi-folder-open' },
    ],
  },
  { label: 'Search', icon: 'pi pi-search' },
  { separator: true },
  { label: 'Share', icon: 'pi pi-share-alt', items: [{ label: 'Slack', icon: 'pi pi-slack' }] },
];`;

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example(', 'export default function Example(')}`;

const BASIC_REACT = `${SETUP}

export function Example() {
  return <BapsTieredMenu model={items} ariaLabel="Actions" />;
}`;

const POPUP_REACT = `import { useRef } from 'react';
${SETUP.replace('import { BapsTieredMenu,', 'import { BapsButton, BapsTieredMenu, type BapsTieredMenuRef,')}

export function Example() {
  const menu = useRef<BapsTieredMenuRef>(null);
  return (
    <>
      <BapsButton label="Toggle" onClick={(event) => menu.current?.toggle(event)} />
      <BapsTieredMenu ref={menu} model={items} popup ariaLabel="Actions" />
    </>
  );
}`;

const TEMPLATE_REACT = `${SETUP}

type Item = BapsMenuTreeItem & { shortcut?: string };

export function Example() {
  return (
    <BapsTieredMenu
      model={items}
      ariaLabel="Actions"
      item={(item, { hasSubmenu }) => (
        <a className="p-tieredmenu-item-link" tabIndex={-1}>
          <span className={item.icon} aria-hidden="true" />
          <span>{item.label}</span>
          {(item as Item).shortcut && <span>{(item as Item).shortcut}</span>}
          {hasSubmenu && <i className="pi pi-angle-right" aria-hidden="true" />}
        </a>
      )}
    />
  );
}`;

const EXAMPLE_REACT = `${setupFor('tiered-menu', false, '@org/ui-kit-react/styles')}

import { BapsTieredMenu, type BapsMenuTreeItem } from '@org/ui-kit-react';

const eventActions: BapsMenuTreeItem[] = [
  { label: 'Edit event', icon: 'pi pi-pencil' },
  {
    label: 'Registrations',
    icon: 'pi pi-users',
    items: [
      { label: 'Export list', icon: 'pi pi-download' },
      { label: 'Send reminder', icon: 'pi pi-envelope' },
    ],
  },
  { label: 'Duplicate', icon: 'pi pi-copy' },
  { separator: true },
  { label: 'Cancel event', icon: 'pi pi-times' },
];

export function Example() {
  return <BapsTieredMenu model={eventActions} ariaLabel="Event actions" />;
}`;

export const tieredMenuSnippets: Record<string, SnippetSet> = {
  // The page's opening example: one event's actions.
  Example: {
    react: EXAMPLE_REACT,
    next: next(EXAMPLE_REACT),
    primeng: `<baps-tiered-menu [model]="eventActions" ariaLabel="Event actions" />

// eventActions: MenuItem[] = [
//   { label: 'Edit event', icon: 'pi pi-pencil' },
//   {
//     label: 'Registrations',
//     icon: 'pi pi-users',
//     items: [
//       { label: 'Export list', icon: 'pi pi-download' },
//       { label: 'Send reminder', icon: 'pi pi-envelope' },
//     ],
//   },
//   { label: 'Duplicate', icon: 'pi pi-copy' },
//   { separator: true },
//   { label: 'Cancel event', icon: 'pi pi-times' },
// ];`,
  },
  Playground: {
    react: BASIC_REACT,
    next: next(BASIC_REACT),
    primeng: `<baps-tiered-menu [model]="items" ariaLabel="Actions" />

// ${model}`,
  },
  Basic: {
    react: BASIC_REACT,
    next: next(BASIC_REACT),
    primeng: `<baps-tiered-menu [model]="items" ariaLabel="Actions" />

// ${model}`,
  },
  Popup: {
    react: POPUP_REACT,
    next: next(POPUP_REACT),
    primeng: `<baps-button label="Toggle" (click)="menu.toggle($event)" />
<baps-tiered-menu #menu [model]="items" [popup]="true" ariaLabel="Actions" />`,
  },
  Template: {
    react: TEMPLATE_REACT,
    next: next(TEMPLATE_REACT),
    primeng: `<baps-tiered-menu [model]="items" ariaLabel="Actions">
  <ng-template pTemplate="item" let-item let-hasSubmenu="hasSubmenu">
    <a class="p-tieredmenu-item-link">
      <span [class]="item.icon"></span>
      <span>{{ item.label }}</span>
      @if (item.shortcut) { <span>{{ item.shortcut }}</span> }
      @if (hasSubmenu) { <i class="pi pi-angle-right"></i> }
    </a>
  </ng-template>
</baps-tiered-menu>`,
  },
};
