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
    size: { control: 'select', options: [undefined, 'small', 'large'] },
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
        <baps-button label="Day" outlined />
        <baps-button label="Week" outlined />
        <baps-button label="Month" outlined />
      </baps-button-group>`,
  }),
};
