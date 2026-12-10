/**
 * Framework snippets for the PanelMenu docs page, keyed by story export name.
 *
 * Angular only: there is no React port of baps-panel-menu yet.
 *
 * Route B: no Custom tab. PrimeNG builds the panels, their open state and
 * the keyboard navigation at runtime.
 */
import type { SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const model = `items: MenuItem[] = [
  {
    label: 'Files',
    icon: 'pi pi-file',
    items: [
      { label: 'Documents', icon: 'pi pi-file', items: [{ label: 'Invoices', icon: 'pi pi-file-pdf' }] },
      { label: 'Images', icon: 'pi pi-image' },
    ],
  },
  { label: 'Cloud', icon: 'pi pi-cloud', items: [{ label: 'Upload', icon: 'pi pi-cloud-upload' }] },
];`;

export const panelMenuSnippets: Record<string, SnippetSet> = {
  Playground: {
    primeng: `<baps-panel-menu [model]="items" />

// ${model}`,
  },
  Basic: {
    primeng: `<baps-panel-menu [model]="items" />

// ${model}`,
  },
  Multiple: {
    primeng: `<baps-panel-menu [model]="items" [multiple]="true" />`,
  },
  Template: {
    primeng: `<baps-panel-menu [model]="items">
  <ng-template pTemplate="item" let-item>
    <a>
      <span [class]="item.icon"></span>
      <span>{{ item.label }}</span>
      @if (item.badge) { <span>{{ item.badge }}</span> }
    </a>
  </ng-template>
</baps-panel-menu>`,
  },
};
