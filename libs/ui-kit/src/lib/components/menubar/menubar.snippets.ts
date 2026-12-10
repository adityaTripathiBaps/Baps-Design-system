/**
 * Framework snippets for the Menubar docs page, keyed by story export name.
 *
 * Angular only: there is no React port of baps-menubar yet.
 *
 * Route B: no Custom tab. PrimeNG builds the dropdowns, the collapsed menu
 * button below the breakpoint and the keyboard navigation at runtime.
 */
import type { SnippetSet } from '../../docs/snippet-setup';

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

export const menubarSnippets: Record<string, SnippetSet> = {
  Playground: {
    primeng: `<baps-menubar [model]="items" ariaLabel="Main" />

// ${model}`,
  },
  Basic: {
    primeng: `<baps-menubar [model]="items" ariaLabel="Main" />

// ${model}`,
  },
  Template: {
    primeng: `<baps-menubar [model]="items" ariaLabel="Main">
  <ng-template pTemplate="start"><strong>BAPS</strong></ng-template>
  <ng-template pTemplate="end"><baps-avatar label="A" shape="circle" size="s" /></ng-template>
</baps-menubar>`,
  },
};
