import type { Meta, StoryObj } from '@storybook/angular';
import { expect, userEvent, waitFor, within } from '@storybook/test';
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

/** Event-site model for the Example story: two top-level sections, two columns each. */
const eventItems: MegaMenuItem[] = [
  {
    label: 'Events',
    icon: 'pi pi-calendar',
    items: [
      [{ label: 'Upcoming', items: [{ label: 'Diwali celebration' }, { label: 'Annakut' }, { label: 'Youth convention' }] }],
      [{ label: 'By type', items: [{ label: 'Weekly sabha' }, { label: 'Workshops' }, { label: 'Retreats' }] }],
    ],
  },
  {
    label: 'Seva',
    icon: 'pi pi-heart',
    items: [
      [{ label: 'Volunteer', items: [{ label: 'Sign up for seva' }, { label: 'My shifts' }] }],
      [{ label: 'Give', items: [{ label: 'Annadan seva' }, { label: 'Mandir fund' }] }],
    ],
  },
];

/** Use case: the top navigation of a mandir events site. Click Events to open its columns. */
export const Example: Story = {
  render: () => ({
    props: { items: eventItems },
    template: `<baps-mega-menu [model]="items" ariaLabel="Site" />`,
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

/* ── Interactions ────────────────────────────────────────────────────────── */

export const OpenPanelInteraction: Story = {
  name: 'Interaction — open a panel and dismiss',
  render: () => ({
    props: { items },
    template: `<baps-mega-menu [model]="items" ariaLabel="Shop" />`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // Click the label, not the <li role="menuitem">: PrimeNG's click handler is
    // on the item's inner content div, and userEvent dispatches on the element
    // it is given, so a click on the <li> never reaches it.
    const furniture = canvas.getByRole('menuitem', { name: 'Furniture' });
    await userEvent.click(within(furniture).getByText('Furniture'));
    await waitFor(() => expect(canvas.getByText('Coffee table')).toBeVisible(), { timeout: 8000 });
    await userEvent.keyboard('{Escape}');
    // Closed panels stay in the DOM with display:none, so check visibility.
    await waitFor(() => expect(canvas.getByText('Coffee table')).not.toBeVisible(), { timeout: 8000 });
  },
};
