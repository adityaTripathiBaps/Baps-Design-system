/**
 * Framework snippets for the Activity Feed docs page.
 *
 * No Custom tab (Route B): the feed composes baps-avatar, baps-featured-icon,
 * baps-tag and baps-button, which a hand-written copy would have to repeat.
 *
 * Inputs: items, layout (divided | connected | spaced), variant (feed |
 * messages), ariaLabel (React: aria-label), brand. Output: actionClick
 * { item, index, key } (React: onActionClick).
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('activity-feed', false, '@org/ui-kit-react/styles')}

import { BapsActivityFeed, type BapsActivityItem } from '@org/ui-kit-react';`;

const FEED_TS = `[
  { name: 'Nilesh Patel', initials: 'NP', online: true, time: '2 mins ago', text: 'Signed up for', target: 'Diwali kitchen seva', unread: true },
  { name: 'Hetal Shah', initials: 'HS', time: '1 hour ago', text: 'Commented on', target: 'Sunday sabha plan', comment: 'The hall is booked from 5 PM. Can we start the bal sabha at 5:30?' },
  { name: 'Kiran Desai', initials: 'KD', time: '3 hours ago', text: 'Added a file to', target: 'Mandir event checklist', attachment: { name: 'Parking plan.pdf', size: '720 KB' } },
  { name: 'Event desk', icon: 'calendar', time: 'Yesterday', text: 'Moved', target: 'Annakut darshan', tags: [{ value: 'Rescheduled', severity: 'warn' }, { value: '2 November', severity: 'secondary' }] },
]`;

const REQUESTS_TS = `[
  { name: 'Ravi Mehta', initials: 'RM', time: '10 mins ago', text: 'Asked to join', target: 'Parking seva', unread: true,
    actions: [{ label: 'Decline', key: 'decline' }, { label: 'Approve', key: 'approve', severity: 'primary' }] },
]`;

const MESSAGES_TS = `[
  { name: 'Hetal Shah', initials: 'HS', time: 'Thursday 10:16 AM', comment: 'Are the volunteer badges ready for Sunday?' },
  { name: 'You', initials: 'YO', self: true, time: 'Thursday 10:20 AM', comment: 'Yes, 120 printed. I will bring them to the mandir on Saturday.' },
  { name: 'Hetal Shah', initials: 'HS', time: 'Thursday 10:22 AM', attachment: { name: 'Seva roster.xlsx', size: '48 KB' } },
]`;

const set = (data: string, primeng: string, jsx: string, client = false) => ({
  primeng: `<!-- component.ts:
items: BapsActivityItem[] = ${data};
-->
${primeng}`,
  react: `${SETUP}

const ITEMS: BapsActivityItem[] = ${data};

export function Example() {
  return (
${jsx}
  );
}`,
  next: `${client ? "'use client'; // passes a click handler\n\n" : ''}${SETUP}

const ITEMS: BapsActivityItem[] = ${data};

export default function Example() {
  return (
${jsx}
  );
}`,
});

const feed = (layout: string) =>
  set(
    FEED_TS,
    `<baps-activity-feed ariaLabel="Recent activity" [items]="items" layout="${layout}" />`,
    `    <BapsActivityFeed aria-label="Recent activity" items={ITEMS} layout="${layout}" />`,
  );

export const activityFeedSnippets: Record<string, SnippetSet> = {
  Playground: feed('divided'),
  Divided: feed('divided'),
  Connected: feed('connected'),
  Spaced: feed('spaced'),
  WithActions: set(
    REQUESTS_TS,
    `<baps-activity-feed ariaLabel="Seva requests" [items]="items" (actionClick)="onAction($event)" />`,
    `    <BapsActivityFeed aria-label="Seva requests" items={ITEMS} onActionClick={({ item, key }) => console.log(item.name, key)} />`,
    true,
  ),
  Messages: set(
    MESSAGES_TS,
    `<baps-activity-feed ariaLabel="Messages with Hetal Shah" [items]="items" variant="messages" layout="spaced" />`,
    `    <BapsActivityFeed aria-label="Messages with Hetal Shah" items={ITEMS} variant="messages" layout="spaced" />`,
  ),
};
