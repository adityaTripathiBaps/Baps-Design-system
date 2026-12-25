/*
 * Route B: no Custom tab.
 *
 * Menu relies on portalling, positioning against trigger events, and dynamic
 * submenu grouping that belongs in the component implementation.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('menu', true, '@org/ui-kit-react/styles')}

import { useRef } from 'react';
import { BapsMenu, BapsButton, type BapsMenuRef, type MenuItem } from '@org/ui-kit-react';`;

const EXAMPLE_REACT = `${setupFor('menu', true, '@org/ui-kit-react/styles')}

import { BapsMenu, type MenuItem } from '@org/ui-kit-react';

const eventActions: MenuItem[] = [
  { label: 'Edit details', icon: 'pi pi-pencil' },
  { label: 'Invite volunteers', icon: 'pi pi-user-plus' },
  { label: 'Download attendee list', icon: 'pi pi-download' },
  { label: 'Cancel event', icon: 'pi pi-times' },
];`;

export const menuSnippets: Record<string, SnippetSet> = {
  Example: {
    primeng: `<baps-menu [model]="eventActions" [popup]="false" />

<!-- eventActions: BapsMenuModelItem[] = [
  { label: 'Edit details', icon: 'pi pi-pencil' },
  { label: 'Invite volunteers', icon: 'pi pi-user-plus' },
  { label: 'Download attendee list', icon: 'pi pi-download' },
  { label: 'Cancel event', icon: 'pi pi-times' },
] -->`,
    react: `${EXAMPLE_REACT}

export function EventActions() {
  return <BapsMenu model={eventActions} popup={false} />;
}`,
    next: `'use client';

${EXAMPLE_REACT}

export default function EventActions() {
  return <BapsMenu model={eventActions} popup={false} />;
}`,
  },

  Default: {
    primeng: `<baps-button label="Open menu" (click)="menu.toggle($event)" />
<baps-menu #menu [model]="items" [popup]="true" />`,
    react: `${SETUP}

const items: MenuItem[] = [
  { label: 'Edit profile', icon: 'pi pi-user' },
  { label: 'Settings', icon: 'pi pi-cog' },
  { label: 'Sign out', icon: 'pi pi-sign-out' },
];

export function DefaultMenu() {
  const menuRef = useRef<BapsMenuRef>(null);

  return (
    <div>
      <BapsButton label="Open menu" onClick={(e) => menuRef.current?.toggle(e)} />
      <BapsMenu ref={menuRef} model={items} popup />
    </div>
  );
}`,
    next: `'use client';

${SETUP}

const items: MenuItem[] = [
  { label: 'Edit profile', icon: 'pi pi-user' },
  { label: 'Settings', icon: 'pi pi-cog' },
  { label: 'Sign out', icon: 'pi pi-sign-out' },
];

export default function DefaultMenu() {
  const menuRef = useRef<BapsMenuRef>(null);

  return (
    <div>
      <BapsButton label="Open menu" onClick={(e) => menuRef.current?.toggle(e)} />
      <BapsMenu ref={menuRef} model={items} popup />
    </div>
  );
}`,
  },

  Submenus: {
    primeng: `<baps-button label="User menu" (click)="menu.toggle($event)" />
<baps-menu #menu [model]="groupedItems" [popup]="true" />`,
    react: `${SETUP}

const groupedItems: MenuItem[] = [
  {
    label: 'Actions',
    items: [
      { label: 'Edit profile', icon: 'pi pi-user' },
      { label: 'Duplicate', icon: 'pi pi-copy' },
    ],
  },
  {
    label: 'Account',
    items: [
      { label: 'Settings', icon: 'pi pi-cog' },
      { label: 'Sign out', icon: 'pi pi-sign-out' },
    ],
  },
];

export function SubmenuDemo() {
  const menuRef = useRef<BapsMenuRef>(null);

  return (
    <div>
      <BapsButton label="User menu" onClick={(e) => menuRef.current?.toggle(e)} />
      <BapsMenu ref={menuRef} model={groupedItems} popup />
    </div>
  );
}`,
    next: `'use client';

${SETUP}

const groupedItems: MenuItem[] = [
  {
    label: 'Actions',
    items: [
      { label: 'Edit profile', icon: 'pi pi-user' },
      { label: 'Duplicate', icon: 'pi pi-copy' },
    ],
  },
  {
    label: 'Account',
    items: [
      { label: 'Settings', icon: 'pi pi-cog' },
      { label: 'Sign out', icon: 'pi pi-sign-out' },
    ],
  },
];

export default function SubmenuDemo() {
  const menuRef = useRef<BapsMenuRef>(null);

  return (
    <div>
      <BapsButton label="User menu" onClick={(e) => menuRef.current?.toggle(e)} />
      <BapsMenu ref={menuRef} model={groupedItems} popup />
    </div>
  );
}`,
  },

  Inline: {
    primeng: `<baps-menu [model]="items" [popup]="false" />`,
    react: `${SETUP}

const items: MenuItem[] = [
  { label: 'Edit profile', icon: 'pi pi-user' },
  { label: 'Settings', icon: 'pi pi-cog' },
  { label: 'Sign out', icon: 'pi pi-sign-out' },
];

export function InlineMenu() {
  return <BapsMenu model={items} popup={false} />;
}`,
    next: `'use client';

${SETUP}

const items: MenuItem[] = [
  { label: 'Edit profile', icon: 'pi pi-user' },
  { label: 'Settings', icon: 'pi pi-cog' },
  { label: 'Sign out', icon: 'pi pi-sign-out' },
];

export default function InlineMenu() {
  return <BapsMenu model={items} popup={false} />;
}`,
  },

  Sampark: {
    primeng: `<baps-button label="Sampark menu" brand="sampark" (click)="menu.toggle($event)" />
<baps-menu #menu [model]="items" [popup]="true" brand="sampark" />`,
    react: `${SETUP}

const items: MenuItem[] = [
  { label: 'Edit profile', icon: 'pi pi-user' },
  { label: 'Settings', icon: 'pi pi-cog' },
  { label: 'Sign out', icon: 'pi pi-sign-out' },
];

export function SamparkMenu() {
  const menuRef = useRef<BapsMenuRef>(null);

  return (
    <div className="baps-ds-sampark">
      <BapsButton label="Sampark menu" brand="sampark" onClick={(e) => menuRef.current?.toggle(e)} />
      <BapsMenu ref={menuRef} model={items} popup brand="sampark" />
    </div>
  );
}`,
    next: `'use client';

${SETUP}

const items: MenuItem[] = [
  { label: 'Edit profile', icon: 'pi pi-user' },
  { label: 'Settings', icon: 'pi pi-cog' },
  { label: 'Sign out', icon: 'pi pi-sign-out' },
];

export default function SamparkMenu() {
  const menuRef = useRef<BapsMenuRef>(null);

  return (
    <div className="baps-ds-sampark">
      <BapsButton label="Sampark menu" brand="sampark" onClick={(e) => menuRef.current?.toggle(e)} />
      <BapsMenu ref={menuRef} model={items} popup brand="sampark" />
    </div>
  );
}`,
  },
};
