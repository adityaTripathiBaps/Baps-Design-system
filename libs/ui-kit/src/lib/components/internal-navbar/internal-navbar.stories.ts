import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { action } from '@storybook/addon-actions';
import {
  BapsInternalNavbar,
  InternalNavItem,
} from './internal-navbar.component';
import { BapsAvatarLabelGroup } from '../avatar-label-group/avatar-label-group.component';
import { BapsButton } from '../button/button.component';
import { BapsDrawer } from '../drawer/drawer.component';
import { BapsSidebarCard } from '../sidebar-card/sidebar-card.component';
import { BapsUtilityButton } from '../utility-button/utility-button.component';

const meta: Meta<BapsInternalNavbar> = {
  title: 'Components/Organisms/Internal Navbar',
  // Pinned so the categorised title above does not move the docs URL:
  // without it the id would follow the title to components-menu-internalnavbar.
  id: 'components-internalnavbar',
  // Design-system availability — drives the sidebar filter in .storybook/manager.tsx.
  tags: ['ds:mybky', 'ds:sampark'],
  // Defaults copied from the component's own inputs, so every boolean and
  // numeric control renders live rather than as a "Set …" placeholder.
  args: {
    collapsed: false,
  },
  // Curated controls. Compodoc already infers every input's TYPE and doc
  // comment, so this block exists only to give the union-typed and boolean
  // inputs a control a reader can actually drive — a select with the real
  // option list instead of a free-text box that accepts nonsense.
  argTypes: {
    itemClick: { control: false },
    brand: {
      control: 'inline-radio',
      options: [undefined, 'mybky', 'sampark'],
    },
    collapsed: { control: 'boolean' },
    activeItem: { control: 'text' },
    title: { control: 'text' },
    ariaLabel: { control: 'text' },
  },
  parameters: {
    // Design tab — the Figma frame this component implements, node 13197:89998.
    // Harvested from internal-navbar.stories.ts, where it was already recorded as a comment.
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/xc0L2xnREMgjyb5XcKyLIz/?node-id=13197-89998',
    },
  },
  component: BapsInternalNavbar,
  render: (args) => ({
    props: { ...args, onItemClick: action('itemClick') },
    template: `
      <baps-internal-navbar [brand]="brand" [collapsed]="collapsed" [activeItem]="activeItem" [title]="title" [ariaLabel]="ariaLabel"
        (itemClick)="onItemClick($event)">
        <a href="#" class="active">Overview</a>
        <a href="#">Settings</a>
        <a href="#">Members</a>
      </baps-internal-navbar>
    `,
  }),
};

export default meta;

export const Default: StoryObj<BapsInternalNavbar> = {};

const EVENT_ITEMS: InternalNavItem[] = [
  { label: 'Overview', iconName: 'widget' },
  { label: 'Registrations', iconName: 'clipboard-list', badge: 12 },
  { label: 'Volunteers', iconName: 'users-2' },
  { label: 'Schedule', iconName: 'calendar' },
  { separator: true, label: 'sep-1' },
  { label: 'Settings', iconName: 'settings' },
];

/** Use case: the sidebar of one event's admin workspace, with new registrations waiting. */
export const Example: StoryObj<BapsInternalNavbar> = {
  render: () => ({
    props: { items: EVENT_ITEMS, onItemClick: action('itemClick') },
    template: `
      <baps-internal-navbar [items]="items" activeItem="Registrations" title="Diwali 2026"
        (itemClick)="onItemClick($event)">
      </baps-internal-navbar>
    `,
  }),
};

const RAIL_ITEMS: InternalNavItem[] = [
  { label: 'Dashboard', iconName: 'widget' },
  { label: 'Reports', iconName: 'bar-chart', notification: true },
  { label: 'Settings', iconName: 'settings' },
];

/**
 * Sampark icon rail — Figma "Web Nav Bar" component set (node 13197:89998):
 * dark 72px tiles, icon over label. "Settings" is selected to show the
 * Secondary/60 fill + drop shadow; "Reports" carries the status dot.
 * Hover (Secondary/80) is only visible on pointer-hover in the live story.
 */
