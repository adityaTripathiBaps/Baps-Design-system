import type { Meta, StoryObj } from '@storybook/angular';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { moduleMetadata } from '@storybook/angular';
import { BapsMenu, type BapsMenuModelItem } from './menu.component';
import { BapsButton } from '../button/button.component';
import { BapsAvatar } from '../avatar/avatar.component';
import { BapsAvatarLabelGroup } from '../avatar-label-group/avatar-label-group.component';
import { BapsMenuItem } from '../menu-item/menu-item.component';
import { BapsLink } from '../link/link.component';
import { SOCIAL_LOGOS, type BapsSocialLogo } from '../social-button/social-logos';

// An img needs the SVG namespace, which the inline logo map leaves out.
const logo = (name: BapsSocialLogo) =>
  'data:image/svg+xml,' + encodeURIComponent(SOCIAL_LOGOS[name].replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"'));

/**
 * Menu — a popup (or inline) navigation and command menu.
 *
 * Wraps PrimeNG Menu (`p-menu`). Item hover, accent bar, and keyboard focus
 * are driven by the design system's overlay-list stylesheet.
 *
 * The panel is portalled to `<body>` by default when `popup` is true, so its
 * brand rides on the panel's own class list (`panelClass`) instead of a host class.
 */
const sampleItems: BapsMenuModelItem[] = [
  { label: 'Edit profile', icon: 'pi pi-user' },
  { label: 'Settings', icon: 'pi pi-cog' },
  { label: 'Sign out', icon: 'pi pi-sign-out' },
];

const submenuItems: BapsMenuModelItem[] = [
  {
    label: 'Actions',
    items: [
      { label: 'Edit profile', icon: 'pi pi-user' },
      { label: 'Duplicate', icon: 'pi pi-copy' },
    ],
  },
  {
    label: 'Account',
    items: [
      { label: 'Settings', icon: 'pi pi-cog' },
      { label: 'Sign out', icon: 'pi pi-sign-out' },
    ],
  },
];

const meta: Meta<BapsMenu> = {
  title: 'Components/Molecules/Menu',
  id: 'components-menu',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsMenu,
  decorators: [
    moduleMetadata({
      imports: [BapsMenu, BapsButton, BapsAvatar, BapsAvatarLabelGroup, BapsMenuItem, BapsLink],
    }),
  ],
  argTypes: {
    brand: { control: 'inline-radio', options: ['mybky', 'sampark'] },
    popup: { control: 'boolean' },
  },
  args: {
    popup: true,
    brand: 'mybky',
    model: sampleItems,
  },
};

export default meta;
type Story = StoryObj<BapsMenu>;

export const Default: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div style="padding:var(--space-6)">
        <baps-button label="Open menu" [brand]="brand" (click)="menu.toggle($event)" />
        <baps-menu #menu [model]="model" [popup]="popup" [brand]="brand" />
      </div>
    `,
  }),
};

const eventActions: BapsMenuModelItem[] = [
  { label: 'Edit details', icon: 'pi pi-pencil' },
  { label: 'Invite volunteers', icon: 'pi pi-user-plus' },
  { label: 'Download attendee list', icon: 'pi pi-download' },
  { label: 'Cancel event', icon: 'pi pi-times' },
];

/** Use case: the quick actions beside one event on an organiser's dashboard. */
export const Example: Story = {
  render: () => ({
    props: { items: eventActions },
    template: `
      <div style="padding:var(--space-6)">
        <baps-menu [model]="items" [popup]="false" />
      </div>
    `,
  }),
};

export const Submenus: Story = {
  args: {
    model: submenuItems,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="padding:var(--space-6)">
        <baps-button label="User menu" [brand]="brand" (click)="menu.toggle($event)" />
        <baps-menu #menu [model]="model" [popup]="popup" [brand]="brand" />
      </div>
    `,
  }),
};

