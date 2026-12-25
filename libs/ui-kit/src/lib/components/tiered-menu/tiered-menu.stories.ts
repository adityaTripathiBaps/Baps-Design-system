import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import type { MenuItem } from 'primeng/api';
import { SharedModule } from 'primeng/api';
import { BapsButton } from '../button/button.component';
import { BapsTieredMenu } from './tiered-menu.component';

/** PrimeNG demo model: File, Edit, Search, Share. */
const items: MenuItem[] = [
  {
    label: 'File',
    icon: 'pi pi-file',
    items: [
      {
        label: 'New',
        icon: 'pi pi-plus',
        items: [
          { label: 'Document', icon: 'pi pi-file' },
          { label: 'Image', icon: 'pi pi-image' },
          { label: 'Video', icon: 'pi pi-video' },
        ],
      },
      { label: 'Open', icon: 'pi pi-folder-open' },
      { label: 'Print', icon: 'pi pi-print' },
    ],
  },
  {
    label: 'Edit',
    icon: 'pi pi-file-edit',
    items: [
      { label: 'Copy', icon: 'pi pi-copy' },
      { label: 'Delete', icon: 'pi pi-times' },
    ],
  },
  { label: 'Search', icon: 'pi pi-search' },
  { separator: true },
  {
    label: 'Share',
    icon: 'pi pi-share-alt',
    items: [
      { label: 'Slack', icon: 'pi pi-slack' },
      { label: 'Whatsapp', icon: 'pi pi-whatsapp' },
    ],
  },
];

const meta: Meta<BapsTieredMenu> = {
  title: 'Components/Molecules/TieredMenu',
  id: 'components-tiered-menu',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsTieredMenu,
  decorators: [
    moduleMetadata({ imports: [BapsTieredMenu, BapsButton, SharedModule] }),
  ],
};
export default meta;
type Story = StoryObj<BapsTieredMenu>;

/** Drive the inputs from the Controls panel. */
export const Playground: Story = {
  args: {
    model: items,
    autoDisplay: true,
    breakpoint: '960px',
    disabled: false,
    ariaLabel: 'Actions',
  },
  render: (args) => ({
    props: args,
    template: `<baps-tiered-menu [model]="model" [autoDisplay]="autoDisplay" [breakpoint]="breakpoint" [disabled]="disabled" [ariaLabel]="ariaLabel" />`,
  }),
};

const eventActions: MenuItem[] = [
  { label: 'Edit event', icon: 'pi pi-pencil' },
  {
    label: 'Registrations',
    icon: 'pi pi-users',
    items: [
      { label: 'Export list', icon: 'pi pi-download' },
      { label: 'Send reminder', icon: 'pi pi-envelope' },
    ],
  },
  { label: 'Duplicate', icon: 'pi pi-copy' },
  { separator: true },
  { label: 'Cancel event', icon: 'pi pi-times' },
];

/** The actions on one event in an events list, with registration tasks grouped one level down. */
export const Example: Story = {
  render: () => ({
    props: { eventActions },
    template: `<baps-tiered-menu [model]="eventActions" ariaLabel="Event actions" />`,
  }),
};

/** PrimeNG "Basic": inline; hover or click an item with an arrow to open its submenu. */
export const Basic: Story = {
  render: () => ({
    props: { items },
    template: `<baps-tiered-menu [model]="items" ariaLabel="Actions" />`,
  }),
};

/** PrimeNG "Popup": a button opens the menu with `toggle($event)`. */
export const Popup: Story = {
  render: () => ({
    props: { items },
    template: `<baps-button label="Toggle" (click)="menu.toggle($event)" />
      <baps-tiered-menu #menu [model]="items" [popup]="true" ariaLabel="Actions" />`,
  }),
};

/** PrimeNG "Template": each row drawn by an item template, with a shortcut hint. */
export const Template: Story = {
  render: () => ({
    props: {
      items: [
        { label: 'New', icon: 'pi pi-plus', shortcut: '⌘+N' },
        { label: 'Open', icon: 'pi pi-folder-open', shortcut: '⌘+O' },
        {
          label: 'Share',
          icon: 'pi pi-share-alt',
          items: [{ label: 'Email', icon: 'pi pi-envelope' }],
        },
      ],
    },
    template: `<baps-tiered-menu [model]="items" ariaLabel="Actions">
        <ng-template pTemplate="item" let-item let-hasSubmenu="hasSubmenu">
          <a class="p-tieredmenu-item-link" style="display:flex;align-items:center;gap:0.5rem">
            <span [class]="item.icon"></span>
            <span>{{ item.label }}</span>
            @if (item.shortcut) {
              <span style="margin-left:auto;font-size:0.75rem;opacity:0.7">{{ item.shortcut }}</span>
            }
            @if (hasSubmenu) {
              <i class="pi pi-angle-right" style="margin-left:auto"></i>
            }
          </a>
        </ng-template>
      </baps-tiered-menu>`,
  }),
};
