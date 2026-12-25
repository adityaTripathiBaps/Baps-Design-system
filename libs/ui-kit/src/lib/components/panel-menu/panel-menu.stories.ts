import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import type { MenuItem } from 'primeng/api';
import { SharedModule } from 'primeng/api';
import { BapsPanelMenu } from './panel-menu.component';

/** PrimeNG demo model: Files, Cloud, Devices. A fresh copy per story, since PrimeNG writes `expanded` onto the items. */
const items = (): MenuItem[] => [
  {
    label: 'Files',
    icon: 'pi pi-file',
    items: [
      {
        label: 'Documents',
        icon: 'pi pi-file',
        items: [
          { label: 'Invoices', icon: 'pi pi-file-pdf' },
          { label: 'Clients', icon: 'pi pi-users' },
        ],
      },
      { label: 'Images', icon: 'pi pi-image' },
    ],
  },
  {
    label: 'Cloud',
    icon: 'pi pi-cloud',
    items: [
      { label: 'Upload', icon: 'pi pi-cloud-upload' },
      { label: 'Download', icon: 'pi pi-cloud-download' },
      { label: 'Sync', icon: 'pi pi-refresh' },
    ],
  },
  {
    label: 'Devices',
    icon: 'pi pi-desktop',
    items: [
      { label: 'Phone', icon: 'pi pi-mobile' },
      { label: 'Desktop', icon: 'pi pi-desktop' },
    ],
  },
];

const meta: Meta<BapsPanelMenu> = {
  title: 'Components/Molecules/PanelMenu',
  id: 'components-panel-menu',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsPanelMenu,
  decorators: [moduleMetadata({ imports: [BapsPanelMenu, SharedModule] })],
};
export default meta;
type Story = StoryObj<BapsPanelMenu>;

/** Drive the inputs from the Controls panel. */
export const Playground: Story = {
  args: { model: items(), multiple: false },
  render: (args) => ({
    props: args,
    template: `<baps-panel-menu [model]="model" [multiple]="multiple" style="display:block;width:20rem" />`,
  }),
};

/**
 * An event admin's sidebar: Events starts open so today's work is one click
 * away; Volunteers and Reports stay folded until needed.
 */
export const Example: Story = {
  render: () => ({
    props: {
      items: [
        {
          label: 'Events',
          icon: 'pi pi-calendar',
          expanded: true,
          items: [
            { label: 'Upcoming', icon: 'pi pi-clock' },
            { label: 'Past events', icon: 'pi pi-history' },
          ],
        },
        {
          label: 'Volunteers',
          icon: 'pi pi-users',
          items: [
            { label: 'Rosters', icon: 'pi pi-list' },
            { label: 'Attendance', icon: 'pi pi-check-square' },
          ],
        },
        { label: 'Reports', icon: 'pi pi-chart-bar', items: [{ label: 'Monthly summary', icon: 'pi pi-file' }] },
      ],
    },
    template: `<baps-panel-menu [model]="items" style="display:block;width:20rem" />`,
  }),
};

/** PrimeNG "Basic": click a header to open its panel; opening another closes it. */
export const Basic: Story = {
  render: () => ({
    props: { items: items() },
    template: `<baps-panel-menu [model]="items" style="display:block;width:20rem" />`,
  }),
};

/** PrimeNG "Multiple": several panels stay open together. */
export const Multiple: Story = {
  render: () => ({
    props: { items: items() },
    template: `<baps-panel-menu [model]="items" [multiple]="true" style="display:block;width:20rem" />`,
  }),
};

/** PrimeNG "Template": headers and rows drawn by an item template, with a count on the right. */
export const Template: Story = {
  render: () => ({
    props: {
      items: [
        {
          label: 'Mail',
          icon: 'pi pi-envelope',
          badge: '5',
          items: [
            { label: 'Inbox', icon: 'pi pi-inbox', badge: '3' },
            { label: 'Sent', icon: 'pi pi-send' },
          ],
        },
        {
          label: 'Reports',
          icon: 'pi pi-chart-bar',
          items: [{ label: 'Sales', icon: 'pi pi-chart-line', badge: '2' }],
        },
      ],
    },
    template: `<baps-panel-menu [model]="items" style="display:block;width:20rem">
        <ng-template pTemplate="item" let-item>
          <a style="display:flex;align-items:center;gap:0.5rem;padding:0.5rem 0.75rem;cursor:pointer">
            <span [class]="item.icon"></span>
            <span>{{ item.label }}</span>
            @if (item.badge) {
              <span style="margin-left:auto;font-size:0.75rem;font-weight:600">{{ item.badge }}</span>
            }
          </a>
        </ng-template>
      </baps-panel-menu>`,
  }),
};
