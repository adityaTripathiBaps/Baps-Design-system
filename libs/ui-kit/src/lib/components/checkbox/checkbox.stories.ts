import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { FormsModule } from '@angular/forms';
import { expect, userEvent, within } from '@storybook/test';
import { BapsCheckbox } from './checkbox.component';

/**
 * Checkbox — Sampark node 13197:89044, MyBKY node 22465:108841. Each frame is
 * named "Checkbox" but carries both types; the Radio Button rows are
 * implemented separately as `baps-radio`.
 *
 * These stories carry no `brand` input, so they follow the toolbar's Design
 * System switch — flip it to see either brand. Only the last story pins
 * Sampark, for the reasons noted there.
 *
 * Value is bound with `ngModel`, not `[value]`. `BapsCheckbox` is a
 * ControlValueAccessor: `value` is its internal CVA field, not an `@Input`,
 * so `[value]="…"` throws NG0303 at runtime ("Can't bind to 'value' since it
 * isn't a known property"). The story previously did exactly that and still
 * *looked* right, because Storybook assigns args onto the component instance
 * separately from the template binding — the error was logged and ignored.
 */
const meta: Meta<BapsCheckbox> = {
  title: 'Components/Atoms/Checkbox',
  // Pinned so the categorised title above does not move the docs URL:
  // without it the id would follow the title to components-form-checkbox.
  id: 'components-checkbox',
  // Design-system availability — drives the sidebar filter in .storybook/manager.tsx.
  tags: ['ds:mybky', 'ds:sampark'],
  // Defaults copied from the component's own inputs, so every boolean and
  // numeric control renders live rather than as a "Set …" placeholder.
  args: {
    binary: true,
    disabled: false,
    indeterminate: false,
    readonly: false,
  },
  // Curated controls. Compodoc already infers every input's TYPE and doc
  // comment, so this block exists only to give the union-typed and boolean
  // inputs a control a reader can actually drive — a select with the real
  // option list instead of a free-text box that accepts nonsense.
  argTypes: {
    variant: { control: 'inline-radio', options: [undefined, 'outlined', 'filled'] },
    size: { control: 'inline-radio', options: [undefined, 'small', 'large'] },
    shape: { control: 'inline-radio', options: ['square', 'circle'] },
    brand: { control: 'inline-radio', options: [undefined, 'mybky', 'sampark'] },
    binary: { control: 'boolean' },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    indeterminate: { control: 'boolean' },
    label: { control: 'text' },
    hint: { control: 'text' },
  },
  parameters: {
    // Design tab — the Figma frame this component implements, node 13197:89044.
    // Harvested from checkbox.stories.ts, where it was already recorded as a comment.
    design: { type: 'figma', url: 'https://www.figma.com/design/xc0L2xnREMgjyb5XcKyLIz/?node-id=13197-89044' },
  },
  component: BapsCheckbox,
  decorators: [moduleMetadata({ imports: [FormsModule] })],
  render: (args) => ({
    props: { ...args, model: true },
    template: `
      <baps-checkbox
        [label]="label"
        [hint]="hint"
        [binary]="binary"
        [brand]="brand"
        [disabled]="disabled"
        [readonly]="readonly"
        [indeterminate]="indeterminate"
        [size]="size"
        [shape]="shape"
        [variant]="variant"
        [(ngModel)]="model">
      </baps-checkbox>
    `,
  }),
};

export default meta;

export const Default: StoryObj<BapsCheckbox> = {
  args: {
    label: 'I accept the terms and conditions',
    binary: true,
  },
};

/**
 * The availability step of a volunteer sign-up form: tick every day you can
 * help. One question, several independent answers.
 */
