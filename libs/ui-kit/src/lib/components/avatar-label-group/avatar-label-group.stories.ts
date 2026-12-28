import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';

import { BapsAvatarLabelGroup } from './avatar-label-group.component';

/**
 * Avatar label group — Untitled UI "Avatar label group" (82:2793): an avatar
 * beside a name and a supporting line, sm–xl, with an optional online or
 * company status. Colours follow the brand toolbar; no story pins a brand.
 */
const meta: Meta<BapsAvatarLabelGroup> = {
  title: 'Components/Molecules/Avatar Label Group',
  id: 'components-avatar-label-group',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsAvatarLabelGroup,
  decorators: [moduleMetadata({ imports: [BapsAvatarLabelGroup] })],
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/zXcpCj6tGToI8RVYKsSZll/?node-id=82-2793',
    },
  },
  argTypes: {
    size: { control: 'radio', options: ['sm', 'md', 'lg', 'xl'] },
    statusDot: { control: 'select', options: [false, 'online', 'offline'] },
    name: { control: 'text' },
    supportingText: { control: 'text' },
    image: { control: 'text' },
    companyImage: { control: 'text' },
  },
  args: {
    name: 'Nilesh Patel',
    supportingText: 'nilesh@example.org',
    size: 'md',
  },
};

export default meta;

type Story = StoryObj<BapsAvatarLabelGroup>;

export const Playground: Story = {
  render: (args) => ({
    props: args,
    template: `
      <baps-avatar-label-group [name]="name" [supportingText]="supportingText" [size]="size"
        [statusDot]="statusDot" [image]="image" [companyImage]="companyImage" />
    `,
  }),
};

/** The parking team for Diwali, as a mandal lead sees it. */
export const Example: Story = {
  render: () => ({
    template: `
      <div style="display:flex; flex-direction:column; gap:16px; max-width:20rem">
        <baps-avatar-label-group name="Nilesh Patel" supportingText="Parking lead" statusDot="online" />
        <baps-avatar-label-group name="Rajesh Shah" supportingText="Volunteer, gate 2" statusDot="offline" />
        <baps-avatar-label-group name="Hemant Desai" supportingText="Volunteer, gate 3" statusDot="online" />
      </div>
    `,
  }),
};

/** sm, md, lg and xl. */
export const Sizes: Story = {
  render: () => ({
    template: `
      <div style="display:flex; flex-direction:column; gap:16px">
        <baps-avatar-label-group size="sm" name="Nilesh Patel" supportingText="nilesh@example.org" />
        <baps-avatar-label-group size="md" name="Nilesh Patel" supportingText="nilesh@example.org" />
        <baps-avatar-label-group size="lg" name="Nilesh Patel" supportingText="nilesh@example.org" />
        <baps-avatar-label-group size="xl" name="Nilesh Patel" supportingText="nilesh@example.org" />
      </div>
    `,
  }),
};

/** Online indicator and company badge on the avatar. */
export const Status: Story = {
  render: () => ({
    template: `
      <div style="display:flex; flex-direction:column; gap:16px">
        <baps-avatar-label-group name="Nilesh Patel" supportingText="Parking lead" statusDot="online" />
        <baps-avatar-label-group name="Nilesh Patel" supportingText="Parking lead" companyImage="/favicon.svg" />
      </div>
    `,
  }),
};

/**
 * Inside a link it is interactive: tab to it and the avatar shows its focus
 * ring. On its own it takes no focus.
 */
export const Interactive: Story = {
  render: () => ({
    template: `
      <a href="#volunteer-nilesh" style="display:inline-flex; text-decoration:none; border-radius:8px; padding:4px">
        <baps-avatar-label-group name="Nilesh Patel" supportingText="View profile" />
      </a>
    `,
  }),
};
