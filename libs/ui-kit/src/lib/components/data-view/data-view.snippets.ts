/**
 * Framework snippets for the DataView docs page, keyed by story export name.
 *
 * Angular only: there is no React port of baps-data-view yet.
 *
 * Route B: no Custom tab. DataView only lays out the templates the app gives
 * it and sorts the value at runtime; without Angular there is nothing to show
 * but the app's own row markup.
 *
 * Every example assumes `centers: { name, region, families, status }[]`.
 */
import type { SnippetSet } from '../../docs/snippet-setup';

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

export const dataViewSnippets: Record<string, SnippetSet> = {
  Basic: {
    primeng: `<baps-data-view [value]="centers" layout="list">
${LIST}
</baps-data-view>`,
  },
  Pagination: {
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
    primeng: `<baps-data-view [value]="centers" emptyMessage="No centers match these filters.">
${LIST}
</baps-data-view>`,
  },
};
