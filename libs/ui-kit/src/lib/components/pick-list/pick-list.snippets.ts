/**
 * Framework snippets for the PickList docs page, keyed by story export name.
 *
 * Angular only: there is no React port of baps-pick-list yet.
 *
 * Route B: no Custom tab. Selection, the transfer buttons and drag-and-drop
 * are PrimeNG behaviour at runtime; static markup would be two lists that
 * cannot exchange anything.
 *
 * Every example assumes `source: { id, name, center }[]` and `target = []`.
 */
import type { SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const ITEM = `  <ng-template pTemplate="item" let-k>
    <span>{{ k.name }}</span>
    <small>{{ k.center }}</small>
  </ng-template>`;

export const pickListSnippets: Record<string, SnippetSet> = {
  Basic: {
    primeng: `<baps-pick-list
  [(source)]="source"
  [(target)]="target"
  dataKey="id"
  sourceHeader="Available"
  targetHeader="Assigned"
  [dragdrop]="true"
  [responsive]="true"
  breakpoint="900px"
>
${ITEM}
</baps-pick-list>`,
  },
  Filter: {
    primeng: `<baps-pick-list
  [(source)]="source"
  [(target)]="target"
  dataKey="id"
  filterBy="name"
  sourceFilterPlaceholder="Search available"
  targetFilterPlaceholder="Search assigned"
  sourceHeader="Available"
  targetHeader="Assigned"
  [showSourceControls]="false"
  [showTargetControls]="false"
>
${ITEM}
</baps-pick-list>`,
  },
};
