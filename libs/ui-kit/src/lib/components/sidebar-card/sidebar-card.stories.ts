import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';

import { BapsAvatarLabelGroup } from '../avatar-label-group/avatar-label-group.component';
import { BapsButton } from '../button/button.component';
import { BapsFeaturedIcon } from '../featured-icon/featured-icon.component';
import { BapsQrCode } from '../qr-code/qr-code.component';
import { BapsUtilityButton } from '../utility-button/utility-button.component';
import { BapsSidebarCard } from './sidebar-card.component';

const PHOTO = 'https://primefaces.org/cdn/primeng/images/demo/avatar/asiyajavayant.png';
const IMAGE = 'https://picsum.photos/id/1040/600/300';

/**
 * Sidebar card — the Untitled UI sidebar featured cards, built from one
 * component and its slots. Colours follow the brand toolbar; no story pins
 * a brand. Each story sits in a 17rem column, the width of a sidebar footer.
 */
const meta: Meta<BapsSidebarCard> = {
  title: 'Components/Molecules/Sidebar Card',
  id: 'components-sidebar-card',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsSidebarCard,
  decorators: [
    moduleMetadata({ imports: [BapsSidebarCard, BapsButton, BapsFeaturedIcon, BapsQrCode, BapsAvatarLabelGroup, BapsUtilityButton] }),
  ],
  argTypes: {
    tone: { control: 'inline-radio', options: ['default', 'brand', 'outline'] },
    layout: { control: 'inline-radio', options: ['stack', 'row'] },
    progress: { control: { type: 'range', min: 0, max: 100, step: 1 } },
    dismissible: { control: 'boolean' },
    heading: { control: 'text' },
    text: { control: 'text' },
  },
  args: {
    heading: 'Seva hours used',
    text: "Your team has used 80% of this month's volunteer hours.",
    progress: 80,
    tone: 'default',
    layout: 'stack',
    dismissible: true,
  },
};

export default meta;

type Story = StoryObj<BapsSidebarCard>;

const column = (inner: string) => `<div style="width:17rem">
  ${inner}
</div>`;

export const Playground: Story = {
  render: (args) => ({
    props: args,
    template: column(
      `<baps-sidebar-card [heading]="heading" [text]="text" [progress]="progress" [tone]="tone" [layout]="layout" [dismissible]="dismissible" />`,
    ),
  }),
};

/** Usage: how much of a quota is used, with a progress bar. */
export const Usage: Story = {
  render: () => ({
    template: column(`<baps-sidebar-card heading="Seva hours used" text="Your team has used 80% of this month's volunteer hours." [progress]="80" [dismissible]="true">
    <div bapsSidebarCardActions>
      <baps-button [link]="true" severity="secondary" label="Dismiss" />
      <baps-button [link]="true" label="View report" />
    </div>
  </baps-sidebar-card>`),
  }),
};

/** Upgrade: a call to action on the brand tint. */
export const Upgrade: Story = {
  render: () => ({
    template: column(`<baps-sidebar-card tone="brand" heading="Volunteer seats nearly full" text="Your mandir has used 18 of 20 seats. Ask the admin team for more before the shibir.">
    <div bapsSidebarCardActions>
      <baps-button [link]="true" label="Request more seats" />
    </div>
  </baps-sidebar-card>`),
  }),
};

/** New feature: an image above the announcement. */
export const NewFeature: Story = {
  render: () => ({
    template: column(`<baps-sidebar-card image="${IMAGE}" heading="New: sabha attendance by QR" text="Volunteers can now mark attendance by scanning the hall's code." [dismissible]="true">
    <div bapsSidebarCardActions>
      <baps-button [link]="true" severity="secondary" label="Dismiss" />
      <baps-button [link]="true" label="What's new" />
    </div>
  </baps-sidebar-card>`),
  }),
};

/** Survey: a featured icon and one action. */
export const Survey: Story = {
  render: () => ({
    template: column(`<baps-sidebar-card heading="How was this year's shibir?" text="Two minutes of feedback helps the karyakars plan the next one." [dismissible]="true">
    <baps-featured-icon bapsSidebarCardMedia icon="chat" severity="primary" size="md" />
    <div bapsSidebarCardActions>
      <baps-button [link]="true" label="Take the survey" />
    </div>
  </baps-sidebar-card>`),
  }),
};

