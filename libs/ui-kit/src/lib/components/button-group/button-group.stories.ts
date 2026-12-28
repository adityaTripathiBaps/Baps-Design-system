import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { BapsButton } from '../button/button.component';
import { BapsButtonGroup } from './button-group.component';

type GroupArgs = {
  severity: BapsButton['severity'];
  outlined: boolean;
  size: BapsButton['size'];
};

const meta: Meta<GroupArgs> = {
  title: 'Components/Atoms/ButtonGroup',
  id: 'components-button-group',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsButtonGroup,
  decorators: [moduleMetadata({ imports: [BapsButtonGroup, BapsButton] })],
};
export default meta;
type Story = StoryObj<GroupArgs>;

/** The group has no inputs of its own; the controls set every button alike. */
export const Playground: Story = {
  args: { severity: 'primary', outlined: false, size: undefined },
  argTypes: {
    severity: {
      description: 'Passed to every baps-button in the bar.',
      table: { category: 'Applied to each baps-button (the group has no inputs)', type: { summary: 'BapsButton severity' } },
      control: 'select',
      options: [
        'primary',
        'secondary',
        'success',
        'info',
        'warn',
        'help',
        'danger',
        'contrast',
      ],
    },
    size: {
      description: 'Passed to every baps-button in the bar.',
      table: { category: 'Applied to each baps-button (the group has no inputs)', type: { summary: "'small' | 'large'" }, defaultValue: { summary: 'default' } },
      control: 'select',
      options: ['default', 'small', 'large'],
      mapping: { default: undefined },
    },
    outlined: {
      description: 'Passed to every baps-button in the bar.',
      table: { category: 'Applied to each baps-button (the group has no inputs)', type: { summary: 'boolean' } },
      control: 'boolean',
    },
  },
  render: (args) => ({
    props: args,
    template: `<baps-button-group>
        <baps-button label="Save" icon="check" [severity]="severity" [outlined]="outlined" [size]="size" />
        <baps-button label="Delete" icon="trash" [severity]="severity" [outlined]="outlined" [size]="size" />
        <baps-button label="Cancel" icon="x" [severity]="severity" [outlined]="outlined" [size]="size" />
      </baps-button-group>`,
  }),
};

/**
 * The bulk-action bar above a registrations table: three decisions on the
 * same selection, joined so they read as one set.
 */
export const Example: Story = {
  render: () => ({
    template: `<div style="display:flex; gap: 12px; align-items: center; flex-wrap: wrap;">
        <span>3 registrations selected</span>
        <baps-button-group>
          <baps-button label="Approve" severity="secondary" [outlined]="true" />
          <baps-button label="Waitlist" severity="secondary" [outlined]="true" />
          <baps-button label="Decline" severity="secondary" [outlined]="true" />
        </baps-button-group>
      </div>`,
  }),
};

/** PrimeNG "Button Group": Save, Delete, Cancel joined in one bar. */
export const Basic: Story = {
  render: () => ({
    template: `<baps-button-group>
        <baps-button label="Save" icon="check" />
        <baps-button label="Delete" icon="trash" />
        <baps-button label="Cancel" icon="x" />
      </baps-button-group>`,
  }),
};

/** Outlined buttons, where the shared inner border shows. */
export const Outlined: Story = {
  render: () => ({
    template: `<baps-button-group>
        <baps-button label="Save" icon="check" outlined />
        <baps-button label="Delete" icon="trash" outlined />
        <baps-button label="Cancel" icon="x" outlined />
      </baps-button-group>`,
  }),
};

/**
 * Untitled UI "Current=True": a calendar view switch where Week is the
 * current view. [pressed] renders aria-pressed on every button, so the
 * selected segment is announced, not only shaded.
 */
export const Current: Story = {
  render: () => ({
    template: `<baps-button-group ariaLabel="Calendar view">
        <baps-button label="Day" severity="secondary" [outlined]="true" [pressed]="false" />
        <baps-button label="Week" severity="secondary" [outlined]="true" [pressed]="true" />
        <baps-button label="Month" severity="secondary" [outlined]="true" [pressed]="false" />
      </baps-button-group>`,
  }),
};

/** Untitled "Icon=Leading" and "Icon=Only": icons per item. Icon-only items need ariaLabel. */
export const Icons: Story = {
  render: () => ({
    template: `<div style="display:flex; flex-direction:column; gap:1rem; align-items:flex-start">
        <baps-button-group ariaLabel="Layout">
          <baps-button label="List" icon="list-2" severity="secondary" [outlined]="true" [pressed]="true" />
          <baps-button label="Grid" icon="widget" severity="secondary" [outlined]="true" [pressed]="false" />
          <baps-button label="Map" icon="map" severity="secondary" [outlined]="true" [pressed]="false" />
        </baps-button-group>
        <baps-button-group ariaLabel="Text alignment">
          <baps-button icon="text-align-left" ariaLabel="Align left" severity="secondary" [outlined]="true" [pressed]="true" />
          <baps-button icon="text-align-center" ariaLabel="Align centre" severity="secondary" [outlined]="true" [pressed]="false" />
          <baps-button icon="text-align-right" ariaLabel="Align right" severity="secondary" [outlined]="true" [pressed]="false" />
        </baps-button-group>
      </div>`,
  }),
};