export const SamparkRail: StoryObj<BapsInternalNavbar> = {
  // Pinned to one brand — hidden from the other brand's sidebar.
  tags: ['!ds:mybky'],
  render: () => ({
    props: { items: RAIL_ITEMS },
    template: `
      <baps-internal-navbar brand="sampark" [collapsed]="true" [items]="items" activeItem="Settings">
      </baps-internal-navbar>
    `,
  }),
};

/**
 * `[compact]="true"`: the live SPM Portal rail, 80px wide (72px tiles 4px from
 * the edges) and filling its column's height, instead of Figma's 104px frame
 * (spm AT-103).
 */
export const SamparkRailCompact: StoryObj<BapsInternalNavbar> = {
  tags: ['!ds:mybky'],
  render: () => ({
    props: { items: RAIL_ITEMS },
    template: `
      <div style="height: 360px">
        <baps-internal-navbar brand="sampark" [collapsed]="true" [compact]="true" [items]="items" activeItem="Settings" />
      </div>
    `,
  }),
};

/**
 * Sampark rail flyout, as the live SPM Portal: a parent tile ("Sampark") opens
 * its children in a 240px panel beside the rail on click; the current page is
 * bold on Secondary/60. Outside click or Escape closes it (spm AT-103).
 */
export const SamparkRailFlyout: StoryObj<BapsInternalNavbar> = {
  tags: ['!ds:mybky'],
  render: () => ({
    props: {
      items: [
        { label: 'Sampark', iconName: 'users-2', children: [
          { label: 'Dashboard', iconName: 'widget' },
          { label: 'Templates', iconName: 'window-frame' },
          { label: 'Projects', iconName: 'briefcase' },
        ] },
      ] as InternalNavItem[],
    },
    template: `
      <div style="height: 320px">
        <baps-internal-navbar brand="sampark" [collapsed]="true" [compact]="true" [items]="items" activeItem="Templates" />
      </div>
    `,
  }),
};

const NESTED_ITEMS: InternalNavItem[] = [
  { label: 'Dashboard', iconName: 'widget' },
  {
    label: 'Events',
    iconName: 'calendar',
    children: [
      {
        label: 'Seminars',
        children: [
          {
            label: 'Regional',
            children: [{ label: 'North Zone' }, { label: 'South Zone' }],
          },
          { label: 'National' },
        ],
      },
      { label: 'Workshops', badge: 4 },
    ],
  },
  {
    label: 'Members',
    iconName: 'users-2',
    children: [{ label: 'Karyakars' }, { label: 'Volunteers' }],
  },
  { separator: true, label: 'sep-1' },
  { label: 'Settings', iconName: 'settings' },
];

/**
 * Nested menu — Figma "♻️ Base Internal Menu Levels" (13197:94022) and the
 * Hierarchy dimension of "Internal Menu Item" (13197:93289).
 *
 * Click a parent to expand it: 18px of extra indent per level, chevron right
 * when closed (Hierarchy Default) and down when open (Hierarchy Open). Leaf
 * rows keep an empty chevron slot so labels stay aligned with their siblings.
 * Expand Events > Seminars > Regional to reach level 3 (72px indent).
 *
 * Nothing here is opt-in: nesting activates purely from `children` being
 * present, and a flat `items` array renders exactly as it always has.
 */
export const Nested: StoryObj<BapsInternalNavbar> = {
  render: () => ({
    props: { items: NESTED_ITEMS },
    template: `
      <baps-internal-navbar [items]="items" activeItem="Dashboard" title="Navigation">
      </baps-internal-navbar>
    `,
  }),
};

/* ══════════════════════════════════════════════════════════════════════
   Untitled UI "Sidebar navigations": the use cases, composed from this
   component, baps-sidebar-card, baps-drawer and kit atoms. No story pins
   a brand; the toolbar drives it.
   ══════════════════════════════════════════════════════════════════════ */

const SIMPLE_ITEMS: InternalNavItem[] = [
  { label: 'Home', iconName: 'home' },
  { label: 'Sabha', iconName: 'calendar' },
  { label: 'Seva', iconName: 'hand-heart' },
  { label: 'Volunteers', iconName: 'users-2' },
  { label: 'Reports', iconName: 'bar-chart' },
  { label: 'Settings', iconName: 'settings' },
];

