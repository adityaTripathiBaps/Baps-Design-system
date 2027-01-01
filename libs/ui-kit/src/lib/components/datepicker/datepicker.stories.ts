import type { Meta, StoryObj } from '@storybook/angular';
import { expect, userEvent, waitFor } from '@storybook/test';
import { moduleMetadata } from '@storybook/angular';
import { FormsModule } from '@angular/forms';
import { BapsDatepicker } from './datepicker.component';
import { SharedModule } from 'primeng/api';
import { BapsCalendarCard } from './calendar-card.component';
import { BapsPopover } from '../popover/popover.component';
import { BapsButton } from '../button/button.component';

/**
 * DatePicker — Figma file xc0L2xnREMgjyb5XcKyLIz:
 *   17512:78299            single month, 250x250
 *   17512:78298 / :78300   dual-month range, 500x282
 *
 * The frames' optional "Frame 4" (top, 500x48) and "Calendar Actions"
 * (footer, 500x48) slots are both hidden, so no API is exposed for them —
 * PrimeNG's own `showButtonBar` covers the footer case if it is ever
 * turned on, and `<ng-content>` forwards a `<ng-template pTemplate>` for
 * anything else.
 *
 * Stories render `inline` so the calendar is visible without a click; the
 * portaled-overlay path is exercised by Overlay below.
 */
const meta: Meta<BapsDatepicker> = {
  title: 'Components/Molecules/Date Picker',
  // Pinned so the categorised title above does not move the docs URL:
  // without it the id would follow the title to components-form-datepicker.
  id: 'components-datepicker',
  // Design-system availability — drives the sidebar filter in .storybook/manager.tsx.
  tags: ['ds:mybky', 'ds:sampark'],
  // Defaults copied from the component's own inputs, so every boolean and
  // numeric control renders live rather than as a "Set …" placeholder.
  args: {
    styleClass: '',
    inputStyleClass: '',
    panelStyleClass: '',
    disabled: false,
    inline: false,
    numberOfMonths: 1,
    readonlyInput: false,
    selectOtherMonths: false,
    showButtonBar: false,
    showClear: false,
    showIcon: false,
    showOtherMonths: true,
  },
  // Curated controls. Compodoc already infers every input's TYPE and doc
  // comment, so this block exists only to give the union-typed and boolean
  // inputs a control a reader can actually drive — a select with the real
  // option list instead of a free-text box that accepts nonsense.
  argTypes: {
    dateSelect: { control: false },
    panelClose: { control: false },
    selectionMode: { control: 'inline-radio', options: [undefined, 'single', 'multiple', 'range'] },
    view: { control: 'inline-radio', options: [undefined, 'date', 'month', 'year'] },
    iconDisplay: { control: 'inline-radio', options: [undefined, 'input', 'button'] },
    brand: { control: 'inline-radio', options: [undefined, 'mybky', 'sampark'] },
    disabled: { control: 'boolean' },
    readonlyInput: { control: 'boolean' },
    inline: { control: 'boolean' },
    showIcon: { control: 'boolean' },
    showButtonBar: { control: 'boolean' },
    showClear: { control: 'boolean' },
    showOtherMonths: { control: 'boolean' },
    selectOtherMonths: { control: 'boolean' },
    numberOfMonths: { control: 'number' },
    dateFormat: { control: 'text' },
    placeholder: { control: 'text' },
    styleClass: { control: 'text' },
    inputStyleClass: { control: 'text' },
    panelStyleClass: { control: 'text' },
    inputId: { control: 'text' },
  },
  parameters: {
    // Design tab — the Figma frame this component implements, node 17512:78299.
    // Harvested from datepicker.stories.ts, where it was already recorded as a comment.
    design: { type: 'figma', url: 'https://www.figma.com/design/xc0L2xnREMgjyb5XcKyLIz/?node-id=17512-78299' },
  },
  component: BapsDatepicker,
  decorators: [moduleMetadata({ imports: [FormsModule] })],
};

export default meta;

/**
 * Single date — Figma 17512:78299.
 *
 * NO brand attribute, on purpose. MyBKY is the design system's UNSCOPED
 * default, so an unmarked instance follows whatever the toolbar's "Design
 * system" toggle selects. Pinning brand="sampark" here made the story render
 * Sampark even with the toggle on MyBKY — a per-instance host class beats the
 * page-wide scope, which is the entire point of that class and exactly wrong
 * for a generic example.
 */
