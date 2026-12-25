/**
 * Framework snippets for the DataView docs page, keyed by story export name.
 *
 * React and Next.js render BapsDataView from @org/ui-kit-react; the item
 * markup is the app's own, passed as renderList / renderGrid.
 *
 * Route B: no Custom tab. DataView only lays out the templates the app gives
 * it and sorts the value at runtime; without Angular there is nothing to show
 * but the app's own row markup.
 *
 * Every example assumes `centers: { name, region, families, status }[]`.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const LIST = `  <ng-template #list let-items>
    @for (item of items; track item.name) {
      <div>
        <strong>{{ item.name }}</strong>
        <span>{{ item.region }} · {{ item.families }} families</span>
        <baps-tag [value]="item.status" />
      </div>
    }
  </ng-template>`;

const GRID = `  <ng-template #grid let-items>
    @for (item of items; track item.name) {
      <div>
        <strong>{{ item.name }}</strong>
        <span>{{ item.families }} families</span>
        <baps-tag [value]="item.status" />
      </div>
    }
  </ng-template>`;


/* ── React / Next.js ─────────────────────────────────────────────────── */

const CENTERS = `const centers = [
  { name: 'Robbinsville', region: 'Northeast', families: 412, status: 'Active' },
  { name: 'Atlanta', region: 'Southeast', families: 296, status: 'Active' },
  { name: 'Chicago', region: 'Midwest', families: 341, status: 'Review' },
];`;

const ROW = `(items) => items.map((item) => (
        <div key={item.name}>
          <strong>{item.name}</strong>
          <span>{item.region} · {item.families} families</span>
          <BapsTag value={item.status} />
        </div>
      ))`;

const CARD = `(items) => items.map((item) => (
        <div key={item.name}>
          <strong>{item.name}</strong>
          <span>{item.families} families</span>
          <BapsTag value={item.status} />
        </div>
      ))`;

/** One Example() per story; Next.js is the same file as a client page. */
const tsx = (imports: string, body: string, state = '') => {
  const react = `${setupFor('data-view', false, '@org/ui-kit-react/styles')}

${state ? "import { useState } from 'react';\n" : ''}import { ${imports} } from '@org/ui-kit-react';

${CENTERS}

export function Example() {${state}
  return (
${body}
  );
}`;
  return { react, next: "'use client';\n\n" + react.replace('export function Example()', 'export default function Example()') };
};

const R = {
  Basic: tsx('BapsDataView, BapsTag', `    <BapsDataView
      value={centers}
      layout="list"
      renderList={${ROW}}
    />`),
  Pagination: tsx('BapsDataView, BapsPagination, BapsTag', `    <>
      <BapsDataView value={centers.slice(first, first + rows)} renderList={${ROW}} />
      <BapsPagination
        first={first}
        rows={rows}
        totalRecords={centers.length}
        onPageChange={(e) => { setFirst(e.first); setRows(e.rows); }}
      />
    </>`, `
  const [first, setFirst] = useState(0);
  const [rows, setRows] = useState(5);`),
  Sort: tsx('BapsDataView, BapsSelect, BapsTag', `    <BapsDataView
      value={centers}
      sortField={sortKey ? sortKey.replace('!', '') : undefined}
      sortOrder={sortKey?.startsWith('!') ? -1 : 1}
      header={
        <BapsSelect
          ariaLabel="Sort"
          options={[
            { label: 'Most families', value: '!families' },
            { label: 'Fewest families', value: 'families' },
          ]}
          placeholder="Sort by families"
          value={sortKey}
          onValueChange={setSortKey}
        />
      }
      renderList={${ROW}}
    />`, `
  const [sortKey, setSortKey] = useState<string | null>(null);`),
  Layout: tsx('BapsDataView, BapsSegmented, BapsTag', `    <BapsDataView
      value={centers}
      layout={layout}
      header={
        <BapsSegmented<'list' | 'grid'>
          ariaLabel="Layout"
          options={[
            { label: 'List', value: 'list' },
            { label: 'Grid', value: 'grid' },
          ]}
          allowEmpty={false}
          value={layout}
          onValueChange={(v) => v && setLayout(v)}
        />
      }
      renderList={${ROW}}
      renderGrid={${CARD}}
    />`, `
  const [layout, setLayout] = useState<'list' | 'grid'>('grid');`),
  Loading: tsx('BapsDataView, BapsSkeleton', `    <BapsDataView
      value={[1, 2, 3, 4]}
      renderList={(rows) => rows.map((row) => (
        <div key={row}>
          <BapsSkeleton shape="circle" size="2rem" />
          <BapsSkeleton width="40%" />
          <BapsSkeleton width="4rem" height="1.5rem" />
        </div>
      ))}
    />`),
  Empty: tsx('BapsDataView, BapsTag', `    <BapsDataView
      value={[] as typeof centers}
      emptyMessage="No centers match these filters."
      renderList={${ROW}}
    />`),
};

