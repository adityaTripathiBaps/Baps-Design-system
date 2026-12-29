/**
 * Framework snippets for the Table docs page, keyed by story export name.
 *
 * ## There is a React component now, and the snippets use it

This file predates `BapsTable`. It was written when the only way to get a
table outside Angular was to hand-write one. Its last hand-written entry,
WithColumnConfig, was moved onto the package on 2026-12-11: once
check-snippets read the constants it was built from, it reported 22 raw hex
colours, two literal font weights and 10 classes no stylesheet defines
(baps-drawer, baps-table-container, …), so a React app rendered it unstyled.

Hand-writing a table is no longer what a
consumer should reach for first. `@org/ui-kit-react` ships `BapsTable`, which
emits the 19 `.p-datatable-*` selectors `table.css` actually targets, so the
skin applies without PrimeNG and without hand-written class strings. New
entries below use the component.

The component's API is data in, not templates in: `columns` and `value`
rather than `ng-template`. Sorting is controlled or uncontrolled, and the
difference matters — uncontrolled sorts its own rows, while controlled leaves
row order alone so a server-paged table is never reordered behind its own
pagination.

Not implemented, each a public-API decision: row selection, frozen columns,
virtual scroll, row expansion, column resize and reorder.

## Why this approach and not PrimeReact
 *
 * No snippet in this design system uses PrimeReact. The architecture is:
 * outside Angular you write the HTML the wrapper would have rendered, and the
 * design system's SCSS partials style it. `_button.scss` styles `.baps-button`
 * whether it sits inside Angular's `<baps-button>` or a plain `<button>`.
 *
 * Table is the same shape, only larger. The React tab writes a standard
 * `<table>` element with the design system's BEM class vocabulary — the same
 * `.baps-table-cell`, `.baps-table-cell-lead`, `.baps-table-action`,
 * `.dt-frozen-left` and `.dt-frozen-right` that the Angular template uses.
 *
 * The Sampark skin's CSS targets `baps-table .p-datatable-*`, so a bare
 * `<table>` won't pick those selectors up. Instead the React snippet applies
 * the design tokens DIRECTLY through the `--table-*` custom properties that
 * `_table-sampark.scss` declares on the `:is(baps-table.baps-sampark,
 * .baps-ds-sampark)` scope. In a consuming app the page carries
 * `.baps-ds-sampark` on its body (or a wrapper), so the tokens resolve.
 *
 * For `.baps-table-cell`, `.baps-table-cell-lead`, `.baps-table-action` —
 * these are authored to work inside any table that carries the design
 * system's `--baps-table-*` variables. The React snippet sets them on the
 * table wrapper.
 *
 * ## Inputs become structure
 *
 *   [value]="data"            → the <tbody> rows, written via .map()
 *   [brand]="sampark"         → class "baps-ds-sampark" on a wrapper
 *   [scrollable]="true"       → overflow: auto on the container
 *   scrollHeight="25rem"      → max-height on the container
 *   columns[n].visible        → conditional rendering via &&
 *   columns[n].locked/frozen  → class "dt-frozen-left" + left offset
 *   showColumnConfig          → useState boolean → drawer visibility
 *   onColumnsChange           → setState callback
 *
 * ## Interactive flag
 *
 * WithColumnConfig no longer carries `interactive: true`: its React block
 * implements the state (useState for the columns and the config panel), so
 * the "markup and styles only" note would be false.
 */
/*
 * Route B: no Custom tab.
 *
 * This component's stylesheet is a DELTA over the rules PrimeNG generates at
 * runtime from the preset — it restyles PrimeNG's own class names rather than
 * defining the whole look. Raw markup would pick up the delta and none of the
 * base, so it would render wrong while looking plausible. That is worse than
 * having no Custom tab, so there is none.
 *
 * The React component emits the same class names, so a consuming app that
 * loads the kit's CSS gets both layers.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = setupFor('table', true, '@org/ui-kit-react/styles');

/* ── Shared data, identical to table.stories.ts ──────────────────────── */
const DATA = `
const templates = [
  {
    name: 'Diwali New Year Prasad - 2025',
    description: 'Celebrate the spirit of Diwali through seva and be a part of the grand festivities at the Mandir.',
    project: 'Family', sampark: 'Home visit', scope: 'North America', level: 'Center',
    departments: ['Satsang network'], more: '1',
    duration: '01 Oct 2025 - 15 Nov 2025', cadence: 'Once  (30-45 days)', recurring: false,
    createdBy: 'Rajesh Haripara', createdOn: 'Created on : 01 Jan 2025', status: 'Draft',
  },
  {
    name: 'New Family Introduction Drive',
    description: 'Systematically connects with newly joined families and ensures smooth integration into satsang.',
    project: 'Family', sampark: 'Home visit', scope: 'NorthEast', level: 'Center',
    departments: ['Satsang network'], more: '+2',
    duration: '01 Jan 2025 - 31 Dec 2025', cadence: 'Every Qtr (10-15 days)', recurring: true,
    createdBy: 'Rajesh Haripara', createdOn: 'Created on : 01 Jan 2025', status: 'Published',
  },
  {
    name: 'Event Participation Outreach',
    description: 'Tracks invitations, confirmations, and follow-ups for mandal or shibir events.',
    project: 'Family', sampark: 'Home visit', scope: 'SouthWest', level: 'Center',
    departments: ['BKY', 'Outreach'], more: '+1',
    duration: '12 Jun 2025 - 18 Jun 2025', cadence: 'Once (7 days)', recurring: false,
    createdBy: 'Rajesh Haripara', createdOn: 'Created on : 01 Jan 2025', status: 'Published',
  },
  {
    name: 'Youth Re-Engagement Initiative',
    description: 'Designed to reconnect less-active youths through guided sampark and interest-based touchpoints.',
    project: 'Individual', sampark: 'Phone Call', scope: 'North America', level: 'Center',
    departments: ['Yuvak', 'Yuvati', 'BKY'],
    duration: '15 Aug 2025 - 30 Nov 2025', cadence: 'Ad-hoc (5-7 days)', recurring: true,
    createdBy: 'Rajesh Haripara', createdOn: 'Created on : 01 Jan 2025', status: 'Draft',
  },
  {
    name: 'Family Well-Being Check-In',
    description: 'Captures health, career, or personal concerns to provide appropriate sahay, guidance, or prarthana.',
    project: 'Family', sampark: 'Home visit', scope: 'East', level: 'Center',
    departments: ['Satsang network'], more: '+3',
    duration: '01 Jan 2025 - 31 Dec 2025', cadence: 'Every Qtr (10-15 days)', recurring: true,
    createdBy: 'Rajesh Haripara', createdOn: 'Created on : 01 Jan 2025', status: 'Published',
  },
  {
    name: 'Bal Parent Sampark Plan',
    description: 'Focuses on parents of balaks/balikas to understand attendance, behaviour, and satsang needs.',
    project: 'Family', sampark: 'Home visit', scope: 'Canada', level: 'Center',
    departments: ['Bal', 'Balika', 'BKY'],
    duration: '01 Jan 2025 - 31 Dec 2025', cadence: 'Half Yearly (10-15 days)', recurring: true,
    createdBy: 'Rajesh Haripara', createdOn: 'Created on : 01 Jan 2025', status: 'Published',
  },
  {
    name: 'Festive Greetings & Mahotsav Touchpoints',
    description: 'A structured approach for sending greetings, prasang sharings, and annual festival sampark.',
    project: 'Family', sampark: 'Home visit', scope: 'North America', level: 'Center',
    departments: ['Satsang network'], more: '+1',
    duration: '12 Jun 2025 - 18 Jun 2025', cadence: 'Once (7 days)', recurring: false,
    createdBy: 'Rajesh Haripara', createdOn: 'Created on : 01 Jan 2025', status: 'Published',
  },
  {
    name: 'Niyam & Daily Satsang Progress Sampark',
    description: "Helps track members' niyam adherence and offers motivation for daily spiritual practices.",
    project: 'Individual', sampark: 'Phone Call', scope: 'North America', level: 'Center',
    departments: ['Satsang network'], more: '+2',
    duration: '15 Aug 2025 - 30 Nov 2025', cadence: 'Ad-hoc (5-7 days)', recurring: true,
    createdBy: 'Rajesh Haripara', createdOn: 'Created on : 01 Jan 2025', status: 'Archived',
  },
];

const statusSeverity: Record<string, BapsTagSeverity | undefined> = {
  Draft: undefined,
  Published: 'success',
  Archived: 'warn',
};
`;