export const Default: StoryObj<BapsDatepicker> = {
  // The story showed an inline calendar until 3c10bc3 replaced the literal
  // inline="true" with [inline]="inline", which reads the meta's inline: false.
  // The example is the calendar, so the value is restored here rather than in
  // the meta, where it would open every other datepicker story too.
  args: { inline: true },
  render: (args) => ({
    props: { ...args, date: new Date(2025, 0, 10) },
    template: `
      <baps-datepicker
        [inline]="inline"
        ariaLabel="Event date"
        [brand]="brand"
        [disabled]="disabled"
        [numberOfMonths]="numberOfMonths"
        [showButtonBar]="showButtonBar"
        [showClear]="showClear"
        [showIcon]="showIcon"
        [iconDisplay]="iconDisplay"
        [selectionMode]="selectionMode"
        [view]="view"
        [placeholder]="placeholder"
        [dateFormat]="dateFormat"
        [showOtherMonths]="showOtherMonths"
        [selectOtherMonths]="selectOtherMonths"
        [readonlyInput]="readonlyInput"
        [(ngModel)]="date">
      </baps-datepicker>
    `,
  }),
};

/**
 * The date field of a new-event form: a visible label names the field, and
 * the calendar opens from the icon.
 */
export const Example: StoryObj<BapsDatepicker> = {
  render: () => ({
    props: { date: new Date(2026, 10, 8) },
    template: `
      <div style="display:flex; flex-direction:column; gap:0.5rem; width:18rem">
        <label id="event-date-label">Event date</label>
        <baps-datepicker
          ariaLabelledBy="event-date-label"
          [showIcon]="true"
          placeholder="Pick a date"
          [(ngModel)]="date">
        </baps-datepicker>
      </div>
    `,
  }),
};

/**
 * Sampark today marker: a solid primary fill with white text, as SPM dev draws
 * it (T-28). No value is bound, so the calendar opens on the current month and
 * today is always on screen; the selected fill shares the colour, as on dev.
 */
export const SamparkToday: StoryObj<BapsDatepicker> = {
  tags: ['!ds:mybky'],
  render: () => ({
    template: `<baps-datepicker brand="sampark" [inline]="true" ariaLabel="Today marker"></baps-datepicker>`,
  }),
};

/**
 * Dual-month range — Figma 17512:78298. Jan 10 → Feb 20 reproduces the
 * frame exactly: solid Primary/60 endpoints, a continuous 10%-primary
 * band across the interior, Jan 8 carrying the today marker.
 *
 * Follows the toolbar toggle, like Default. RangeMyBKY below is the same range
 * PINNED to MyBKY, so the two skins can be compared whichever way the toggle
 * happens to be set.
 */
export const Range: StoryObj<BapsDatepicker> = {
  render: () => ({
    props: { range: [new Date(2025, 0, 10), new Date(2025, 1, 20)] },
    template: `
      <baps-datepicker
        inline="true"
        selectionMode="range"
        [numberOfMonths]="2"
        ariaLabel="Event date range"
        [(ngModel)]="range"
      ></baps-datepicker>
    `,
  }),
};

/**
 * The same range PINNED to MyBKY with brand="mybky".
 *
 * Pinned rather than left unmarked so the story's name stays true with the
 * toggle on Sampark. The unmarked version is Range, above.
 */
export const RangeMyBKY: StoryObj<BapsDatepicker> = {
  // Pinned to one brand — hidden from the other brand's sidebar.
  tags: ['!ds:sampark'],
  render: () => ({
    props: { range: [new Date(2025, 0, 10), new Date(2025, 1, 20)] },
    template: `
      <baps-datepicker
        brand="mybky"
        inline="true"
        selectionMode="range"
        [numberOfMonths]="2"
        ariaLabel="Event date range"
        [(ngModel)]="range"
      ></baps-datepicker>
    `,
  }),
};

/**
 * The real overlay path. The panel portals to `<body>`, so this is what
 * proves `resolvedPanelStyleClass` gets the Sampark scope onto it — a
 * Sampark trigger over a MyBKY panel is the regression this guards.
 *
 * STAYS pinned to Sampark, unlike the generic stories above. The thing under
 * test is the per-instance scope reaching a portalled panel, so an unmarked
 * instance would test nothing.
 */
export const Overlay: StoryObj<BapsDatepicker> = {
  render: () => ({
    props: { single: null, range: null },
    template: `
      <div style="display:flex; flex-wrap:wrap; gap:1rem; align-items:flex-start; min-height:22rem">
        <baps-datepicker
          showIcon="true"
          placeholder="Select a date"
          [(ngModel)]="single"
        ></baps-datepicker>
        <baps-datepicker
          showIcon="true"
          selectionMode="range"
          [numberOfMonths]="2"
          placeholder="Select a date range"
          [(ngModel)]="range"
        ></baps-datepicker>
      </div>
    `,
  }),
};

