/**
 * Framework snippets for the Inplace docs page, keyed by story export name.
 *
 * Angular only: there is no React port of baps-inplace yet.
 *
 * Route B: no Custom tab. PrimeNG swaps the display for the content at
 * runtime on click; static markup would only ever show one of the two.
 */
import type { SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

export const inplaceSnippets: Record<string, SnippetSet> = {
  Playground: {
    primeng: `<baps-inplace [closable]="true" closeAriaLabel="Close">
  <ng-template pTemplate="display">View Content</ng-template>
  <ng-template pTemplate="content">
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit…</p>
  </ng-template>
</baps-inplace>`,
  },
  Basic: {
    primeng: `<baps-inplace>
  <ng-template pTemplate="display">View Content</ng-template>
  <ng-template pTemplate="content">
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit…</p>
  </ng-template>
</baps-inplace>`,
  },
  Input: {
    primeng: `<baps-inplace>
  <ng-template pTemplate="display">{{ text || 'Click to Edit' }}</ng-template>
  <ng-template pTemplate="content" let-closeCallback="closeCallback">
    <input bapsInputText type="text" aria-label="Value" [(ngModel)]="text" autofocus />
    <baps-button icon="pi pi-times" [text]="true" severity="danger" ariaLabel="Close" (click)="closeCallback($event)" />
  </ng-template>
</baps-inplace>`,
  },
  Image: {
    primeng: `<baps-inplace>
  <ng-template pTemplate="display">
    <i class="pi pi-search"></i> <span>View Picture</span>
  </ng-template>
  <ng-template pTemplate="content">
    <img src="/images/nature.jpg" alt="Nature" />
  </ng-template>
</baps-inplace>`,
  },
  Lazy: {
    primeng: `<!-- load() fetches the rows the first time the content opens -->
<baps-inplace (activated)="load()">
  <ng-template pTemplate="display">View Data</ng-template>
  <ng-template pTemplate="content">
    <baps-table [value]="rows">…</baps-table>
  </ng-template>
</baps-inplace>`,
  },
};
