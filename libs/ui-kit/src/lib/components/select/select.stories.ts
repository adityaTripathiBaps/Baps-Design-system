import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'primeng/api';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { BapsSelect } from './select.component';
import { BapsAvatar } from '../avatar/avatar.component';
import { BapsIcon } from '../icon/icon.component';
import { BapsIndicator } from '../indicator/indicator.component';
import { BapsAutocomplete } from '../autocomplete/autocomplete.component';
import { BapsButton } from '../button/button.component';
import { BapsInputGroup } from '../input-group/input-group.component';
import { BapsMultiSelect } from '../multi-select/multi-select.component';

/**
 * appendTo="body" on the examples is deliberate, and it is the usage the docs
 * page recommends. Left inline, the overlay is clipped: Storybook's docs
 * preview wraps each canvas in containers that are overflow:hidden and about
 * 80-130px tall, so an open panel is cut off mid-option with a scrollbar.
 * Any consumer with an overflow:hidden ancestor -- a dialog, a drawer, a
 * scrolling table cell -- sees the same thing, which is why the component
 * documents this input.
 */
const meta: Meta<BapsSelect> = {
  title: 'Components/Molecules/Select',
  // Pinned so the categorised title above does not move the docs URL:
  // without it the id would follow the title to components-form-select.
  id: 'components-select',
  // Design-system availability — drives the sidebar filter in .storybook/manager.tsx.
  tags: ['ds:mybky', 'ds:sampark'],
  // Defaults copied from the component's own inputs, so every boolean and
  // numeric control renders live rather than as a "Set …" placeholder.
  args: {
    styleClass: '',
    panelStyleClass: '',
    style: {},
    disabled: false,
    editable: false,
    filter: false,
    group: false,
    showClear: false,
  },
  // Curated controls. Compodoc already infers every input's TYPE and doc
  // comment, so this block exists only to give the union-typed and boolean
  // inputs a control a reader can actually drive — a select with the real
  // option list instead of a free-text box that accepts nonsense.
  argTypes: {
    filterQueryChange: { control: false },
    size: { control: 'inline-radio', options: [undefined, 'small', 'large'] },
    brand: { control: 'inline-radio', options: [undefined, 'mybky', 'sampark'] },
    disabled: { control: 'boolean' },
    filter: { control: 'boolean' },
    showClear: { control: 'boolean' },
    editable: { control: 'boolean' },
    group: { control: 'boolean' },
    optionLabel: { control: 'text' },
    optionValue: { control: 'text' },
    optionDisabled: { control: 'text' },
    optionGroupLabel: { control: 'text' },
    placeholder: { control: 'text' },
    filterBy: { control: 'text' },
  },
  component: BapsSelect,
  render: (args) => ({
    props: args,
    template: `
      <baps-select
        [options]="options"
        [optionLabel]="optionLabel"
        [placeholder]="placeholder"
        [brand]="brand"
        [disabled]="disabled"
        [filter]="filter"
        [showClear]="showClear"
        [editable]="editable"
        [size]="size"
        appendTo="body">
      </baps-select>
    `,
  }),
};

export default meta;

export const Default: StoryObj<BapsSelect> = {
  args: {
    placeholder: 'Select a City',
    optionLabel: 'name',
    options: [
      { name: 'New York', code: 'NY' },
      { name: 'Rome', code: 'RM' },
      { name: 'London', code: 'LDN' },
      { name: 'Istanbul', code: 'IST' },
      { name: 'Paris', code: 'PRS' },
    ],
  },
};

/**
 * The centre question on a member registration form. The list is long
 * enough that typing beats scrolling, so the filter is on.
 */
export const Example: StoryObj<BapsSelect> = {
  render: () => ({
    props: { centres: ['Robbinsville', 'Edison', 'Atlanta', 'Chicago', 'Houston', 'Toronto'] },
    template: `
      <div style="display:flex; flex-direction:column; gap:0.5rem; max-width:18rem">
        <span id="centre-label">Centre</span>
        <baps-select ariaLabelledBy="centre-label" appendTo="body" [options]="centres" placeholder="Choose a centre"
          [filter]="true" filterPlaceholder="Search centres" />
      </div>
    `,
  }),
};