/** Disabled field, plus a calendar with a min/max window. */
export const Constrained: StoryObj<BapsDatepicker> = {
  render: () => ({
    props: {
      off: new Date(2025, 0, 10),
      bounded: new Date(2025, 0, 15),
      min: new Date(2025, 0, 8),
      max: new Date(2025, 0, 24),
    },
    template: `
      <div style="display:flex; flex-wrap:wrap; gap:1rem; align-items:flex-start">
        <baps-datepicker disabled="true" showIcon="true" ariaLabel="Start date" [(ngModel)]="off"></baps-datepicker>
        <baps-datepicker
          inline="true"
          [minDate]="min"
          [maxDate]="max"
          ariaLabel="Booking date"
          [(ngModel)]="bounded"
        ></baps-datepicker>
      </div>
    `,
  }),
};

/* ── Interactions ──────────────────────────────────────────────────────── */

/**
 * Pick a day in the inline calendar.
 *
 * Inline rather than the popup form on purpose: the popup portals to <body>
 * and adds an open/close step that the select stories already cover, while
 * what is specific to a datepicker is that clicking a day cell writes the
 * date. The grid has real `gridcell` roles, so the day is found by role.
 */
export const SelectDayInteraction: StoryObj<BapsDatepicker> = {
  name: 'Interaction — pick a day',
  render: () => ({
    props: { date: null },
    template: `
      <baps-datepicker [inline]="true" ariaLabel="Event date" [(ngModel)]="date"></baps-datepicker>
    `,
  }),
  play: async ({ canvasElement }) => {
    // Measured: PrimeNG's day cells are <td role="presentation"> holding a
    // <span class="p-datepicker-day">, NOT role="gridcell" — only the table
    // itself carries role="grid". So the day is found by its own class.
    // Leading/trailing cells are disabled, hence the filter.
    const days = [
      ...canvasElement.querySelectorAll<HTMLElement>(
        'td:not(.p-datepicker-other-month) .p-datepicker-day:not(.p-disabled)',
      ),
    ];
    await expect(days.length).toBeGreaterThan(0);

    await userEvent.click(days[9] ?? days[0]);
    await waitFor(() =>
      expect(canvasElement.querySelector('.p-datepicker-day-selected')).toBeTruthy(),
    );
  },
};

/** Keyboard: arrows move the focused day, which is the keyboard user's path. */
export const KeyboardInteraction: StoryObj<BapsDatepicker> = {
  name: 'Interaction — keyboard',
  render: () => ({
    props: { date: new Date(2025, 0, 10) },
    template: `
      <baps-datepicker [inline]="true" ariaLabel="Event date" [(ngModel)]="date"></baps-datepicker>
    `,
  }),
  play: async ({ canvasElement }) => {
    const selected = canvasElement.querySelector<HTMLElement>('.p-datepicker-day-selected');
    await expect(selected).toBeTruthy();

    selected?.focus();
    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() =>
      expect(canvasElement.ownerDocument.activeElement).not.toBe(selected),
    );
  },
};

/**
 * A consumer `pTemplate="inputicon"` reaches PrimeNG through the wrapper; the
 * click callback opens the calendar, as spm-ui's filter drawer uses it.
 */
export const CustomInputIcon: StoryObj<BapsDatepicker> = {
  decorators: [moduleMetadata({ imports: [FormsModule, SharedModule] })],
  render: () => ({
    props: { date: null },
    template: `
      <baps-datepicker brand="sampark" ariaLabel="From" [showIcon]="true" iconDisplay="input" [(ngModel)]="date">
        <ng-template pTemplate="inputicon" let-clickCallBack="clickCallBack">
          <i class="pi pi-calendar-plus" style="cursor: pointer" (click)="clickCallBack($event)"></i>
        </ng-template>
      </baps-datepicker>
    `,
  }),
};

/* ══════════════════════════════════════════════════════════════════════
   Untitled UI date pickers (untitleduico/react application/date-picker).
   Calendar and Range calendar map to Default and Range above; the rest use
   baps-calendar-card, alone or in a baps-popover for the dropdown pickers.
   ══════════════════════════════════════════════════════════════════════ */

const cardModules = moduleMetadata({ imports: [BapsCalendarCard, BapsPopover, BapsButton] });
const fmt = (d: Date | null | undefined) =>
  d ? d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
const fmtTime = (d: Date | null | undefined) =>
  d ? `${fmt(d)}, ${d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}` : '';