const sidebarModules = moduleMetadata({
  imports: [BapsInternalNavbar, BapsSidebarCard, BapsAvatarLabelGroup, BapsUtilityButton, BapsButton, BapsDrawer],
});

const SIDEBAR_PHOTO = 'https://primefaces.org/cdn/primeng/images/demo/avatar/asiyajavayant.png';

/** Simple: one list of destinations, the current page marked. */
export const Simple: StoryObj<BapsInternalNavbar> = {
  render: () => ({
    props: { items: SIMPLE_ITEMS, onItemClick: action('itemClick') },
    template: `<div style="height:28rem"><baps-internal-navbar [items]="items" activeItem="Sabha" (itemClick)="onItemClick($event)" /></div>`,
  }),
};

/** Section dividers: { separator: true } rows split the list into groups. */
export const SectionDividers: StoryObj<BapsInternalNavbar> = {
  render: () => ({
    props: {
      items: [
        { label: 'Home', iconName: 'home' },
        { label: 'Sabha', iconName: 'calendar' },
        { label: 'Seva', iconName: 'hand-heart' },
        { separator: true, label: 'sep-1' },
        { label: 'Volunteers', iconName: 'users-2' },
        { label: 'Reports', iconName: 'bar-chart' },
        { separator: true, label: 'sep-2' },
        { label: 'Settings', iconName: 'settings' },
        { label: 'Help', iconName: 'help' },
      ] as InternalNavItem[],
    },
    template: `<div style="height:28rem"><baps-internal-navbar [items]="items" activeItem="Home" /></div>`,
  }),
};

/** Subheadings: { heading: true } rows name each group. They are text, not buttons. */
export const Subheadings: StoryObj<BapsInternalNavbar> = {
  render: () => ({
    props: {
      items: [
        { label: 'Mandir', heading: true },
        { label: 'Home', iconName: 'home' },
        { label: 'Sabha', iconName: 'calendar' },
        { label: 'Events', iconName: 'confetti' },
        { label: 'Seva', heading: true },
        { label: 'Volunteers', iconName: 'users-2', badge: 4 },
        { label: 'Rota', iconName: 'clipboard-list' },
        { label: 'Account', heading: true },
        { label: 'Settings', iconName: 'settings' },
      ] as InternalNavItem[],
    },
    template: `<div style="height:30rem"><baps-internal-navbar [items]="items" activeItem="Rota" /></div>`,
  }),
};

/** Badges: a count on an item, e.g. registrations waiting for review. */
export const Badges: StoryObj<BapsInternalNavbar> = {
  render: () => ({
    props: {
      items: [
        { label: 'Home', iconName: 'home' },
        { label: 'Registrations', iconName: 'clipboard-list', badge: 12 },
        { label: 'Messages', iconName: 'chat', badge: 3 },
        { label: 'Volunteers', iconName: 'users-2' },
      ] as InternalNavItem[],
    },
    template: `<div style="height:20rem"><baps-internal-navbar [items]="items" activeItem="Registrations" /></div>`,
  }),
};

/** Slim: [collapsed]="true" with [tooltips]="true", icons only; hover or focus an icon to read its label. */
export const Slim: StoryObj<BapsInternalNavbar> = {
  render: () => ({
    props: { items: SIMPLE_ITEMS },
    template: `<div style="height:24rem"><baps-internal-navbar [items]="items" activeItem="Seva" [collapsed]="true" [tooltips]="true" /></div>`,
  }),
};

/** Dual-tier: an icon rail picks the section; a panel beside it lists that section's pages. */
export const DualTier: StoryObj<BapsInternalNavbar> = {
  decorators: [sidebarModules],
  render: () => ({
    props: {
      rail: [
        { label: 'Sabha', iconName: 'calendar' },
        { label: 'Seva', iconName: 'hand-heart' },
        { label: 'Reports', iconName: 'bar-chart' },
      ] as InternalNavItem[],
      panels: {
        Sabha: [{ label: 'This week' }, { label: 'Attendance' }, { label: 'Speakers' }],
        Seva: [{ label: 'Rota' }, { label: 'Volunteers', badge: 4 }, { label: 'Hours' }],
        Reports: [{ label: 'Monthly' }, { label: 'Annual' }],
      } as Record<string, InternalNavItem[]>,
      section: 'Seva',
      page: 'Rota',
    },
    template: `
      <div style="display:flex; height:24rem">
        <baps-internal-navbar ariaLabel="Sections" [items]="rail" [activeItem]="section" [collapsed]="true" [tooltips]="true"
          (itemClick)="section = $event.label; page = panels[$event.label][0].label" />
        <baps-internal-navbar [ariaLabel]="section + ' pages'" [title]="section" [items]="panels[section]" [activeItem]="page"
          (itemClick)="page = $event.label" />
      </div>
    `,
  }),
};

