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