/* ── Column config data ──────────────────────────────────────────────── */
// What the WithColumnConfig example renders. Frozen columns are not in the
// React BapsTable (a public-API decision, see the header), so the Angular
// example's pinned name column and frozen-right actions are not reproduced.
const COLUMNS = `
const initialColumns: BapsTableColumnConfigColumn[] = [
  { key: 'name', label: 'Template name', locked: true, visible: true },
  { key: 'project', label: 'Project / Sampark type', visible: true },
  { key: 'scope', label: 'Location scope / level', visible: true },
  { key: 'departments', label: 'Department/s', visible: true },
  { key: 'duration', label: 'Duration', visible: true },
  { key: 'createdBy', label: 'Created by', visible: true },
  { key: 'status', label: 'Status', visible: true },
];

const secondary = { fontSize: 'var(--font-size-xs)', color: 'var(--color-sampark-text-secondary)' };

// One cell renderer per column key: the main value, and the muted line under it.
const CELLS = {
  name: (row) => (<><div>{row.name}</div><small style={secondary}>{row.description}</small></>),
  project: (row) => (<><div>{row.project}</div><small style={secondary}>{row.sampark}</small></>),
  scope: (row) => (<><div>{row.scope}</div><small style={secondary}>{row.level}</small></>),
  departments: (row) => (
    <span style={{ display: 'inline-flex', gap: 'var(--space-1)' }}>
      {row.departments.map((d) => <BapsTag key={d} brand="sampark" value={d} />)}
      {row.more ? <BapsTag brand="sampark" value={row.more} /> : null}
    </span>
  ),
  duration: (row) => (<><div>{row.duration}</div><small style={secondary}>{row.cadence}</small></>),
  createdBy: (row) => (<><div>{row.createdBy}</div><small style={secondary}>{row.createdOn}</small></>),
  status: (row) => <BapsTag brand="sampark" value={row.status} severity={statusSeverity[row.status]} />,
};
`;

/* ── Member data for the short examples (the same rows Default shows) ── */
const MEMBER_COLUMNS = `
const COLUMNS = [
  { field: 'name', header: 'Name', sortable: true },
  { field: 'centre', header: 'Centre', sortable: true },
  { field: 'role', header: 'Role' },
  { field: 'status', header: 'Status' },
];`;

const MEMBER_ROWS = `
const ROWS = [
  { name: 'Hiren Patel', centre: 'Edison', role: 'Coordinator', status: 'Active' },
  { name: 'Anjali Shah', centre: 'Toronto', role: 'Volunteer', status: 'Active' },
  { name: 'Rakesh Desai', centre: 'Houston', role: 'Lead', status: 'Inactive' },
];`;

const EVENT_REACT = `${SETUP}

import { BapsTable, BapsTag } from '@org/ui-kit-react';

const COLUMNS = [
  { field: 'name', header: 'Event' },
  {
    field: 'date',
    header: 'Date',
    body: (row) => (
      <span className="baps-table-cell">
        {row.date}
        <small>{row.time}</small>
      </span>
    ),
  },
  { field: 'centre', header: 'Centre' },
  {
    field: 'status',
    header: 'Registration',
    body: (row) => <BapsTag value={row.status} severity={row.severity} />,
  },
];

const EVENTS = [
  { name: 'Yuva Sabha', date: '3 May 2026', time: '4:00 PM', centre: 'Edison', status: 'Open', severity: 'success' },
  { name: 'Bal Sabha', date: '10 May 2026', time: '11:00 AM', centre: 'Toronto', status: 'Full', severity: 'danger' },
  { name: 'Diwali Annakut', date: '8 November 2026', time: '10:00 AM', centre: 'Robbinsville', status: 'Waitlist', severity: 'warn' },
] as const;

export function Example() {
  return <BapsTable columns={COLUMNS} value={EVENTS} />;
}`;

