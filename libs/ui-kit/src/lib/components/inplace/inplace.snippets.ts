/**
 * Framework snippets for the Inplace docs page, keyed by story export name.
 *
 * React / Next: BapsInplace from @org/ui-kit-react, PrimeNG Inplace's markup
 * and behaviour, styled by inplace.css.
 *
 * Custom: both states as static markup. Swapping them is yours: on click or
 * Enter on .p-inplace-display, replace it with .p-inplace-content, and back
 * on close.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const setup = (names: string, icons = false, state = false) => `${setupFor('inplace', icons, '@org/ui-kit-react/styles')}
${state ? "\nimport { useState } from 'react';" : ''}
import { ${names} } from '@org/ui-kit-react';`;

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example()', 'export default function Example()')}`;

const set = (react: string, primeng: string, custom: string): SnippetSet => ({
  react,
  next: next(react),
  primeng,
  custom,
  interactive: true,
});

const LOREM = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit…';

const simple = (closable: boolean) => `${setup('BapsInplace')}

export function Example() {
  return (
    <BapsInplace${closable ? '\n      closable\n      closeAriaLabel="Close"' : ''}
      display="View content"
      content={<p style={{ margin: 0 }}>${LOREM}</p>}
    />
  );
}`;

const display = (inner: string) => `<baps-inplace>
  <div aria-live="polite" class="p-inplace p-component">
    <div class="p-inplace-display" tabindex="0" role="button">${inner}</div>
  </div>
</baps-inplace>`;

const opened = (inner: string) => `<baps-inplace>
  <div aria-live="polite" class="p-inplace p-component">
    <div class="p-inplace-content">
      ${inner}
    </div>
  </div>
</baps-inplace>`;

const TIMES_BUTTON = `<button type="button" aria-label="Close" class="baps-button baps-button--primary baps-button--icon-only">
        <svg class="baps-inplace__close-icon" viewBox="0 0 14 14" fill="none" aria-hidden="true" focusable="false"><!-- times glyph --></svg>
      </button>`;

const both = (closed: string, open: string) => `<!-- Before activation -->
${display(closed)}

<!-- Once active -->
${opened(open)}`;

const EXAMPLE_REACT = `${setup('BapsButton, BapsInplace, BapsInputText', false, true)}

export function Example() {
  const [title, setTitle] = useState('Book the hall for Yuva Sabha');
  return (
    <BapsInplace
      display={<strong>{title}</strong>}
      content={(close) => (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <BapsInputText aria-label="Task title" value={title} onChange={(e) => setTitle(e.target.value)} autoFocus />
          <BapsButton size="small" onClick={close}>Save</BapsButton>
        </span>
      )}
    />
  );
}`;

export const inplaceSnippets: Record<string, SnippetSet> = {
  // The page's opening example. No custom: the Custom tab lives on the other entries.
  Example: {
    react: EXAMPLE_REACT,
    next: next(EXAMPLE_REACT),
    primeng: `<baps-inplace>
  <ng-template pTemplate="display"><strong>{{ title }}</strong></ng-template>
  <ng-template pTemplate="content" let-closeCallback="closeCallback">
    <input bapsInputText type="text" aria-label="Task title" [(ngModel)]="title" autofocus />
    <baps-button label="Save" size="small" (click)="closeCallback($event)" />
  </ng-template>
</baps-inplace>`,
    interactive: true,
  },
  Playground: set(
    simple(true),
    `<baps-inplace [closable]="true" closeAriaLabel="Close">
  <ng-template pTemplate="display">View content</ng-template>
  <ng-template pTemplate="content">
    <p>${LOREM}</p>
  </ng-template>
</baps-inplace>`,
    both('View content', `<p style="margin: 0">${LOREM}</p>
      ${TIMES_BUTTON}`),
  ),
  Basic: set(
    simple(false),
    `<baps-inplace>
  <ng-template pTemplate="display">View content</ng-template>
  <ng-template pTemplate="content">
    <p>${LOREM}</p>
  </ng-template>
</baps-inplace>`,
    both('View content', `<p style="margin: 0">${LOREM}</p>`),
  ),
  Input: set(
    `${setup('BapsButton, BapsInplace, BapsInputText', true, true)}

export function Example() {
  const [text, setText] = useState('');
  return (
    <BapsInplace
      display={text || 'Click to Edit'}
      content={(close) => (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <BapsInputText aria-label="Value" value={text} onChange={(e) => setText(e.target.value)} autoFocus />
          <BapsButton variant="ghost" severity="secondary" icon={<i className="pi pi-times" />} aria-label="Close" onClick={close} />
        </span>
      )}
    />
  );
}`,
    `<baps-inplace>
  <ng-template pTemplate="display">{{ text || 'Click to Edit' }}</ng-template>
  <ng-template pTemplate="content" let-closeCallback="closeCallback">
    <input bapsInputText type="text" aria-label="Value" [(ngModel)]="text" autofocus />
    <baps-button icon="pi pi-times" [text]="true" severity="danger" ariaLabel="Close" (click)="closeCallback($event)" />
  </ng-template>
</baps-inplace>`,
    `<!-- The field and button need input.css and button.css too (or the whole kit). -->
${both('Click to Edit', `<span style="display: inline-flex; align-items: center; gap: var(--space-2)">
        <input class="p-inputtext" type="text" aria-label="Value" />
        <button type="button" aria-label="Close" class="baps-button baps-button--ghost-secondary baps-button--icon-only"><i class="pi pi-times" aria-hidden="true"></i></button>
      </span>`)}`,
  ),
  Image: set(
    `${setup('BapsInplace', true)}

export function Example() {
  return (
    <BapsInplace
      display={
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <i className="pi pi-search" aria-hidden="true" />
          <span>View picture</span>
        </span>
      }
      content={<img src="/images/nature.jpg" alt="Nature" style={{ display: 'block', maxWidth: '100%', width: '24rem' }} />}
    />
  );
}`,
    `<baps-inplace>
  <ng-template pTemplate="display">
    <i class="pi pi-search"></i> <span>View picture</span>
  </ng-template>
  <ng-template pTemplate="content">
    <img src="/images/nature.jpg" alt="Nature" />
  </ng-template>
</baps-inplace>`,
    both(
      `<span style="display: inline-flex; align-items: center; gap: var(--space-2)"><i class="pi pi-search" aria-hidden="true"></i><span>View picture</span></span>`,
      `<img src="/images/nature.jpg" alt="Nature" style="display: block; max-width: 100%; width: 24rem" />`,
    ),
  ),
  Lazy: set(
    `${setup('BapsInplace, BapsTable', false, true)}

type Product = { code: string; name: string; category: string; quantity: number };

const COLUMNS = [
  { field: 'code', header: 'Code' },
  { field: 'name', header: 'Name' },
  { field: 'category', header: 'Category' },
  { field: 'quantity', header: 'Quantity' },
];

export function Example() {
  const [rows, setRows] = useState<Product[]>([]);
  const load = () => {
    // Loads the rows the first time the content opens; swap in your own endpoint.
    if (rows.length === 0) fetch('/api/products').then((r) => r.json() as Promise<Product[]>).then(setRows);
  };
  return (
    <BapsInplace
      onActivate={load}
      display="View data"
      content={<BapsTable columns={COLUMNS} value={rows} />}
    />
  );
}`,
    `<!-- load() fetches the rows the first time the content opens -->
<baps-inplace (activated)="load()">
  <ng-template pTemplate="display">View data</ng-template>
  <ng-template pTemplate="content">
    <baps-table [value]="rows">…</baps-table>
  </ng-template>
</baps-inplace>`,
    `<!-- Fetch and render the table when the content opens (table.css for its look). -->
${both('View data', '<!-- your table -->')}`,
  ),
};