export const Example: StoryObj<BapsCheckbox> = {
  render: () => ({
    props: { fri: false, sat: true, sun: true },
    template: `
      <fieldset style="border:0; padding:0; margin:0; display:flex; flex-direction:column; gap:0.75rem; align-items:flex-start">
        <legend style="padding:0; margin-bottom:0.75rem">Which days can you help?</legend>
        <baps-checkbox label="Friday, 6:00 PM to 9:00 PM" [(ngModel)]="fri"></baps-checkbox>
        <baps-checkbox label="Saturday, all day" [(ngModel)]="sat"></baps-checkbox>
        <baps-checkbox label="Sunday, all day" [(ngModel)]="sun"></baps-checkbox>
      </fieldset>
    `,
  }),
};

/**
 * A bare box with no visible label, as in a table's row-select column. It
 * still needs a name: `ariaLabel` gives it one, and is ignored once a
 * `label` is set.
 */
export const Base: StoryObj<BapsCheckbox> = {
  render: () => ({
    props: { on: false },
    template: `<baps-checkbox ariaLabel="Select row" [(ngModel)]="on"></baps-checkbox>`,
  }),
};

/**
 * Label with a hint underneath. The hint is the input's aria-describedby,
 * so a screen reader reads "Remember me, checkbox" and then the hint.
 */
export const WithHint: StoryObj<BapsCheckbox> = {
  name: 'With label and hint',
  render: () => ({
    props: { a: true, b: false },
    template: `
      <div style="display:flex; flex-direction:column; gap:1rem; align-items:flex-start">
        <baps-checkbox label="Remember me" hint="Save my login details for next time." [(ngModel)]="a"></baps-checkbox>
        <baps-checkbox size="large" label="Email me event updates" hint="One email a week, unsubscribe any time." [(ngModel)]="b"></baps-checkbox>
        <baps-checkbox label="Share my seva hours" hint="Only your mandal coordinator can see them." [disabled]="true" [(ngModel)]="b"></baps-checkbox>
      </div>
    `,
  }),
};

/**
 * Untitled UI "Check circle" (_Checkbox base, Type=Check circle): a round box
 * that fills with the brand accent and shows a white tick when checked. Both
 * sizes and the disabled pair. Hover and focus keep the BAPS 2px ring.
 */
export const CheckCircle: StoryObj<BapsCheckbox> = {
  name: 'Check circle',
  render: () => ({
    props: { off: false, on: true, lgOff: false, lgOn: true, dOff: false, dOn: true },
    template: `
      <div style="display:grid; grid-template-columns:repeat(2, auto); gap:1rem 2rem; align-items:center">
        <baps-checkbox shape="circle" label="Morning seva" [(ngModel)]="off"></baps-checkbox>
        <baps-checkbox shape="circle" label="Evening seva" [(ngModel)]="on"></baps-checkbox>
        <baps-checkbox shape="circle" size="large" label="Mandal sabha" [(ngModel)]="lgOff"></baps-checkbox>
        <baps-checkbox shape="circle" size="large" label="Diwali assembly" [(ngModel)]="lgOn"></baps-checkbox>
        <baps-checkbox shape="circle" label="Kitchen seva (full)" [disabled]="true" [(ngModel)]="dOff"></baps-checkbox>
        <baps-checkbox shape="circle" label="Registration desk" [disabled]="true" [(ngModel)]="dOn"></baps-checkbox>
      </div>
    `,
  }),
};

/**
 * The two Figma size steps. S (16px box / 14px label) is the default; L
 * ("L (24) (Mob)" in Figma) is the mobile step. Note the box it draws is 22px, not 24 — the 24 is the nominal step name.
 */
export const Sizes: StoryObj<BapsCheckbox> = {
  render: () => ({
    props: { a: true, b: true },
    template: `
      <div style="display:flex; flex-direction:column; gap:1rem; align-items:flex-start">
        <baps-checkbox label="Small (16px)" [(ngModel)]="a"></baps-checkbox>
        <baps-checkbox size="large" label="Large (22px box, mobile)" [(ngModel)]="b"></baps-checkbox>
      </div>
    `,
  }),
};