export const tableSnippets: Record<string, SnippetSet> = {
  // The page's opening example: upcoming events with a registration tag.
  Example: {
    primeng: `<baps-table [value]="events">
  <ng-template pTemplate="header">
    <tr>
      <th>Event</th>
      <th>Date</th>
      <th>Centre</th>
      <th>Registration</th>
    </tr>
  </ng-template>
  <ng-template pTemplate="body" let-row>
    <tr>
      <td>{{ row.name }}</td>
      <td><span class="baps-table-cell">{{ row.date }}<small>{{ row.time }}</small></span></td>
      <td>{{ row.centre }}</td>
      <td><baps-tag [value]="row.status" [severity]="row.severity" /></td>
    </tr>
  </ng-template>
</baps-table>

// events = [
//   { name: 'Yuva Sabha', date: '3 May 2026', time: '4:00 PM', centre: 'Edison', status: 'Open', severity: 'success' },
//   { name: 'Bal Sabha', date: '10 May 2026', time: '11:00 AM', centre: 'Toronto', status: 'Full', severity: 'danger' },
// ] as const;`,
    react: EVENT_REACT,
    next: EVENT_REACT.replace('export function Example(', 'export default function Example('),
  },

  // Angular uses PrimeNG row-group templates plus BapsTable's controlled
  // collapse state. React has no approved grouping contract, so its honest
  // alternative remains caller grouping rather than a look-alike API with
  // different behaviour.
  GroupedProjects: {
    primeng: `<baps-table
  [value]="rows"
  rowGroupMode="subheader"
  groupRowsBy="centre"
  [collapsibleGroups]="true"
  [(collapsedGroupKeys)]="collapsedCentres"
>
  <ng-template
    pTemplate="groupheader"
    let-row
    let-collapsed="collapsed"
    let-toggleGroup="toggleGroup"
  >
    <tr class="baps-table-group-row">
      <td colspan="4">
        <button type="button" [attr.aria-expanded]="!collapsed" (click)="toggleGroup()">
          {{ row.centre }}
        </button>
      </td>
    </tr>
  </ng-template>
</baps-table>`,
    react: `${SETUP}

import { BapsTable } from '@org/ui-kit-react';
${MEMBER_COLUMNS}
${MEMBER_ROWS}

/* No grouping prop — see the note on this entry. Grouping in the caller keeps
   the table dumb and the collapsed state wherever it already lives. */
export function GroupedProjects({ rows = ROWS }) {
  const groups = new Map();
  for (const row of rows) groups.set(row.centre, [...(groups.get(row.centre) ?? []), row]);

  return (
    <>
      {[...groups].map(([centre, groupRows]) => (
        <section key={centre}>
          {/* A real heading, so the groups are navigable by landmark rather
              than only visible. */}
          <h3>{centre}</h3>
          <BapsTable columns={COLUMNS} value={groupRows} />
        </section>
      ))}
    </>
  );
}`,
    next: `${SETUP}

import { BapsTable } from '@org/ui-kit-react';
${MEMBER_COLUMNS}
${MEMBER_ROWS}

/* No 'use client': grouping is a pure transform and can run on the server. */
export default function GroupedProjects({ rows = ROWS }) {
  const groups = new Map();
  for (const row of rows) groups.set(row.centre, [...(groups.get(row.centre) ?? []), row]);

  return (
    <>
      {[...groups].map(([centre, groupRows]) => (
        <section key={centre}>
          <h3>{centre}</h3>
          <BapsTable columns={COLUMNS} value={groupRows} />
        </section>
      ))}
    </>
  );
}`,
  },

  // The whole screen: toolbar, table, pagination, and the column-config panel
  // the toolbar opens. Worth having as one entry because the wiring between
  // them is the part that is easy to get wrong.
  FullListingPage: {
    primeng: `<baps-toolbar>
  <baps-button label="Columns" (click)="configVisible = true" />
</baps-toolbar>

<baps-table [value]="rows" [paginator]="true" [rows]="10" [totalRecords]="total" />

<baps-table-column-config
  [(visible)]="configVisible"
  [columns]="columns"
  (columnsChange)="columns = $event"
/>`,
    react: `${SETUP}

import { useState } from 'react';
import { BapsButton, BapsPagination, BapsTable, BapsTableColumnConfig, BapsToolbar, type BapsTableColumnConfigColumn } from '@org/ui-kit-react';
${MEMBER_ROWS}

const ALL_COLUMNS = [
  { key: 'name', label: 'Name', locked: true, visible: true },
  { key: 'centre', label: 'Centre', visible: true },
  { key: 'role', label: 'Role', visible: true },
  { key: 'status', label: 'Status', visible: true },
];

export function ListingPage({ rows = ROWS, total = rows.length }) {
  const [columns, setColumns] = useState<BapsTableColumnConfigColumn[]>(ALL_COLUMNS);
  const [configOpen, setConfigOpen] = useState(false);
  const [first, setFirst] = useState(0);

  // The table renders the columns the panel left visible. The panel stages
  // its own edits and only emits on Apply, so this state changes once per
  // Apply rather than once per toggle.
  const visibleColumns = columns
    .filter((c) => c.visible !== false)
    .map((c) => ({ field: c.key, header: c.label }));

  return (
    <>
      <BapsToolbar>
        <BapsButton severity="secondary" size="small" onClick={() => setConfigOpen(true)}>
          Columns
        </BapsButton>
      </BapsToolbar>

      <BapsTable
        columns={visibleColumns}
        value={rows.slice(first, first + 10)}
      />

      <BapsPagination
        first={first}
        rows={10}
        totalRecords={total}
        onPageChange={(e) => setFirst(e.first)}
      />

      <BapsTableColumnConfig
        visible={configOpen}
        onVisibleChange={setConfigOpen}
        columns={columns}
        onColumnsChange={setColumns}
      />
    </>
  );
}`,
    next: `'use client';

${SETUP}

import { useState } from 'react';
import { BapsButton, BapsPagination, BapsTable, BapsTableColumnConfig, BapsToolbar, type BapsTableColumnConfigColumn } from '@org/ui-kit-react';
${MEMBER_ROWS}

const ALL_COLUMNS = [
  { key: 'name', label: 'Name', locked: true, visible: true },
  { key: 'centre', label: 'Centre', visible: true },
  { key: 'role', label: 'Role', visible: true },
  { key: 'status', label: 'Status', visible: true },
];

/* 'use client' for the panel and the page offset. The rows themselves can
   still be fetched on the server and passed in. */
export default function ListingPage({ rows = ROWS, total = rows.length }) {
  const [columns, setColumns] = useState<BapsTableColumnConfigColumn[]>(ALL_COLUMNS);
  const [configOpen, setConfigOpen] = useState(false);
  const [first, setFirst] = useState(0);

  return (
    <>
      <BapsToolbar>
        <BapsButton severity="secondary" size="small" onClick={() => setConfigOpen(true)}>
          Columns
        </BapsButton>
      </BapsToolbar>

      <BapsTable
        columns={columns.filter((c) => c.visible !== false).map((c) => ({ field: c.key, header: c.label }))}
        value={rows.slice(first, first + 10)}
      />

      <BapsPagination first={first} rows={10} totalRecords={total} onPageChange={(e) => setFirst(e.first)} />

      <BapsTableColumnConfig
        visible={configOpen}
        onVisibleChange={setConfigOpen}
        columns={columns}
        onColumnsChange={setColumns}
      />
    </>
  );
}`,
  },

  // A cell is a render function, which is the whole extension point: anything
  // that goes in a cell is yours, and the table stays out of it.
  TreeLevels: {
    primeng: `<baps-table [value]="rows">
  <ng-template pTemplate="body" let-row>
    <tr>
      <td class="baps-table-cell">
        <span class="spm-name-col">{{ row.name }}</span>
        <span class="baps-table-badge">{{ row.count }}</span>
      </td>
    </tr>
  </ng-template>
</baps-table>`,
    react: `${SETUP}

import { BapsTable } from '@org/ui-kit-react';

const LEVEL_COLUMNS = [
  {
    field: 'name',
    header: 'Location',
    sortable: true,
    // The BEM classes here are the shared stylesheet's, not this component's
    // — .baps-table-cell and .baps-table-badge ship in table.css and work
    // inside any cell.
    body: (row) => (
      <span className="baps-table-cell">
        <span>{row.name}</span>
        <span className="baps-table-badge">{row.count}</span>
      </span>
    ),
  },
  { field: 'provider', header: 'Provider' },
];

const LEVEL_ROWS = [
  { name: 'Edison', count: 12, provider: 'Mandir' },
  { name: 'Robbinsville', count: 8, provider: 'Mandir' },
];

export function LevelsTable({ rows = LEVEL_ROWS }) {
  return <BapsTable columns={LEVEL_COLUMNS} value={rows} />;
}`,
    next: `${SETUP}

import { BapsTable } from '@org/ui-kit-react';

/* No 'use client': render functions run wherever the table does, and nothing
   here holds state. */
const LEVEL_COLUMNS = [
  {
    field: 'name',
    header: 'Location',
    sortable: true,
    // The BEM classes here are the shared stylesheet's, not this component's
    // — .baps-table-cell and .baps-table-badge ship in table.css and work
    // inside any cell.
    body: (row) => (
      <span className="baps-table-cell">
        <span>{row.name}</span>
        <span className="baps-table-badge">{row.count}</span>
      </span>
    ),
  },
  { field: 'provider', header: 'Provider' },
];

const LEVEL_ROWS = [
  { name: 'Edison', count: 12, provider: 'Mandir' },
  { name: 'Robbinsville', count: 8, provider: 'Mandir' },
];

export default function LevelsTable({ rows = LEVEL_ROWS }) {
  return <BapsTable columns={LEVEL_COLUMNS} value={rows} />;
}`,
  },

  // Composition, not configuration: avatars, tags and progress bars are their
  // own components dropped into a cell. The table has no opinion about them.
  KaryakarAssignments: {
    primeng: `<baps-table [value]="rows">
  <ng-template pTemplate="body" let-row>
    <tr>
      <td class="baps-table-cell">
        <baps-avatar [label]="row.initials" size="s" />
        <span>{{ row.name }}</span>
      </td>
      <td><baps-tag [label]="row.status" [severity]="row.severity" /></td>
    </tr>
  </ng-template>
</baps-table>`,
    react: `${SETUP}

import { BapsAvatar, BapsTable, BapsTag } from '@org/ui-kit-react';

const ASSIGNMENT_COLUMNS = [
  {
    field: 'name',
    header: 'Karyakar',
    body: (row) => (
      <span className="baps-table-cell">
        <BapsAvatar label={row.initials} size="s" />
        <span>{row.name}</span>
      </span>
    ),
  },
  {
    field: 'status',
    header: 'Status',
    body: (row) => <BapsTag value={row.status} severity={row.severity} />,
  },
];

const ASSIGNMENTS = [
  { name: 'Hiren Patel', initials: 'HP', status: 'Confirmed', severity: 'success' },
  { name: 'Anjali Shah', initials: 'AS', status: 'Pending', severity: 'warn' },
] as const;

export function AssignmentsTable({ rows = ASSIGNMENTS }) {
  return <BapsTable columns={ASSIGNMENT_COLUMNS} value={rows} />;
}`,
    next: `${SETUP}

import { BapsAvatar, BapsTable, BapsTag } from '@org/ui-kit-react';

const ASSIGNMENT_COLUMNS = [
  {
    field: 'name',
    header: 'Karyakar',
    body: (row) => (
      <span className="baps-table-cell">
        <BapsAvatar label={row.initials} size="s" />
        <span>{row.name}</span>
      </span>
    ),
  },
  {
    field: 'status',
    header: 'Status',
    body: (row) => <BapsTag value={row.status} severity={row.severity} />,
  },
];

const ASSIGNMENTS = [
  { name: 'Hiren Patel', initials: 'HP', status: 'Confirmed', severity: 'success' },
  { name: 'Anjali Shah', initials: 'AS', status: 'Pending', severity: 'warn' },
] as const;

export default function AssignmentsTable({ rows = ASSIGNMENTS }) {
  return <BapsTable columns={ASSIGNMENT_COLUMNS} value={rows} />;
}`,
  },

  // Pagination is a sibling, not a prop. BapsTable renders the rows it is
  // given, so the page slice stays the caller's — which is also what makes a
  // server-paged table possible without a second code path.
  WithPagination: {
    primeng: `<baps-table [value]="rows" [paginator]="true" [rows]="10" [totalRecords]="total" />`,
    react: `${SETUP}

import { useState } from 'react';
import { BapsPagination, BapsTable, type BapsSortOrder } from '@org/ui-kit-react';
${MEMBER_COLUMNS}
${MEMBER_ROWS}

export function PagedTable({ rows = ROWS }) {
  const [first, setFirst] = useState(0);
  const perPage = 10;

  return (
    <>
      <BapsTable columns={COLUMNS} value={rows.slice(first, first + perPage)} />
      <BapsPagination
        first={first}
        rows={perPage}
        totalRecords={rows.length}
        onPageChange={(e) => setFirst(e.first)}
      />
    </>
  );
}`,
    next: `'use client';

${SETUP}

import { useState } from 'react';
import { BapsPagination, BapsTable, type BapsSortOrder } from '@org/ui-kit-react';
${MEMBER_COLUMNS}
${MEMBER_ROWS}

/* 'use client' for the page offset. Lift it to a search param if the page
   should survive a refresh or be shareable. */
export default function PagedTable({ rows = ROWS }) {
  const [first, setFirst] = useState(0);
  const perPage = 10;

  return (
    <>
      <BapsTable columns={COLUMNS} value={rows.slice(first, first + perPage)} />
      <BapsPagination
        first={first}
        rows={perPage}
        totalRecords={rows.length}
        onPageChange={(e) => setFirst(e.first)}
      />
    </>
  );
}`,
  },

  // Sorting CONTROLLED, which is the point of this example. Uncontrolled would
  // sort the ten rows already on screen and leave the other ninety alone — the
  // table would look sorted and be wrong. Controlled means the component never
  // touches row order; it reports the click and the server answers.
  SortableStickyPaginated: {
    primeng: `<baps-table
  [value]="rows"
  sortMode="single"
  [sortField]="sortField"
  [sortOrder]="sortOrder"
  (sortEvent)="onSort($event)"
  [scrollable]="true"
  scrollHeight="25rem"
  [paginator]="true"
/>`,
    react: `${SETUP}

import { useState } from 'react';
import { BapsPagination, BapsTable, type BapsSortOrder } from '@org/ui-kit-react';
${MEMBER_COLUMNS}
${MEMBER_ROWS}

export function ServerSortedTable({ rows = ROWS, total = rows.length, onQuery }) {
  const [sort, setSort] = useState<{ field: string; order: BapsSortOrder }>({ field: 'name', order: 1 });
  const [first, setFirst] = useState(0);

  // scrollHeight makes the header sticky: the container scrolls, the thead
  // does not.
  return (
    <>
      <BapsTable
        columns={COLUMNS}
        value={rows}
        sortField={sort.field}
        sortOrder={sort.order}
        onSort={(e) => {
          setSort(e);
          setFirst(0);
          onQuery?.({ ...e, first: 0 });
        }}
        scrollable
        scrollHeight="25rem"
      />
      <BapsPagination
        first={first}
        rows={10}
        totalRecords={total}
        onPageChange={(e) => {
          setFirst(e.first);
          onQuery?.({ ...sort, first: e.first });
        }}
      />
    </>
  );
}`,
    next: `'use client';

${SETUP}

import { useState } from 'react';
import { BapsPagination, BapsTable, type BapsSortOrder } from '@org/ui-kit-react';
${MEMBER_COLUMNS}
${MEMBER_ROWS}

/* Sorting and paging both belong in the URL for a server-backed listing, so
   this is the component that should read searchParams in a real app. */
export default function ServerSortedTable({ rows = ROWS, total = rows.length, onQuery }) {
  const [sort, setSort] = useState<{ field: string; order: BapsSortOrder }>({ field: 'name', order: 1 });
  const [first, setFirst] = useState(0);

  return (
    <>
      <BapsTable
        columns={COLUMNS}
        value={rows}
        sortField={sort.field}
        sortOrder={sort.order}
        onSort={(e) => {
          setSort(e);
          setFirst(0);
          onQuery?.({ ...e, first: 0 });
        }}
        scrollable
        scrollHeight="25rem"
      />
      <BapsPagination first={first} rows={10} totalRecords={total} onPageChange={(e) => setFirst(e.first)} />
    </>
  );
}`,
  },

  // Sorting is uncontrolled here: the component sorts its own rows. onSort
  // still fires, so a caller can record it without taking ownership.
  Default: {
    primeng: `<baps-table [value]="rows" sortMode="single">
  <ng-template pTemplate="header">
    <tr>
      <th pSortableColumn="name">Name <baps-sort-icon [order]="0" /></th>
      <th pSortableColumn="centre">Centre <baps-sort-icon [order]="0" /></th>
      <th>Role</th>
      <th>Status</th>
    </tr>
  </ng-template>
  <ng-template pTemplate="body" let-row>
    <tr>
      <td>{{ row.name }}</td>
      <td>{{ row.centre }}</td>
      <td>{{ row.role }}</td>
      <td>{{ row.status }}</td>
    </tr>
  </ng-template>
</baps-table>`,
    react: `${SETUP}

import { BapsTable } from '@org/ui-kit-react';

const COLUMNS = [
  { field: 'name', header: 'Name', sortable: true },
  { field: 'centre', header: 'Centre', sortable: true },
  { field: 'role', header: 'Role' },
  { field: 'status', header: 'Status' },
];

const ROWS = [
  { name: 'Hiren Patel', centre: 'Edison', role: 'Coordinator', status: 'Active' },
  { name: 'Anjali Shah', centre: 'Toronto', role: 'Volunteer', status: 'Active' },
  { name: 'Rakesh Desai', centre: 'Houston', role: 'Lead', status: 'Inactive' },
];

export function MemberTable({ onSort }) {
  // columns + value, not templates. A column is sortable because it says so,
  // and the header button, its aria-sort and the icon all follow from that.
  return <BapsTable columns={COLUMNS} value={ROWS} onSort={onSort} />;
}`,
    next: `${SETUP}

import { BapsTable } from '@org/ui-kit-react';

/* No 'use client': uncontrolled sorting lives inside the component, and this
   page holds nothing of its own. Add it when you lift sortField up. */
const COLUMNS = [
  { field: 'name', header: 'Name', sortable: true },
  { field: 'centre', header: 'Centre', sortable: true },
  { field: 'role', header: 'Role' },
  { field: 'status', header: 'Status' },
];

const ROWS = [
  { name: 'Hiren Patel', centre: 'Edison', role: 'Coordinator', status: 'Active' },
  { name: 'Anjali Shah', centre: 'Toronto', role: 'Volunteer', status: 'Active' },
  { name: 'Rakesh Desai', centre: 'Houston', role: 'Lead', status: 'Inactive' },
];

export default function MemberTable() {
  return <BapsTable columns={COLUMNS} value={ROWS} />;
}`,
  },

  // Compact is one prop. The row height, cell padding and font size all come
  // from .p-datatable-sm in the shared stylesheet, so there is nothing to
  // restyle per table.
  Compact: {
    primeng: `<baps-table [value]="rows" size="small" />`,
    react: `${SETUP}

import { BapsTable } from '@org/ui-kit-react';
${MEMBER_COLUMNS}
${MEMBER_ROWS}

export function CompactTable() {
  return <BapsTable columns={COLUMNS} value={ROWS} size="small" />;
}`,
    next: `${SETUP}

import { BapsTable } from '@org/ui-kit-react';
${MEMBER_COLUMNS}
${MEMBER_ROWS}

export default function CompactTable() {
  return <BapsTable columns={COLUMNS} value={ROWS} size="small" />;
}`,
  },

  // Loading marks the container busy and leaves the rows in place, so a
  // reader keeps what they had and the change is announced rather than shown.
  Loading: {
    primeng: `<baps-table [value]="rows" [loading]="true" />`,
    react: `${SETUP}

import { BapsTable } from '@org/ui-kit-react';
${MEMBER_COLUMNS}
${MEMBER_ROWS}

export function LoadingTable({ loading }) {
  // aria-busy goes on the scroll container; the mask over it is decoration
  // and is marked aria-hidden.
  return <BapsTable columns={COLUMNS} value={ROWS} loading={loading} />;
}`,
    next: `${SETUP}

import { BapsTable } from '@org/ui-kit-react';
${MEMBER_COLUMNS}
${MEMBER_ROWS}

export default function LoadingTable({ loading }) {
  return <BapsTable columns={COLUMNS} value={ROWS} loading={loading} />;
}`,
  },

  // Empty is a row spanning every column, not a blank body: a table with a
  // head and nothing under it reads as broken rather than as "no results".
  Empty: {
    primeng: `<baps-table [value]="[]">
  <ng-template pTemplate="emptymessage">
    <tr><td colspan="4">No results found</td></tr>
  </ng-template>
</baps-table>`,
    react: `${SETUP}

import { BapsTable } from '@org/ui-kit-react';
${MEMBER_COLUMNS}

export function EmptyTable() {
  // emptyMessage takes a node, so it can carry an illustration or a "clear
  // filters" action instead of a sentence.
  return <BapsTable columns={COLUMNS} value={[]} emptyMessage="No results found" />;
}`,
    next: `${SETUP}

import { BapsTable } from '@org/ui-kit-react';
${MEMBER_COLUMNS}

export default function EmptyTable() {
  return <BapsTable columns={COLUMNS} value={[]} emptyMessage="No results found" />;
}`,
  },

  WithColumnConfig: {
    primeng: `<baps-table
  [value]="value"
  [brand]="brand"
  [scrollable]="true"
  scrollHeight="25rem"
  [tableStyle]="{ 'min-width': '102rem' }"
>
  <ng-template pTemplate="header">
    <tr>
      @if (columns[0].visible) {
        <th [class.dt-frozen-left]="isFrozenLeft(columns[0])" [style.left.px]="frozenLeftOffset(0)" style="width: 21.25rem">Template name</th>
      }
      @if (columns[1].visible) {
        <th [class.dt-frozen-left]="isFrozenLeft(columns[1])" [style.left.px]="frozenLeftOffset(1)" style="width: 12.5rem">Project / Sampark type</th>
      }
      @if (columns[2].visible) {
        <th [class.dt-frozen-left]="isFrozenLeft(columns[2])" [style.left.px]="frozenLeftOffset(2)" style="width: 12.5rem">Location scope / level</th>
      }
      @if (columns[3].visible) {
        <th [class.dt-frozen-left]="isFrozenLeft(columns[3])" [style.left.px]="frozenLeftOffset(3)" style="width: 14.0625rem">Department/s</th>
      }
      @if (columns[4].visible) {
        <th [class.dt-frozen-left]="isFrozenLeft(columns[4])" [style.left.px]="frozenLeftOffset(4)" style="width: 14.0625rem">Duration</th>
      }
      @if (columns[5].visible) {
        <th [class.dt-frozen-left]="isFrozenLeft(columns[5])" [style.left.px]="frozenLeftOffset(5)" style="width: 14.0625rem">Created by</th>
      }
      @if (columns[6].visible) {
        <th [class.dt-frozen-left]="isFrozenLeft(columns[6])" [style.left.px]="frozenLeftOffset(6)" style="width: 7.5rem">Status</th>
      }
      <th class="dt-frozen-right" style="width: 6.0625rem">
        <button type="button" class="baps-table-action" aria-label="Column settings"
          (click)="showColumnConfig = true">
          <i class="pi pi-objects-column" aria-hidden="true"></i>
        </button>
      </th>
    </tr>
  </ng-template>

  <ng-template pTemplate="body" let-row>
    <tr>
      <!-- cells per column, with frozen/visible logic -->
    </tr>
  </ng-template>
</baps-table>

<baps-table-column-config
  [(visible)]="showColumnConfig"
  [columns]="columns"
  [defaultColumns]="defaultColumns"
  (columnsChange)="onColumnsChange($event)"
/>`,
    react: `${SETUP}

import { useState } from 'react';
import { BapsButton, BapsTable, BapsTableColumnConfig, BapsTag } from '@org/ui-kit-react';
import type { BapsTableColumnConfigColumn, BapsTagSeverity } from '@org/ui-kit-react';
${DATA}
${COLUMNS}
export function WithColumnConfig() {
  const [columns, setColumns] = useState(initialColumns);
  const [showConfig, setShowConfig] = useState(false);

  // Hidden columns drop out; the last column carries the settings trigger.
  const tableColumns = [
    ...columns
      .filter((c) => c.visible)
      .map((c) => ({ field: c.key, header: c.label, body: CELLS[c.key] })),
    {
      field: 'actions',
      header: (
        <BapsButton brand="sampark" variant="ghost" icon="columns" aria-label="Column settings"
          onClick={() => setShowConfig(true)} />
      ),
      body: () => (
        <span style={{ display: 'inline-flex', gap: 'var(--space-1)' }}>
          <BapsButton brand="sampark" variant="ghost" icon="edit" aria-label="Edit" />
          <BapsButton brand="sampark" variant="ghost" icon="trash" aria-label="Delete" />
        </span>
      ),
    },
  ];

  return (
    <>
      <BapsTable brand="sampark" columns={tableColumns} value={templates} scrollable scrollHeight="25rem" />
      <BapsTableColumnConfig
        brand="sampark"
        visible={showConfig}
        onVisibleChange={setShowConfig}
        columns={columns}
        defaultColumns={initialColumns}
        onColumnsChange={setColumns}
      />
    </>
  );
}`,
    next: `'use client';

${SETUP}

import { useState } from 'react';
import { BapsButton, BapsTable, BapsTableColumnConfig, BapsTag } from '@org/ui-kit-react';
import type { BapsTableColumnConfigColumn, BapsTagSeverity } from '@org/ui-kit-react';
${DATA}
${COLUMNS}
export default function WithColumnConfig() {
  const [columns, setColumns] = useState(initialColumns);
  const [showConfig, setShowConfig] = useState(false);

  // Hidden columns drop out; the last column carries the settings trigger.
  const tableColumns = [
    ...columns
      .filter((c) => c.visible)
      .map((c) => ({ field: c.key, header: c.label, body: CELLS[c.key] })),
    {
      field: 'actions',
      header: (
        <BapsButton brand="sampark" variant="ghost" icon="columns" aria-label="Column settings"
          onClick={() => setShowConfig(true)} />
      ),
      body: () => (
        <span style={{ display: 'inline-flex', gap: 'var(--space-1)' }}>
          <BapsButton brand="sampark" variant="ghost" icon="edit" aria-label="Edit" />
          <BapsButton brand="sampark" variant="ghost" icon="trash" aria-label="Delete" />
        </span>
      ),
    },
  ];

  return (
    <>
      <BapsTable brand="sampark" columns={tableColumns} value={templates} scrollable scrollHeight="25rem" />
      <BapsTableColumnConfig
        brand="sampark"
        visible={showConfig}
        onVisibleChange={setShowConfig}
        columns={columns}
        defaultColumns={initialColumns}
        onColumnsChange={setColumns}
      />
    </>
  );
}`,
  },
  SamparkFormDensity: {
    primeng: `<baps-table [value]="rows" brand="sampark" styleClass="baps-table-form">…</baps-table>`,
  },
  // Angular only: the cell-type classes are on the <td>, inside a body template.
  CellTypes: {
    primeng: `<td class="baps-table-cell-center"><baps-checkbox [binary]="true" [(ngModel)]="row.selected" /></td>
<td class="baps-table-cell-input"><input bapsInputText [(ngModel)]="row.owner" aria-label="Owner" /></td>
<td class="baps-table-cell-center"><baps-toggleswitch size="xs" [(ngModel)]="row.active" /></td>
<td class="baps-table-cell-num">{{ row.amount | number }}</td>
<td class="baps-table-cell-end">
  <span class="baps-table-cell-end__row">
    <baps-button label="Open" severity="secondary" outlined size="small" />
    <button type="button" class="baps-table-action" aria-label="More actions"><i class="pi pi-ellipsis-h" aria-hidden="true"></i></button>
  </span>
</td>`,
  },
  CellTypesCompact: {
    primeng: `<baps-table [value]="rows" size="small">…same cells, avatars at size="s"…</baps-table>`,
  },
  // Angular only. The empty row fills the body only when the table has a
  // height (scrollHeight here, or a flex parent).
  SamparkEmptyFillsBody: {
    primeng: `<baps-table [value]="[]" brand="sampark" [scrollable]="true" scrollHeight="320px">
  <ng-template pTemplate="header">
    <tr><th>Project name</th><th>Duration</th></tr>
  </ng-template>
  <ng-template pTemplate="emptymessage">
    <tr class="baps-table-empty"><td colspan="2">No records found</td></tr>
  </ng-template>
</baps-table>`,
  },
  // Declarative <baps-table [columns]>: Angular only. The React BapsTable
  // takes a different column shape, so none is invented here.
  DeclarativeFullListing: {
    primeng: `<!-- The host provides pageRows (the current page), total, first, onPage(),
     onCellAction() and columns: BapsTableColumn[], for example:
  { key: 'name', header: 'Template name', type: 'lead', avatarField: 'avatar',
    secondaryField: 'description', width: '21.25rem', widthPx: 340,
    sortable: true, frozen: 'left', locked: true },
  { key: 'departments', header: 'Department/s', type: 'badges', moreField: 'more',
    width: '14.0625rem', widthPx: 225 },
  { key: 'actions', type: 'actions', width: '5.3125rem', frozen: 'right',
    actions: [
      { action: 'edit', icon: 'pi pi-pencil', ariaLabel: 'Edit template' },
      { action: 'delete', icon: 'pi pi-trash', ariaLabel: 'Delete template' },
    ] }
-->
<baps-table
  [value]="pageRows"
  [columns]="columns"
  [showColumnConfig]="true"
  [showBapsPaginator]="true"
  [first]="first"
  [rows]="20"
  [totalRecords]="total"
  [rowsPerPageOptions]="[10, 20, 50]"
  [showCurrentPageReport]="true"
  currentPageReportTemplate="Showing {first}-{last} of {totalRecords}"
  (pageEvent)="onPage($event)"
  (cellAction)="onCellAction($event)"
  (columnConfigClick)="configVisible = true"
/>`,
  },
  DeclarativeCellTypes: {
    primeng: `<!-- The host provides rows, onCellAction(), onCellValueChange() and
     columns: BapsTableColumn[], one entry per cell type, for example:
  { key: 'selected', type: 'checkbox', ariaLabel: 'Select', width: '2.75rem' },
  { key: 'name', header: 'Text', secondaryField: 'edited', width: '13.75rem' },
  { key: 'owner', header: 'Input box', type: 'input', placeholder: 'Enter user name', width: '13.75rem' },
  { key: 'done', header: 'Progress', type: 'progress', width: '9.375rem' },
  { key: 'amount', header: 'Amount', type: 'number', width: '8.75rem' },
  { key: 'actions', header: 'Actions', type: 'actions', width: '11.25rem',
    actions: [
      { action: 'primary', label: 'Button text', severity: 'secondary', outlined: true },
      { action: 'more', icon: 'pi pi-ellipsis-h', ariaLabel: 'More actions' },
    ] }
  The other types: link, badges, avatar, avatar-group, priority, toggle.
-->
<baps-table
  [value]="rows"
  [columns]="columns"
  (cellAction)="onCellAction($event)"
  (cellValueChange)="onCellValueChange($event)"
/>`,
  },
  DeclarativeCellTypesCompact: {
    primeng: `<!-- Same rows and columns as the default density. -->
<baps-table
  [value]="rows"
  [columns]="columns"
  size="small"
  (cellAction)="onCellAction($event)"
  (cellValueChange)="onCellValueChange($event)"
/>`,
  },
  DeclarativeCollapsibleGroups: {
    primeng: `<!-- The host provides projects, collapsedLocations (string[], e.g.
     ['Dayton North']), onCellAction() and columns: BapsTableColumn[], e.g.
  { key: 'name', header: 'Project', type: 'lead', avatarField: 'avatar', width: '23.125rem' },
  { key: 'done', header: 'Progress', type: 'progress', progressTargetField: 'target',
    progressUnit: 'Families', width: '12.5rem' },
  { key: 'actions', type: 'actions', ariaLabel: 'Actions', width: '3.5rem',
    actions: [{ action: 'view', icon: 'pi pi-eye', ariaLabel: 'View project' }] }
-->
<baps-table
  [value]="projects"
  [columns]="columns"
  rowGroupMode="subheader"
  groupRowsBy="location"
  [collapsibleGroups]="true"
  [(collapsedGroupKeys)]="collapsedLocations"
  [groupLabelSuffix]="['Project', 'Projects']"
  (cellAction)="onCellAction($event)"
/>`,
  },
};