/** Account card footer: the signed-in person and sign out, in the footer slot. */
export const AccountFooter: StoryObj<BapsInternalNavbar> = {
  decorators: [sidebarModules],
  render: () => ({
    props: { items: SIMPLE_ITEMS },
    template: `
      <div style="height:30rem">
        <baps-internal-navbar [items]="items" activeItem="Home">
          <baps-sidebar-card layout="row" tone="outline">
            <baps-avatar-label-group size="sm" name="Nilesh Patel" supportingText="nilesh@example.org" image="${SIDEBAR_PHOTO}" />
            <baps-utility-button bapsSidebarCardActions icon="logout" tooltip="Sign out" />
          </baps-sidebar-card>
        </baps-internal-navbar>
      </div>
    `,
  }),
};

/** Featured card footer: a baps-sidebar-card above the account card. Every card kind is on the Sidebar card page. */
export const FeaturedCardFooter: StoryObj<BapsInternalNavbar> = {
  decorators: [sidebarModules],
  render: () => ({
    props: { items: SIMPLE_ITEMS, show: true },
    template: `
      <div style="height:36rem">
        <baps-internal-navbar [items]="items" activeItem="Volunteers">
          <div style="display:grid; gap:var(--space-3)">
            @if (show) {
              <baps-sidebar-card heading="Seva hours used" text="Your team has used 80% of this month's volunteer hours." [progress]="80" [dismissible]="true" (dismissed)="show = false">
                <div bapsSidebarCardActions>
                  <baps-button [link]="true" severity="secondary" label="Dismiss" (click)="show = false" />
                  <baps-button [link]="true" label="View report" />
                </div>
              </baps-sidebar-card>
            }
            <baps-sidebar-card layout="row" tone="outline">
              <baps-avatar-label-group size="sm" name="Nilesh Patel" supportingText="nilesh@example.org" image="${SIDEBAR_PHOTO}" />
              <baps-utility-button bapsSidebarCardActions icon="logout" tooltip="Sign out" />
            </baps-sidebar-card>
          </div>
        </baps-internal-navbar>
      </div>
    `,
  }),
};

/** Mobile: the same rail inside a left baps-drawer, opened from a menu button. [drawer]="true" keeps its labels on a phone. */
export const MobileDrawer: StoryObj<BapsInternalNavbar> = {
  decorators: [sidebarModules],
  render: () => ({
    props: { items: SIMPLE_ITEMS, open: false, page: 'Home' },
    template: `
      <baps-button label="Open menu" icon="hamburger-menu" severity="secondary" [outlined]="true" (click)="open = true" />
      <baps-drawer header="Menu" position="left" width="18rem" [(visible)]="open">
        <baps-internal-navbar [items]="items" [activeItem]="page" [drawer]="true" (itemClick)="page = $event.label; open = false" />
      </baps-drawer>
    `,
  }),
};

/* ── Interactions ────────────────────────────────────────────────────────── */

export const ExpandInteraction: StoryObj<BapsInternalNavbar> = {
  name: 'Interaction — expand and collapse a parent',
  render: () => ({
    props: { items: NESTED_ITEMS },
    template: `<baps-internal-navbar [items]="items" activeItem="Dashboard" title="Navigation" />`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const events = canvas.getByRole('button', { name: /Events/ });
    await expect(events).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(events);
    await expect(events).toHaveAttribute('aria-expanded', 'true');
    await waitFor(() => expect(canvas.getByRole('button', { name: /Seminars/ })).toBeVisible());
    await userEvent.click(events);
    await expect(events).toHaveAttribute('aria-expanded', 'false');
  },
};
