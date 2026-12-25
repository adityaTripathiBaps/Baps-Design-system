/**
 * Framework snippets for the MegaMenu docs page, keyed by story export name.
 *
 * React / Next use BapsMegaMenu from @org/ui-kit-react: the same markup,
 * keyboard model and collapsed menu button. Interactive, so Next needs
 * 'use client'.
 *
 * Route B: no Custom tab. PrimeNG builds the column panels, the collapsed
 * menu button and the keyboard navigation at runtime.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const model = `items: MegaMenuItem[] = [
  {
    label: 'Furniture',
    icon: 'pi pi-box',
    items: [
      // each inner array is a column; each column holds groups
      [{ label: 'Living room', items: [{ label: 'Armchair' }, { label: 'Coffee table' }] }],
      [{ label: 'Bedroom', items: [{ label: 'Bed' }, { label: 'Cupboard' }] }],
    ],
  },
  { label: 'Sports', icon: 'pi pi-mobile', items: [[{ label: 'Football', items: [{ label: 'Kits' }] }]] },
];`;

const SETUP = `${setupFor('mega-menu', false, '@org/ui-kit-react/styles')}

import { BapsMegaMenu, type BapsMegaMenuItem } from '@org/ui-kit-react';

// Each inner array is a column; each column holds groups.
const items: BapsMegaMenuItem[] = [
  {
    label: 'Furniture',
    icon: 'pi pi-box',
    items: [
      [{ label: 'Living room', items: [{ label: 'Armchair' }, { label: 'Coffee table' }] }],
      [{ label: 'Bedroom', items: [{ label: 'Bed' }, { label: 'Cupboard' }] }],
    ],
  },
  { label: 'Sports', icon: 'pi pi-mobile', items: [[{ label: 'Football', items: [{ label: 'Kits' }] }]] },
];`;

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example(', 'export default function Example(')}`;

const BASIC_REACT = `${SETUP}

export function Example() {
  return <BapsMegaMenu model={items} ariaLabel="Shop" />;
}`;

const VERTICAL_REACT = `${SETUP}

export function Example() {
  return <BapsMegaMenu model={items} orientation="vertical" ariaLabel="Shop" />;
}`;

const TEMPLATE_REACT = `${SETUP.replace('import { BapsMegaMenu,', 'import { BapsAvatar, BapsMegaMenu,')}

export function Example() {
  return (
    <BapsMegaMenu
      model={items}
      ariaLabel="Shop"
      start={<strong>BAPS</strong>}
      end={<BapsAvatar label="A" shape="circle" size="s" />}
    />
  );
}`;

const EVENT_MODEL = `[
  {
    label: 'Events',
    icon: 'pi pi-calendar',
    items: [
      [{ label: 'Upcoming', items: [{ label: 'Diwali celebration' }, { label: 'Annakut' }, { label: 'Youth convention' }] }],
      [{ label: 'By type', items: [{ label: 'Weekly sabha' }, { label: 'Workshops' }, { label: 'Retreats' }] }],
    ],
  },
  {
    label: 'Seva',
    icon: 'pi pi-heart',
    items: [
      [{ label: 'Volunteer', items: [{ label: 'Sign up for seva' }, { label: 'My shifts' }] }],
      [{ label: 'Give', items: [{ label: 'Annadan seva' }, { label: 'Mandir fund' }] }],
    ],
  },
];`;

const EXAMPLE_REACT = `${setupFor('mega-menu', false, '@org/ui-kit-react/styles')}

import { BapsMegaMenu, type BapsMegaMenuItem } from '@org/ui-kit-react';

// Each inner array is a column; each column holds groups.
const items: BapsMegaMenuItem[] = ${EVENT_MODEL}

export function Example() {
  return <BapsMegaMenu model={items} ariaLabel="Site" />;
}`;

export const megaMenuSnippets: Record<string, SnippetSet> = {
  Example: {
    react: EXAMPLE_REACT,
    next: next(EXAMPLE_REACT),
    primeng: `<baps-mega-menu [model]="items" ariaLabel="Site" />

// items: MegaMenuItem[] = ${EVENT_MODEL}`,
  },
  Playground: {
    react: BASIC_REACT,
    next: next(BASIC_REACT),
    primeng: `<baps-mega-menu [model]="items" ariaLabel="Shop" />

// ${model}`,
  },
  Basic: {
    react: BASIC_REACT,
    next: next(BASIC_REACT),
    primeng: `<baps-mega-menu [model]="items" ariaLabel="Shop" />

// ${model}`,
  },
  Vertical: {
    react: VERTICAL_REACT,
    next: next(VERTICAL_REACT),
    primeng: `<baps-mega-menu [model]="items" orientation="vertical" ariaLabel="Shop" />`,
  },
  Template: {
    react: TEMPLATE_REACT,
    next: next(TEMPLATE_REACT),
    primeng: `<baps-mega-menu [model]="items" ariaLabel="Shop">
  <ng-template pTemplate="start"><strong>BAPS</strong></ng-template>
  <ng-template pTemplate="end"><baps-avatar label="A" shape="circle" size="s" /></ng-template>
</baps-mega-menu>`,
  },
};