/* ── Untitled UI table card, states and row variants: baps-table-card /
   BapsTableCard and baps-table-state / BapsTableState. Same data as the
   stories. ── */
const CARD_SETUP = `${SETUP}

import { useState } from 'react';
import {
  BapsButton,
  BapsPaginationBar,
  BapsTable,
  BapsTableCard,
  BapsTableState,
  BapsTag,
} from '@org/ui-kit-react';

const COLUMNS = [
  { field: 'name', header: 'Name' },
  { field: 'role', header: 'Seva' },
  { field: 'mandir', header: 'Mandir' },
  {
    field: 'status',
    header: 'Status',
    body: (row) => <BapsTag value={row.status} severity={row.status === 'Active' ? 'success' : 'secondary'} rounded />,
  },
];

const VOLUNTEERS = [
  { name: 'Hiren Patel', role: 'Parking seva lead', mandir: 'Robbinsville', status: 'Active' },
  { name: 'Anjali Shah', role: 'Kitchen seva', mandir: 'Toronto', status: 'Active' },
  { name: 'Rakesh Desai', role: 'Sabha setup', mandir: 'Houston', status: 'On leave' },
];`;

const nextOf = (source: string) =>
  `'use client';\n\n${source.replace('export function Example()', 'export default function Example()')}`;

