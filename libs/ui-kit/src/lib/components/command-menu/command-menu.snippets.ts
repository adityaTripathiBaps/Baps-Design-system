/*
 * Route B: no Custom tab. The palette filters, moves the active row and
 * traps focus in a dialog at runtime.
 *
 * React / Next use BapsCommandMenu from @org/ui-kit-react: the same markup
 * and classes, styled by command-menu.css.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('command-menu', false, '@org/ui-kit-react/styles')}

import { BapsCommandMenu, type BapsCommandMenuSection } from '@org/ui-kit-react';`;

/** React + Next for one example. `client` adds 'use client' to Next (state or handlers). */
const both = (body: string, name: string, client = false, setup = SETUP): Pick<SnippetSet, 'react' | 'next'> => ({
  react: `${setup}\n\n${body}`,
  next: `${client ? "'use client';\n\n" : ''}${setup}\n\n${body.replace(`export function ${name}`, `export default function ${name}`)}`,
});

const SECTIONS = `// sections: BapsCommandMenuSection[] = [
//   { id: 'actions', title: 'Actions', items: [
//     { id: 'sabha', label: 'Create sabha', icon: 'plus', shortcutKeys: ['⌘', 'N'] },
//     { id: 'invite', label: 'Invite volunteers', icon: 'user-plus' },
//     { id: 'report', label: 'Download seva report', icon: 'download', disabled: true },
//   ] },
// ];`;

const PEOPLE = `// people: BapsCommandMenuSection[] = [
//   { id: 'people', title: 'Volunteers', items: [
//     { id: 'np', label: 'Nilesh Patel', description: 'nilesh@example.org', avatarLabel: 'NP' },
//     { id: 'kd', label: 'Kavita Desai', description: 'kavita@example.org', avatarUrl: 'assets/kavita.jpg' },
//   ] },
// ];`;

const SECTIONS_TS = `const sections: BapsCommandMenuSection[] = [
  {
    id: 'actions',
    title: 'Actions',
    items: [
      { id: 'sabha', label: 'Create sabha', icon: 'plus', shortcutKeys: ['⌘', 'N'] },
      { id: 'invite', label: 'Invite volunteers', icon: 'user-plus' },
      { id: 'report', label: 'Download seva report', icon: 'download', disabled: true },
    ],
  },
];`;

const PEOPLE_TS = `const people: BapsCommandMenuSection[] = [
  {
    id: 'people',
    title: 'Volunteers',
    items: [
      { id: 'np', label: 'Nilesh Patel', description: 'nilesh@example.org', avatarLabel: 'NP' },
      { id: 'kd', label: 'Kavita Desai', description: 'kavita@example.org', avatarUrl: '/kavita.jpg' },
    ],
  },
];`;

const ACTIONS_STACKED_TS = `const sections: BapsCommandMenuSection[] = [
  {
    id: 'actions',
    title: 'Actions',
    items: [
      { id: 'sabha', label: 'Create sabha', description: 'Plan a weekly or special sabha', icon: 'plus', shortcutKeys: ['⌘', 'N'] },
      { id: 'invite', label: 'Invite volunteers', description: 'Send an invite by email or link', icon: 'user-plus' },
      { id: 'shift', label: 'Schedule seva shift', description: 'Pick a date, a team and a time', icon: 'calendar' },
    ],
  },
];`;

const USERS_MENU_TS = `const sections: BapsCommandMenuSection[] = [
  {
    id: 'recent',
    title: 'Recent',
    items: [
      { id: 'np', label: 'Nilesh Patel', description: '@nilesh', avatarLabel: 'NP', shortcutKeys: ['⌘', '1'] },
      { id: 'kd', label: 'Kavita Desai', description: '@kavita', avatarLabel: 'KD', shortcutKeys: ['⌘', '2'] },
    ],
  },
  {
    id: 'team',
    title: 'Logistics team',
    items: [
      { id: 'rs', label: 'Rakesh Shah', description: '@rakesh', avatarLabel: 'RS' },
      { id: 'hm', label: 'Hetal Mehta', description: '@hetal', avatarLabel: 'HM' },
    ],
  },
  {
    id: 'people-actions',
    title: 'Actions',
    items: [{ id: 'invite', label: 'Invite volunteers', icon: 'user-plus', shortcutKeys: ['⌘', 'I'] }],
  },
];`;

