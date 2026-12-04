/**
 * Framework snippets for the OrderList docs page, keyed by story export name.
 *
 * Angular only: there is no React port of baps-order-list yet.
 *
 * Route B: no Custom tab. Selection, the move buttons and drag-and-drop are
 * PrimeNG behaviour at runtime; static markup would be a list that cannot
 * be reordered.
 *
 * Every example assumes `steps: { id, name, duration }[]`. OrderList reorders
 * that array in place.
 */
import type { SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const TEMPLATES = `  <ng-template pTemplate="header">Visit steps</ng-template>
  <ng-template pTemplate="item" let-step>
    <span>{{ step.name }}</span>
    <small>{{ step.duration }}</small>
  </ng-template>`;

const list = (attrs: string) => `<baps-order-list
  ariaLabel="Visit steps"
  [value]="steps"
  dataKey="id"${attrs}
>
${TEMPLATES}
</baps-order-list>`;

export const orderListSnippets: Record<string, SnippetSet> = {
  Basic: { primeng: list('') },
  DragDrop: { primeng: list('\n  [dragdrop]="true"') },
  Filter: { primeng: list('\n  filterBy="name"\n  filterPlaceholder="Search steps"') },
  ControlsRight: { primeng: list('\n  controlsPosition="right"') },
};
