import type { Meta, StoryObj } from '@storybook/angular';
import { componentWrapperDecorator, moduleMetadata } from '@storybook/angular';
import type { MegaMenuItem } from 'primeng/api';
import { SharedModule } from 'primeng/api';
import { BapsAvatar } from '../avatar/avatar.component';
import { BapsMegaMenu } from './mega-menu.component';

/** PrimeNG demo model, trimmed: Furniture (two columns) and Sports (two columns). */
const items: MegaMenuItem[] = [
  {
    label: 'Furniture',
    icon: 'pi pi-box',
    items: [
      [
        {
          label: 'Living room',
          items: [
            { label: 'Accessories' },
            { label: 'Armchair' },
            { label: 'Coffee table' },
          ],
        },
        {
          label: 'Kitchen',
          items: [
            { label: 'Bar stool' },
            { label: 'Chair' },
            { label: 'Table' },
          ],
        },
      ],
      [
        {
          label: 'Bedroom',
          items: [
            { label: 'Bed' },
            { label: 'Chaise lounge' },
            { label: 'Cupboard' },
          ],
        },
        { label: 'Office', items: [{ label: 'Bookcase' }, { label: 'Desk' }] },
      ],
    ],
  },
  {
    label: 'Sports',
    icon: 'pi pi-mobile',
    items: [
      [
        {
          label: 'Football',
          items: [{ label: 'Kits' }, { label: 'Shoes' }, { label: 'Shorts' }],
        },
      ],
      [
        {
          label: 'Running',
          items: [
            { label: 'Accessories' },
            { label: 'Shoes' },
            { label: 'T-Shirts' },
          ],
        },
      ],
    ],
  },
];

const meta: Meta<BapsMegaMenu> = {
  title: 'Components/Organisms/MegaMenu',
  id: 'components-mega-menu',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsMegaMenu,
  decorators: [
    moduleMetadata({ imports: [BapsMegaMenu, BapsAvatar, SharedModule] }),
    // The panel is absolutely positioned under the bar, and the docs canvas
    // clips and scrolls whatever overflows it: an open Furniture panel (389px,
    // measured 2026-12-18) showed one row. Padding reserves its room.
    componentWrapperDecorator((story) => `<div style="padding-block-end: 25rem">${story}</div>`),
  ],
};
export default meta;
type Story = StoryObj<BapsMegaMenu>;

/** Drive the inputs from the Controls panel. */
export const Playground: Story = {
  args: {
    model: items,
    orientation: 'horizontal',
    breakpoint: '960px',
    disabled: false,
    ariaLabel: 'Shop',
  },
  argTypes: {
    orientation: {
      control: 'inline-radio',
      options: ['horizontal', 'vertical'],
    },
  },
  render: (args) => ({
    props: args,
    template: `<baps-mega-menu [model]="model" [orientation]="orientation" [breakpoint]="breakpoint" [disabled]="disabled" [ariaLabel]="ariaLabel" />`,
  }),
};

/** PrimeNG "Basic": click Furniture to open its panel of columns. */
export const Basic: Story = {
  render: () => ({
    props: { items },
    template: `<baps-mega-menu [model]="items" ariaLabel="Shop" />`,
  }),
};

/** PrimeNG "Vertical": the bar is a column and panels open to the side. */
export const Vertical: Story = {
  render: () => ({
    props: { items },
    template: `<baps-mega-menu [model]="items" orientation="vertical" ariaLabel="Shop" />`,
  }),
};

/** PrimeNG "Template": a name at the start, an avatar at the end. */
export const Template: Story = {
  render: () => ({
    props: { items },
    template: `<baps-mega-menu [model]="items" ariaLabel="Shop">
        <ng-template pTemplate="start"><strong style="margin-inline:0.5rem">BAPS</strong></ng-template>
        <ng-template pTemplate="end"><baps-avatar label="A" shape="circle" size="s" /></ng-template>
      </baps-mega-menu>`,
  }),
};
