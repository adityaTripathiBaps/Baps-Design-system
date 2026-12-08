/**
 * Framework snippets for the BlockUI docs page, keyed by story export name.
 *
 * Angular only: there is no React port of baps-block-ui yet.
 *
 * Route B: no Custom tab. PrimeNG moves the mask into the target (or onto
 * <body>) and locks page scroll at runtime; static markup cannot do either.
 */
import type { SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

export const blockUISnippets: Record<string, SnippetSet> = {
  Playground: {
    primeng: `<div #box>
  <baps-panel header="Header"><p>…</p></baps-panel>
</div>
<baps-block-ui [target]="box" [blocked]="true" />`,
  },
  Basic: {
    primeng: `<baps-button label="Block" (click)="blocked = true" />
<baps-button label="Unblock" severity="secondary" (click)="blocked = false" />

<div #box>
  <baps-panel header="Header"><p>…</p></baps-panel>
</div>
<baps-block-ui [target]="box" [blocked]="blocked" />`,
  },
  Template: {
    primeng: `<div #box>
  <baps-panel header="Header"><p>…</p></baps-panel>
</div>
<baps-block-ui [target]="box" [blocked]="blocked">
  <baps-spinner ariaLabel="Saving" />
</baps-block-ui>`,
  },
  Document: {
    primeng: `<!-- no target: the mask covers the page and page scroll is locked -->
<baps-block-ui [blocked]="saving" />
<baps-button label="Save" (click)="save()" />`,
  },
};