/* ── Interactions ──────────────────────────────────────────────────────── */

/**
 * Open the panel, pick an option, see it land in the trigger.
 *
 * The panel is portaled to `<body>`, so it is queried on the document. The last
 * assertion is the one that matters: an option that highlights but never
 * reaches the closed trigger is a select that looks like it works.
 */
export const SelectOptionInteraction: StoryObj<BapsSelect> = {
  name: 'Interaction — open and select',
  args: {
    placeholder: 'Select a City',
    optionLabel: 'name',
    // Rome is the option the play function below selects. It was missing
    // from this list, so the story waited for an option that could never
    // render and failed every run since 16c3adb. The sibling
    // KeyboardInteraction story has always carried both.
    options: [
      { name: 'New York', code: 'NY' },
      { name: 'Rome', code: 'RM' },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole('combobox');

    await expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await userEvent.click(trigger);
    await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'true'));

    await userEvent.click(await waitFor(() => page.getByRole('option', { name: 'Rome' })));
    await waitFor(() => expect(canvas.getByText('Rome')).toBeVisible());
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  },
};

/** Keyboard: the trigger is a combobox, so Enter/Space opens the panel. */
export const KeyboardInteraction: StoryObj<BapsSelect> = {
  name: 'Interaction — keyboard opens the panel',
  args: {
    placeholder: 'Select a City',
    optionLabel: 'name',
    options: [{ name: 'New York', code: 'NY' }, { name: 'Rome', code: 'RM' }],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('combobox');

    trigger.focus();
    await expect(trigger).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'true'));
  },
};

const ROLES = [
  { name: 'Region', code: 'R' },
  { name: 'Centre', code: 'C' },
];

/**
 * A consumer `pTemplate="item"` reaches the inner p-select. Before AT-042 the
 * template was projected through `ng-content`, where PrimeNG's own
 * ContentChildren query never saw it, and the default label rendered instead.
 */
export const ItemTemplate: StoryObj<BapsSelect> = {
  decorators: [moduleMetadata({ imports: [FormsModule, SharedModule] })],
  render: () => ({
    props: { roles: ROLES, a: 'R', b: 'R' },
    template: `
      <div style="display:flex; gap:1rem; max-width:30rem">
        @for (brand of ['mybky', 'sampark']; track brand) {
          <baps-select [brand]="brand" ariaLabel="Role" appendTo="body" [options]="roles" optionLabel="name" optionValue="code" [ngModel]="a">
            <ng-template pTemplate="item" let-option>
              <span><strong>{{ option.code }}</strong> · {{ option.name }}</span>
            </ng-template>
          </baps-select>
        }
      </div>
    `,
  }),
};

/** `toggleOnClick`: a two-value field flips on click instead of opening a panel. */
export const ToggleOnClick: StoryObj<BapsSelect> = {
  decorators: [moduleMetadata({ imports: [FormsModule] })],
  render: () => ({
    props: { roles: ROLES, value: 'R' },
    template: `
      <div style="max-width:15rem">
        <baps-select brand="sampark" ariaLabel="Role" [options]="roles" optionLabel="name" optionValue="code" [toggleOnClick]="true" [(ngModel)]="value" />
      </div>
    `,
  }),
};

/** `loading`: PrimeNG's loading icon in the trigger while options load. */
export const Loading: StoryObj<BapsSelect> = {
  render: () => ({
    props: { roles: ROLES },
    template: `
      <div style="max-width:15rem">
        <baps-select brand="sampark" ariaLabel="Role" placeholder="Loading roles" [options]="roles" optionLabel="name" [loading]="true" />
      </div>
    `,
  }),
};

/* ---------------------------------------------------------------------------
 * Untitled UI select parity (Figma zXcpCj6tGToI8RVYKsSZll, 1096:3407).
 * Sizes and anatomy follow Untitled; colours stay on BAPS tokens.
 * ------------------------------------------------------------------------- */