export const Inline: Story = {
  args: {
    popup: false,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="padding:var(--space-6)">
        <baps-menu [model]="model" [popup]="false" [brand]="brand" />
      </div>
    `,
  }),
};

export const Sampark: Story = {
  args: {
    brand: 'sampark',
  },
  render: (args) => ({
    props: args,
    template: `
      <div class="baps-ds-sampark" style="padding:var(--space-6)">
        <baps-button label="Sampark menu" brand="sampark" (click)="menu.toggle($event)" />
        <baps-menu #menu [model]="model" [popup]="popup" brand="sampark" />
      </div>
    `,
  }),
};

/* ── Untitled UI dropdown parity (zXcpCj6tGToI8RVYKsSZll, page 18:0) ──── */

const accountItems: BapsMenuModelItem[] = [
  { label: 'View profile', icon: 'pi pi-user' },
  { label: 'My seva shifts', icon: 'pi pi-calendar' },
  { label: 'Settings', icon: 'pi pi-cog' },
  { label: 'Sign out', icon: 'pi pi-sign-out' },
];

/**
 * List header, Type=Header (1050:40225): a plain heading row above the
 * items, 12px / 16px padding and a hairline.
 */
export const Header: Story = {
  render: () => ({
    props: { items: accountItems },
    template: `
      <div style="padding:var(--space-6)">
        <baps-menu [model]="items" [popup]="false" header="Account menu" />
      </div>
    `,
  }),
};

/**
 * Avatar trigger with the Type=Avatar group header (18:345): the signed-in
 * mandal lead's name and email above the items. The trigger is a native
 * button, so the avatar shows its focus ring on Tab.
 */
export const AvatarTrigger: Story = {
  render: () => ({
    props: { items: accountItems },
    template: `
      <div style="padding:var(--space-6)">
        <button type="button" aria-label="Open account menu" aria-haspopup="menu"
                style="border:0; padding:0; background:none; border-radius:999px; cursor:pointer; font: inherit"
                (click)="menu.toggle($event)">
          <baps-avatar label="NP" statusDot="online" />
        </button>
        <baps-menu #menu [model]="items" [popup]="true">
          <baps-avatar-label-group bapsMenuHeader name="Nilesh Patel"
            supportingText="nilesh@example.org" statusDot="online" />
        </baps-menu>
      </div>
    `,
  }),
};

/** Icon-only trigger (Dropdown Type=Icon, 18:1113): a text button with a label for screen readers. The kit has no vertical-dots glyph, so it uses `more` (horizontal). */
export const IconTrigger: Story = {
  render: () => ({
    props: { items: eventActions },
    template: `
      <div style="padding:var(--space-6)">
        <baps-button icon="more" [text]="true" [rounded]="true"
          ariaLabel="More actions" (click)="menu.toggle($event)" />
        <baps-menu #menu [model]="items" [popup]="true" />
      </div>
    `,
  }),
};

/**
 * Checkbox menu (list item Checkbox=True, 1050:36614): composed from
 * baps-menu-item rows with control="checkbox", which carry
 * role="menuitemcheckbox" and aria-checked.
 */
export const CheckboxMenu: Story = {
  render: () => ({
    props: { columns: { name: true, mandal: true, phone: false, shift: true } },
    template: `
      <div role="menu" aria-label="Columns" class="baps-menu-panel" style="width:15rem; padding:var(--space-1) 0">
        <baps-menu-item control="checkbox" title="Name" [checked]="columns.name" (activated)="columns.name = !columns.name" />
        <baps-menu-item control="checkbox" title="Mandal" [checked]="columns.mandal" (activated)="columns.mandal = !columns.mandal" />
        <baps-menu-item control="checkbox" title="Phone" [checked]="columns.phone" (activated)="columns.phone = !columns.phone" />
        <baps-menu-item control="checkbox" title="Seva shift" [checked]="columns.shift" (activated)="columns.shift = !columns.shift" />
      </div>
    `,
  }),
};

/**
 * Shortcut menu (list item Shortcut=True, 1050:48093): the shortcut is shown
 * only; binding the keys is the app's job.
 */
export const ShortcutMenu: Story = {
  render: () => ({
    template: `
      <div role="menu" aria-label="Volunteer actions" class="baps-menu-panel" style="width:15rem; padding:var(--space-1) 0">
        <baps-menu-item title="View profile" shortcut="⌘K P" />
        <baps-menu-item title="Assign shift" shortcut="⌘S" />
        <baps-menu-item title="Send reminder" shortcut="⌘R" />
        <baps-menu-item title="Remove from team" shortcut="⌘⌫" severity="danger" />
      </div>
    `,
  }),
};

const integrationItems: BapsMenuModelItem[] = [
  { label: 'Google', description: 'Sabha calendar', imageUrl: logo('google-brand') },
  { label: 'Facebook', description: 'Event photos', imageUrl: logo('facebook-color') },
  { label: 'Figma', description: 'Poster designs', imageUrl: logo('figma-brand') },
  { label: 'Dribbble', description: 'Design inspiration', imageUrl: logo('dribbble-brand') },
];

/**
 * Integrations dropdown (list item Type=Integration): a logo and a second
 * line. A model with `imageUrl`, `avatarUrl`, `description` or `shortcut`
 * uses the kit's rich row.
 */
export const Integrations: Story = {
  render: () => ({
    props: { items: integrationItems },
    template: `
      <div style="padding:var(--space-6)">
        <baps-menu [model]="items" [popup]="false" header="Integrations" />
      </div>
    `,
  }),
};

/** Search dropdown: `filter` adds a search field that keeps the matching rows. */
export const Search: Story = {
  render: () => ({
    props: { items: integrationItems },
    template: `
      <div style="padding:var(--space-6)">
        <baps-menu [model]="items" [popup]="false" [filter]="true" filterPlaceholder="Search integrations" />
      </div>
    `,
  }),
};

/* ── Untitled dropdown triggers and advanced menus ─────────────────────── */

const optionItems: BapsMenuModelItem[] = [
  { label: 'Edit details', icon: 'pi pi-pencil' },
  { label: 'Duplicate event', icon: 'pi pi-copy' },
  { label: 'Archive', icon: 'pi pi-inbox' },
];

/** Button link trigger (Dropdown Type=Button link): a link-style button with a chevron. */
export const ButtonLink: Story = {
  render: () => ({
    props: { items: optionItems },
    template: `
      <div style="padding:var(--space-6)">
        <baps-button label="Options" [link]="true" icon="pi pi-chevron-down" iconPos="right" (click)="menu.toggle($event)" />
        <baps-menu #menu [model]="items" [popup]="true" />
      </div>
    `,
  }),
};

const advancedItems: BapsMenuModelItem[] = [
  { label: 'View profile', icon: 'pi pi-user', shortcut: '⌘K P' },
  { label: 'Settings', icon: 'pi pi-cog', shortcut: '⌘S' },
  { label: 'Keyboard shortcuts', icon: 'pi pi-bolt', shortcut: '?' },
  { separator: true },
  { label: 'My mandal', icon: 'pi pi-home', shortcut: '⌘K M' },
  { label: 'Invite volunteers', icon: 'pi pi-user-plus', shortcut: '⌘I' },
  { separator: true },
  { label: 'Help and support', icon: 'pi pi-question-circle' },
  { label: 'Sign out', icon: 'pi pi-sign-out', shortcut: '⌥⇧Q' },
];

/**
 * Icon advanced (Dropdown Type=Icon, advanced menu): the dots trigger opens
 * a menu with the avatar header, icons, shortcuts and separators. The kit
 * has no vertical-dots glyph, so it uses `more`.
 */
export const IconAdvanced: Story = {
  render: () => ({
    props: { items: advancedItems },
    template: `
      <div style="padding:var(--space-6)">
        <baps-button icon="more" [text]="true" [rounded]="true"
          ariaLabel="Account actions" (click)="menu.toggle($event)" />
        <baps-menu #menu [model]="items" [popup]="true">
          <baps-avatar-label-group bapsMenuHeader name="Nilesh Patel"
            supportingText="nilesh@example.org" statusDot="online" />
        </baps-menu>
      </div>
    `,
  }),
};

const integrationGroups: BapsMenuModelItem[] = [
  { label: 'Connected', items: integrationItems.slice(0, 2) },
  { label: 'Available', items: integrationItems.slice(2) },
];

/** Search advanced: a header, the search field and grouped rows. A group stays while one of its rows matches. */
export const SearchAdvanced: Story = {
  render: () => ({
    props: { items: integrationGroups },
    template: `
      <div style="padding:var(--space-6)">
        <baps-menu [model]="items" [popup]="false" header="Integrations" [filter]="true" filterPlaceholder="Search integrations" />
      </div>
    `,
  }),
};

/**
 * Account button (Dropdown Type=Avatar, button): the avatar, name and email
 * are the trigger. `baps-menu-account` resets the native button.
 */
export const AccountButton: Story = {
  render: () => ({
    props: { items: accountItems },
    template: `
      <div style="padding:var(--space-6)">
        <button type="button" class="baps-menu-account" aria-haspopup="menu" (click)="menu.toggle($event)">
          <baps-avatar-label-group name="Nilesh Patel" supportingText="nilesh@example.org" statusDot="online" />
          <span class="baps-menu-account__chevron pi pi-chevron-down" aria-hidden="true"></span>
        </button>
        <baps-menu #menu [model]="items" [popup]="true" />
      </div>
    `,
  }),
};

/**
 * Account card, sizes xs, sm and md (Untitled account card): the same
 * trigger in a bordered card. The card follows the label group's size
 * (sm, md, lg).
 */
export const AccountCard: Story = {
  render: () => ({
    props: { items: accountItems },
    template: `
      <div style="display:grid; gap:var(--space-4); width:calc(var(--space-16) * 4); padding:var(--space-6)">
        <button type="button" class="baps-menu-account baps-menu-account--card" aria-haspopup="menu" (click)="menu.toggle($event)">
          <baps-avatar-label-group size="sm" name="Nilesh Patel" supportingText="nilesh@example.org" />
          <span class="baps-menu-account__chevron pi pi-chevron-down" aria-hidden="true"></span>
        </button>
        <button type="button" class="baps-menu-account baps-menu-account--card" aria-haspopup="menu" (click)="menu.toggle($event)">
          <baps-avatar-label-group size="md" name="Nilesh Patel" supportingText="nilesh@example.org" />
          <span class="baps-menu-account__chevron pi pi-chevron-down" aria-hidden="true"></span>
        </button>
        <button type="button" class="baps-menu-account baps-menu-account--card" aria-haspopup="menu" (click)="menu.toggle($event)">
          <baps-avatar-label-group size="lg" name="Nilesh Patel" supportingText="nilesh@example.org" />
          <span class="baps-menu-account__chevron pi pi-chevron-down" aria-hidden="true"></span>
        </button>
        <baps-menu #menu [model]="items" [popup]="true" />
      </div>
    `,
  }),
};

const mandalItems: BapsMenuModelItem[] = [
  { label: 'Bal mandal' },
  { label: 'Kishore mandal' },
  { label: 'Yuvak mandal' },
  { separator: true },
  { label: 'Add a mandal', icon: 'pi pi-plus' },
];

/** Account breadcrumb: the last breadcrumb step switches between mandals. */
export const AccountBreadcrumb: Story = {
  render: () => ({
    props: { items: mandalItems },
    template: `
      <nav aria-label="Breadcrumb" style="display:flex; align-items:center; gap:var(--space-2); padding:var(--space-6)">
        <baps-link href="#" variant="secondary">Mandals</baps-link>
        <span aria-hidden="true">/</span>
        <button type="button" class="baps-menu-account" aria-haspopup="menu" aria-current="page" (click)="menu.toggle($event)">
          <baps-avatar-label-group size="sm" name="Bal mandal" />
          <span class="baps-menu-account__chevron pi pi-chevron-down" aria-hidden="true"></span>
        </button>
        <baps-menu #menu [model]="items" [popup]="true" />
      </nav>
    `,
  }),
};

/* ── Interactions ────────────────────────────────────────────────────────── */

export const OpenCloseInteraction: Story = {
  name: 'Interaction — open and dismiss',
  render: (args) => ({
    props: args,
    template: `
      <div style="padding:var(--space-6)">
        <baps-button label="Actions" [brand]="brand" (click)="menu.toggle($event)" />
        <baps-menu #menu [model]="model" [popup]="true" [brand]="brand" />
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);

    await userEvent.click(canvas.getByRole('button', { name: 'Actions' }));
    await waitFor(() => expect(page.getByText('Edit profile')).toBeVisible(), { timeout: 8000 });

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(page.queryByText('Edit profile')).not.toBeInTheDocument(), { timeout: 8000 });
  },
};