/**
 * Every Status row from the Figma matrix: Default, Checked, Intermediate and
 * both Disabled states. Hover is pointer-driven and cannot be shown statically.
 */
export const States: StoryObj<BapsCheckbox> = {
  render: () => ({
    props: { off: false, on: true, ind: false, dOff: false, dOn: true },
    template: `
      <div style="display:flex; flex-direction:column; gap:1rem; align-items:flex-start">
        <baps-checkbox label="Default" [(ngModel)]="off"></baps-checkbox>
        <baps-checkbox label="Checked" [(ngModel)]="on"></baps-checkbox>
        <baps-checkbox label="Intermediate" [indeterminate]="true" [(ngModel)]="ind"></baps-checkbox>
        <baps-checkbox label="Disabled" [disabled]="true" [(ngModel)]="dOff"></baps-checkbox>
        <baps-checkbox label="Disabled checked" [disabled]="true" [(ngModel)]="dOn"></baps-checkbox>
      </div>
    `,
  }),
};

/**
 * The same matrix with `brand="sampark"` PINNED, so it renders Sampark even
 * while the toolbar sits on MyBKY.
 *
 * Every story above deliberately carries no `brand`, so they follow the
 * toolbar's Design System switch. That is the normal case and it is what
 * consumers get. This one exists for the two things the toolbar cannot give:
 *
 * - the per-instance override the component documents — a Sampark control
 *   dropped onto a MyBKY page, which is what the `dt` getter is for;
 * - Sampark coverage in visual regression, which snapshots with the default
 *   (MyBKY) globals and would otherwise never photograph this brand.
 *
 * Note the one genuine divergence, visible in the "Disabled checked" row:
 * Sampark fills that box solid Mono/40 with a white tick, where MyBKY keeps
 * the pale Mono/20 ground and greys the tick. Flip the toolbar to compare.
 *
 * The reverse pin is not possible, and that asymmetry is real rather than an
 * oversight: `brand="sampark"` works because it swaps in Sampark tokens via
 * `dt`, but there is no MyBKY `dt` — MyBKY IS the global preset — so
 * `brand="mybky"` cannot hold MyBKY against a Sampark toolbar.
 */
export const Sampark: StoryObj<BapsCheckbox> = {
  // Pinned to one brand — hidden from the other brand's sidebar.
  tags: ['!ds:mybky'],
  render: () => ({
    props: { off: false, on: true, ind: false, dOff: false, dOn: true },
    template: `
      <div style="display:flex; flex-direction:column; gap:1rem; align-items:flex-start">
        <baps-checkbox brand="sampark" label="Default" [(ngModel)]="off"></baps-checkbox>
        <baps-checkbox brand="sampark" label="Checked" [(ngModel)]="on"></baps-checkbox>
        <baps-checkbox brand="sampark" label="Intermediate" [indeterminate]="true" [(ngModel)]="ind"></baps-checkbox>
        <baps-checkbox brand="sampark" label="Disabled" [disabled]="true" [(ngModel)]="dOff"></baps-checkbox>
        <baps-checkbox brand="sampark" label="Disabled checked" [disabled]="true" [(ngModel)]="dOn"></baps-checkbox>
        <baps-checkbox brand="sampark" size="large" label="Large (22px box, mobile)" [(ngModel)]="on"></baps-checkbox>
      </div>
    `,
  }),
};

/* ── Interactions ─────────────────────────────────────────────────────────
   Replayed in the Interactions panel. These assert behaviour a screenshot
   cannot see: that the label is wired to the control, that the CVA writes
   back, and that a disabled box is genuinely inert. */

/**
 * Clicking the LABEL toggles the box.
 *
 * That is the assertion worth having: PrimeNG renders a hidden native input
 * plus a styled box, and the label only reaches it through `for`/`id` wiring.
 * A regression there leaves a checkbox that looks perfect and cannot be
 * clicked anywhere except a 16px square.
 */