const VOLUNTEERS = [
  { name: 'Hari Patel', handle: '@hari', code: 'hp', online: true },
  { name: 'Meera Shah', handle: '@meera', code: 'ms', online: false },
  { name: 'Anil Desai', handle: '@anil', code: 'ad', online: true },
  { name: 'Kavita Joshi', handle: '@kavita', code: 'kj', online: false },
];

const SEVAS = [
  { name: 'Kitchen seva', code: 'kitchen', icon: 'home' },
  { name: 'Parking seva', code: 'parking', icon: 'map-pin' },
  { name: 'Sabha setup', code: 'sabha', icon: 'calendar' },
  { name: 'Welcome desk', code: 'welcome', icon: 'user' },
];

const ROW = 'display:flex; align-items:center; gap:var(--space-2); min-width:0';
const MUTED = (brand: string) => (brand === 'sampark' ? 'var(--color-sampark-text-secondary)' : 'var(--color-mybky-text-muted)');

/** `checkmark`: a 20px check at the end of the selected option (Untitled Check=True). */
export const Checkmark: StoryObj<BapsSelect> = {
  decorators: [moduleMetadata({ imports: [FormsModule] })],
  render: (args) => ({
    props: { brand: args.brand, volunteers: VOLUNTEERS, value: 'hp' },
    template: `
      <div style="display:flex; gap:1rem; max-width:30rem">
        <baps-select [brand]="brand" ariaLabel="Mandal lead" appendTo="body" [options]="volunteers" optionLabel="name" optionValue="code" [checkmark]="true" [(ngModel)]="value" />
      </div>
    `,
  }),
};

/** Leading icon (Untitled Type=Icon leading): one template for the option and the trigger. */
export const LeadingIcon: StoryObj<BapsSelect> = {
  decorators: [moduleMetadata({ imports: [FormsModule, SharedModule, BapsIcon] })],
  render: (args) => ({
    props: { brand: args.brand, sevas: SEVAS, value: 'kitchen', row: ROW },
    template: `
      <div style="display:flex; gap:1rem; max-width:30rem">
        <baps-select [brand]="brand" ariaLabel="Seva" appendTo="body" [options]="sevas" optionLabel="name" optionValue="code" [checkmark]="true" [(ngModel)]="value">
          <ng-template pTemplate="selectedItem" let-option>
            @if (option) { <span [style]="row"><baps-icon [name]="option.icon" [size]="20" />{{ option.name }}</span> }
          </ng-template>
          <ng-template pTemplate="item" let-option>
            <span [style]="row"><baps-icon [name]="option.icon" [size]="20" />{{ option.name }}</span>
          </ng-template>
        </baps-select>
      </div>
    `,
  }),
};

/** Avatar leading (Untitled Type=Avatar leading): 24px avatar, name and a muted handle. */
export const AvatarOption: StoryObj<BapsSelect> = {
  decorators: [moduleMetadata({ imports: [FormsModule, SharedModule, BapsAvatar] })],
  render: (args) => ({
    props: { brand: args.brand, volunteers: VOLUNTEERS, value: 'hp', row: ROW, muted: MUTED },
    template: `
      <div style="display:flex; gap:1rem; max-width:34rem">
        <baps-select [brand]="brand" ariaLabel="Volunteer" appendTo="body" [options]="volunteers" optionLabel="name" optionValue="code" [checkmark]="true" [(ngModel)]="value">
          <ng-template pTemplate="selectedItem" let-option>
            @if (option) {
              <span [style]="row"><baps-avatar size="xs" [brand]="brand" [label]="option.code.toUpperCase()" aria-hidden="true" />{{ option.name }} <span [style.color]="muted(brand)">{{ option.handle }}</span></span>
            }
          </ng-template>
          <ng-template pTemplate="item" let-option>
            <span [style]="row"><baps-avatar size="xs" [brand]="brand" [label]="option.code.toUpperCase()" aria-hidden="true" />{{ option.name }} <span [style.color]="muted(brand)">{{ option.handle }}</span></span>
          </ng-template>
        </baps-select>
      </div>
    `,
  }),
};

