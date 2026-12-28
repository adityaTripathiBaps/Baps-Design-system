import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { action } from '@storybook/addon-actions';

import { BapsMessageComposer } from './message-composer.component';
import { BapsMessageThread, type BapsChatAuthor, type BapsChatMessage } from './message-thread.component';

/**
 * Messaging — Untitled UI "Messaging": the message thread and its composer.
 * Colours follow the brand toolbar; no story pins a brand. "Today" is fixed
 * at 3 November 2026 so the date dividers read the same on every run.
 */
const TODAY = new Date(2026, 10, 3, 12, 0);
const t = (day: number, h: number, m: number) => new Date(2026, 10, day, h, m);

const NILESH: BapsChatAuthor = { id: 'u-nilesh', name: 'Nilesh Patel' };
const HETAL: BapsChatAuthor = { id: 'u-hetal', name: 'Hetal Shah', status: 'online' };
const ARJUN: BapsChatAuthor = { id: 'u-arjun', name: 'Arjun Mehta', status: 'offline' };

/** A second of silence, so the voice-message player has a real source without shipping a file. */
const SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
const PHOTO = 'https://primefaces.org/cdn/primeng/images/demo/galleria/galleria5.jpg';

const CONVERSATION: BapsChatMessage[] = [
  { id: 'c1', author: HETAL, sentAt: t(2, 18, 0), text: 'Jai Swaminarayan. Yuva sabha starts at 6:30 PM tomorrow in the main hall.' },
  { id: 'c2', author: NILESH, sentAt: t(2, 18, 4), text: 'Thank you, I will bring the attendance sheets.', status: 'read' },
  { id: 'c3', author: HETAL, sentAt: t(3, 9, 0), text: 'Can you cover kitchen seva this morning?' },
  { id: 'c4', author: HETAL, sentAt: t(3, 9, 1), text: 'Only until 11:00 AM. Arjun takes over after that.', reactions: [{ emoji: '🙏', count: 2, reacted: true, label: 'Folded hands, 2 people including you' }, { emoji: '👍', count: 1 }] },
  { id: 'c5', author: NILESH, sentAt: t(3, 9, 5), text: 'Yes, I will be there by 9:30.', replyTo: { author: 'Hetal Shah', text: 'Can you cover kitchen seva this morning?' }, status: 'read' },
  { id: 'c6', author: ARJUN, sentAt: t(3, 9, 40), attachment: { kind: 'file', name: 'Kitchen-seva-roster.pdf', size: 1_240_000 } },
  { id: 'c7', author: ARJUN, sentAt: t(3, 9, 41), text: 'Here is the roster for this week.' },
  { id: 'c8', author: NILESH, sentAt: t(3, 10, 2), attachment: { kind: 'audio', src: SILENCE, duration: 42 }, status: 'delivered' },
];

const meta: Meta<BapsMessageThread> = {
  title: 'Components/Organisms/Messaging',
  id: 'components-messaging',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsMessageThread,
  subcomponents: { BapsMessageComposer },
  decorators: [moduleMetadata({ imports: [BapsMessageThread, BapsMessageComposer] })],
  argTypes: {
    youLabel: { control: 'text' },
    ariaLabel: { control: 'text' },
  },
  args: {
    youLabel: 'You',
    ariaLabel: 'Conversation',
  },
};

export default meta;

type Story = StoryObj<BapsMessageThread>;

const thread = (messages: BapsChatMessage[], extra = '') => ({
  props: { messages, today: TODAY, onReactionToggle: action('reactionToggle') },
  template: `<baps-message-thread [messages]="messages" currentUserId="u-nilesh" [today]="today"${extra} (reactionToggle)="onReactionToggle($event)" />`,
});

export const Playground: Story = {
  render: (args) => ({
    props: { ...args, messages: CONVERSATION, today: TODAY, onReactionToggle: action('reactionToggle') },
    template: `<baps-message-thread [messages]="messages" currentUserId="u-nilesh" [today]="today" [youLabel]="youLabel" [ariaLabel]="ariaLabel" (reactionToggle)="onReactionToggle($event)" />`,
  }),
};

/** A seva coordination chat: thread, typing indicator and the composer with tools. */
export const Example: Story = {
  render: () => ({
    props: { messages: CONVERSATION, today: TODAY, typing: HETAL, onSend: action('send'), onReactionToggle: action('reactionToggle') },
    template: `
      <div style="display:flex; flex-direction:column; gap:var(--space-4); max-width:40rem">
        <baps-message-thread [messages]="messages" currentUserId="u-nilesh" [today]="today" [typing]="typing" (reactionToggle)="onReactionToggle($event)" />
        <baps-message-composer variant="toolbar" (send)="onSend($event)" />
      </div>
    `,
  }),
};

/** Incoming on the left with avatar, name and presence; outgoing on the right in the brand colour. */
export const IncomingAndOutgoing: Story = {
  render: () =>
    thread([
      { id: 'a1', author: HETAL, sentAt: t(3, 9, 0), text: 'Are the prasad boxes ready for the evening sabha?' },
      { id: 'a2', author: NILESH, sentAt: t(3, 9, 3), text: 'Yes, 240 boxes are packed and labelled.' },
    ]),
};

/** Messages from one person within five minutes share one avatar and name. */
export const GroupedMessages: Story = {
  render: () =>
    thread([
      { id: 'g1', author: ARJUN, sentAt: t(3, 8, 0), text: 'Parking seva briefing at 5:00 PM.' },
      { id: 'g2', author: ARJUN, sentAt: t(3, 8, 1), text: 'Please collect your vest from the office first.' },
      { id: 'g3', author: ARJUN, sentAt: t(3, 8, 2), text: 'Gate 2 opens at 5:30 PM.' },
    ]),
};

