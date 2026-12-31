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


const ACCOUNT_ITEMS = `const accountItems: MenuItem[] = [
  { label: 'View profile', icon: 'pi pi-user' },
  { label: 'My seva shifts', icon: 'pi pi-calendar' },
  { label: 'Settings', icon: 'pi pi-cog' },
  { label: 'Sign out', icon: 'pi pi-sign-out' },
];`;

const INTEGRATIONS = `const integrations: MenuItem[] = [
  { label: 'Google', description: 'Sabha calendar', imageUrl: '/logos/google.svg' },
  { label: 'Facebook', description: 'Event photos', imageUrl: '/logos/facebook.svg' },
  { label: 'Figma', description: 'Poster designs', imageUrl: '/logos/figma.svg' },
];`;

/** React + Next for a menu example; `extra` widens the kit import. */
const menuBoth = (body: string, name: string, extra = '') => {
  const setup = SETUP.replace('BapsButton, type BapsMenuRef', `BapsButton${extra}, type BapsMenuRef`);
  return {
    react: `${setup}\n\n${body}`,
    next: `'use client';\n\n${setup}\n\n${body.replace(`export function ${name}`, `export default function ${name}`)}`,
  };
};

/** React + Next for a composed baps-menu-item panel. */
const menuItemBoth = (body: string, name: string, stateful: boolean) => {
  const setup = `${setupFor('menu-item', false, '@org/ui-kit-react/styles')}
${stateful ? "\nimport { useState } from 'react';" : ''}
import { BapsMenuItem } from '@org/ui-kit-react';`;
  return {
    react: `${setup}\n\n${body}`,
    next: `${stateful ? "'use client';\n\n" : ''}${setup}\n\n${body.replace(`export function ${name}`, `export default function ${name}`)}`,
  };
};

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

  // Untitled UI dropdown parity (zXcpCj6tGToI8RVYKsSZll, page 18:0).
  Header: {
    primeng: `<baps-menu [model]="accountItems" [popup]="false" header="Account menu" />

<!-- accountItems: BapsMenuModelItem[] = [
  { label: 'View profile', icon: 'pi pi-user' },
  { label: 'My seva shifts', icon: 'pi pi-calendar' },
  { label: 'Settings', icon: 'pi pi-cog' },
  { label: 'Sign out', icon: 'pi pi-sign-out' },
] -->`,
    ...menuBoth(
      `${ACCOUNT_ITEMS}

export function AccountMenu() {
  return <BapsMenu model={accountItems} popup={false} header="Account menu" />;
}`,
      'AccountMenu',
    ),
  },

  AvatarTrigger: {
    primeng: `<button type="button" aria-label="Open account menu" aria-haspopup="menu"
        style="border:0; padding:0; background:none; border-radius:999px; cursor:pointer; font: inherit"
        (click)="menu.toggle($event)">
  <baps-avatar label="NP" statusDot="online" />
</button>
<baps-menu #menu [model]="accountItems" [popup]="true">
  <baps-avatar-label-group bapsMenuHeader name="Nilesh Patel"
    supportingText="nilesh@example.org" statusDot="online" />
</baps-menu>`,
    ...menuBoth(
      `${ACCOUNT_ITEMS}

export function AccountMenu() {
  const menuRef = useRef<BapsMenuRef>(null);

  return (
    <div>
      <button
        type="button"
        aria-label="Open account menu"
        aria-haspopup="menu"
        style={{ border: 0, padding: 0, background: 'none', borderRadius: '999px', cursor: 'pointer' }}
        onClick={(e) => menuRef.current?.toggle(e)}
      >
        <BapsAvatar label="NP" statusDot="online" aria-hidden />
      </button>
      <BapsMenu
        ref={menuRef}
        model={accountItems}
        popup
        header={<BapsAvatarLabelGroup name="Nilesh Patel" supportingText="nilesh@example.org" statusDot="online" />}
      />
    </div>
  );
}`,
      'AccountMenu',
      ', BapsAvatar, BapsAvatarLabelGroup',
    ),
  },

  IconTrigger: {
    primeng: `<baps-button icon="more" [text]="true" [rounded]="true"
  ariaLabel="More actions" (click)="menu.toggle($event)" />
<baps-menu #menu [model]="eventActions" [popup]="true" />`,
    ...menuBoth(
      `const eventActions: MenuItem[] = [
  { label: 'Edit details', icon: 'pi pi-pencil' },
  { label: 'Invite volunteers', icon: 'pi pi-user-plus' },
  { label: 'Download attendee list', icon: 'pi pi-download' },
  { label: 'Cancel event', icon: 'pi pi-times' },
];

export function EventActions() {
  const menuRef = useRef<BapsMenuRef>(null);

  return (
    <div>
      <BapsButton icon="more" variant="ghost" aria-label="More actions" onClick={(e) => menuRef.current?.toggle(e)} />
      <BapsMenu ref={menuRef} model={eventActions} popup />
    </div>
  );
}`,
      'EventActions',
    ),
  },

  CheckboxMenu: {
    primeng: `<!-- columns = { name: true, mandal: true, phone: false, shift: true } on your component -->
<div role="menu" aria-label="Columns" class="baps-menu-panel" style="width:15rem; padding:var(--space-1) 0">
  <baps-menu-item control="checkbox" title="Name" [checked]="columns.name" (activated)="columns.name = !columns.name" />
  <baps-menu-item control="checkbox" title="Mandal" [checked]="columns.mandal" (activated)="columns.mandal = !columns.mandal" />
  <baps-menu-item control="checkbox" title="Phone" [checked]="columns.phone" (activated)="columns.phone = !columns.phone" />
  <baps-menu-item control="checkbox" title="Seva shift" [checked]="columns.shift" (activated)="columns.shift = !columns.shift" />
</div>`,
    ...menuItemBoth(`const COLUMNS = [
  ['name', 'Name'],
  ['mandal', 'Mandal'],
  ['phone', 'Phone'],
  ['shift', 'Seva shift'],
] as const;

export function ColumnMenu() {
  const [columns, setColumns] = useState({ name: true, mandal: true, phone: false, shift: true });

  return (
    <div role="menu" aria-label="Columns" className="baps-menu-panel" style={{ width: '15rem', padding: 'var(--space-1) 0' }}>
      {COLUMNS.map(([key, title]) => (
        <BapsMenuItem
          key={key}
          control="checkbox"
          title={title}
          checked={columns[key]}
          onActivated={() => setColumns({ ...columns, [key]: !columns[key] })}
        />
      ))}
    </div>
  );
}`, 'ColumnMenu', true),
  },

  ShortcutMenu: {
    primeng: `<div role="menu" aria-label="Volunteer actions" class="baps-menu-panel" style="width:15rem; padding:var(--space-1) 0">
  <baps-menu-item title="View profile" shortcut="⌘K P" />
  <baps-menu-item title="Assign shift" shortcut="⌘S" />
  <baps-menu-item title="Send reminder" shortcut="⌘R" />
  <baps-menu-item title="Remove from team" shortcut="⌘⌫" severity="danger" />
</div>`,
    ...menuItemBoth(`export function VolunteerActions() {
  return (
    <div role="menu" aria-label="Volunteer actions" className="baps-menu-panel" style={{ width: '15rem', padding: 'var(--space-1) 0' }}>
      <BapsMenuItem title="View profile" shortcut="⌘K P" />
      <BapsMenuItem title="Assign shift" shortcut="⌘S" />
      <BapsMenuItem title="Send reminder" shortcut="⌘R" />
      <BapsMenuItem title="Remove from team" shortcut="⌘⌫" severity="danger" />
    </div>
  );
}`, 'VolunteerActions', false),
  },
  Integrations: {
    primeng: `<baps-menu [model]="integrations" [popup]="false" header="Integrations" />

<!-- integrations: BapsMenuModelItem[] = [
  { label: 'Google', description: 'Sabha calendar', imageUrl: 'assets/logos/google.svg' },
  { label: 'Facebook', description: 'Event photos', imageUrl: 'assets/logos/facebook.svg' },
  { label: 'Figma', description: 'Poster designs', imageUrl: 'assets/logos/figma.svg' },
] -->`,
    ...menuBoth(
      `${INTEGRATIONS}

export function IntegrationsMenu() {
  return <BapsMenu model={integrations} popup={false} header="Integrations" />;
}`,
      'IntegrationsMenu',
    ),
  },

  Search: {
    primeng: `<baps-menu [model]="integrations" [popup]="false" [filter]="true" filterPlaceholder="Search integrations" />`,
    ...menuBoth(
      `${INTEGRATIONS}

export function IntegrationsSearch() {
  return <BapsMenu model={integrations} popup={false} filter filterPlaceholder="Search integrations" />;
}`,
      'IntegrationsSearch',
    ),
  },

  ButtonLink: {
    primeng: `<baps-button label="Options" [link]="true" icon="pi pi-chevron-down" iconPos="right" (click)="menu.toggle($event)" />
<baps-menu #menu [model]="items" [popup]="true" />`,
    ...menuBoth(
      `const items: MenuItem[] = [
  { label: 'Edit details', icon: 'pi pi-pencil' },
  { label: 'Duplicate event', icon: 'pi pi-copy' },
  { label: 'Archive', icon: 'pi pi-inbox' },
];

export function EventOptions() {
  const menuRef = useRef<BapsMenuRef>(null);

  return (
    <div>
      <BapsButton
        label="Options"
        variant="link"
        icon={<span className="pi pi-chevron-down" aria-hidden="true" />}
        iconPosition="right"
        aria-haspopup="menu"
        onClick={(e) => menuRef.current?.toggle(e)}
      />
      <BapsMenu ref={menuRef} model={items} popup />
    </div>
  );
}`,
      'EventOptions',
    ),
  },

  IconAdvanced: {
    primeng: `<baps-button icon="more" [text]="true" [rounded]="true"
  ariaLabel="Account actions" (click)="menu.toggle($event)" />
<baps-menu #menu [model]="items" [popup]="true">
  <baps-avatar-label-group bapsMenuHeader name="Nilesh Patel"
    supportingText="nilesh@example.org" statusDot="online" />
</baps-menu>

<!-- items: BapsMenuModelItem[] = [
  { label: 'View profile', icon: 'pi pi-user', shortcut: '⌘K P' },
  { label: 'Settings', icon: 'pi pi-cog', shortcut: '⌘S' },
  { separator: true },
  { label: 'My mandal', icon: 'pi pi-home', shortcut: '⌘K M' },
  { separator: true },
  { label: 'Sign out', icon: 'pi pi-sign-out', shortcut: '⌥⇧Q' },
] -->`,
    ...menuBoth(
      `const items: MenuItem[] = [
  { label: 'View profile', icon: 'pi pi-user', shortcut: '⌘K P' },
  { label: 'Settings', icon: 'pi pi-cog', shortcut: '⌘S' },
  { separator: true },
  { label: 'My mandal', icon: 'pi pi-home', shortcut: '⌘K M' },
  { separator: true },
  { label: 'Sign out', icon: 'pi pi-sign-out', shortcut: '⌥⇧Q' },
];

export function AccountActions() {
  const menuRef = useRef<BapsMenuRef>(null);

  return (
    <div>
      <BapsButton icon="more" variant="ghost" aria-label="Account actions" onClick={(e) => menuRef.current?.toggle(e)} />
      <BapsMenu
        ref={menuRef}
        model={items}
        popup
        header={<BapsAvatarLabelGroup name="Nilesh Patel" supportingText="nilesh@example.org" statusDot="online" />}
      />
    </div>
  );
}`,
      'AccountActions',
      ', BapsAvatarLabelGroup',
    ),
  },

  SearchAdvanced: {
    primeng: `<baps-menu [model]="groups" [popup]="false" header="Integrations" [filter]="true" filterPlaceholder="Search integrations" />

<!-- groups: BapsMenuModelItem[] = [
  { label: 'Connected', items: [
    { label: 'Google', description: 'Sabha calendar', imageUrl: 'assets/logos/google.svg' },
  ] },
  { label: 'Available', items: [
    { label: 'Figma', description: 'Poster designs', imageUrl: 'assets/logos/figma.svg' },
  ] },
] -->`,
    ...menuBoth(
      `const groups: MenuItem[] = [
  {
    label: 'Connected',
    items: [
      { label: 'Google', description: 'Sabha calendar', imageUrl: '/logos/google.svg' },
      { label: 'Facebook', description: 'Event photos', imageUrl: '/logos/facebook.svg' },
    ],
  },
  {
    label: 'Available',
    items: [{ label: 'Figma', description: 'Poster designs', imageUrl: '/logos/figma.svg' }],
  },
];

export function IntegrationsSearch() {
  return <BapsMenu model={groups} popup={false} header="Integrations" filter filterPlaceholder="Search integrations" />;
}`,
      'IntegrationsSearch',
    ),
  },

  AccountButton: {
    primeng: `<button type="button" class="baps-menu-account" aria-haspopup="menu" (click)="menu.toggle($event)">
  <baps-avatar-label-group name="Nilesh Patel" supportingText="nilesh@example.org" statusDot="online" />
  <span class="baps-menu-account__chevron pi pi-chevron-down" aria-hidden="true"></span>
</button>
<baps-menu #menu [model]="accountItems" [popup]="true" />`,
    ...menuBoth(
      `${ACCOUNT_ITEMS}

export function AccountMenu() {
  const menuRef = useRef<BapsMenuRef>(null);

  return (
    <div>
      <button type="button" className="baps-menu-account" aria-haspopup="menu" onClick={(e) => menuRef.current?.toggle(e)}>
        <BapsAvatarLabelGroup name="Nilesh Patel" supportingText="nilesh@example.org" statusDot="online" />
        <span className="baps-menu-account__chevron pi pi-chevron-down" aria-hidden="true" />
      </button>
      <BapsMenu ref={menuRef} model={accountItems} popup />
    </div>
  );
}`,
      'AccountMenu',
      ', BapsAvatarLabelGroup',
    ),
  },

  AccountCard: {
    primeng: `<!-- size: sm (xs card), md (sm card) or lg (md card) -->
<button type="button" class="baps-menu-account baps-menu-account--card" aria-haspopup="menu" (click)="menu.toggle($event)">
  <baps-avatar-label-group size="md" name="Nilesh Patel" supportingText="nilesh@example.org" />
  <span class="baps-menu-account__chevron pi pi-chevron-down" aria-hidden="true"></span>
</button>
<baps-menu #menu [model]="accountItems" [popup]="true" />`,
    ...menuBoth(
      `${ACCOUNT_ITEMS}

// size: 'sm' (xs card), 'md' (sm card) or 'lg' (md card)
export function AccountCard() {
  const menuRef = useRef<BapsMenuRef>(null);

  return (
    <div>
      <button
        type="button"
        className="baps-menu-account baps-menu-account--card"
        aria-haspopup="menu"
        onClick={(e) => menuRef.current?.toggle(e)}
      >
        <BapsAvatarLabelGroup size="md" name="Nilesh Patel" supportingText="nilesh@example.org" />
        <span className="baps-menu-account__chevron pi pi-chevron-down" aria-hidden="true" />
      </button>
      <BapsMenu ref={menuRef} model={accountItems} popup />
    </div>
  );
}`,
      'AccountCard',
      ', BapsAvatarLabelGroup',
    ),
  },

  AccountBreadcrumb: {
    primeng: `<nav aria-label="Breadcrumb" style="display:flex; align-items:center; gap:var(--space-2)">
  <baps-link href="/mandals" variant="secondary">Mandals</baps-link>
  <span aria-hidden="true">/</span>
  <button type="button" class="baps-menu-account" aria-haspopup="menu" aria-current="page" (click)="menu.toggle($event)">
    <baps-avatar-label-group size="sm" name="Bal mandal" />
    <span class="baps-menu-account__chevron pi pi-chevron-down" aria-hidden="true"></span>
  </button>
  <baps-menu #menu [model]="mandals" [popup]="true" />
</nav>

<!-- mandals: BapsMenuModelItem[] = [
  { label: 'Bal mandal' },
  { label: 'Kishore mandal' },
  { label: 'Yuvak mandal' },
  { separator: true },
  { label: 'Add a mandal', icon: 'pi pi-plus' },
] -->`,
    ...menuBoth(
      `const mandals: MenuItem[] = [
  { label: 'Bal mandal' },
  { label: 'Kishore mandal' },
  { label: 'Yuvak mandal' },
  { separator: true },
  { label: 'Add a mandal', icon: 'pi pi-plus' },
];

export function MandalBreadcrumb() {
  const menuRef = useRef<BapsMenuRef>(null);

  return (
    <nav aria-label="Breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
      <BapsLink href="/mandals" variant="secondary">Mandals</BapsLink>
      <span aria-hidden="true">/</span>
      <button
        type="button"
        className="baps-menu-account"
        aria-haspopup="menu"
        aria-current="page"
        onClick={(e) => menuRef.current?.toggle(e)}
      >
        <BapsAvatarLabelGroup size="sm" name="Bal mandal" />
        <span className="baps-menu-account__chevron pi pi-chevron-down" aria-hidden="true" />
      </button>
      <BapsMenu ref={menuRef} model={mandals} popup />
    </nav>
  );
}`,
      'MandalBreadcrumb',
      ', BapsAvatarLabelGroup, BapsLink',
    ),
  },
};
