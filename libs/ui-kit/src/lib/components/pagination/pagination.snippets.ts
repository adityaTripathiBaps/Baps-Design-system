import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor(
  'pagination',
  false,
  '@org/ui-kit-react/styles',
)}

import { BapsPagination } from '@org/ui-kit-react';`;

const next = (source: string) =>
  `'use client';\n\n${source.replace(
    'export function Example()',
    'export default function Example()',
  )}`;

const examples = (
  props: string,
  totalRecords = 250,
): Pick<SnippetSet, 'react' | 'next'> => {
  const source = `${SETUP}

export function Example() {
  return (
    <BapsPagination
      totalRecords={${totalRecords}}
      ${props}
      onPageChange={(page) => console.log(page)}
    />
  );
}`;
  return { react: source, next: next(source) };
};

const fullAngular = (brand = 'sampark', first = 0) => `<baps-paginator
  brand="${brand}"
  [totalRecords]="250"
  [rows]="20"
  [first]="${first}"
  [rowsPerPageOptions]="[10, 20, 50, 100]"
  [showCurrentPageReport]="true"
  currentPageReportTemplate="Showing {first}-{last} of {totalRecords}"
  [showFirstLastIcon]="true"
  [showJumpToPage]="true"
  (pageChange)="onPage($event)"
/>`;

/**
 * The nav strip the Custom tab documents.
 *
 * Nav only, deliberately: the component also renders the "Showing x-y of z"
 * report, a rows-per-page control and a jump-to-page input, and that control
 * is a PrimeNG p-select whose CSS is not in pagination.css. Raw markup cannot
 * reproduce it without shipping an imitation of PrimeNG's chrome, so this
 * documents the part it can render honestly. check-pagination-drift compares
 * the nav controls for that reason, and check-standalone lists pagination as
 * not-required-to-be-standalone for the same one.
 *
 * The page buttons follow the component's own elision rule, because the guard
 * compares against what the story actually renders: under six pages nothing is
 * elided and every page is listed; otherwise the active page is shown with the
 * last behind an ellipsis, and when the active page IS the last there is
 * neither a second button nor an ellipsis.
 */
const pageButton = (n: number, active: boolean) =>
  [
    '<button type="button" class="baps-paginator__page',
    active ? ' baps-paginator__page--active"' : '"',
    active ? ' aria-current="page"' : '',
    ` aria-label="Page ${n}">${n}</button>`,
  ].join('');

const pageButtons = (activePage: number, totalPages: number): string => {
  const rows =
    totalPages < 6
      ? Array.from({ length: totalPages }, (_, i) =>
          pageButton(i + 1, i + 1 === activePage),
        )
      : [
          pageButton(activePage, true),
          ...(activePage === totalPages
            ? []
            : [
                '<span class="baps-paginator__gap" aria-hidden="true">...</span>',
                pageButton(totalPages, false),
              ]),
        ];
  return rows.join('\n    ');
};

const custom = (
  activePage: number,
  totalPages: number,
  brandClass = '',
) => `<baps-paginator class="${brandClass}">
  <nav class="baps-paginator" aria-label="Pagination">
    <!-- Icon buttons, not text. The component renders a PrimeIcons chevron
         and nothing else, so the accessible name comes from aria-label —
         check-pagination-drift caught this reading "Previous" where the
         component reads nothing at all. -->
    <button type="button" class="baps-paginator__nav" aria-label="Previous page"><i class="pi pi-angle-left" aria-hidden="true"></i></button>
    ${pageButtons(activePage, totalPages)}
    <button type="button" class="baps-paginator__nav" aria-label="Next page"><i class="pi pi-angle-right" aria-hidden="true"></i></button>
  </nav>
</baps-paginator>`;

export const paginationSnippets: Record<string, SnippetSet> = {
  Example: {
    ...examples(
      `defaultRows={10}
      rowsPerPageOptions={[10, 25, 50, 100]}
      showCurrentPageReport
      currentPageReportTemplate="Showing {first}-{last} of {totalRecords} volunteers"
      showFirstLastIcon={false}`,
      86,
    ),
    primeng: `<baps-paginator
  [totalRecords]="86"
  [rows]="10"
  [rowsPerPageOptions]="[10, 25, 50, 100]"
  [showCurrentPageReport]="true"
  currentPageReportTemplate="Showing {first}-{last} of {totalRecords} volunteers"
  [showFirstLastIcon]="false"
  (pageChange)="onPage($event)"
/>`,
  },
  Default: {
    ...examples(`defaultRows={20}
      rowsPerPageOptions={[10, 20, 50, 100]}
      showCurrentPageReport
      showJumpToPage
      brand="sampark"`),
    primeng: fullAngular(),
    custom: custom(1, 13),
  },
  MyBKY: {
    ...examples(`defaultRows={20}
      defaultFirst={200}
      rowsPerPageOptions={[10, 20, 50, 100]}
      showCurrentPageReport
      showJumpToPage
      brand="mybky"`),
    primeng: fullAngular('mybky', 200),
    custom: custom(11, 13),
  },
  MidRange: {
    ...examples(`defaultRows={20}
      defaultFirst={240}
      rowsPerPageOptions={[10, 20, 50, 100]}
      showCurrentPageReport
      showJumpToPage`),
    primeng: fullAngular('sampark', 240),
    custom: custom(13, 13),
  },
  FewPages: {
    ...examples(`defaultRows={20}
      showCurrentPageReport
      showJumpToPage`, 60),
    primeng: `<baps-paginator
  [totalRecords]="60"
  [rows]="20"
  [showCurrentPageReport]="true"
  [showJumpToPage]="true"
  (pageChange)="onPage($event)"
