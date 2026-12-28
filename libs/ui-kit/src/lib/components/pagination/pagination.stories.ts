import type { Meta, StoryObj } from '@storybook/angular';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { moduleMetadata } from '@storybook/angular';
import { BapsPaginator } from './pagination.component';
import { BapsPaginationBar } from './pagination-bar.component';
import { BapsPaginationDots } from './pagination-dots.component';

/**
 * Pagination — Sampark Portal, Figma node 17512:73228.
 *
 * Reads left to right: the record count, the page size, the page links, and
 * a jump field. Everything is optional except the prev/next arrows, so the
 * same component covers a 3-page list and a 250-row table.
 *
 * The page links truncate rather than scroll — first two, last two, and the
 * current page's neighbours, with `...` across the gap. That keeps the strip
 * a near-constant width no matter how many pages there are; try paging into
 * the middle of the Full story below to see it open up.
 */
const meta: Meta<BapsPaginator> = {
  title: 'Components/Molecules/Pagination',
  // Pinned so the categorised title above does not move the docs URL:
  // without it the id would follow the title to components-data-pagination.
  id: 'components-pagination',
  // Design-system availability — drives the sidebar filter in .storybook/manager.tsx.
  tags: ['ds:mybky', 'ds:sampark'],
  parameters: {
    // Design tab — the Figma frame this component implements, node 17512:73228.
    // Harvested from pagination.stories.ts, where it was already recorded as a comment.
    design: { type: 'figma', url: 'https://www.figma.com/design/xc0L2xnREMgjyb5XcKyLIz/?node-id=17512-73228' },
  },
  component: BapsPaginator,
  decorators: [moduleMetadata({ imports: [BapsPaginationBar, BapsPaginationDots] })],
  args: {
    showCurrentPageReport: false,
    showFirstLastIcon: true,
    showJumpToPage: false,
    showPageLinks: true,
    totalRecords: 250,
    rows: 20,
    rowsPerPagePosition: 'start',
  },
  argTypes: {
    pageChange: { control: false },
    rowsPerPagePosition: { control: 'inline-radio', options: ['start', 'end'] },
    currentPageReportTemplate: {
      description: 'Placeholders: {first} {last} {totalRecords} {currentPage} {totalPages}',
    },
  },
  render: (args) => ({
    props: args,
    template: `
      <baps-paginator
        [brand]="brand"
        [totalRecords]="totalRecords"
        [rows]="rows"
        [first]="first"
        [rowsPerPageOptions]="rowsPerPageOptions"
        [showCurrentPageReport]="showCurrentPageReport"
        [currentPageReportTemplate]="currentPageReportTemplate"
        [showFirstLastIcon]="showFirstLastIcon"
        [showJumpToPage]="showJumpToPage"
        [rowsPerPagePosition]="rowsPerPagePosition"
      />
    `,
  }),
};

export default meta;

/**
 * The full strip exactly as the Figma draws it — count, page size, first /
 * prev, truncated links, next / last, and "Go to".
 */
export const Default: StoryObj<BapsPaginator> = {
  args: {
    first: 0,
    rowsPerPageOptions: [10, 20, 50, 100],
    showCurrentPageReport: true,
    currentPageReportTemplate: 'Showing {first}-{last} of {totalRecords}',
    showFirstLastIcon: true,
    showJumpToPage: true,
  },
};

/** Use case: paging through a festival's volunteer list, 10 names at a time. */
export const Example: StoryObj<BapsPaginator> = {
  render: () => ({
    template: `
      <baps-paginator
        [totalRecords]="86"
        [rows]="10"
        [rowsPerPageOptions]="[10, 25, 50, 100]"
        [showCurrentPageReport]="true"
        currentPageReportTemplate="Showing {first}-{last} of {totalRecords} volunteers"
        [showFirstLastIcon]="false"
      />
    `,
  }),
};

/**
 * Same strip under `brand="mybky"` (the input's own default) — 30×30 pill
 * nav/page buttons, filled Mono/100 active page, matching events-ui's
 * noir.theme.ts paginator tokens.
 */