const INTEGRATIONS_TS = `const sections: BapsCommandMenuSection[] = [
  {
    id: 'connected',
    title: 'Connected',
    items: [
      { id: 'google', label: 'Google', description: 'Sabha calendar', imageUrl: '/logos/google.svg' },
      { id: 'facebook', label: 'Facebook', description: 'Event photos', imageUrl: '/logos/facebook.svg' },
    ],
  },
  {
    id: 'available',
    title: 'Available',
    items: [{ id: 'figma', label: 'Figma', description: 'Poster designs', imageUrl: '/logos/figma.svg' }],
  },
];`;

const STATUS_TS = `const statuses: BapsCommandMenuSection[] = [
  {
    id: 'status',
    title: 'Shift status',
    items: [
      { id: 'open', label: 'Open', dot: 'success' },
      { id: 'full', label: 'Full', dot: 'warning' },
      { id: 'cancelled', label: 'Cancelled', dot: 'error' },
    ],
  },
];`;

/** One inline palette: the data constant plus a component rendering it. */
const inline = (data: string, name: string, attrs: string) =>
  both(
    `${data}

export function ${name}() {
  return <BapsCommandMenu inline ${attrs} />;
}`,
    name,
  );

export const commandMenuSnippets: Record<string, SnippetSet> = {
  Example: {
    primeng: `<baps-button label="Search commands" icon="search-2" severity="secondary" [outlined]="true" (click)="open = true" />
<baps-command-menu [(visible)]="open" [sections]="sections" placeholder="Search commands"
  (selectionChange)="run($event)" />

${SECTIONS}
// ⌘K / Ctrl+K also opens it. The dialog closes after a pick.`,
    ...both(
      `${SECTIONS_TS}

export function CommandPalette() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <BapsButton label="Search commands" icon="search-2" severity="secondary" outlined onClick={() => setOpen(true)} />
      {/* ⌘K / Ctrl+K also opens it. The dialog closes after a pick. */}
      <BapsCommandMenu
        visible={open}
        onVisibleChange={setOpen}
        sections={sections}
        placeholder="Search commands"
        onSelectionChange={(item) => console.log('Run', item.id)}
      />
    </>
  );
}`,
      'CommandPalette',
      true,
      `import { useState } from 'react';
${SETUP.replace('BapsCommandMenu,', 'BapsButton, BapsCommandMenu,')}`,
    ),
  },
  Playground: {
    primeng: `<baps-command-menu [inline]="true" [sections]="sections" placeholder="Search commands" />`,
    ...inline(SECTIONS_TS, 'Commands', 'sections={sections} placeholder="Search commands"'),
  },
  Actions: {
    primeng: `<baps-command-menu [inline]="true" [sections]="sections" placeholder="Search commands" />

${SECTIONS}`,
    ...inline(SECTIONS_TS, 'Commands', 'sections={sections} placeholder="Search commands"'),
  },
  ActionsStacked: {
    primeng: `<baps-command-menu [inline]="true" [stacked]="true" [sections]="sections" placeholder="Search commands" />

// Give each item a description, e.g.
// { id: 'sabha', label: 'Create sabha', description: 'Plan a weekly or special sabha', icon: 'plus' }`,
    ...inline(ACTIONS_STACKED_TS, 'Commands', 'stacked sections={sections} placeholder="Search commands"'),
  },
  Users: {
    primeng: `<baps-command-menu [inline]="true" [sections]="people" placeholder="Search volunteers" />

${PEOPLE}`,
    ...inline(PEOPLE_TS, 'Volunteers', 'sections={people} placeholder="Search volunteers"'),
  },
  UsersStacked: {
    primeng: `<baps-command-menu [inline]="true" [stacked]="true" [sections]="people" placeholder="Search volunteers" />`,
    ...inline(PEOPLE_TS, 'Volunteers', 'stacked sections={people} placeholder="Search volunteers"'),
  },
  UsersMenu: {
    primeng: `<baps-command-menu [inline]="true" [sections]="sections" placeholder="Search volunteers" />

// sections: BapsCommandMenuSection[] = [
//   { id: 'recent', title: 'Recent', items: [
//     { id: 'np', label: 'Nilesh Patel', description: '@nilesh', avatarLabel: 'NP', shortcutKeys: ['⌘', '1'] },
//   ] },
//   { id: 'team', title: 'Logistics team', items: [
//     { id: 'rs', label: 'Rakesh Shah', description: '@rakesh', avatarLabel: 'RS' },
//   ] },
//   { id: 'people-actions', title: 'Actions', items: [
//     { id: 'invite', label: 'Invite volunteers', icon: 'user-plus', shortcutKeys: ['⌘', 'I'] },
//   ] },
// ];`,
    ...inline(USERS_MENU_TS, 'Volunteers', 'sections={sections} placeholder="Search volunteers"'),
  },
  UsersMenuStacked: {
    primeng: `<baps-command-menu [inline]="true" [stacked]="true" [sections]="sections" placeholder="Search volunteers" />

// Same sections as the users menu, with the email as each description:
// { id: 'np', label: 'Nilesh Patel', description: 'nilesh@example.org', avatarLabel: 'NP' }`,
    ...inline(USERS_MENU_TS, 'Volunteers', 'stacked sections={sections} placeholder="Search volunteers"'),
  },
  IntegrationsMenu: {
    primeng: `<baps-command-menu [inline]="true" [sections]="sections" placeholder="Search integrations" />

// sections: BapsCommandMenuSection[] = [
//   { id: 'connected', title: 'Connected', items: [
//     { id: 'google', label: 'Google', description: 'Sabha calendar', imageUrl: 'assets/logos/google.svg' },
//     { id: 'facebook', label: 'Facebook', description: 'Event photos', imageUrl: 'assets/logos/facebook.svg' },
//   ] },
// ];`,
    ...inline(INTEGRATIONS_TS, 'Integrations', 'sections={sections} placeholder="Search integrations"'),
  },
  IntegrationsMenuStacked: {
    primeng: `<baps-command-menu [inline]="true" [stacked]="true" [sections]="sections" placeholder="Search integrations" />`,
    ...inline(INTEGRATIONS_TS, 'Integrations', 'stacked sections={sections} placeholder="Search integrations"'),
  },
  StatusDots: {
    primeng: `<baps-command-menu [inline]="true" [sections]="statuses" placeholder="Filter by status" />

// statuses: BapsCommandMenuSection[] = [
//   { id: 'status', title: 'Shift status', items: [
//     { id: 'open', label: 'Open', dot: 'success' },
//     { id: 'full', label: 'Full', dot: 'warning' },
//     { id: 'cancelled', label: 'Cancelled', dot: 'error' },
//   ] },
// ];`,
    ...inline(STATUS_TS, 'ShiftStatus', 'sections={statuses} placeholder="Filter by status"'),
  },
  EmptyState: {
    primeng: `<baps-command-menu [inline]="true" [sections]="sections"
  emptyTitle="No results found" emptyDescription="Nothing matches your search. Try another word." />`,
    ...inline(
      SECTIONS_TS,
      'Commands',
      'sections={sections} emptyTitle="No results found" emptyDescription="Nothing matches your search. Try another word."',
    ),
  },
  Preview: {
    primeng: `<baps-command-menu [inline]="true" [sections]="people" placeholder="Search volunteers">
  <ng-template #preview let-item>
    <strong>{{ item.label }}</strong>
    <p style="margin:var(--space-1) 0 0">{{ item.description }}</p>
  </ng-template>
</baps-command-menu>`,
    ...both(
      `${PEOPLE_TS}

export function Volunteers() {
  return (
    <BapsCommandMenu
      inline
      sections={people}
      placeholder="Search volunteers"
      preview={(item) => (
        <>
          <strong>{item.label}</strong>
          <p style={{ margin: 'var(--space-1) 0 0' }}>{item.description}</p>
        </>
      )}
    />
  );
}`,
      'Volunteers',
      true,
    ),
  },
};