/** Dot leading (Untitled Type=Dot leading): online is the success dot, offline grey, with text for screen readers. */
export const DotOption: StoryObj<BapsSelect> = {
  decorators: [moduleMetadata({ imports: [FormsModule, SharedModule, BapsIndicator] })],
  render: (args) => ({
    props: { brand: args.brand, volunteers: VOLUNTEERS, value: 'hp', row: ROW },
    template: `
      <div style="display:flex; gap:1rem; max-width:30rem">
        <baps-select [brand]="brand" ariaLabel="Volunteer" appendTo="body" [options]="volunteers" optionLabel="name" optionValue="code" [checkmark]="true" [(ngModel)]="value">
          <ng-template pTemplate="selectedItem" let-option>
            @if (option) { <span [style]="row"><baps-indicator size="s" [severity]="option.online ? 'success' : 'grey'" [ariaLabel]="option.online ? 'Online' : 'Offline'" />{{ option.name }}</span> }
          </ng-template>
          <ng-template pTemplate="item" let-option>
            <span [style]="row"><baps-indicator size="s" [severity]="option.online ? 'success' : 'grey'" [ariaLabel]="option.online ? 'Online' : 'Offline'" />{{ option.name }}</span>
          </ng-template>
        </baps-select>
      </div>
    `,
  }),
};

/**
 * Label and supporting text (Untitled field anatomy): a 14px medium label
 * above, 14px hint below, 6px apart. The select has no aria-describedby
 * input, so the hint id joins ariaLabelledBy to reach screen readers.
 */
export const LabelAndHint: StoryObj<BapsSelect> = {
  decorators: [moduleMetadata({ imports: [FormsModule] })],
  render: (args) => ({
    props: { brand: args.brand, volunteers: VOLUNTEERS, value: null, muted: MUTED },
    template: `
      <div style="display:flex; gap:2rem; max-width:40rem">
        <div style="display:flex; flex-direction:column; gap:var(--space-1-5); flex:1">
          <span [id]="'lead-label-' + brand" style="font-size:var(--font-size-sm); font-weight:var(--font-weight-medium)">Mandal lead</span>
          <baps-select [brand]="brand" [ariaLabelledBy]="'lead-label-' + brand + ' lead-hint-' + brand" appendTo="body" [options]="volunteers" optionLabel="name" optionValue="code" placeholder="Select a volunteer" [checkmark]="true" [(ngModel)]="value" />
          <span [id]="'lead-hint-' + brand" style="font-size:var(--font-size-sm)" [style.color]="muted(brand)">They get the weekly sabha reminders.</span>
        </div>
      </div>
    `,
  }),
};

/**
 * Search (Untitled Type=Search): a searchable combobox. The field is a
 * baps-autocomplete inside baps-input-group, with the search glyph in the
 * leading slot and the "⌘K" hint in the trailing slot. Typing filters the
 * list. The kbd is only the hint; bind the key in the app.
 */
export const Search: StoryObj<BapsSelect> = {
  decorators: [moduleMetadata({ imports: [FormsModule, SharedModule, BapsAutocomplete, BapsInputGroup, BapsIcon] })],
  render: (args) => ({
    props: {
      brand: args.brand,
      value: null,
      items: [] as typeof VOLUNTEERS,
      muted: MUTED,
      find: (q: string) => VOLUNTEERS.filter((v) => v.name.toLowerCase().includes((q ?? '').toLowerCase())),
    },
    template: `
      <div style="max-width:20rem">
        <baps-input-group [brand]="brand">
          <baps-icon input-group-leading-control name="search" size="md" aria-hidden="true" />
          <baps-autocomplete [brand]="brand" ariaLabel="Search volunteers" placeholder="Search" optionLabel="name"
            [suggestions]="items" (completeMethod)="items = find($event.query)" [(ngModel)]="value">
            <ng-template pTemplate="item" let-option>
              <span>{{ option.name }} <span [style.color]="muted(brand)">{{ option.handle }}</span></span>
            </ng-template>
          </baps-autocomplete>
          <kbd input-group-trailing-control class="baps-input-group__shortcut">⌘K</kbd>
        </baps-input-group>
      </div>
    `,
  }),
};

