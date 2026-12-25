import type { Meta, StoryObj } from '@storybook/angular';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { moduleMetadata } from '@storybook/angular';
import type { MenuItem } from 'primeng/api';
import { SharedModule } from 'primeng/api';
import { BapsDock } from './dock.component';

const CDN = 'https://primefaces.org/cdn/primeng/images/dock';

/** PrimeNG demo apps; `icon` holds the image URL the item template draws. */
const apps: MenuItem[] = [
  { label: 'Finder', icon: `${CDN}/finder.svg` },
  { label: 'App Store', icon: `${CDN}/appstore.svg` },
  { label: 'Photos', icon: `${CDN}/photos.svg` },
  { label: 'Trash', icon: `${CDN}/trash.png` },
];

const stage =
  'position:relative;height:16rem;border:1px dashed #c4ced5;border-radius:0.5rem';
const img = `<ng-template pTemplate="item" let-item><img [src]="item.icon" [alt]="item.label" style="width:100%" /></ng-template>`;

const meta: Meta<BapsDock> = {
  title: 'Components/Molecules/Dock',
  id: 'components-dock',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsDock,
  decorators: [moduleMetadata({ imports: [BapsDock, SharedModule] })],
};
export default meta;
type Story = StoryObj<BapsDock>;

/** Pick the edge from the Controls panel. */
export const Playground: Story = {
  args: { model: apps, position: 'bottom', ariaLabel: 'Apps' },
  argTypes: {
    position: {
      control: 'inline-radio',
      options: ['bottom', 'top', 'left', 'right'],
    },
  },
  render: (args) => ({
    props: args,
    template: `<div style="${stage}">
        <baps-dock [model]="model" [position]="position" [ariaLabel]="ariaLabel">${img}</baps-dock>
      </div>`,
  }),
};

/**
 * An event-day screen in a volunteer app: the dock keeps the four things a
 * volunteer reaches for most one tap away along the bottom edge.
 */
export const Example: Story = {
  render: () => ({
    props: {
      items: [
        { label: 'Schedule', icon: 'pi pi-calendar' },
        { label: 'Check in', icon: 'pi pi-qrcode' },
        { label: 'My team', icon: 'pi pi-users' },
        { label: 'Announcements', icon: 'pi pi-megaphone' },
      ],
    },
    template: `<div style="${stage}"><baps-dock [model]="items" position="bottom" ariaLabel="Event day" /></div>`,
  }),
};

/** PrimeNG "Basic": the same dock on each edge of its container. */
export const Basic: Story = {
  render: () => ({
    props: { apps },
    template: `<div style="${stage}">
        <baps-dock [model]="apps" position="bottom" ariaLabel="Apps, bottom">${img}</baps-dock>
        <baps-dock [model]="apps" position="top" ariaLabel="Apps, top">${img}</baps-dock>
        <baps-dock [model]="apps" position="left" ariaLabel="Apps, left">${img}</baps-dock>
        <baps-dock [model]="apps" position="right" ariaLabel="Apps, right">${img}</baps-dock>
      </div>`,
  }),
};

/** Without a template each item's `icon` is an icon class. */
export const Icons: Story = {
  render: () => ({
    props: {
      items: [
        { label: 'Home', icon: 'pi pi-home' },
        { label: 'Search', icon: 'pi pi-search' },
        { label: 'Messages', icon: 'pi pi-envelope' },
        { label: 'Settings', icon: 'pi pi-cog' },
      ],
    },
    template: `<div style="${stage}"><baps-dock [model]="items" ariaLabel="Shortcuts" /></div>`,
  }),
};

/* ── Interactions ────────────────────────────────────────────────────────── */

/** A click on an item reaches its `command`. */
export const CommandInteraction: Story = {
  name: 'Interaction — click runs the item command',
  render: () => {
    const state = { last: 'None' };
    return {
      props: {
        state,
        items: ['Home', 'Search', 'Settings'].map((label, i) => ({
          label,
          icon: ['pi pi-home', 'pi pi-search', 'pi pi-cog'][i],
          command: () => (state.last = label),
        })),
      },
      template: `<div style="${stage}"><baps-dock [model]="items" ariaLabel="Shortcuts" /></div>
        <p>Last opened: {{ state.last }}</p>`,
    };
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('menuitem', { name: 'Search' }));
    await waitFor(() => expect(canvas.getByText('Last opened: Search')).toBeVisible());
  },
};