/** Cookie notice: two actions, no dismiss X (a choice is required). */
export const Cookies: Story = {
  render: () => ({
    template: column(`<baps-sidebar-card tone="outline" heading="Cookies" text="We use cookies to keep you signed in and to count page visits. Nothing is shared.">
    <div bapsSidebarCardActions>
      <baps-button [link]="true" severity="secondary" label="Settings" />
      <baps-button [link]="true" label="Accept" />
    </div>
  </baps-sidebar-card>`),
  }),
};

/** Referral: invite someone to join. */
export const Referral: Story = {
  render: () => ({
    template: column(`<baps-sidebar-card heading="Invite a volunteer" text="Know someone who wants to help with annakut seva? Send them the sign-up link.">
    <baps-featured-icon bapsSidebarCardMedia icon="user-plus" severity="success" size="md" />
    <div bapsSidebarCardActions>
      <baps-button [link]="true" label="Copy invite link" />
    </div>
  </baps-sidebar-card>`),
  }),
};

/** Image: a picture with a caption and no actions. */
export const ImageCard: Story = {
  render: () => ({
    template: column(`<baps-sidebar-card image="${IMAGE}" imageAlt="Mandir courtyard at dusk" heading="Diwali annakut photos" text="The photo album from Sunday is ready to view." />`),
  }),
};

/** App download: a QR code in the media slot. */
export const AppDownload: Story = {
  render: () => ({
    template: column(`<baps-sidebar-card heading="Get the mobile app" text="Scan to install it on your phone and get sabha reminders.">
    <baps-qr-code bapsSidebarCardMedia value="https://www.baps.org" ariaLabel="QR code to install the app" />
  </baps-sidebar-card>`),
  }),
};

/** Onboarding steps: progress plus a checklist in the default slot. */
export const Onboarding: Story = {
  render: () => ({
    template: column(`<baps-sidebar-card heading="Set up your profile" text="2 of 5 steps done" [progress]="40" progressLabel="Profile set-up, 2 of 5 steps">
    <ul style="display:grid; gap:var(--space-2); margin:0; padding:0; list-style:none">
      <li>✓ Add your photo</li>
      <li>✓ Choose your mandir</li>
      <li>Pick your seva areas</li>
      <li>Add an emergency contact</li>
      <li>Read the volunteer guide</li>
    </ul>
  </baps-sidebar-card>`),
  }),
};

/** Message: who wrote, what they said, and a reply action. */
export const Message: Story = {
  render: () => ({
    template: column(`<baps-sidebar-card text="Can you cover parking seva on Sunday? Two volunteers are away." [dismissible]="true">
    <baps-avatar-label-group bapsSidebarCardMedia size="sm" name="Hetal Shah" supportingText="Parking coordinator" image="${PHOTO}" />
    <div bapsSidebarCardActions>
      <baps-button [link]="true" label="Reply" />
    </div>
  </baps-sidebar-card>`),
  }),
};

/** Event: an upcoming sabha with an add-to-calendar action. */
export const Event: Story = {
  render: () => ({
    template: column(`<baps-sidebar-card tone="brand" heading="Yuva sabha, Sunday 5 pm" text="Main mandir hall. Bring a friend.">
    <baps-featured-icon bapsSidebarCardMedia icon="calendar" severity="primary" size="md" />
    <div bapsSidebarCardActions>
      <baps-button [link]="true" label="Add to calendar" />
    </div>
  </baps-sidebar-card>`),
  }),
};

/** Account: layout="row", tone="outline" — the signed-in person at the foot of a sidebar. */
export const Account: Story = {
  render: () => ({
    template: column(`<baps-sidebar-card layout="row" tone="outline">
    <baps-avatar-label-group size="md" name="Nilesh Patel" supportingText="nilesh@example.org" image="${PHOTO}" />
    <baps-utility-button bapsSidebarCardActions icon="logout" tooltip="Sign out" />
  </baps-sidebar-card>`),
  }),
};