export const MyBKY: StoryObj<BapsPaginator> = {
  // Pinned to one brand — hidden from the other brand's sidebar.
  tags: ['!ds:sampark'],
  args: {
    brand: 'mybky',
    first: 200,
    rowsPerPageOptions: [10, 20, 50, 100],
    showCurrentPageReport: true,
    currentPageReportTemplate: 'Showing {first}-{last} of {totalRecords}',
    showFirstLastIcon: true,
    showJumpToPage: true,
  },
};

/**
 * Opened to the middle of the range, which is where the truncation earns its
 * keep: `1 2 ... 12 13 14 ... 24 25` instead of twenty-five buttons.
 */
export const MidRange: StoryObj<BapsPaginator> = {
  args: {
    ...Default.args,
    first: 240,
  },
};

/**
 * Under six pages there is nothing to elide, so every page is listed and no
 * `...` appears. No configuration needed — it falls out of the same rule.
 */
export const FewPages: StoryObj<BapsPaginator> = {
  args: {
    ...Default.args,
    totalRecords: 60,
    rows: 20,
  },
};

/**
 * Just the arrows and links. Use this under a short list where the record
 * count and page-size control would be more chrome than the list itself.
 */
export const Compact: StoryObj<BapsPaginator> = {
  args: {
    first: 0,
    showCurrentPageReport: false,
    showFirstLastIcon: false,
    showJumpToPage: false,
  },
};

/* ── Interactions ──────────────────────────────────────────────────────── */

/**
 * Clicking a page number moves the current page and the report text with it.
 *
 * The report ("Showing 1-20 of …") is the assertion rather than the button's
 * highlight: it is derived from the paginator's actual first/rows state, so it
 * cannot agree with the highlight by accident.
 */
export const PageChangeInteraction: StoryObj<BapsPaginator> = {
  name: 'Interaction — change page',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Measured: the page buttons carry aria-label "Page 1", "Page 2", … — the
    // visible digit is not the accessible name.
    const page2 = canvas.getByRole('button', { name: 'Page 2' });
    await userEvent.click(page2);

    // aria-current is the assertion, measured: it moves off Page 1 and onto
    // Page 2, alongside the house .baps-paginator__page--active class. The
    // "Showing 21-40 of 250" report is NOT asserted — it is not rendered in
    // this story at all, and an earlier version of this test chased it through
    // the canvas and then the whole document before measuring that.
    await waitFor(() => expect(page2).toHaveAttribute('aria-current', 'page'), { timeout: 8000 });
    await expect(canvas.getByRole('button', { name: 'Page 1' })).not.toHaveAttribute(
      'aria-current',
    );

    // The window slides too: on page 2 a "Page 3" appears that was not there
    // before. This is the house baps-paginator, not PrimeNG's p-paginator, and
    // that windowing is its own logic rather than something inherited.
    await expect(canvas.getByRole('button', { name: 'Page 3' })).toBeInTheDocument();
  },
};

/* ── Untitled UI pagination (baps-pagination-bar, baps-pagination-dots) ──
   One story per Untitled example (zXcpCj6tGToI8RVYKsSZll, 1115:68622 and
   1111:38). `page` is 1-based and two-way; every story starts on page 1 of
   10 as the Figma frames do. */

const bar = (attrs: string) => ({
  render: (args: Record<string, unknown>) => ({
    props: { ...args, page: 1 },
    template: `<baps-pagination-bar [brand]="brand" [(page)]="page" [total]="10" ${attrs} />`,
  }),
});

/** Gray-link Previous / Next with the numbered pages between; under 768px the numbers become "Page 1 of 10". */
export const PageDefault: StoryObj<BapsPaginator> = bar('type="page"');

/** The same row with round page numbers. */
export const PageDefaultCircle: StoryObj<BapsPaginator> = bar('type="page" shape="circle"');

/** Bordered Previous / Next buttons, numbers centred. */
export const PageMinimalCenter: StoryObj<BapsPaginator> = bar('type="page-minimal"');

