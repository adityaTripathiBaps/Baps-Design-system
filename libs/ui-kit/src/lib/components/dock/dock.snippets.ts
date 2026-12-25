/**
 * Framework snippets for the Dock docs page, keyed by story export name.
 *
 * React / Next use BapsDock from @org/ui-kit-react: the same markup and
 * keyboard model. Interactive, so Next needs 'use client'.
 *
 * Route B: no Custom tab. PrimeNG positions the dock and moves keyboard
 * focus between items at runtime.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const template = `<div style="position: relative; height: 16rem">
  <baps-dock [model]="apps" position="bottom" ariaLabel="Apps">
    <ng-template pTemplate="item" let-item>
      <img [src]="item.icon" [alt]="item.label" style="width: 100%" />
    </ng-template>
  </baps-dock>
</div>`;

const SETUP = `${setupFor('dock', false, '@org/ui-kit-react/styles')}

import { BapsDock, type BapsDockItem } from '@org/ui-kit-react';`;

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example(', 'export default function Example(')}`;

const APPS_REACT = `${SETUP}

const apps: BapsDockItem[] = [
  { label: 'Finder', icon: '/dock/finder.svg' },
  { label: 'Photos', icon: '/dock/photos.svg' },
];

export function Example() {
  return (
    <div style={{ position: 'relative', height: '16rem' }}>
      <BapsDock
        model={apps}
        position="bottom"
        ariaLabel="Apps"
        item={(item) => <img src={item.icon} alt={item.label} style={{ width: '100%' }} />}
      />
    </div>
  );
}`;

const ICONS_REACT = `${SETUP}

const items: BapsDockItem[] = [
  { label: 'Home', icon: 'pi pi-home' },
  { label: 'Search', icon: 'pi pi-search' },
];

export function Example() {
  return (
    <div style={{ position: 'relative', height: '16rem' }}>
      <BapsDock model={items} ariaLabel="Shortcuts" />
    </div>
  );
}`;

const EXAMPLE_REACT = `${SETUP}

const items: BapsDockItem[] = [
  { label: 'Schedule', icon: 'pi pi-calendar' },
  { label: 'Check in', icon: 'pi pi-qrcode' },
  { label: 'My team', icon: 'pi pi-users' },
  { label: 'Announcements', icon: 'pi pi-megaphone' },
];

export function Example() {
  return (
    <div style={{ position: 'relative', height: '16rem' }}>
      <BapsDock model={items} position="bottom" ariaLabel="Event day" />
    </div>
  );
}`;

export const dockSnippets: Record<string, SnippetSet> = {
  Example: {
    react: EXAMPLE_REACT,
    next: next(EXAMPLE_REACT),
    primeng: `<div style="position: relative; height: 16rem">
  <baps-dock [model]="items" position="bottom" ariaLabel="Event day" />
</div>

// items: MenuItem[] = [
//   { label: 'Schedule', icon: 'pi pi-calendar' },
//   { label: 'Check in', icon: 'pi pi-qrcode' },
//   { label: 'My team', icon: 'pi pi-users' },
//   { label: 'Announcements', icon: 'pi pi-megaphone' },
// ];`,
  },
  Playground: { react: APPS_REACT, next: next(APPS_REACT), primeng: template },
  Basic: {
    react: APPS_REACT,
    next: next(APPS_REACT),
    primeng: `${template}

// apps: MenuItem[] = [
//   { label: 'Finder', icon: '…/finder.svg' },
//   { label: 'Photos', icon: '…/photos.svg' },
// ];`,
  },
  Icons: {
    react: ICONS_REACT,
    next: next(ICONS_REACT),
    primeng: `<div style="position: relative; height: 16rem">
  <baps-dock [model]="items" ariaLabel="Shortcuts" />
</div>

// items: MenuItem[] = [
//   { label: 'Home', icon: 'pi pi-home' },
//   { label: 'Search', icon: 'pi pi-search' },
// ];`,
  },
};
