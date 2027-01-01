import { signal } from '@angular/core';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { action } from '@storybook/addon-actions';
import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import type { MenuItem } from 'primeng/api';
import { BapsContextMenu, type BapsContextMenuItem } from './context-menu.component';

const IMG = 'https://primefaces.org/cdn/primeng/images/galleria/galleria10.jpg';

/** PrimeNG "Basic" model: Copy and Delete. */
const items: MenuItem[] = [
  { label: 'Copy', icon: 'pi pi-copy' },
  { label: 'Delete', icon: 'pi pi-trash' },
];

const meta: Meta<BapsContextMenu> = {
  title: 'Components/Molecules/ContextMenu',
  id: 'components-context-menu',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsContextMenu,
  decorators: [moduleMetadata({ imports: [BapsContextMenu] })],
};
export default meta;
type Story = StoryObj<BapsContextMenu>;

/** Right-click the image. The controls change the items' panel settings. */
export const Playground: Story = {
  args: {
    model: items,
    breakpoint: '960px',
    pressDelay: 500,
    ariaLabel: 'Image actions',
  },
  render: (args) => ({
    props: { ...args, IMG },
    template: `<img #img [src]="IMG" alt="Canal and townhouses at night" width="250" />
      <baps-context-menu [target]="img" [model]="model" [breakpoint]="breakpoint" [pressDelay]="pressDelay" [ariaLabel]="ariaLabel" />`,
  }),
};

/**
 * A task card on a project board: right-click (or long-press) the card for
 * the actions a coordinator takes on one task.
 */
export const Example: Story = {
  render: () => ({
    props: {
      taskItems: [
        { label: 'Mark complete', icon: 'pi pi-check' },
        { label: 'Assign', icon: 'pi pi-user' },
        { label: 'Move to next week', icon: 'pi pi-calendar' },
        { separator: true },
        { label: 'Delete task', icon: 'pi pi-trash' },
      ],
    },
    template: `<div #task style="width:18rem;padding:var(--space-3) var(--space-4);border:1px solid var(--p-content-border-color);border-radius:0.5rem">
        <div style="font-weight:var(--font-weight-bold)">Book the shibir hall</div>
        <div>Due 20 April · Logistics</div>
      </div>
      <baps-context-menu [target]="task" [model]="taskItems" ariaLabel="Task actions" />`,
  }),
};

/** PrimeNG "Basic": right-click the image for Copy and Delete. */
export const Basic: Story = {
  render: () => ({
    props: { items, IMG },
    template: `<img #img [src]="IMG" alt="Canal and townhouses at night" width="250" />
      <baps-context-menu [target]="img" [model]="items" ariaLabel="Image actions" />`,
  }),
};

/** PrimeNG "Document": `global` opens the menu on a right-click anywhere on the page, with a submenu. */
export const Global: Story = {
  render: () => ({
    props: {
      items: [
        { label: 'Back', icon: 'pi pi-arrow-left' },
        { label: 'Forward', icon: 'pi pi-arrow-right' },
        { separator: true },
        {
          label: 'Share',
          icon: 'pi pi-share-alt',
          items: [
            { label: 'Email', icon: 'pi pi-envelope' },
            { label: 'Slack', icon: 'pi pi-slack' },
          ],
        },
        { label: 'Print', icon: 'pi pi-print' },
      ],
    },
    template: `<p style="margin:0">Right-click anywhere on this page.</p>
      <baps-context-menu [global]="true" [model]="items" ariaLabel="Page actions" />`,
  }),
};

