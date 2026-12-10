import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import type { MenuItem } from 'primeng/api';
import { SharedModule } from 'primeng/api';
import { BapsAvatar } from '../avatar/avatar.component';
import { BapsMenubar } from './menubar.component';

/** PrimeNG demo model: Home, Features, Projects (nested), Contact. */
const items: MenuItem[] = [
  { label: 'Home', icon: 'pi pi-home' },
  { label: 'Features', icon: 'pi pi-star' },
  {
    label: 'Projects',
    icon: 'pi pi-search',
    items: [
      { label: 'Components', icon: 'pi pi-bolt' },
      { label: 'Blocks', icon: 'pi pi-server' },
      { label: 'UI Kit', icon: 'pi pi-pencil' },
      {
        label: 'Templates',
        icon: 'pi pi-palette',
        items: [
          { label: 'Apollo', icon: 'pi pi-palette' },
          { label: 'Ultima', icon: 'pi pi-palette' },
        ],
      },
    ],
  },
  { label: 'Contact', icon: 'pi pi-envelope' },
];

const meta: Meta<BapsMenubar> = {
  title: 'Components/Organisms/Menubar',
  id: 'components-menubar',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsMenubar,
  decorators: [
    moduleMetadata({ imports: [BapsMenubar, BapsAvatar, SharedModule] }),
  ],
};
export default meta;
type Story = StoryObj<BapsMenubar>;

/** Drive the inputs from the Controls panel. Narrow the canvas below `breakpoint` to see the menu button. */
export const Playground: Story = {
  args: {
    model: items,
    autoDisplay: true,
    autoHide: false,
    breakpoint: '960px',
    ariaLabel: 'Main',
  },
  render: (args) => ({
    props: args,
    template: `<baps-menubar [model]="model" [autoDisplay]="autoDisplay" [autoHide]="autoHide" [breakpoint]="breakpoint" [ariaLabel]="ariaLabel" />`,
  }),
};

/** PrimeNG "Basic": click Projects to open its submenu; Templates opens a further level. */
export const Basic: Story = {
  render: () => ({
    props: { items },
    template: `<baps-menubar [model]="items" ariaLabel="Main" />`,
  }),
};

/** PrimeNG "Template": a name at the start, an avatar at the end. */
export const Template: Story = {
  render: () => ({
    props: { items },
    template: `<baps-menubar [model]="items" ariaLabel="Main">
        <ng-template pTemplate="start"><strong style="margin-inline:0.5rem">BAPS</strong></ng-template>
        <ng-template pTemplate="end"><baps-avatar label="A" shape="circle" size="s" /></ng-template>
      </baps-menubar>`,
  }),
};
