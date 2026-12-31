import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { expect, within } from '@storybook/test';
import { FormsModule } from '@angular/forms';
import { InputText } from 'primeng/inputtext';
import { InputGroup } from 'primeng/inputgroup';
import { InputGroupAddon } from 'primeng/inputgroupaddon';
import { BapsInputNumber } from '../input-number/input-number.component';
import { BapsInputGroup } from './input-group.component';
import { BapsSelect } from '../select/select.component';
import { BapsDatepicker } from '../datepicker/datepicker.component';
import { BapsIcon } from '../icon/icon.component';
import { BapsTag } from '../tag/tag.component';
import { BapsTagGroup } from '../tag/tag-group.component';

/**
 * InputGroup — Sampark Portal. One bordered field split into segments by text
 * addons: the Min / Max / Day / Week / Time instances in nodes 17512:77924,
 * 17512:82910, 17512:82727, 17512:78163 and 17512:78134.
 *
 * Distinct from baps-iconfield, which overlays an icon INSIDE the field with
 * no reserved column and no divider.
 */
const meta: Meta<BapsInputGroup> = {
  title: 'Components/Molecules/Input Group',
  // Pinned so the categorised title above does not move the docs URL:
  // without it the id would follow the title to components-form-inputgroup.
  id: 'components-inputgroup',
  // Design-system availability — drives the sidebar filter in .storybook/manager.tsx.
  tags: ['ds:mybky', 'ds:sampark'],
  // Curated controls. Compodoc already infers every input's TYPE and doc
  // comment, so this block exists only to give the union-typed and boolean
  // inputs a control a reader can actually drive — a select with the real
  // option list instead of a free-text box that accepts nonsense.
  argTypes: {
    brand: {
      control: 'inline-radio',
      options: [undefined, 'mybky', 'sampark'],
    },
    prefix: { control: 'text' },
    suffix: { control: 'text' },
  },
  parameters: {
    // Design tab — the Figma frame this component implements, node 17512:77924.
    // Harvested from input-group.stories.ts, where it was already recorded as a comment.
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/xc0L2xnREMgjyb5XcKyLIz/?node-id=17512-77924',
    },
  },
  component: BapsInputGroup,
  decorators: [
    moduleMetadata({ imports: [FormsModule, InputText, BapsInputNumber] }),
  ],
};

export default meta;

export const Default: StoryObj<BapsInputGroup> = {
  args: { prefix: 'min', suffix: 'day/s' },
  render: (args) => ({
    props: { ...args, days: 15 },
    template: `
      <div style="width:168px">
        <baps-input-group [prefix]="prefix" [suffix]="suffix" [brand]="brand">
          <input pInputText type="number" aria-label="Minimum days" [(ngModel)]="days" />
        </baps-input-group>
      </div>
    `,
  }),
};

/** Use case: the fee field on an event registration form, priced per guest. */
export const Example: StoryObj<BapsInputGroup> = {
  render: () => ({
    props: { fee: 500 },
    template: `
      <div style="width:18rem">
        <baps-input-group prefix="₹" suffix="per guest">
          <input pInputText type="number" aria-label="Registration fee" [(ngModel)]="fee" />
        </baps-input-group>
      </div>
    `,
  }),
};

/** Trailing addon only — the Week and Time instances (node 17512:78172). */
export const SuffixOnly: StoryObj<BapsInputGroup> = {
  render: () => ({
    props: { weeks: 2 },
    template: `
      <div style="width:168px">
        <baps-input-group suffix="week/s">
          <input pInputText type="number" aria-label="Weeks" [(ngModel)]="weeks" />
        </baps-input-group>
      </div>
    `,
  }),
};

/** Rich content slots for icons, controls, or styled text. Slots win over strings. */
export const ProjectedAddons: StoryObj<BapsInputGroup> = {
  render: () => ({
    props: { query: '' },
    template: `
      <baps-input-group prefix="Unused fallback" suffix="Unused fallback">
        <i input-group-prefix class="pi pi-search" aria-hidden="true"></i>
        <input pInputText aria-label="Member search" [(ngModel)]="query" />
        <span input-group-suffix>name</span>
      </baps-input-group>
    `,
  }),
};