export const ClickInteraction: StoryObj<BapsCheckbox> = {
  name: 'Interaction — click and label',
  args: { label: 'I accept the terms and conditions', binary: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const box = canvas.getByRole('checkbox');

    // The story's model starts true, so the first click clears it.
    await expect(box).toBeChecked();
    await userEvent.click(canvas.getByText('I accept the terms and conditions'));
    await expect(box).not.toBeChecked();

    await userEvent.click(canvas.getByText('I accept the terms and conditions'));
    await expect(box).toBeChecked();

    // The tick must be SEEN, not merely true.
    //
    // This is asserted here rather than in the spec because the rule that
    // reveals it lives in global SCSS, which a jsdom unit test never loads —
    // a spec assertion would pass against the broken stylesheet and prove
    // nothing. A play function runs in a real browser with the real CSS.
    //
    // The bug it pins: the reveal used to match `.p-checkbox-icon-check`, a
    // name PrimeNG 21 does not emit, so a checked box kept `display: none` at
    // 0×0 and looked exactly like an unchecked one.
    const icon = canvasElement.querySelector('.p-checkbox-icon');
    if (!(icon instanceof Element)) {
      throw new Error('a checked baps-checkbox should render .p-checkbox-icon');
    }
    await expect(icon).toBeVisible();
    const { width, height } = icon.getBoundingClientRect();
    await expect(width).toBeGreaterThan(0);
    await expect(height).toBeGreaterThan(0);
  },
};

/** Keyboard: Tab focuses, Space toggles. */
export const KeyboardInteraction: StoryObj<BapsCheckbox> = {
  name: 'Interaction — keyboard',
  args: { label: 'Notify me', binary: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const box = canvas.getByRole('checkbox');

    await userEvent.tab();
    await expect(box).toHaveFocus();

    const before = (box as HTMLInputElement).checked;
    await userEvent.keyboard('{ }');
    await expect(box).toHaveProperty('checked', !before);
  },
};

/**
 * A disabled checkbox is inert — and this asserts the MECHANISM.
 *
 * Both the input and its label carry pointer-events: none, which is what
 * actually stops a user; measured in a real browser, a click on either times
 * out as unclickable. An earlier version of this story used fireEvent to
 * dispatch a click anyway and "found a bug": PrimeNG's own handleChange guards
 * on `readonly` but not on `disabled`, so a forced event does flip the model.
 * That path is unreachable for a user, so the fix was the test, not the
 * component — assert what blocks the click rather than forcing past it.
 */
export const DisabledInteraction: StoryObj<BapsCheckbox> = {
  name: 'Interaction — disabled is inert',
  render: () => ({
    props: { model: false },
    template: `
      <baps-checkbox
        label="Disabled"
        [binary]="true"
        [disabled]="true"
        [(ngModel)]="model"
      ></baps-checkbox>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const box = canvas.getByRole('checkbox');

    await expect(box).toBeDisabled();
    await expect(box).not.toBeChecked();
    await expect(box).toHaveStyle({ pointerEvents: 'none' });
    await expect(canvas.getByText('Disabled')).toHaveStyle({ pointerEvents: 'none' });
  },
};

/**
 * SPM dev Template form: checkboxes inside a form section carry the muted
 * label (Mono/80, 500), checked or not; a disabled filter option keeps the
 * primary label.
 */
export const SamparkLabelTones: StoryObj<BapsCheckbox> = {
  render: () => ({
    props: { a: false, b: true, c: true },
    template: `
      <div class="baps-ds-sampark" style="display: grid; gap: 12px">
        <baps-checkbox brand="sampark" labelTone="muted" label="Start date" [(ngModel)]="a"></baps-checkbox>
        <baps-checkbox brand="sampark" labelTone="muted" label="Female" [(ngModel)]="b"></baps-checkbox>
        <baps-checkbox brand="sampark" label="Family (locked filter option)" [(ngModel)]="c" [disabled]="true"></baps-checkbox>
      </div>
    `,
  }),
};