const NG_HEADER = `  <ng-template pTemplate="header">
    <tr><th>Name</th><th>Seva</th><th>Mandir</th><th>Status</th></tr>
  </ng-template>`;

const NG_BODY = `  <ng-template pTemplate="body" let-row>
    <tr>
      <td>{{ row.name }}</td>
      <td>{{ row.role }}</td>
      <td>{{ row.mandir }}</td>
      <td><baps-tag [value]="row.status" [severity]="row.status === 'Active' ? 'success' : 'secondary'" [rounded]="true" /></td>
    </tr>
  </ng-template>`;

const NG_ACTIONS = `  <baps-button bapsTableCardActions label="Export" icon="cloud-download" severity="secondary" [outlined]="true" />
  <baps-button bapsTableCardActions label="Add volunteer" icon="plus" severity="primary" />`;
const NG_DOTS = `  <baps-button bapsTableCardActions icon="more" severity="secondary" [text]="true" ariaLabel="More actions" />`;
const RX_ACTIONS = `
        <>
          <BapsButton label="Export" icon="cloud-download" severity="secondary" outlined />
          <BapsButton label="Add volunteer" icon="plus" severity="primary" />
        </>`;
const RX_DOTS = `<BapsButton icon="more" variant="ghost" severity="secondary" aria-label="More actions" />`;