const fmtRange = (r: [Date | null, Date | null] | null) =>
  r && r[0] ? `${fmt(r[0])} – ${fmt(r[1]) || '…'}` : '';

/**
 * Untitled "Date picker": a secondary button opens the calendar card; the
 * pick is a draft until Apply, which sets the button label.
 */
export const DatePicker: StoryObj<BapsDatepicker> = {
  decorators: [cardModules],
  render: (args) => ({
    props: { brand: args.brand, value: new Date(2026, 10, 8), fmt },
    template: `
      <div style="min-height:34rem">
        <baps-button [brand]="brand" severity="secondary" [outlined]="true" icon="pi pi-calendar"
          [label]="fmt(value) || 'Select date'" (click)="pop.toggle($event)" />
        <baps-popover #pop [brand]="brand" styleClass="baps-calendar-card-popover" ariaLabel="Date picker">
          <baps-calendar-card [brand]="brand" ariaLabel="Shibir date" [value]="value"
            (apply)="value = $event; pop.hide()" (dismiss)="pop.hide()" />
        </baps-popover>
      </div>
    `,
  }),
};

/** Untitled "Date time picker": the same card with a time field; Apply carries the time. */
export const DateTimePicker: StoryObj<BapsDatepicker> = {
  decorators: [cardModules],
  render: (args) => ({
    props: { brand: args.brand, value: new Date(2026, 10, 8, 18, 30), fmtTime },
    template: `
      <div style="min-height:34rem">
        <baps-button [brand]="brand" severity="secondary" [outlined]="true" icon="pi pi-calendar"
          [label]="fmtTime(value) || 'Select date and time'" (click)="pop.toggle($event)" />
        <baps-popover #pop [brand]="brand" styleClass="baps-calendar-card-popover" ariaLabel="Date and time picker">
          <baps-calendar-card [brand]="brand" ariaLabel="Sabha start" [showTime]="true" [value]="value"
            (apply)="value = $event; pop.hide()" (dismiss)="pop.hide()" />
        </baps-popover>
      </div>
    `,
  }),
};

/**
 * Untitled "Date range picker with presets": two months from 768px, the
 * nine presets (a sidebar from 768px, a row below), start and end fields in the footer.
 */
export const DateRangePicker: StoryObj<BapsDatepicker> = {
  decorators: [cardModules],
  render: (args) => ({
    props: { brand: args.brand, value: [new Date(2026, 9, 20), new Date(2026, 10, 3)], fmtRange, today: new Date(2026, 10, 8) },
    template: `
      <div style="min-height:36rem">
        <baps-button [brand]="brand" severity="secondary" [outlined]="true" icon="pi pi-calendar"
          [label]="fmtRange(value) || 'Select dates'" (click)="pop.toggle($event)" />
        <baps-popover #pop [brand]="brand" styleClass="baps-calendar-card-popover" ariaLabel="Date range picker">
          <baps-calendar-card [brand]="brand" selectionMode="range" [showPresets]="true" [today]="today"
            ariaLabel="Report period" [value]="value" (apply)="value = $event; pop.hide()" (dismiss)="pop.hide()" />
        </baps-popover>
      </div>
    `,
  }),
};

/** Untitled "Calendar card": the single card on the page. */
export const CalendarCard: StoryObj<BapsDatepicker> = {
  decorators: [cardModules],
  render: (args) => ({
    props: { brand: args.brand, value: new Date(2026, 10, 8), applied: '', fmt },
    template: `
      <div style="display:grid; gap:var(--space-3); justify-items:start">
        <baps-calendar-card [brand]="brand" ariaLabel="Mandir visit" [value]="value"
          (apply)="applied = 'Applied ' + fmt($event)" (dismiss)="applied = 'Cancelled'" />
        <span aria-live="polite">{{ applied }}</span>
      </div>
    `,
  }),
};

/** Untitled "Range calendar card": two months from 768px, one below. */
export const RangeCalendarCard: StoryObj<BapsDatepicker> = {
  decorators: [cardModules],
  render: (args) => ({
    props: { brand: args.brand, value: [new Date(2026, 9, 20), new Date(2026, 10, 3)], applied: '', fmtRange },
    template: `
      <div style="display:grid; gap:var(--space-3); justify-items:start">
        <baps-calendar-card [brand]="brand" selectionMode="range" ariaLabel="Shibir dates" [value]="value"
          (apply)="applied = 'Applied ' + fmtRange($event)" (dismiss)="applied = 'Cancelled'" />
        <span aria-live="polite">{{ applied }}</span>
      </div>
    `,
  }),
};