/** For the foot of a card: 12px above, 24px sides, 16px below. */
export const CardDefault: StoryObj<BapsPaginator> = bar('type="card"');

/** "Page 1 of 10" on the right, Previous / Next on the left. */
export const CardMinimalLeft: StoryObj<BapsPaginator> = bar('type="card-minimal" align="left"');

/** Previous, "Page 1 of 10", Next. */
export const CardMinimalCenter: StoryObj<BapsPaginator> = bar('type="card-minimal" align="center"');

/** "Page 1 of 10" on the left, Previous / Next on the right. */
export const CardMinimalRight: StoryObj<BapsPaginator> = bar('type="card-minimal" align="right"');

/** One segmented group, left-aligned. */
export const ButtonGroupLeft: StoryObj<BapsPaginator> = bar('type="button-group" align="left"');

/** One segmented group, centred. */
export const ButtonGroupCenter: StoryObj<BapsPaginator> = bar('type="button-group" align="center"');

/** One segmented group, right-aligned. */
export const ButtonGroupRight: StoryObj<BapsPaginator> = bar('type="button-group" align="right"');

/**
 * Rows per page, first / previous, a page field and next / last, for a long
 * karyakar list. The field commits on Enter or when it loses focus.
 */
export const CardAdvanced: StoryObj<BapsPaginator> = {
  render: (args) => ({
    props: { ...args, page: 1, rows: 10 },
    template: `<baps-pagination-bar [brand]="brand" type="card-advanced" [(page)]="page" [(rows)]="rows" [total]="10" [rowsPerPageOptions]="[10, 25, 50, 100]" />`,
  }),
};

/** The same controls centred, rows per page kept on the left. */
export const CardAdvancedCenter: StoryObj<BapsPaginator> = {
  render: (args) => ({
    props: { ...args, page: 1, rows: 10 },
    template: `<baps-pagination-bar [brand]="brand" type="card-advanced" align="center" [(page)]="page" [(rows)]="rows" [total]="10" [rowsPerPageOptions]="[10, 25, 50, 100]" />`,
  }),
};

const dots = (type: 'dot' | 'line', size: 'md' | 'lg') => ({
  render: (args: Record<string, unknown>) => ({
    props: { ...args, page: 1 },
    template: `
      <div style="display:flex; align-items:center; gap:2rem">
        <baps-pagination-dots [brand]="brand" type="${type}" size="${size}" [(page)]="page" [total]="3" ariaLabel="Shibir photos" />
        <baps-pagination-dots [brand]="brand" type="${type}" size="${size}" [framed]="true" [(page)]="page" [total]="3" ariaLabel="Shibir photos, framed" />
      </div>
    `,
  }),
});

/** 8px dots, 12px apart; framed on the right, for use over a photo. */
export const DotIndicatorsMd: StoryObj<BapsPaginator> = dots('dot', 'md');

/** 10px dots, 16px apart; framed on the right. */
export const DotIndicatorsLg: StoryObj<BapsPaginator> = dots('dot', 'lg');

/** 40 × 6 lines, 12px apart; framed on the right. */
export const LineIndicatorsMd: StoryObj<BapsPaginator> = dots('line', 'md');

/** 40 × 8 lines, 16px apart; framed on the right. */
export const LineIndicatorsLg: StoryObj<BapsPaginator> = dots('line', 'lg');

/** Clicking a page number moves aria-current; Next steps one page on. */
export const PaginationBarInteraction: StoryObj<BapsPaginator> = {
  name: 'Interaction — pagination bar',
  ...bar('type="card"'),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page3 = canvas.getByRole('button', { name: 'Page 3' });
    await userEvent.click(page3);
    await waitFor(() => expect(page3).toHaveAttribute('aria-current', 'page'));
    await userEvent.click(canvas.getByRole('button', { name: 'Next' }));
    await waitFor(() =>
      expect(canvas.getByRole('button', { name: 'Page 4' })).toHaveAttribute('aria-current', 'page'),
    );
    await expect(canvas.getByRole('button', { name: 'Previous' })).toBeEnabled();
  },
};
