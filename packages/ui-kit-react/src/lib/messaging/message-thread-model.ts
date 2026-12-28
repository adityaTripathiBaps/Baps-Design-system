/* Pure thread helpers and types, mirrored from the Angular baps-message-thread. */
export interface BapsChatAuthor {
  id: string;
  name: string;
  /** Photo URL; initials are drawn from the name without one. */
  avatar?: string;
  status?: 'online' | 'offline';
}

/** Outgoing only: sending, sent (one tick), delivered (two), read (two, brand colour). */
export type BapsChatMessageStatus = 'sending' | 'sent' | 'delivered' | 'read';

export interface BapsChatReaction {
  emoji: string;
  count: number;
  /** The current user reacted: the chip is pressed. */
  reacted?: boolean;
  /** Accessible name, e.g. "Folded hands, 3 people". Defaults to the emoji and count. */
  label?: string;
}

export type BapsChatAttachment =
  | { kind: 'file'; name: string; size: number; url?: string }
  | { kind: 'image'; src: string; alt: string }
  | { kind: 'audio'; src: string; duration: number; waveform?: number[] }
  | { kind: 'link'; url: string; title: string; description?: string; site?: string; image?: string };

export interface BapsChatMessage {
  id: string;
  author: BapsChatAuthor;
  sentAt: Date;
  text?: string;
  attachment?: BapsChatAttachment;
  replyTo?: { author: string; text: string };
  reactions?: BapsChatReaction[];
  status?: BapsChatMessageStatus;
}

export interface BapsChatRow {
  message: BapsChatMessage;
  outgoing: boolean;
  /** Same author within five minutes of the previous message: no avatar or name. */
  continued: boolean;
  /** "Today", "Yesterday" or "Tuesday 3 November 2026" before the first message of a day. */
  divider: string;
  initials: string;
  time: string;
  /** The attachment, split by kind so a template needs no cast. */
  file?: Extract<BapsChatAttachment, { kind: 'file' }>;
  image?: Extract<BapsChatAttachment, { kind: 'image' }>;
  audio?: Extract<BapsChatAttachment, { kind: 'audio' }>;
  link?: Extract<BapsChatAttachment, { kind: 'link' }>;
}

export interface BapsChatReactionToggle {
  message: BapsChatMessage;
  reaction: BapsChatReaction;
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const GROUP_MS = 5 * 60_000;

const sameDay = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

/** "6:30 PM". */
export function bapsChatTime(d: Date): string {
  const h = d.getHours();
  return `${h % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
}

/** "1:05" for a voice message length. */
export function bapsChatDuration(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function bapsChatInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join('');
}

/** The thread's rows: grouping, dividers and outgoing side, from the raw messages. */
export function bapsChatRows(messages: readonly BapsChatMessage[], currentUserId: string, today: Date): BapsChatRow[] {
  const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
  return messages.map((message, i) => {
    const prev = messages[i - 1];
    const d = message.sentAt;
    const newDay = !prev || !sameDay(prev.sentAt, d);
    const divider = !newDay
      ? ''
      : sameDay(d, today)
        ? 'Today'
        : sameDay(d, yesterday)
          ? 'Yesterday'
          : `${WEEKDAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
    const a = message.attachment;
    return {
      ...(a?.kind === 'file' ? { file: a } : {}),
      ...(a?.kind === 'image' ? { image: a } : {}),
      ...(a?.kind === 'audio' ? { audio: a } : {}),
      ...(a?.kind === 'link' ? { link: a } : {}),
      message,
      outgoing: message.author.id === currentUserId,
      continued: !newDay && prev.author.id === message.author.id && d.getTime() - prev.sentAt.getTime() < GROUP_MS,
      divider,
      initials: bapsChatInitials(message.author.name),
      time: bapsChatTime(d),
    };
  });
}

/** 36 bars for a voice message without a waveform: a fixed, calm shape. */
export const BAPS_CHAT_DEFAULT_WAVEFORM: readonly number[] = Array.from({ length: 36 }, (_, i) => 0.3 + 0.7 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.45)));

export const STATUS_LABEL: Record<BapsChatMessageStatus, string> = { sending: 'Sending', sent: 'Sent', delivered: 'Delivered', read: 'Read' };
