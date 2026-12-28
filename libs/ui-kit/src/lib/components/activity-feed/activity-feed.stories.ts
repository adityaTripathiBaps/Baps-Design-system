import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { expect, fn, userEvent, within } from '@storybook/test';

import { BapsActivityFeed, type BapsActivityItem } from './activity-feed.component';

/**
 * Activity feed — Untitled UI activity feeds: divided, connected (timeline)
 * and spaced layouts, items with a comment, file, tags or actions, and a
 * messages variant. Every story binds `[brand]="brand"`; none pins a brand.
 */
const FEED: BapsActivityItem[] = [
  { name: 'Nilesh Patel', initials: 'NP', online: true, time: '2 mins ago', text: 'Signed up for', target: 'Diwali kitchen seva', unread: true },
  {
    name: 'Hetal Shah',
    initials: 'HS',
    time: '1 hour ago',
    text: 'Commented on',
    target: 'Sunday sabha plan',
    comment: 'The hall is booked from 5 PM. Can we start the bal sabha at 5:30?',
  },
  {
    name: 'Kiran Desai',
    initials: 'KD',
    time: '3 hours ago',
    text: 'Added a file to',
    target: 'Mandir event checklist',
    attachment: { name: 'Parking plan.pdf', size: '720 KB' },
  },
  {
    name: 'Event desk',
    icon: 'calendar',
    time: 'Yesterday',
    text: 'Moved',
    target: 'Annakut darshan',
    tags: [
      { value: 'Rescheduled', severity: 'warn' },
      { value: '2 November', severity: 'secondary' },
    ],
  },
];

const REQUESTS: BapsActivityItem[] = [
  {
    name: 'Ravi Mehta',
    initials: 'RM',
    time: '10 mins ago',
    text: 'Asked to join',
    target: 'Parking seva',
    actions: [
      { label: 'Decline', key: 'decline' },
      { label: 'Approve', key: 'approve', severity: 'primary' },
    ],
    unread: true,
  },
  {
    name: 'Priya Joshi',
    initials: 'PJ',
    time: '1 hour ago',
    text: 'Asked to join',
    target: 'Kitchen seva',
    actions: [
      { label: 'Decline', key: 'decline' },
      { label: 'Approve', key: 'approve', severity: 'primary' },
    ],
  },
];

const MESSAGES: BapsActivityItem[] = [
  { name: 'Hetal Shah', initials: 'HS', time: 'Thursday 10:16 AM', comment: 'Are the volunteer badges ready for Sunday?' },
  { name: 'You', initials: 'YO', self: true, time: 'Thursday 10:20 AM', comment: 'Yes, 120 printed. I will bring them to the mandir on Saturday.' },
  { name: 'Hetal Shah', initials: 'HS', time: 'Thursday 10:22 AM', attachment: { name: 'Seva roster.xlsx', size: '48 KB' } },
];

const meta: Meta<BapsActivityFeed & { onAction?: (event: unknown) => void }> = {
  title: 'Components/Molecules/Activity Feed',
  id: 'components-activity-feed',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsActivityFeed,
  decorators: [moduleMetadata({ imports: [BapsActivityFeed] })],
  argTypes: {
    brand: { control: 'select', options: ['mybky', 'sampark'] },
    layout: { control: 'select', options: ['divided', 'connected', 'spaced'] },
    variant: { control: 'select', options: ['feed', 'messages'] },
    ariaLabel: { control: 'text' },
    onAction: { action: 'actionClick' },
  },
  args: {
    layout: 'divided',
    variant: 'feed',
    ariaLabel: 'Recent activity',
  },
};

export default meta;
type Story = StoryObj<BapsActivityFeed>;
/** Interaction stories add an fn() spy, which the plain input-typed args reject. */
type SpyStory = StoryObj<BapsActivityFeed & { onAction: (event: unknown) => void }>;

const WIDTH = 'max-width:30rem';

export const Playground: Story = {
  render: (args) => ({
    props: { ...args, items: FEED },
    template: `<baps-activity-feed [brand]="brand" [items]="items" [layout]="layout" [variant]="variant" [ariaLabel]="ariaLabel" style="${WIDTH}" />`,
  }),
};

/** Hairlines between items. The default. */
export const Divided: Story = {
  render: (args) => ({
    props: { brand: args.brand, items: FEED },
    template: `<baps-activity-feed [brand]="brand" [items]="items" layout="divided" ariaLabel="Recent activity" style="${WIDTH}" />`,
  }),
};

/** A timeline line joins the avatars. */
export const Connected: Story = {
  render: (args) => ({
    props: { brand: args.brand, items: FEED },
    template: `<baps-activity-feed [brand]="brand" [items]="items" layout="connected" ariaLabel="Recent activity" style="${WIDTH}" />`,
  }),
};

/** Space between items and no lines, for a roomy panel. */
export const Spaced: Story = {
  render: (args) => ({
    props: { brand: args.brand, items: FEED },
    template: `<baps-activity-feed [brand]="brand" [items]="items" layout="spaced" ariaLabel="Recent activity" style="${WIDTH}" />`,
  }),
};

/** Items that need a decision carry buttons. */
export const WithActions: Story = {
  render: (args) => ({
    props: { brand: args.brand, items: REQUESTS },
    template: `<baps-activity-feed [brand]="brand" [items]="items" ariaLabel="Seva requests" style="${WIDTH}" />`,
  }),
};

/** A conversation: each comment in a bubble, your own on the right. */
export const Messages: Story = {
  render: (args) => ({
    props: { brand: args.brand, items: MESSAGES },
    template: `<baps-activity-feed [brand]="brand" [items]="items" variant="messages" layout="spaced" ariaLabel="Messages with Hetal Shah" style="${WIDTH}" />`,
  }),
};

export const ActionInteraction: SpyStory = {
  name: 'Interaction — action',
  args: { onAction: fn() },
  render: (args) => ({
    props: { brand: args.brand, items: REQUESTS.slice(0, 1), onAction: args.onAction },
    template: `<baps-activity-feed [brand]="brand" [items]="items" ariaLabel="Seva requests" (actionClick)="onAction($event)" style="${WIDTH}" />`,
  }),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('list', { name: 'Seva requests' })).toBeTruthy();
    await userEvent.click(canvas.getByRole('button', { name: 'Approve' }));
    await expect(args.onAction).toHaveBeenCalledWith(expect.objectContaining({ index: 0, key: 'approve' }));
  },
};