/** PrimeNG "Table": a row's contextmenu event opens the menu with `show($event)`; the command knows which row. */
export const Rows: Story = {
  render: () => {
    const rows = signal(['Ahmedabad', 'Mumbai', 'Delhi']);
    let selected = '';
    return {
      props: {
        rows,
        open: (menu: BapsContextMenu, row: string, event: MouseEvent) => {
          selected = row;
          event.preventDefault();
          menu.show(event);
        },
        items: [
          {
            label: 'Remove',
            icon: 'pi pi-trash',
            command: () => rows.set(rows().filter((r) => r !== selected)),
          },
        ],
      },
      template: `<ul style="margin:0;padding:0;list-style:none;width:16rem">
          @for (row of rows(); track row) {
            <li style="padding:0.5rem 0.75rem;border-bottom:1px solid #e4ecf1" (contextmenu)="open(menu, row, $event)">{{ row }}</li>
          }
        </ul>
        <baps-context-menu #menu [model]="items" ariaLabel="Row actions" />`,
    };
  },
};

/**
 * Untitled "Advanced" context menu: section headers, shortcuts, a checkmark,
 * a toggle and a radio submenu. Tab to the card and press Shift+F10 to open
 * it from the keyboard.
 */
export const Advanced: Story = {
  render: () => {
    const state = { pinned: true, compact: false, sort: 'date' };
    const build = (): BapsContextMenuItem[] => [
      { label: 'Share', sectionHeader: true },
      { label: 'Copy link', icon: 'pi pi-link', shortcut: '⌘C' },
      { label: 'Send to team', icon: 'pi pi-send', shortcut: '⌘⇧S' },
      { separator: true },
      { label: 'View', sectionHeader: true },
      { label: 'Pin to top', checked: state.pinned, command: () => toggle('pinned') },
      {
        label: 'Compact view',
        checked: state.compact,
        selectionIndicator: 'toggle',
        command: () => toggle('compact'),
      },
      {
        label: 'Sort by',
        items: (['date', 'name'] as const).map((key) => ({
          label: key === 'date' ? 'Due date' : 'Name',
          checked: state.sort === key,
          selectionIndicator: 'radio' as const,
          command: () => {
            state.sort = key;
            props.taskMenu.set(build());
          },
        })),
      },
      { separator: true },
      {
        label: 'Delete task',
        icon: 'pi pi-trash',
        shortcut: '⌫',
        styleClass: 'baps-menu-item--danger',
        command: () => deleted('Book the shibir hall'),
      },
    ];
    const deleted = action('deleteTask');
    const toggle = (key: 'pinned' | 'compact') => {
      state[key] = !state[key];
      props.taskMenu.set(build());
    };
    const props = { taskMenu: signal(build()) };
    return {
      props,
      template: `<div #card tabindex="0" style="width:18rem;padding:var(--space-3) var(--space-4);border:1px solid var(--p-content-border-color);border-radius:0.5rem">
          <div style="font-weight:var(--font-weight-bold)">Book the shibir hall</div>
          <div>Due 20 April · Logistics</div>
        </div>
        <baps-context-menu [target]="card" [model]="taskMenu()" ariaLabel="Task actions" />`,
    };
  },
};

/* ── Interactions ────────────────────────────────────────────────────────── */

export const RightClickInteraction: Story = {
  name: 'Interaction — right-click opens, Escape closes',
  render: () => ({
    props: { items, IMG },
    template: `<img #img [src]="IMG" alt="Canal and townhouses at night" width="250" />
      <baps-context-menu [target]="img" [model]="items" ariaLabel="Image actions" />`,
  }),
  play: async ({ canvasElement }) => {
    const page = within(canvasElement.ownerDocument.body);
    const img = within(canvasElement).getByRole('img', { name: 'Canal and townhouses at night' });
    await userEvent.pointer({ keys: '[MouseRight]', target: img });
    await waitFor(() => expect(page.getByRole('menuitem', { name: 'Copy' })).toBeVisible(), { timeout: 8000 });
    // PrimeNG focuses the menu list after its enter animation; Escape is handled there.
    await waitFor(() => expect(page.getByRole('menu')).toHaveFocus(), { timeout: 8000 });
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(page.queryByRole('menuitem', { name: 'Copy' })).not.toBeInTheDocument(), { timeout: 8000 });
  },
};