const card = (
  o: { cardAttr?: string; tableAttr?: string; dots?: boolean; cardProp?: string; tableProp?: string },
): SnippetSet => {
  const source = `${CARD_SETUP}

export function Example() {
  const [page, setPage] = useState(1);
  return (
    <BapsTableCard
      title="Volunteers"
      description="Everyone on seva for the Diwali sabha."${o.cardProp ?? ''}
      badge={<BapsTag value="86 volunteers" severity="contrast" rounded />}
      actions={${o.dots ? RX_DOTS : RX_ACTIONS}}
      footer={<BapsPaginationBar type="card" page={page} total={10} onPageChange={setPage} />}
    >
      <BapsTable columns={COLUMNS} value={VOLUNTEERS}${o.tableProp ?? ''} />
    </BapsTableCard>
  );
}`;
  return {
    primeng: `<baps-table-card title="Volunteers" description="Everyone on seva for the Diwali sabha."${o.cardAttr ?? ''}>
  <baps-tag bapsTableCardBadge value="86 volunteers" severity="primary" [rounded]="true" />
${o.dots ? NG_DOTS : NG_ACTIONS}
  <baps-table [value]="volunteers"${o.tableAttr ?? ''}>
${NG_HEADER}
${NG_BODY}
  </baps-table>
  <baps-pagination-bar bapsTableCardFooter type="card" [(page)]="page" [total]="10" />
</baps-table-card>`,
    react: source,
    next: nextOf(source),
  };
};

