import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';

import { BapsBadgeGroup } from './badge-group.component';

/** Badge group — Untitled UI "Badge group" (1046:8088), BAPS tag colours. */
const meta: Meta<BapsBadgeGroup> = {
  title: 'Components/Atoms/Badge Group',
  id: 'components-badge-group',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsBadgeGroup,
  decorators: [moduleMetadata({ imports: [BapsBadgeGroup] })],
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/zXcpCj6tGToI8RVYKsSZll/?node-id=1046-8088',
    },
  },
  argTypes: {
    badgePosition: { control: 'inline-radio', options: ['leading', 'trailing'] },
    color: { control: 'select', options: ['primary', 'gray', 'error', 'warning', 'success'] },
    size: { control: 'inline-radio', options: ['md', 'lg'] },
    arrow: { control: 'boolean' },
    theme: { control: 'inline-radio', options: ['light', 'modern'] },
  },
  args: {
    badge: 'New',
    message: 'Volunteer sign-up is open for the Diwali shibir',
    badgePosition: 'leading',
    color: 'primary',
    size: 'md',
    arrow: true,
    theme: 'light',
  },
};

export default meta;

type Story = StoryObj<BapsBadgeGroup>;

export const Playground: Story = {
  render: (args) => ({
    props: args,
    template: `<baps-badge-group [badge]="badge" [message]="message" [badgePosition]="badgePosition" [color]="color" [size]="size" [arrow]="arrow" [theme]="theme" />`,
  }),
};

/** Above a page heading: a link to what changed, wrapped in an anchor. */
export const Example: Story = {
  render: () => ({
    template: `
      <div style="display:flex; flex-direction:column; gap:0.75rem; align-items:flex-start">
        <a href="#" style="text-decoration:none">
          <baps-badge-group badge="New" message="Seat passes are now in the Shibir app" [arrow]="true" />
        </a>
        <h2 style="margin:0">Diwali shibir 2026</h2>
      </div>
    `,
  }),
};

/** badgePosition="leading" (default): badge, then message and arrow. */
export const Leading: Story = {
  render: () => ({
    template: `
      <div style="display:flex; flex-direction:column; gap:0.75rem; align-items:flex-start">
        <baps-badge-group badge="New" message="Volunteer sign-up is open" />
        <baps-badge-group badge="New" message="Volunteer sign-up is open" [arrow]="true" />
      </div>
    `,
  }),
};

/** badgePosition="trailing": message first, the badge closes the pill. */
export const Trailing: Story = {
  render: () => ({
    template: `
      <div style="display:flex; flex-direction:column; gap:0.75rem; align-items:flex-start">
        <baps-badge-group badge="Read more" message="Sabha timings have changed" badgePosition="trailing" />
        <baps-badge-group badge="Read more" message="Sabha timings have changed" badgePosition="trailing" [arrow]="true" />
      </div>
    `,
  }),
};

/** The five colours, mapped to the BAPS tag severities. */
export const Colors: Story = {
  render: () => ({
    template: `
      <div style="display:flex; flex-direction:column; gap:0.75rem; align-items:flex-start">
        <baps-badge-group color="primary" badge="New" message="Volunteer sign-up is open" [arrow]="true" />
        <baps-badge-group color="gray" badge="Note" message="The office is closed on Sunday" [arrow]="true" />
        <baps-badge-group color="error" badge="Error" message="Payment could not be completed" [arrow]="true" />
        <baps-badge-group color="warning" badge="Reminder" message="Registration closes on Friday" [arrow]="true" />
        <baps-badge-group color="success" badge="Done" message="Your seat pass is confirmed" [arrow]="true" />
      </div>
    `,
  }),
};

/** md (30px) and lg (32px). */
export const Sizes: Story = {
  render: () => ({
    template: `
      <div style="display:flex; flex-direction:column; gap:0.75rem; align-items:flex-start">
        <baps-badge-group size="md" badge="New" message="Volunteer sign-up is open" [arrow]="true" />
        <baps-badge-group size="lg" badge="New" message="Volunteer sign-up is open" [arrow]="true" />
        <baps-badge-group size="md" badge="Read more" message="Sabha timings have changed" badgePosition="trailing" [arrow]="true" />
        <baps-badge-group size="lg" badge="Read more" message="Sabha timings have changed" badgePosition="trailing" [arrow]="true" />
      </div>
    `,
  }),
};

/** theme="modern": a white pill with a grey ring; the colour is the dot in the badge. Leading and trailing, all five colours, md and lg. */
export const Modern: Story = {
  render: () => ({
    template: `
      <div style="display:grid; grid-template-columns:repeat(2, max-content); gap:0.75rem 2rem; align-items:start">
        <baps-badge-group theme="modern" color="primary" badge="New" message="Volunteer sign-up is open" [arrow]="true" />
        <baps-badge-group theme="modern" color="primary" badge="Read more" message="Sabha timings have changed" badgePosition="trailing" [arrow]="true" />
        <baps-badge-group theme="modern" color="gray" badge="Note" message="The office is closed on Sunday" [arrow]="true" />
        <baps-badge-group theme="modern" color="gray" badge="Details" message="The office is closed on Sunday" badgePosition="trailing" [arrow]="true" />
        <baps-badge-group theme="modern" color="error" badge="Error" message="Payment could not be completed" [arrow]="true" />
        <baps-badge-group theme="modern" color="error" badge="Retry" message="Payment could not be completed" badgePosition="trailing" [arrow]="true" />
        <baps-badge-group theme="modern" color="warning" badge="Reminder" message="Registration closes on Friday" [arrow]="true" />
        <baps-badge-group theme="modern" color="warning" badge="Register" message="Registration closes on Friday" badgePosition="trailing" [arrow]="true" />
        <baps-badge-group theme="modern" color="success" badge="Live" message="Sabha is streaming now" [arrow]="true" />
        <baps-badge-group theme="modern" color="success" badge="Watch" message="Sabha is streaming now" badgePosition="trailing" [arrow]="true" />
        <baps-badge-group theme="modern" size="lg" color="primary" badge="New" message="Volunteer sign-up is open" [arrow]="true" />
        <baps-badge-group theme="modern" size="lg" color="primary" badge="Read more" message="Sabha timings have changed" badgePosition="trailing" [arrow]="true" />
      </div>
    `,
  }),
};