/** A divider names the day before its first message: Today, Yesterday, or the full date. */
export const DateDivider: Story = {
  render: () =>
    thread([
      { id: 'd1', author: HETAL, sentAt: t(1, 19, 0), text: 'Bal sabha photos are on the shared drive.' },
      { id: 'd2', author: HETAL, sentAt: t(2, 18, 0), text: 'Mahila sabha moves to the east hall tomorrow.' },
      { id: 'd3', author: NILESH, sentAt: t(3, 9, 0), text: 'Noted, I have updated the signboard.' },
    ]),
};

/** Reaction chips toggle; the pressed one is the current user's. */
export const Reactions: Story = {
  render: () =>
    thread([
      {
        id: 'r1',
        author: HETAL,
        sentAt: t(3, 9, 0),
        text: 'Annakut preparations are complete. Thank you to every volunteer.',
        reactions: [
          { emoji: '🙏', count: 12, reacted: true, label: 'Folded hands, 12 people including you' },
          { emoji: '👏', count: 5, label: 'Clapping, 5 people' },
          { emoji: '❤️', count: 3, label: 'Heart, 3 people' },
        ],
      },
    ]),
};

/** A reply quotes the message it answers. */
export const Reply: Story = {
  render: () =>
    thread([
      { id: 'q1', author: HETAL, sentAt: t(3, 9, 0), text: 'Who can drive the seniors to the mandir on Sunday?' },
      { id: 'q2', author: NILESH, sentAt: t(3, 9, 4), text: 'I can take four people from Maninagar.', replyTo: { author: 'Hetal Shah', text: 'Who can drive the seniors to the mandir on Sunday?' } },
    ]),
};

/** A file shows its type, name and size. */
export const FileAttachment: Story = {
  render: () =>
    thread([
      { id: 'f1', author: ARJUN, sentAt: t(3, 9, 40), attachment: { kind: 'file', name: 'Shibir-registration.xlsx', size: 384_000 } },
      { id: 'f2', author: ARJUN, sentAt: t(3, 9, 41), text: 'Registrations close on 10 November.' },
    ]),
};

/** A voice message: play button, waveform and length. The player is a native audio element. */
export const VoiceMessage: Story = {
  render: () =>
    thread([
      { id: 'v1', author: HETAL, sentAt: t(3, 10, 0), attachment: { kind: 'audio', src: SILENCE, duration: 65 } },
      { id: 'v2', author: NILESH, sentAt: t(3, 10, 2), attachment: { kind: 'audio', src: SILENCE, duration: 12 }, status: 'read' },
    ]),
};

/** An image keeps its own proportions, up to 320px wide. */
export const ImageMessage: Story = {
  render: () =>
    thread([
      { id: 'i1', author: HETAL, sentAt: t(3, 10, 0), attachment: { kind: 'image', src: PHOTO, alt: 'Sample landscape photo' } },
      { id: 'i2', author: HETAL, sentAt: t(3, 10, 1), text: 'View from the shibir campsite.' },
    ]),
};

/** A link preview: site, title and description, opening in a new tab. */
export const LinkPreview: Story = {
  render: () =>
    thread([
      { id: 'l1', author: NILESH, sentAt: t(3, 11, 0), text: 'Festival timings are on the website.' },
      {
        id: 'l2',
        author: NILESH,
        sentAt: t(3, 11, 0),
        attachment: { kind: 'link', url: 'https://www.baps.org', site: 'baps.org', title: 'BAPS Swaminarayan Sanstha', description: 'Mandirs, festivals and satsang activities around the world.' },
        status: 'sent',
      },
    ]),
};

/** Read receipts on outgoing messages: sending, sent, delivered, read. */
export const ReadReceipts: Story = {
  render: () =>
    thread([
      { id: 's1', author: NILESH, sentAt: t(3, 11, 0), text: 'Sabha hall is unlocked.', status: 'read' },
      { id: 's2', author: NILESH, sentAt: t(3, 11, 10), text: 'Sound system is on.', status: 'delivered' },
      { id: 's3', author: NILESH, sentAt: t(3, 11, 20), text: 'Chairs are set for 300.', status: 'sent' },
      { id: 's4', author: NILESH, sentAt: t(3, 11, 30), text: 'Leaving for the station now.', status: 'sending' },
    ]),
};

/** The typing indicator: three dots that fade in turn, held still under reduced motion. */
export const TypingIndicator: Story = {
  render: () => ({
    props: { messages: [{ id: 'ti1', author: NILESH, sentAt: t(3, 9, 0), text: 'Is the kitchen roster final?' }], today: TODAY, typing: HETAL },
    template: `<baps-message-thread [messages]="messages" currentUserId="u-nilesh" [today]="today" [typing]="typing" />`,
  }),
};

/** Composer: text and Send. Enter sends, Shift + Enter adds a line. */
export const ComposerSimple: Story = {
  render: () => ({
    props: { onSend: action('send') },
    template: `<baps-message-composer (send)="onSend($event)" />`,
  }),
};

/** Composer with attach, emoji and mention. */
export const ComposerWithToolbar: Story = {
  render: () => ({
    props: { onSend: action('send'), onAttach: action('attach'), onEmoji: action('emoji'), onMention: action('mention') },
    template: `<baps-message-composer variant="toolbar" (send)="onSend($event)" (attach)="onAttach()" (emoji)="onEmoji()" (mention)="onMention()" />`,
  }),
};

/** Composer with formatting: bold, italic, link and lists write Markdown into the text. */
export const ComposerWithFormatting: Story = {
  render: () => ({
    props: { onSend: action('send') },
    template: `<baps-message-composer variant="formatting" placeholder="Write an announcement" (send)="onSend($event)" />`,
  }),
};