type StateSpec = { icon: string; severity?: string; title: string; description: string; actions: [string, string][] };

const state = (s: StateSpec): SnippetSet => {
  const sev = s.severity ? ` severity="${s.severity}"` : '';
  const ngButtons = s.actions
    .map(([label, attrs]) => `          <baps-button label="${label}" ${attrs} />`)
    .join('\n');
  const rxButtons = s.actions
    .map(([label, attrs]) => `            <BapsButton label="${label}" ${attrs.replace('[outlined]="true"', 'outlined')} />`)
    .join('\n');
  const source = `${CARD_SETUP}

export function Example() {
  return (
    <BapsTableCard title="Volunteers" description="Everyone on seva for the Diwali sabha.">
      <BapsTable
        columns={COLUMNS}
        value={[]}
        emptyMessage={
          <BapsTableState
            icon="${s.icon}"${sev}
            title="${s.title}"
            description="${s.description}"
          >
${rxButtons}
          </BapsTableState>
        }
      />
    </BapsTableCard>
  );
}`;
  return {
    primeng: `<baps-table-card title="Volunteers" description="Everyone on seva for the Diwali sabha.">
  <baps-table [value]="[]">
${NG_HEADER}
    <ng-template pTemplate="emptymessage">
      <tr><td colspan="4">
        <baps-table-state icon="${s.icon}"${sev} title="${s.title}"
          description="${s.description}">
${ngButtons}
        </baps-table-state>
      </td></tr>
    </ng-template>
  </baps-table>
</baps-table-card>`,
    react: source,
    next: nextOf(source),
  };
};

