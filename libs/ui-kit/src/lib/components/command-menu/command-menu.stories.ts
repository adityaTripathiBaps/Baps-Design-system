import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { BapsButton } from '../button/button.component';
import { SOCIAL_LOGOS, type BapsSocialLogo } from '../social-button/social-logos';
import { BapsCommandMenu, type BapsCommandMenuSection } from './command-menu.component';

// An img needs the SVG namespace, which the inline logo map leaves out.
const logo = (name: BapsSocialLogo) =>
  'data:image/svg+xml,' + encodeURIComponent(SOCIAL_LOGOS[name].replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"'));

/**
 * Command menu — a ⌘K / Ctrl+K palette after Untitled UI "Command menu".
 * Inline stories show the panel in place; Dialog opens it as in an app.
 */
const actions: BapsCommandMenuSection[] = [
  {
    id: 'actions',
    title: 'Actions',
    items: [
      { id: 'sabha', label: 'Create sabha', icon: 'plus', shortcutKeys: ['⌘', 'N'] },
      { id: 'invite', label: 'Invite volunteers', icon: 'user-plus', shortcutKeys: ['⌘', 'I'] },
      { id: 'shift', label: 'Schedule seva shift', icon: 'calendar' },
      { id: 'report', label: 'Download seva report', icon: 'download', disabled: true },
    ],
  },
  {
    id: 'go',
    title: 'Go to',
    items: [
      { id: 'teams', label: 'Teams', icon: 'user' },
      { id: 'settings', label: 'Settings', icon: 'settings', shortcutKeys: ['⌘', ','] },
    ],
  },
];

const people: BapsCommandMenuSection[] = [
  {
    id: 'people',
    title: 'Volunteers',
    items: [
      { id: 'np', label: 'Nilesh Patel', description: 'nilesh@example.org', avatarLabel: 'NP', dot: 'success' },
      { id: 'kd', label: 'Kavita Desai', description: 'kavita@example.org', avatarLabel: 'KD' },
      { id: 'rs', label: 'Rakesh Shah', description: 'rakesh@example.org', avatarLabel: 'RS' },
    ],
  },
];

const status: BapsCommandMenuSection[] = [
  {
    id: 'status',
    title: 'Shift status',
    items: [
      { id: 'open', label: 'Open', dot: 'success' },
      { id: 'full', label: 'Full', dot: 'warning' },
      { id: 'cancelled', label: 'Cancelled', dot: 'error' },
      { id: 'draft', label: 'Draft', dot: 'grey' },
    ],
  },
];

const actionsStacked: BapsCommandMenuSection[] = [
  {
    id: 'actions',
    title: 'Actions',
    items: [
      { id: 'sabha', label: 'Create sabha', description: 'Plan a weekly or special sabha', icon: 'plus', shortcutKeys: ['⌘', 'N'] },
      { id: 'invite', label: 'Invite volunteers', description: 'Send an invite by email or link', icon: 'user-plus', shortcutKeys: ['⌘', 'I'] },
      { id: 'shift', label: 'Schedule seva shift', description: 'Pick a date, a team and a time', icon: 'calendar' },
      { id: 'report', label: 'Download seva report', description: 'Available after the month closes', icon: 'download', disabled: true },
    ],
  },
];

const usersMenu: BapsCommandMenuSection[] = [
  {
    id: 'recent',
    title: 'Recent',
    items: [
      { id: 'np', label: 'Nilesh Patel', description: '@nilesh', avatarLabel: 'NP', shortcutKeys: ['⌘', '1'] },
      { id: 'kd', label: 'Kavita Desai', description: '@kavita', avatarLabel: 'KD', shortcutKeys: ['⌘', '2'] },
    ],
  },
  {
    id: 'team',
    title: 'Logistics team',
    items: [
      { id: 'rs', label: 'Rakesh Shah', description: '@rakesh', avatarLabel: 'RS' },
      { id: 'hm', label: 'Hetal Mehta', description: '@hetal', avatarLabel: 'HM' },
      { id: 'ab', label: 'Amit Bhatt', description: '@amit', avatarLabel: 'AB' },
    ],
  },
  {
    id: 'people-actions',
    title: 'Actions',
    items: [{ id: 'invite', label: 'Invite volunteers', icon: 'user-plus', shortcutKeys: ['⌘', 'I'] }],
  },
];

const usersMenuStacked: BapsCommandMenuSection[] = usersMenu.map((section) => ({
  ...section,
  items: section.items.map((item) =>
    item.avatarLabel ? { ...item, description: item.description?.slice(1) + '@example.org' } : item,
  ),
}));

const integrations: BapsCommandMenuSection[] = [
  {
    id: 'connected',
    title: 'Connected',
    items: [
      { id: 'google', label: 'Google', description: 'Sabha calendar', imageUrl: logo('google-brand') },
      { id: 'facebook', label: 'Facebook', description: 'Event photos', imageUrl: logo('facebook-color') },
    ],
  },
  {
    id: 'available',
    title: 'Available',
    items: [
      { id: 'figma', label: 'Figma', description: 'Poster designs', imageUrl: logo('figma-brand') },
      { id: 'dribbble', label: 'Dribbble', description: 'Design inspiration', imageUrl: logo('dribbble-brand') },
      { id: 'x', label: 'X', description: 'Announcements', imageUrl: logo('x-brand') },
    ],
  },
];

const meta: Meta<BapsCommandMenu> = {
  title: 'Components/Organisms/Command Menu',
  id: 'components-command-menu',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsCommandMenu,
  decorators: [moduleMetadata({ imports: [BapsCommandMenu, BapsButton] })],
  argTypes: {
    placeholder: { control: 'text' },
    stacked: { control: 'boolean' },
    footer: { control: 'boolean' },
  },
  args: { sections: actions, inline: true, placeholder: 'Search commands', stacked: false, footer: true },
};
export default meta;
type Story = StoryObj<BapsCommandMenu>;

export const Playground: Story = {};

/** The page example: an app's ⌘K palette, opened from a button or the keys. */
export const Example: Story = {
  render: () => ({
    props: { sections: actions, open: false, last: '' },
    template: `
      <baps-button label="Search commands" icon="search-2" severity="secondary" [outlined]="true" (click)="open = true" />
      <span style="margin-left:var(--space-3)">or press ⌘K / Ctrl+K</span>
      @if (last) { <p>Ran: {{ last }}</p> }
      <baps-command-menu [(visible)]="open" [sections]="sections" placeholder="Search commands"
        (selectionChange)="last = $event.label" />
    `,
  }),
};

/** Actions: icons, groups and key hints. A disabled row is skipped by the arrow keys. */
export const Actions: Story = {
  render: () => ({
    props: { sections: actions },
    template: `<baps-command-menu [inline]="true" [sections]="sections" placeholder="Search commands" />`,
  }),
};

/** Users: avatar rows with the email after the name. */
export const Users: Story = {
  render: () => ({
    props: { sections: people },
    template: `<baps-command-menu [inline]="true" [sections]="sections" placeholder="Search volunteers" />`,
  }),
};

/** Users stacked: `stacked` puts the description under the label. */
export const UsersStacked: Story = {
  render: () => ({
    props: { sections: people },
    template: `<baps-command-menu [inline]="true" [stacked]="true" [sections]="sections" placeholder="Search volunteers" />`,
  }),
};

/** Status dots: `dot` leads the row with a coloured dot. */
export const StatusDots: Story = {
  render: () => ({
    props: { sections: status },
    template: `<baps-command-menu [inline]="true" [sections]="sections" placeholder="Filter by status" />`,
  }),
};

/** Empty state: shown when no row matches the search. */
export const EmptyState: Story = {
  render: () => ({
    props: { sections: [] },
    template: `<baps-command-menu [inline]="true" [sections]="sections" placeholder="Search commands" />`,
  }),
};

/** Actions stacked: every row has a second line under the label. */
export const ActionsStacked: Story = {
  render: () => ({
    props: { sections: actionsStacked },
    template: `<baps-command-menu [inline]="true" [stacked]="true" [sections]="sections" placeholder="Search commands" />`,
  }),
};

/** Users menu: people in groups, a shortcut on the recent ones and an action below. */
export const UsersMenu: Story = {
  render: () => ({
    props: { sections: usersMenu },
    template: `<baps-command-menu [inline]="true" [sections]="sections" placeholder="Search volunteers" />`,
  }),
};

/** Users menu stacked: the email under each name. */
export const UsersMenuStacked: Story = {
  render: () => ({
    props: { sections: usersMenuStacked },
    template: `<baps-command-menu [inline]="true" [stacked]="true" [sections]="sections" placeholder="Search volunteers" />`,
  }),
};

/** Integrations menu: `imageUrl` leads the row with a square logo. */
export const IntegrationsMenu: Story = {
  render: () => ({
    props: { sections: integrations },
    template: `<baps-command-menu [inline]="true" [sections]="sections" placeholder="Search integrations" />`,
  }),
};

/** Integrations menu stacked: what each one is for, under its name. */
export const IntegrationsMenuStacked: Story = {
  render: () => ({
    props: { sections: integrations },
    template: `<baps-command-menu [inline]="true" [stacked]="true" [sections]="sections" placeholder="Search integrations" />`,
  }),
};

/** Preview: a pane beside the list shows the active row. Move with the arrow keys. */
export const Preview: Story = {
  render: () => ({
    props: { sections: people },
    template: `
      <baps-command-menu [inline]="true" [sections]="sections" placeholder="Search volunteers">
        <ng-template #preview let-item>
          <strong>{{ item.label }}</strong>
          <p style="margin:var(--space-1) 0 0">{{ item.description }}</p>
        </ng-template>
      </baps-command-menu>
    `,
  }),
};

/* ── Interactions ────────────────────────────────────────────────────────── */

export const FilterInteraction: Story = {
  name: 'Interaction — type to filter, arrows to move',
  render: () => ({
    props: { sections: actions },
    template: `<baps-command-menu [inline]="true" [sections]="sections" placeholder="Search commands" />`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('combobox', { name: 'Search commands' });
    await userEvent.type(input, 'set');
    await waitFor(() => expect(canvas.getAllByRole('option')).toHaveLength(1));
    await userEvent.clear(input);
    await userEvent.keyboard('{ArrowDown}');
    const active = canvas.getByRole('option', { name: /Invite volunteers/ });
    await expect(input).toHaveAttribute('aria-activedescendant', active.id);
  },
};
