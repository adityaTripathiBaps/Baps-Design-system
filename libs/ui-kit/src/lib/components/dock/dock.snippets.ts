/**
 * Framework snippets for the Dock docs page, keyed by story export name.
 *
 * Angular only: there is no React port of baps-dock yet.
 *
 * Route B: no Custom tab. PrimeNG positions the dock and moves keyboard
 * focus between items at runtime.
 */
import type { SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const template = `<div style="position: relative; height: 16rem">
  <baps-dock [model]="apps" position="bottom" ariaLabel="Apps">
    <ng-template pTemplate="item" let-item>
      <img [src]="item.icon" [alt]="item.label" style="width: 100%" />
    </ng-template>
  </baps-dock>
</div>`;

export const dockSnippets: Record<string, SnippetSet> = {
  Playground: { primeng: template },
  Basic: {
    primeng: `${template}

// apps: MenuItem[] = [
//   { label: 'Finder', icon: '…/finder.svg' },
//   { label: 'Photos', icon: '…/photos.svg' },
// ];`,
  },
  Icons: {
    primeng: `<div style="position: relative; height: 16rem">
  <baps-dock [model]="items" ariaLabel="Shortcuts" />
</div>

// items: MenuItem[] = [
//   { label: 'Home', icon: 'pi pi-home' },
//   { label: 'Search', icon: 'pi pi-search' },
// ];`,
  },
};