/>`,
    custom: custom(1, 3),
  },
  Compact: {
    ...examples(`defaultRows={20}
      showFirstLastIcon={false}
      showCurrentPageReport={false}
      showJumpToPage={false}`),
    primeng: `<baps-paginator
  [totalRecords]="250"
  [rows]="20"
  [showCurrentPageReport]="false"
  [showFirstLastIcon]="false"
  [showJumpToPage]="false"
  (pageChange)="onPage($event)"
/>`,
    custom: custom(1, 13),
  },
};

/* ── Untitled UI pagination: baps-pagination-bar / BapsPaginationBar and
   baps-pagination-dots / BapsPaginationDots. No Custom tab: the component's
   own markup is the documented contract, and the drift guard above covers
   baps-paginator only. ── */
const BAR_SETUP = `${setupFor('pagination', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsPaginationBar } from '@org/ui-kit-react';`;

const DOTS_SETUP = `${setupFor('pagination', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsPaginationDots } from '@org/ui-kit-react';`;

const barReact = (props: string, setup = BAR_SETUP, tag = 'BapsPaginationBar', total = 10) => {
  const source = `${setup}

export function Example() {
  const [page, setPage] = useState(1);
  return <${tag} ${props} page={page} total={${total}} onPageChange={setPage} />;
}`;
  return { react: source, next: next(source) };
};

const bar = (attrs: string, props: string): SnippetSet => ({
  primeng: `<baps-pagination-bar ${attrs} [(page)]="page" [total]="10" />`,
  ...barReact(props),
});

const advanced = (align: string): SnippetSet => {
  const attr = align ? ` align="${align}"` : '';
  const source = `${BAR_SETUP}

export function Example() {
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState(10);
  return (
    <BapsPaginationBar
      type="card-advanced"${attr}
      page={page}
      total={10}
      rows={rows}
      rowsPerPageOptions={[10, 25, 50, 100]}
      onPageChange={setPage}
      onRowsChange={setRows}
    />
  );
}`;
  return {
    primeng: `<baps-pagination-bar type="card-advanced"${attr} [(page)]="page" [(rows)]="rows" [total]="10" [rowsPerPageOptions]="[10, 25, 50, 100]" />`,
    react: source,
    next: next(source),
  };
};

const dots = (type: string, size: string): SnippetSet => {
  const source = `${DOTS_SETUP}

export function Example() {
  const [page, setPage] = useState(1);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
      <BapsPaginationDots type="${type}" size="${size}" page={page} total={3} onPageChange={setPage} ariaLabel="Shibir photos" />
      <BapsPaginationDots type="${type}" size="${size}" framed page={page} total={3} onPageChange={setPage} ariaLabel="Shibir photos, framed" />
    </div>
  );
}`;
  return {
    primeng: `<div style="display:flex; align-items:center; gap:2rem">
  <baps-pagination-dots type="${type}" size="${size}" [(page)]="page" [total]="3" ariaLabel="Shibir photos" />
  <baps-pagination-dots type="${type}" size="${size}" [framed]="true" [(page)]="page" [total]="3" ariaLabel="Shibir photos, framed" />
</div>`,
    react: source,
    next: next(source),
  };
};

export const paginationBarSnippets: Record<string, SnippetSet> = {
  PageDefault: bar('type="page"', 'type="page"'),
  PageDefaultCircle: bar('type="page" shape="circle"', 'type="page" shape="circle"'),
  PageMinimalCenter: bar('type="page-minimal"', 'type="page-minimal"'),
  CardDefault: bar('type="card"', 'type="card"'),
  CardMinimalLeft: bar('type="card-minimal" align="left"', 'type="card-minimal" align="left"'),
  CardMinimalCenter: bar('type="card-minimal" align="center"', 'type="card-minimal" align="center"'),
  CardMinimalRight: bar('type="card-minimal" align="right"', 'type="card-minimal" align="right"'),
  ButtonGroupLeft: bar('type="button-group" align="left"', 'type="button-group" align="left"'),
  ButtonGroupCenter: bar('type="button-group" align="center"', 'type="button-group" align="center"'),
  ButtonGroupRight: bar('type="button-group" align="right"', 'type="button-group" align="right"'),
  CardAdvanced: advanced(''),
  CardAdvancedCenter: advanced('center'),
  DotIndicatorsMd: dots('dot', 'md'),
  DotIndicatorsLg: dots('dot', 'lg'),
  LineIndicatorsMd: dots('line', 'md'),
  LineIndicatorsLg: dots('line', 'lg'),
};