/**
 * Untitled "Icon=Dot" (1046:10661): a status dot before each label. The dot is
 * baps-button's own [dot]; it greys out with a disabled item.
 */
export const Dots: Story = {
  render: () => ({
    template: `<baps-button-group ariaLabel="Seva status">
        <baps-button label="Open" severity="secondary" [outlined]="true" [dot]="true" [pressed]="true" />
        <baps-button label="Filling up" severity="secondary" [outlined]="true" [dot]="true" [pressed]="false" />
        <baps-button label="Closed" severity="secondary" [outlined]="true" [dot]="true" [pressed]="false" />
      </baps-button-group>`,
  }),
};

/**
 * Untitled "State=Disabled" (1046:9580): the whole group disabled (every item
 * takes [disabled]), then one unavailable item in a live group.
 */
export const Disabled: Story = {
  render: () => ({
    template: `<div style="display:flex; flex-direction:column; gap:1rem; align-items:flex-start">
        <baps-button-group ariaLabel="Calendar view">
          <baps-button label="Day" severity="secondary" [outlined]="true" [pressed]="false" [disabled]="true" />
          <baps-button label="Week" severity="secondary" [outlined]="true" [pressed]="true" [disabled]="true" />
          <baps-button label="Month" severity="secondary" [outlined]="true" [pressed]="false" [disabled]="true" />
        </baps-button-group>
        <baps-button-group ariaLabel="Calendar view">
          <baps-button label="Day" severity="secondary" [outlined]="true" [pressed]="false" />
          <baps-button label="Week" severity="secondary" [outlined]="true" [pressed]="true" />
          <baps-button label="Month" severity="secondary" [outlined]="true" [pressed]="false" [disabled]="true" />
        </baps-button-group>
      </div>`,
  }),
};

/**
 * Single selection: one segment pressed at a time, the app moves the state on
 * click. Each item is a toggle button (aria-pressed), the same pattern
 * baps-segmented uses.
 */
export const SingleSelection: Story = {
  render: () => ({
    props: { view: 'week' },
    template: `<baps-button-group ariaLabel="Calendar view">
        <baps-button label="Day" severity="secondary" [outlined]="true" [pressed]="view === 'day'" (click)="view = 'day'" />
        <baps-button label="Week" severity="secondary" [outlined]="true" [pressed]="view === 'week'" (click)="view = 'week'" />
        <baps-button label="Month" severity="secondary" [outlined]="true" [pressed]="view === 'month'" (click)="view = 'month'" />
      </baps-button-group>`,
  }),
};

/**
 * Multiple selection: independent toggles in one bar, any number pressed.
 * Text formatting for a sabha announcement.
 */
export const MultipleSelection: Story = {
  render: () => ({
    props: { bold: true, italic: false, underline: false },
    template: `<baps-button-group ariaLabel="Text formatting">
        <baps-button icon="bold" ariaLabel="Bold" severity="secondary" [outlined]="true" [pressed]="bold" (click)="bold = !bold" />
        <baps-button icon="italic" ariaLabel="Italic" severity="secondary" [outlined]="true" [pressed]="italic" (click)="italic = !italic" />
        <baps-button icon="underline" ariaLabel="Underline" severity="secondary" [outlined]="true" [pressed]="underline" (click)="underline = !underline" />
      </baps-button-group>`,
  }),
};

/** MyBKY skin: the group with primary buttons, then secondary outlined. */
export const MyBKYSkin: Story = {
  name: 'MyBKY skin',
  tags: ['!ds:sampark'],
  render: () => ({
    template: `<div style="display:flex; flex-direction:column; gap:1rem; align-items:flex-start">
        <baps-button-group>
          <baps-button brand="mybky" label="Save" icon="check" />
          <baps-button brand="mybky" label="Delete" icon="trash" />
          <baps-button brand="mybky" label="Cancel" icon="x" />
        </baps-button-group>
        <baps-button-group>
          <baps-button brand="mybky" label="Save" severity="secondary" outlined />
          <baps-button brand="mybky" label="Delete" severity="secondary" outlined />
          <baps-button brand="mybky" label="Cancel" severity="secondary" outlined />
        </baps-button-group>
      </div>`,
  }),
};

/** Sampark skin: the same bars with brand="sampark" on each button. */
export const SamparkSkin: Story = {
  name: 'Sampark skin',
  tags: ['!ds:mybky'],
  render: () => ({
    template: `<div style="display:flex; flex-direction:column; gap:1rem; align-items:flex-start">
        <baps-button-group>
          <baps-button brand="sampark" label="Save" icon="check" />
          <baps-button brand="sampark" label="Delete" icon="trash" />
          <baps-button brand="sampark" label="Cancel" icon="x" />
        </baps-button-group>
        <baps-button-group>
          <baps-button brand="sampark" label="Save" severity="secondary" outlined />
          <baps-button brand="sampark" label="Delete" severity="secondary" outlined />
          <baps-button brand="sampark" label="Cancel" severity="secondary" outlined />
        </baps-button-group>
      </div>`,
  }),
};