/**
 * Tags (Untitled Type=Tags): several values, each shown as a removable tag in
 * the field. That is baps-multi-select with display="chip".
 */
export const Tags: StoryObj<BapsSelect> = {
  decorators: [moduleMetadata({ imports: [FormsModule, BapsMultiSelect] })],
  render: (args) => ({
    props: { brand: args.brand, sevas: SEVAS, value: ['kitchen', 'sabha'] },
    template: `
      <div style="max-width:24rem">
        <baps-multi-select [brand]="brand" ariaLabel="Seva areas" appendTo="body" display="chip" placeholder="Select sevas"
          [options]="sevas" optionLabel="name" optionValue="code" [(ngModel)]="value" />
      </div>
    `,
  }),
};

/**
 * Custom footer: a pTemplate="footer" under the list, inside the panel. The
 * .baps-select-footer row draws Untitled's footer: a hairline and 12px padding.
 */
export const CustomFooter: StoryObj<BapsSelect> = {
  decorators: [moduleMetadata({ imports: [FormsModule, SharedModule, BapsButton] })],
  render: (args) => ({
    props: { brand: args.brand, volunteers: VOLUNTEERS, value: null },
    template: `
      <div style="max-width:20rem">
        <baps-select [brand]="brand" ariaLabel="Mandal lead" appendTo="body" placeholder="Select a volunteer"
          [options]="volunteers" optionLabel="name" optionValue="code" [checkmark]="true" [(ngModel)]="value">
          <ng-template pTemplate="footer">
            <div class="baps-select-footer">
              <baps-button [brand]="brand" label="Add a volunteer" [link]="true" size="small" />
            </div>
          </ng-template>
        </baps-select>
      </div>
    `,
  }),
};

/** Sizes: size="small", the default and size="large". */
export const Sizes: StoryObj<BapsSelect> = {
  decorators: [moduleMetadata({ imports: [FormsModule] })],
  render: (args) => ({
    props: { brand: args.brand, volunteers: VOLUNTEERS, sm: 'hp', md: 'hp', lg: 'hp' },
    template: `
      <div style="display:flex; flex-direction:column; gap:var(--space-4); max-width:20rem">
        <baps-select [brand]="brand" size="small" ariaLabel="Small" appendTo="body" [options]="volunteers" optionLabel="name" optionValue="code" [(ngModel)]="sm" />
        <baps-select [brand]="brand" ariaLabel="Default" appendTo="body" [options]="volunteers" optionLabel="name" optionValue="code" [(ngModel)]="md" />
        <baps-select [brand]="brand" size="large" ariaLabel="Large" appendTo="body" [options]="volunteers" optionLabel="name" optionValue="code" [(ngModel)]="lg" />
      </div>
    `,
  }),
};

/** Disabled: the field cannot open; one empty and one with a value. */
export const Disabled: StoryObj<BapsSelect> = {
  decorators: [moduleMetadata({ imports: [FormsModule] })],
  render: (args) => ({
    props: { brand: args.brand, volunteers: VOLUNTEERS, empty: null, set: 'ms' },
    template: `
      <div style="display:flex; flex-direction:column; gap:var(--space-4); max-width:20rem">
        <baps-select [brand]="brand" [disabled]="true" ariaLabel="Mandal lead" placeholder="Select a volunteer" [options]="volunteers" optionLabel="name" optionValue="code" [(ngModel)]="empty" />
        <baps-select [brand]="brand" [disabled]="true" ariaLabel="Sabha coordinator" [options]="volunteers" optionLabel="name" optionValue="code" [(ngModel)]="set" />
      </div>
    `,
  }),
};
