/**
 * Framework snippets for the ContextMenu docs page, keyed by story export name.
 *
 * Angular only: there is no React port of baps-context-menu yet.
 *
 * Route B: no Custom tab. PrimeNG listens for the right-click, places the
 * panel at the pointer and runs keyboard navigation at runtime.
 */
import type { SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

export const contextMenuSnippets: Record<string, SnippetSet> = {
  Playground: {
    primeng: `<img #img src="…" alt="…" />
<baps-context-menu [target]="img" [model]="items" ariaLabel="Image actions" />`,
  },
  Basic: {
    primeng: `<img #img src="…" alt="…" />
<baps-context-menu [target]="img" [model]="items" ariaLabel="Image actions" />

// items: MenuItem[] = [
//   { label: 'Copy', icon: 'pi pi-copy' },
//   { label: 'Delete', icon: 'pi pi-trash' },
// ];`,
  },
  Global: {
    primeng: `<baps-context-menu [global]="true" [model]="items" ariaLabel="Page actions" />`,
  },
  Rows: {
    primeng: `@for (row of rows; track row) {
  <li (contextmenu)="selected = row; $event.preventDefault(); menu.show($event)">{{ row }}</li>
}
<baps-context-menu #menu [model]="items" ariaLabel="Row actions" />

// items: MenuItem[] = [
//   { label: 'Remove', icon: 'pi pi-trash', command: () => this.remove(this.selected) },
// ];`,
  },
};