export const ProjectedPrecedenceInteraction: StoryObj<BapsInputGroup> = {
  name: 'Interaction — projected addon precedence',
  render: () => ({
    props: { query: '' },
    template: `
      <baps-input-group prefix="Unused fallback" suffix="Unused fallback">
        <i input-group-prefix class="pi pi-search" aria-hidden="true"></i>
        <input pInputText aria-label="Member search" [(ngModel)]="query" />
        <span input-group-suffix>name</span>
      </baps-input-group>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Member search' });
    const group = input.closest('baps-input-group');
    const prefix = group?.querySelector('.baps-input-group__addon--prefix');
    const suffix = group?.querySelector('.baps-input-group__addon--suffix');
    const prefixFallback = prefix?.querySelector(
      '.baps-input-group__addon-fallback',
    );
    const suffixFallback = suffix?.querySelector(
      '.baps-input-group__addon-fallback',
    );

    if (
      !(prefix instanceof HTMLElement) ||
      !(suffix instanceof HTMLElement) ||
      !(prefixFallback instanceof HTMLElement) ||
      !(suffixFallback instanceof HTMLElement)
    ) {
      throw new Error('InputGroup addon structure did not render');
    }

    await expect(prefix.querySelector('[input-group-prefix]')).toBeVisible();
    await expect(suffix.querySelector('[input-group-suffix]')).toBeVisible();
    await expect(getComputedStyle(prefixFallback).display).toBe('none');
    await expect(getComputedStyle(suffixFallback).display).toBe('none');
  },
};

/** The full Min / Max row from node 17512:82912. */
export const MinMaxRow: StoryObj<BapsInputGroup> = {
  render: () => ({
    props: { min: 1, max: 3 },
    template: `
      <div style="display:flex; gap:8px; align-items:center; width:476px">
        <span style="font:500 14px Inter; color:#595656; width:120px">For</span>
        <baps-input-group prefix="min" suffix="day/s" style="flex:1">
          <input pInputText type="number" aria-label="Minimum days" [(ngModel)]="min" />
        </baps-input-group>
        <baps-input-group prefix="max" suffix="day/s" style="flex:1">
          <input pInputText type="number" aria-label="Maximum days" [(ngModel)]="max" />
        </baps-input-group>
      </div>
    `,
  }),
};

/** Both skins. */
export const Brands: StoryObj<BapsInputGroup> = {
  // Shows both brands at once — hidden unless the Comparison toolbar toggle is on.
  tags: ['ds:comparison'],
  render: () => ({
    props: { a: 15, b: 15 },
    template: `
      <div style="display:flex; flex-direction:column; gap:1rem; width:168px">
        <baps-input-group brand="sampark" prefix="min" suffix="day/s">
          <input pInputText type="number" aria-label="Sampark days" [(ngModel)]="a" />
        </baps-input-group>
        <baps-input-group brand="mybky" prefix="min" suffix="day/s">
          <input pInputText type="number" aria-label="MyBKY days" [(ngModel)]="b" />
        </baps-input-group>
      </div>
    `,
  }),
};

/** Numeric stepper inside an input group (IGIN parity), both brands. */
export const WithInputNumber: StoryObj<BapsInputGroup> = {
  render: () => ({
    props: { count: 10, locked: 60 },
    template: `
      <div style="display:flex; flex-direction:column; gap:1rem; width:220px">
        <baps-input-group brand="mybky" prefix="min" suffix="days">
          <baps-input-number brand="mybky" ariaLabel="Minimum days" [(ngModel)]="count" [showButtons]="true" buttonLayout="stacked" [min]="1" [max]="100" />
        </baps-input-group>
        <baps-input-group brand="sampark" prefix="min" suffix="days">
          <baps-input-number brand="sampark" ariaLabel="Minimum days" [(ngModel)]="count" [showButtons]="true" buttonLayout="stacked" [min]="1" [max]="100" />
        </baps-input-group>
        <baps-input-group brand="sampark" prefix="max" suffix="days">
          <baps-input-number brand="sampark" ariaLabel="Maximum days" [(ngModel)]="locked" [showButtons]="false" [disabled]="true" />
        </baps-input-group>
      </div>
    `,
  }),
};

/** A bare PrimeNG p-inputgroup on a Sampark page (not baps-input-group): the
 * group draws no frame, so each input keeps its own 1px Mono/borders frame and
 * white fill, as on SPM dev (spm AT-093: Day/s, Min/Max). */
export const SamparkBarePInputGroup: StoryObj<BapsInputGroup> = {
  decorators: [moduleMetadata({ imports: [InputGroup, InputGroupAddon] })],
  render: () => ({
    props: { days: 1 },
    template: `
      <div class="baps-ds-sampark" style="width:166px">
        <p-inputgroup>
          <input pInputText type="number" aria-label="Days" [(ngModel)]="days" />
          <p-inputgroup-addon>Day/s</p-inputgroup-addon>
        </p-inputgroup>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByLabelText('Days');
    const s = getComputedStyle(input);
    await expect(s.borderTopWidth).toBe('1px');
    await expect(s.borderTopStyle).toBe('solid');
  },
};

/**
 * Untitled UI Input field Type=Leading dropdown (1091:63749): a country code
 * before a phone number. The select sits in the input-group-leading-control
 * slot, inside the ring with no divider or tint, and has its own accessible
 * name. Follows the brand toolbar.
 */
export const LeadingDropdown: StoryObj<BapsInputGroup> = {
  decorators: [moduleMetadata({ imports: [BapsSelect] })],
  render: () => ({
    props: {
      code: '+91',
      codes: [
        { label: 'IN', value: '+91' },
        { label: 'US', value: '+1' },
        { label: 'UK', value: '+44' },
      ],
      phone: '',
    },
    template: `
      <div style="display:flex; flex-direction:column; gap:6px; width:320px">
        <label for="seva-phone">Phone number for seva updates</label>
        <baps-input-group>
          <baps-select input-group-leading-control [options]="codes" optionLabel="label" optionValue="value"
            [(ngModel)]="code" ariaLabel="Country code" appendTo="body"></baps-select>
          <input pInputText id="seva-phone" type="tel" autocomplete="tel-national" placeholder="98765 43210" [(ngModel)]="phone" />
        </baps-input-group>
      </div>
    `,
  }),
};

/**
 * AT-080 control addons, as SPM dev's Template form: Set Reminder / Frequency
 * is [number | unit select] in a 166px column, At is [time | AM/PM button].
 * The control sits in the input-group-control slot: one ring, a hairline on
 * its inner edge, the addon tint and a 13px/500 label.
 */
export const SamparkControlAddons: StoryObj<BapsInputGroup> = {
  decorators: [moduleMetadata({ imports: [BapsSelect, BapsDatepicker] })],
  render: () => ({
    props: {
      every: 0,
      unit: 'd',
      units: [
        { id: 'd', name: 'Day/s' },
        { id: 'w', name: 'Week/s' },
        { id: 'm', name: 'Month/s' },
      ],
      time: null,
      period: 'AM',
    },
    template: `
      <div class="baps-ds-sampark" style="display: grid; gap: 16px; width: 166px">
        <baps-input-group brand="sampark">
          <baps-input-number ariaLabel="Repeat every" [(ngModel)]="every" [showButtons]="false" [min]="0" brand="sampark"></baps-input-number>
          <baps-select input-group-control brand="sampark" ariaLabel="Unit" [options]="units" optionLabel="name" optionValue="id" [(ngModel)]="unit" appendTo="body"></baps-select>
        </baps-input-group>
        <baps-input-group class="w-auto" brand="sampark">
          <baps-datepicker brand="sampark" ariaLabel="Time" [(ngModel)]="time" [timeOnly]="true" hourFormat="12" placeholder="Select time" appendTo="body"></baps-datepicker>
          <button input-group-control type="button" (click)="period = period === 'AM' ? 'PM' : 'AM'">{{ period }}</button>
        </baps-input-group>
      </div>
    `,
  }),
};

/* ---------------------------------------------------------------------------
 * Untitled UI input field parity (Figma zXcpCj6tGToI8RVYKsSZll, Inputs 85:1269).
 * Geometry follows Untitled; colours stay on BAPS tokens. Each story binds the
 * brand the toolbar picks, so one brand renders per docs view.
 * ------------------------------------------------------------------------- */

const FIELD = 'display:flex; flex-direction:column; gap:var(--space-1-5); width:20rem';

/** Leading text (Untitled Type=Leading text): a fixed "https://" before the field. */
export const LeadingText: StoryObj<BapsInputGroup> = {
  render: (args) => ({
    props: { brand: args.brand, site: '', field: FIELD },
    template: `
      <div [style]="field">
        <label for="mandir-site">Mandir website</label>
        <baps-input-group prefix="https://" [brand]="brand">
          <input pInputText id="mandir-site" type="text" inputmode="url" placeholder="www.baps.org" [(ngModel)]="site" />
        </baps-input-group>
      </div>
    `,
  }),
};

/** Trailing dropdown (Untitled Type=Trailing dropdown): a currency select after the amount, inside the ring. */
export const TrailingDropdown: StoryObj<BapsInputGroup> = {
  decorators: [moduleMetadata({ imports: [BapsSelect] })],
  render: (args) => ({
    props: {
      brand: args.brand,
      field: FIELD,
      amount: '',
      currency: 'INR',
      currencies: [
        { label: 'INR', value: 'INR' },
        { label: 'USD', value: 'USD' },
        { label: 'GBP', value: 'GBP' },
      ],
    },
    template: `
      <div [style]="field">
        <label for="seva-amount">Annadan seva amount</label>
        <baps-input-group [brand]="brand">
          <input pInputText id="seva-amount" type="text" inputmode="decimal" placeholder="2,100.00" [(ngModel)]="amount" />
          <baps-select input-group-trailing-control [brand]="brand" [options]="currencies" optionLabel="label" optionValue="value"
            [(ngModel)]="currency" ariaLabel="Currency" appendTo="body"></baps-select>
        </baps-input-group>
      </div>
    `,
  }),
};

/**
 * Trailing button (Untitled Type=Trailing button): a Copy button as its own
 * segment after a read-only link, in the input-group-control slot.
 */
export const TrailingButton: StoryObj<BapsInputGroup> = {
  decorators: [moduleMetadata({ imports: [BapsIcon] })],
  render: (args) => ({
    props: {
      brand: args.brand,
      field: FIELD,
      link: 'baps.org/sabha/yuva-2027',
      copied: false,
      copy(this: { link: string; copied: boolean }) {
        void navigator.clipboard?.writeText(this.link);
        this.copied = true;
      },
    },
    template: `
      <div [style]="field">
        <label for="sabha-link">Yuva sabha link</label>
        <baps-input-group [brand]="brand">
          <input pInputText id="sabha-link" type="text" readonly [(ngModel)]="link" />
          <button input-group-control type="button" (click)="copy()">
            <baps-icon name="copy" size="sm" aria-hidden="true" />{{ copied ? 'Copied' : 'Copy' }}
          </button>
        </baps-input-group>
      </div>
    `,
  }),
};

/**
 * Shortcut (Untitled "⌘K" hint): a kbd in the input-group-trailing-control
 * slot, with a leading search glyph in input-group-leading-control. The kbd
 * is read as text; wire the key itself in the app.
 */
export const Shortcut: StoryObj<BapsInputGroup> = {
  decorators: [moduleMetadata({ imports: [BapsIcon] })],
  render: (args) => ({
    props: { brand: args.brand, field: FIELD, query: '' },
    template: `
      <div [style]="field">
        <baps-input-group [brand]="brand">
          <baps-icon input-group-leading-control name="search" size="md" aria-hidden="true" />
          <input pInputText type="search" aria-label="Search sevas" placeholder="Search sevas" [(ngModel)]="query" />
          <kbd input-group-trailing-control class="baps-input-group__shortcut">⌘K</kbd>
        </baps-input-group>
      </div>
    `,
  }),
};

/**
 * Payment input (Untitled Type=Payment input): a card glyph before the card
 * number. Card-brand logos are not shipped; this is the BAPS card-send icon.
 */
export const PaymentInput: StoryObj<BapsInputGroup> = {
  decorators: [moduleMetadata({ imports: [BapsIcon] })],
  render: (args) => ({
    props: { brand: args.brand, field: FIELD, card: '' },
    template: `
      <div [style]="field">
        <label for="card-number">Card number</label>
        <baps-input-group [brand]="brand">
          <baps-icon input-group-leading-control name="card-send" size="md" aria-hidden="true" />
          <input pInputText id="card-number" type="text" inputmode="numeric" autocomplete="cc-number"
            placeholder="1234 1234 1234 1234" [(ngModel)]="card" />
        </baps-input-group>
      </div>
    `,
  }),
};

/**
 * Date input: a native date field in the group, so the browser supplies the
 * picker, the keyboard entry and the locale's day order.
 */
export const DateInput: StoryObj<BapsInputGroup> = {
  render: (args) => ({
    props: { brand: args.brand, field: FIELD, date: '' },
    template: `
      <div [style]="field">
        <label for="shibir-date">Shibir date</label>
        <baps-input-group [brand]="brand">
          <input pInputText id="shibir-date" type="date" [(ngModel)]="date" />
        </baps-input-group>
      </div>
    `,
  }),
};

/**
 * Tag input (Untitled Type=Tags, tags outside the field): Enter adds what was
 * typed as a removable tag in a row under the field.
 */
export const TagInput: StoryObj<BapsInputGroup> = {
  decorators: [moduleMetadata({ imports: [BapsTag, BapsTagGroup] })],
  render: (args) => ({
    props: {
      brand: args.brand,
      field: FIELD,
      draft: '',
      skills: ['Kitchen', 'Parking'],
      add(this: { draft: string; skills: string[] }, event: Event) {
        event.preventDefault();
        const skill = this.draft.trim();
        if (skill && !this.skills.includes(skill)) this.skills = [...this.skills, skill];
        this.draft = '';
      },
      remove(this: { skills: string[] }, skill: string) {
        this.skills = this.skills.filter((s) => s !== skill);
      },
    },
    template: `
      <div [style]="field">
        <label for="seva-skills">Seva skills</label>
        <baps-input-group [brand]="brand">
          <input pInputText id="seva-skills" type="text" placeholder="Type a skill, then press Enter"
            aria-describedby="seva-skills-hint" [(ngModel)]="draft" (keydown.enter)="add($event)" />
        </baps-input-group>
        <small id="seva-skills-hint" class="input-hint">Press Enter to add a skill.</small>
        <baps-tag-group ariaLabel="Seva skills" [removable]="true" [brand]="brand" (tagRemove)="remove($event)">
          @for (skill of skills; track skill) {
            <baps-tag [value]="skill" />
          }
        </baps-tag-group>
      </div>
    `,
  }),
};

/**
 * Invalid (Untitled Destructive): p-invalid on the field turns the ring to the
 * error colour, and an alert-circle in the trailing slot repeats it. The text
 * under the field says what is wrong.
 */
export const Invalid: StoryObj<BapsInputGroup> = {
  decorators: [moduleMetadata({ imports: [BapsIcon] })],
  render: (args) => ({
    props: { brand: args.brand, field: FIELD, email: 'harikrishna@baps' },
    template: `
      <div [style]="field">
        <label for="karyakar-email">Email</label>
        <baps-input-group [brand]="brand">
          <input pInputText id="karyakar-email" type="email" class="p-invalid" aria-invalid="true"
            aria-describedby="karyakar-email-error" [(ngModel)]="email" />
          <baps-icon input-group-trailing-control class="baps-input-group__error-icon" name="alert-circle" size="md" aria-hidden="true" />
        </baps-input-group>
        <small id="karyakar-email-error" class="input-hint p-error">Enter an email address like name@baps.org.</small>
      </div>
    `,
  }),
};