const EXAMPLE_REACT = `${setupFor('data-view', false, '@org/ui-kit-react/styles')}

import { BapsDataView, BapsTag } from '@org/ui-kit-react';

const shifts = [
  { name: 'Parking', time: '4:00 PM', spots: 6 },
  { name: 'Annakut setup', time: '5:30 PM', spots: 2 },
  { name: 'Shoe stand', time: '6:00 PM', spots: 0 },
];

export function Example() {
  return (
    <BapsDataView
      value={shifts}
      header={<strong>Open shifts · Diwali, 8 November</strong>}
      renderList={(items) => items.map((item) => (
        <div key={item.name}>
          <strong>{item.name}</strong>
          <span>Starts {item.time}</span>
          <BapsTag
            value={item.spots ? item.spots + ' spots left' : 'Full'}
            severity={item.spots ? 'success' : 'secondary'}
          />
        </div>
      ))}
    />
  );
}`;

export const dataViewSnippets: Record<string, SnippetSet> = {
  Example: {
    react: EXAMPLE_REACT,
    next: "'use client';\n\n" + EXAMPLE_REACT.replace('export function Example()', 'export default function Example()'),
    primeng: `<!-- shifts: { name, time, spots }[] -->
<baps-data-view [value]="shifts">
  <ng-template #header><strong>Open shifts · Diwali, 8 November</strong></ng-template>
  <ng-template #list let-items>
    @for (item of items; track item.name) {
      <div>
        <strong>{{ item.name }}</strong>
        <span>Starts {{ item.time }}</span>
        <baps-tag
          [value]="item.spots ? item.spots + ' spots left' : 'Full'"
          [severity]="item.spots ? 'success' : 'secondary'"
        />
      </div>
    }
  </ng-template>
</baps-data-view>`,
  },
  Basic: {
    ...R.Basic,
    primeng: `<baps-data-view [value]="centers" layout="list">
${LIST}
</baps-data-view>`,
  },
  Pagination: {
    ...R.Pagination,
    primeng: `<!-- first = 0; rows = 5 -->
<baps-data-view [value]="centers.slice(first, first + rows)">
${LIST}
</baps-data-view>
<baps-paginator
  [first]="first"
  [rows]="rows"
  [totalRecords]="centers.length"
  (pageChange)="first = $event.first; rows = $event.rows"
/>`,
  },
  Sort: {
    ...R.Sort,
    primeng: `<!-- sortOptions = [{ label: 'Most families', value: '!families' }, { label: 'Fewest families', value: 'families' }] -->
<baps-data-view [value]="centers" [sortField]="sortField" [sortOrder]="sortOrder">
  <ng-template #header>
    <baps-select
      ariaLabel="Sort"
      [options]="sortOptions"
      optionLabel="label"
      optionValue="value"
      placeholder="Sort by families"
      [(ngModel)]="sortKey"
      (ngModelChange)="onSort($event)"
    />
  </ng-template>
${LIST}
</baps-data-view>

<!-- In the component: -->
onSort(value: string): void {
  this.sortOrder = value.startsWith('!') ? -1 : 1;
  this.sortField = value.replace('!', '');
}`,
  },
  Layout: {
    ...R.Layout,
    primeng: `<!-- layout: 'list' | 'grid' = 'grid' -->
<baps-data-view [value]="centers" [layout]="layout">
  <ng-template #header>
    <baps-segmented
      ariaLabel="Layout"
      [options]="[{ label: 'List', value: 'list' }, { label: 'Grid', value: 'grid' }]"
      optionLabel="label"
      optionValue="value"
      [allowEmpty]="false"
      [(ngModel)]="layout"
    />
  </ng-template>
${LIST}
${GRID}
</baps-data-view>`,
  },
  Loading: {
    ...R.Loading,
    primeng: `<baps-data-view [value]="[1, 2, 3, 4]">
  <ng-template #list let-items>
    @for (row of items; track row) {
      <div>
        <baps-skeleton shape="circle" size="2rem" />
        <baps-skeleton width="40%" />
        <baps-skeleton width="4rem" height="1.5rem" />
      </div>
    }
  </ng-template>
</baps-data-view>`,
  },
  Empty: {
    ...R.Empty,
    primeng: `<baps-data-view [value]="centers" emptyMessage="No centers match these filters.">
${LIST}
</baps-data-view>`,
  },
};
