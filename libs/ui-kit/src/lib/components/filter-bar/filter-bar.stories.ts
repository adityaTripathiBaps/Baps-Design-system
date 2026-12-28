import { FormsModule } from '@angular/forms';
import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';

import { BapsButton } from '../button/button.component';
import { BapsButtonGroup } from '../button-group/button-group.component';
import { BapsChip } from '../chip/chip.component';
import { BapsDatepicker } from '../datepicker/datepicker.component';
import { BapsInputText } from '../form-field/directives/input-text.directive';
import { BapsIconField } from '../form-field/icon-field.component';
import { BapsInputIcon } from '../form-field/input-icon.component';
import { BapsIcon } from '../icon/icon.component';
import { BapsSelect } from '../select/select.component';
import { BapsFilterBar } from './filter-bar.component';
import { BAPS_FILTER_OPERATORS, BapsFilterField, BapsFilterRow, BapsFilterRows } from './filter-rows.component';

/**
 * Filter bar — the Untitled UI filter bars: the row above a table that
 * narrows it. The bar lays out kit controls (button group tabs, search,
 * date picker, selects) and owns the Filters dropdown. Colours follow the
 * brand toolbar; no story pins a brand.
 */
const meta: Meta<BapsFilterBar> = {
  title: 'Components/Organisms/Filter Bar',
  id: 'components-filter-bar',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsFilterBar,
  decorators: [
    moduleMetadata({
      imports: [
        FormsModule,
        BapsFilterBar,
        BapsFilterRows,
        BapsButton,
        BapsButtonGroup,
        BapsChip,
        BapsDatepicker,
        BapsIcon,
        BapsIconField,
        BapsInputIcon,
        BapsInputText,
        BapsSelect,
      ],
    }),
  ],
  argTypes: {
    filtersLabel: { control: 'text' },
    appliedCount: { control: { type: 'number', min: 0, max: 9 } },
    clearable: { control: 'boolean' },
    filtersButton: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: {
    filtersLabel: 'Filters',
    appliedCount: 0,
    clearable: true,
    filtersButton: true,
    disabled: false,
  },
};

export default meta;

type Story = StoryObj<BapsFilterBar>;

const SEARCH = `<baps-iconfield bapsFilterBarStart>
      <baps-inputicon><baps-icon name="search-2" [size]="16" /></baps-inputicon>
      <input bapsInputText type="search" placeholder="Search volunteers" aria-label="Search volunteers" />
    </baps-iconfield>`;

const FIELDS: BapsFilterField[] = [
  {
    label: 'Mandir',
    value: 'mandir',
    options: [
      { label: 'Neasden', value: 'neasden' },
      { label: 'Leicester', value: 'leicester' },
      { label: 'Robbinsville', value: 'robbinsville' },
    ],
  },
  {
    label: 'Seva',
    value: 'seva',
    options: [
      { label: 'Kitchen', value: 'kitchen' },
      { label: 'Parking', value: 'parking' },
      { label: 'Welcome desk', value: 'welcome' },
    ],
  },
  { label: 'Name', value: 'name', operators: [{ label: 'contains', value: 'contains' }, { label: 'starts with', value: 'starts-with' }] },
  { label: 'Joined', value: 'joined', type: 'date', operators: [{ label: 'after', value: 'after' }, { label: 'before', value: 'before' }] },
];

const ROWS: BapsFilterRow[] = [
  { field: 'mandir', operator: 'is', value: 'neasden' },
  { field: 'seva', operator: 'is-not', value: 'parking' },
];

/** 'Mandir is Neasden': the row in words, for an applied-filter tag. */
const tagOf = (row: BapsFilterRow) => {
  const field = FIELDS.find((f) => f.value === row.field);
  const value = field?.options?.find((o) => o.value === row.value)?.label ?? row.value;
  const op = (field?.operators ?? BAPS_FILTER_OPERATORS).find((o) => o.value === row.operator)?.label ?? row.operator;
  return `${field?.label ?? row.field} ${op} ${value}`;
};

const MANDIRS = [
  { label: 'All mandirs', value: 'all' },
  { label: 'Neasden', value: 'neasden' },
  { label: 'Leicester', value: 'leicester' },
];
const SEVAS = [
  { label: 'All seva', value: 'all' },
  { label: 'Kitchen', value: 'kitchen' },
  { label: 'Parking', value: 'parking' },
];
const STATUSES = [
  { label: 'Any status', value: 'any' },
  { label: 'Confirmed', value: 'confirmed' },
  { label: 'Waitlist', value: 'waitlist' },
];

const tabs = (labels: string[], current = 'tab') =>
  `<baps-button-group bapsFilterBarStart ariaLabel="Show">
      ${labels
        .map(
          (l) =>
            `<baps-button label="${l}" severity="secondary" [outlined]="true" [pressed]="${current} === '${l}'" (click)="${current} = '${l}'" />`,
        )
        .join('\n      ')}
    </baps-button-group>`;

export const Playground: Story = {
  render: (args) => ({
    props: { ...args, open: false, fields: FIELDS },
    template: `<baps-filter-bar [filtersLabel]="filtersLabel" [appliedCount]="appliedCount" [clearable]="clearable" [filtersButton]="filtersButton" [disabled]="disabled" [(filtersOpen)]="open" (clearAll)="appliedCount = 0">
    ${SEARCH}
    <baps-filter-rows bapsFilterBarPanel [fields]="fields" [rows]="[]" />
  </baps-filter-bar>`,
  }),
  parameters: { docs: { story: { height: '22rem' } } },
};

/** Simple: a search field and the Filters button. */
export const Simple: Story = {
  render: () => ({
    props: { fields: FIELDS, rows: [] as BapsFilterRow[] },
    template: `<baps-filter-bar [appliedCount]="rows.length" (clearAll)="rows = []">
    ${SEARCH}
    <baps-filter-rows bapsFilterBarPanel [fields]="fields" [(rows)]="rows" />
  </baps-filter-bar>`,
  }),
  parameters: { docs: { story: { height: '22rem' } } },
};

/** Tabs and search: a button group picks the view, search sits at the end. */
export const TabsSearch: Story = {
  render: () => ({
    props: { tab: 'All volunteers' },
    template: `<baps-filter-bar [filtersButton]="false" ariaLabel="Volunteer filters">
    ${tabs(['All volunteers', 'Active', 'On leave'])}
    <baps-iconfield bapsFilterBarEnd>
      <baps-inputicon><baps-icon name="search-2" [size]="16" /></baps-inputicon>
      <input bapsInputText type="search" placeholder="Search" aria-label="Search volunteers" />
    </baps-iconfield>
  </baps-filter-bar>`,
  }),
};

/** Tabs and date picker: tabs for the view, a date range at the end. */
export const TabsDatePicker: Story = {
  render: () => ({
    props: { tab: 'Upcoming', range: null, fields: FIELDS, rows: [] as BapsFilterRow[] },
    template: `<baps-filter-bar [appliedCount]="rows.length" (clearAll)="rows = []" ariaLabel="Event filters">
    ${tabs(['Upcoming', 'Past', 'Drafts'])}
    <baps-datepicker bapsFilterBarEnd selectionMode="range" [showIcon]="true" iconDisplay="input" placeholder="Select dates" ariaLabel="Event dates" [(ngModel)]="range" />
    <baps-filter-rows bapsFilterBarPanel [fields]="fields" [(rows)]="rows" />
  </baps-filter-bar>`,
  }),
  parameters: { docs: { story: { height: '24rem' } } },
};

/** Date filters: quick ranges as a button group, then a custom range. */
export const DateFilters: Story = {
  render: () => ({
    props: { tab: '30 days', range: null },
    template: `<baps-filter-bar [filtersButton]="false" ariaLabel="Sabha attendance dates">
    ${tabs(['12 months', '30 days', '7 days', '24 hours'])}
    <baps-datepicker bapsFilterBarEnd selectionMode="range" [showIcon]="true" iconDisplay="input" placeholder="Custom dates" ariaLabel="Custom dates" [(ngModel)]="range" />
  </baps-filter-bar>`,
  }),
  parameters: { docs: { story: { height: '24rem' } } },
};

/** Dropdown filters: one select per field, each named for its field. */
export const DropdownFilters: Story = {
  render: () => ({
    props: { mandirs: MANDIRS, sevas: SEVAS, statuses: STATUSES, mandir: 'all', seva: 'all', status: 'any' },
    template: `<baps-filter-bar [filtersButton]="false" [appliedCount]="(mandir !== 'all' ? 1 : 0) + (seva !== 'all' ? 1 : 0) + (status !== 'any' ? 1 : 0)" (clearAll)="mandir = 'all'; seva = 'all'; status = 'any'" ariaLabel="Seva roster filters">
    <baps-select bapsFilterBarStart ariaLabel="Mandir" appendTo="body" [options]="mandirs" optionLabel="label" optionValue="value" [(ngModel)]="mandir" />
    <baps-select bapsFilterBarStart ariaLabel="Seva" appendTo="body" [options]="sevas" optionLabel="label" optionValue="value" [(ngModel)]="seva" />
    <baps-select bapsFilterBarStart ariaLabel="Status" appendTo="body" [options]="statuses" optionLabel="label" optionValue="value" [(ngModel)]="status" />
  </baps-filter-bar>`,
  }),
  parameters: { docs: { story: { height: '18rem' } } },
};

/** Advanced filters: Where / and rows of field, operator and value. */
export const AdvancedRows: Story = {
  render: () => ({
    props: { fields: FIELDS, rows: [...ROWS], open: true },
    template: `<baps-filter-bar [appliedCount]="rows.length" [(filtersOpen)]="open" (clearAll)="rows = []">
    ${SEARCH}
    <baps-filter-rows bapsFilterBarPanel [fields]="fields" [(rows)]="rows" [maxRows]="5" />
  </baps-filter-bar>`,
  }),
  parameters: { docs: { story: { height: '24rem' } } },
};

/** Dropdown states: default, open, and applied with a count, tags and Clear all. */
export const DropdownStates: Story = {
  render: () => ({
    props: { fields: FIELDS, rows: [...ROWS], tagOf, drop(this: { rows: BapsFilterRow[] }, row: BapsFilterRow) { this.rows = this.rows.filter((r) => r !== row); } },
    template: `<div style="display:flex;flex-direction:column;gap:var(--space-6)">
  <baps-filter-bar ariaLabel="Default">
    ${SEARCH}
  </baps-filter-bar>
  <div style="min-height:14rem">
    <baps-filter-bar ariaLabel="Open" [filtersOpen]="true">
      ${SEARCH}
      <baps-filter-rows bapsFilterBarPanel [fields]="fields" [(rows)]="rows" />
    </baps-filter-bar>
  </div>
  <baps-filter-bar ariaLabel="Applied" [appliedCount]="rows.length" (clearAll)="rows = []">
    ${SEARCH}
    <baps-filter-rows bapsFilterBarPanel [fields]="fields" [(rows)]="rows" />
    <div bapsFilterBarApplied>
      @for (row of rows; track $index) {
        <baps-chip [label]="tagOf(row)" [removable]="true" (remove)="drop(row)" />
      }
    </div>
  </baps-filter-bar>
</div>`,
  }),
};
