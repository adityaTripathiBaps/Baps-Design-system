/**
 * Framework snippets for the MegaMenu docs page, keyed by story export name.
 *
 * Angular only: there is no React port of baps-mega-menu yet.
 *
 * Route B: no Custom tab. PrimeNG builds the column panels, the collapsed
 * menu button and the keyboard navigation at runtime.
 */
import type { SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const model = `items: MegaMenuItem[] = [
  {
    label: 'Furniture',
    icon: 'pi pi-box',
    items: [
      // each inner array is a column; each column holds groups
      [{ label: 'Living Room', items: [{ label: 'Armchair' }, { label: 'Coffee Table' }] }],
      [{ label: 'Bedroom', items: [{ label: 'Bed' }, { label: 'Cupboard' }] }],
    ],
  },
  { label: 'Sports', icon: 'pi pi-mobile', items: [[{ label: 'Football', items: [{ label: 'Kits' }] }]] },
];`;

export const megaMenuSnippets: Record<string, SnippetSet> = {
  Playground: {
    primeng: `<baps-mega-menu [model]="items" ariaLabel="Shop" />

// ${model}`,
  },
  Basic: {
    primeng: `<baps-mega-menu [model]="items" ariaLabel="Shop" />

// ${model}`,
  },
  Vertical: {
    primeng: `<baps-mega-menu [model]="items" orientation="vertical" ariaLabel="Shop" />`,
  },
  Template: {
    primeng: `<baps-mega-menu [model]="items" ariaLabel="Shop">
  <ng-template pTemplate="start"><strong>BAPS</strong></ng-template>
  <ng-template pTemplate="end"><baps-avatar label="A" shape="circle" size="s" /></ng-template>
</baps-mega-menu>`,
  },
};
