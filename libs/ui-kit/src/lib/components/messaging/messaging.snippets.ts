/**
 * Framework snippets for the Messaging docs page.
 *
 *   outgoing (author.id === currentUserId) -> baps-message-thread__message--outgoing
 *   continued (same author, < 5 min)       -> baps-message-thread__message--continued
 *   variant="toolbar"                       -> baps-message-composer--toolbar
 *   brand="sampark"                         -> baps-sampark (or a page-wide .baps-ds-sampark)
 *
 * Reaction emoji are written as escapes (\\u{1F64F}): they are user content,
 * not UI copy, but check-snippets applies the content-voice no-emoji rule to
 * every literal. Open decision, reported with the component.
 *
 * No Custom tab: grouping, dividers and the voice player are behaviour, not
 * markup to paste. The React port renders the same classes.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const AUTHORS = `const nilesh: BapsChatAuthor = { id: 'u-nilesh', name: 'Nilesh Patel' };
const hetal: BapsChatAuthor = { id: 'u-hetal', name: 'Hetal Shah', status: 'online' };
const arjun: BapsChatAuthor = { id: 'u-arjun', name: 'Arjun Mehta', status: 'offline' };`;

const angularThread = (messages: string, extra = ''): string => `import { Component } from '@angular/core';
import { BapsMessageThread, type BapsChatAuthor, type BapsChatMessage, type BapsChatReactionToggle } from '@org/ui-kit';

${AUTHORS}

@Component({
  selector: 'app-seva-chat',
  imports: [BapsMessageThread],
  template: \`<baps-message-thread [messages]="messages" currentUserId="u-nilesh"${extra} (reactionToggle)="toggle($event)" />\`,
})
export class SevaChat {
  hetal = hetal;
  messages: BapsChatMessage[] = ${messages};

  toggle({ message, reaction }: BapsChatReactionToggle): void {
    console.log('Toggle', reaction.emoji, 'on', message.id);
  }
}`;

const SETUP = `${setupFor('messaging', false, '@org/ui-kit-react/styles')}

import { BapsMessageThread, type BapsChatAuthor, type BapsChatMessage } from '@org/ui-kit-react';`;

const reactThread = (name: string, messages: string, extra = ''): Pick<SnippetSet, 'react' | 'next'> => {
  const body = `${AUTHORS}

const messages: BapsChatMessage[] = ${messages};

export function ${name}() {
  return (
    <BapsMessageThread
      messages={messages}
      currentUserId="u-nilesh"${extra}
      onReactionToggle={({ message, reaction }) => console.log('Toggle', reaction.emoji, 'on', message.id)}
    />
  );
}`;
  return {
    react: `${SETUP}

${body}`,
    next: `'use client'; // the voice player keeps its playing state

${SETUP}

${body.replace(`export function ${name}`, `export default function ${name}`)}`,
  };
};

const thread = (name: string, messages: string): SnippetSet => ({ primeng: angularThread(messages), ...reactThread(name, messages) });

const composer = (name: string, attrs: string, props: string): SnippetSet => {
  const react = `${setupFor('messaging', false, '@org/ui-kit-react/styles')}

import { BapsMessageComposer } from '@org/ui-kit-react';

export function ${name}() {
  return <BapsMessageComposer${props} onSend={(text) => console.log('Send', text)} />;
}`;
  return {
    primeng: `<baps-message-composer${attrs} (send)="post($event)" />`,
    react,
    next: `'use client'; // the composer keeps its draft in state

${react.replace(`export function ${name}`, `export default function ${name}`)}`,
  };
};

const at = (day: number, h: number, m: number) => `new Date(2026, 10, ${day}, ${h}, ${m})`;

const CONVERSATION = `[
  { id: 'c1', author: hetal, sentAt: ${at(3, 9, 0)}, text: 'Can you cover kitchen seva this morning?' },
  { id: 'c2', author: hetal, sentAt: ${at(3, 9, 1)}, text: 'Only until 11:00 AM.', reactions: [{ emoji: '\\u{1F64F}', count: 2, reacted: true, label: 'Folded hands, 2 people including you' }] },
  { id: 'c3', author: nilesh, sentAt: ${at(3, 9, 5)}, text: 'Yes, I will be there by 9:30.', replyTo: { author: 'Hetal Shah', text: 'Can you cover kitchen seva this morning?' }, status: 'read' },
  { id: 'c4', author: arjun, sentAt: ${at(3, 9, 40)}, attachment: { kind: 'file', name: 'Kitchen-seva-roster.pdf', size: 1240000 } },
]`;

const TYPING = `[{ id: 't1', author: nilesh, sentAt: ${at(3, 9, 0)}, text: 'Is the kitchen roster final?' }]`;

export const messagingSnippets: Record<string, SnippetSet> = {
  Playground: thread('SevaChat', CONVERSATION),
  Example: {
    primeng: `${angularThread(CONVERSATION, ' [typing]="hetal"')}

<!-- under the thread -->
<baps-message-composer variant="toolbar" (send)="post($event)" />`,
    ...reactThread('SevaChat', CONVERSATION, `
      typing={hetal}`),
  },
  IncomingAndOutgoing: thread(
    'PrasadChat',
    `[
  { id: 'a1', author: hetal, sentAt: ${at(3, 9, 0)}, text: 'Are the prasad boxes ready for the evening sabha?' },
  { id: 'a2', author: nilesh, sentAt: ${at(3, 9, 3)}, text: 'Yes, 240 boxes are packed and labelled.' },
]`,
  ),
  GroupedMessages: thread(
    'BriefingChat',
    `[
  { id: 'g1', author: arjun, sentAt: ${at(3, 8, 0)}, text: 'Parking seva briefing at 5:00 PM.' },
  { id: 'g2', author: arjun, sentAt: ${at(3, 8, 1)}, text: 'Please collect your vest from the office first.' },
  { id: 'g3', author: arjun, sentAt: ${at(3, 8, 2)}, text: 'Gate 2 opens at 5:30 PM.' },
]`,
  ),
  DateDivider: thread(
    'NoticeChat',
    `[
  { id: 'd1', author: hetal, sentAt: ${at(2, 18, 0)}, text: 'Mahila sabha moves to the east hall tomorrow.' },
  { id: 'd2', author: nilesh, sentAt: ${at(3, 9, 0)}, text: 'Noted, I have updated the signboard.' },
]`,
  ),
  Reactions: thread(
    'ThanksChat',
    `[
  {
    id: 'r1',
    author: hetal,
    sentAt: ${at(3, 9, 0)},
    text: 'Annakut preparations are complete. Thank you to every volunteer.',
    reactions: [
      { emoji: '\\u{1F64F}', count: 12, reacted: true, label: 'Folded hands, 12 people including you' },
      { emoji: '\\u{1F44F}', count: 5, label: 'Clapping, 5 people' },
    ],
  },
]`,
  ),
  Reply: thread(
    'DriverChat',
    `[
  { id: 'q1', author: hetal, sentAt: ${at(3, 9, 0)}, text: 'Who can drive the seniors to the mandir on Sunday?' },
  { id: 'q2', author: nilesh, sentAt: ${at(3, 9, 4)}, text: 'I can take four people from Maninagar.', replyTo: { author: 'Hetal Shah', text: 'Who can drive the seniors to the mandir on Sunday?' } },
]`,
  ),
  FileAttachment: thread(
    'RosterChat',
    `[
  { id: 'f1', author: arjun, sentAt: ${at(3, 9, 40)}, attachment: { kind: 'file', name: 'Shibir-registration.xlsx', size: 384000, url: '/files/shibir-registration.xlsx' } },
]`,
  ),
  VoiceMessage: thread(
    'VoiceChat',
    `[
  { id: 'v1', author: hetal, sentAt: ${at(3, 10, 0)}, attachment: { kind: 'audio', src: '/audio/sabha-reminder.m4a', duration: 65 } },
]`,
  ),
  ImageMessage: thread(
    'PhotoChat',
    `[
  { id: 'i1', author: hetal, sentAt: ${at(3, 10, 0)}, attachment: { kind: 'image', src: '/photos/shibir-campsite.jpg', alt: 'Tents at the shibir campsite at sunrise' } },
]`,
  ),
  LinkPreview: thread(
    'LinkChat',
    `[
  { id: 'l1', author: nilesh, sentAt: ${at(3, 11, 0)}, attachment: { kind: 'link', url: 'https://www.baps.org', site: 'baps.org', title: 'BAPS Swaminarayan Sanstha', description: 'Mandirs, festivals and satsang activities around the world.' }, status: 'sent' },
]`,
  ),
  ReadReceipts: thread(
    'StatusChat',
    `[
  { id: 's1', author: nilesh, sentAt: ${at(3, 11, 0)}, text: 'Sabha hall is unlocked.', status: 'read' },
  { id: 's2', author: nilesh, sentAt: ${at(3, 11, 10)}, text: 'Sound system is on.', status: 'delivered' },
  { id: 's3', author: nilesh, sentAt: ${at(3, 11, 20)}, text: 'Chairs are set for 300.', status: 'sent' },
]`,
  ),
  TypingIndicator: {
    primeng: angularThread(TYPING, ' [typing]="hetal"'),
    ...reactThread('TypingChat', TYPING, `
      typing={hetal}`),
  },
  ComposerSimple: composer('MessageField', '', ''),
  ComposerWithToolbar: composer('MessageFieldWithTools', ' variant="toolbar"', ' variant="toolbar"'),
  ComposerWithFormatting: composer('AnnouncementField', ' variant="formatting" placeholder="Write an announcement"', ' variant="formatting" placeholder="Write an announcement"'),
};