const SECONDARY = 'severity="secondary" [outlined]="true"';

export const tableCardSnippets: Record<string, SnippetSet> = {
  TableCard: card({}),
  TableCardDotsMenu: card({ dots: true }),
  TableCardSmall: card({ cardAttr: ' size="sm"', tableAttr: ' size="small"', cardProp: '\n      size="sm"', tableProp: ' size="small"' }),
  DividerLines: card({ tableAttr: ' [showGridlines]="true"', tableProp: ' showGridlines' }),
  AlternatingFills: card({ tableAttr: ' [stripedRows]="true"', tableProp: ' striped' }),
  NoResultsFound: state({
    icon: 'search-2',
    title: 'No results found',
    description: 'No volunteers match “Ramesh”. Check the spelling or try another name.',
    actions: [['Clear search', SECONDARY], ['Add volunteer', 'icon="plus" severity="primary"']],
  }),
  SomethingWentWrong: state({
    icon: 'info-circle',
    severity: 'error',
    title: 'Something went wrong',
    description: 'We could not load the volunteers. Try again in a moment.',
    actions: [['Try again', `icon="refresh" ${SECONDARY}`]],
  }),
  NoUsersFound: state({
    icon: 'users-2',
    title: 'No volunteers found',
    description: 'No one has signed up for seva at this mandir yet.',
    actions: [['Share sign-up link', SECONDARY]],
  }),
  AddFirstItem: state({
    icon: 'document-add',
    severity: 'primary',
    title: 'Add your first sabha',
    description: 'Sabhas you create appear here with their date, mandir and attendance.',
    actions: [['Add sabha', 'icon="plus" severity="primary"']],
  }),
  InviteFirstUser: state({
    icon: 'user-plus',
    severity: 'primary',
    title: 'Invite your first volunteer',
    description: 'Volunteers you invite can sign up for seva shifts and see the sabha schedule.',
    actions: [['Invite volunteer', 'icon="user-plus" severity="primary"']],
  }),
  Offline: state({
    icon: 'link-broken',
    severity: 'warning',
    title: 'You are offline',
    description: 'Check your connection. The volunteer list refreshes when you are back online.',
    actions: [['Try again', `icon="refresh" ${SECONDARY}`]],
  }),
};
