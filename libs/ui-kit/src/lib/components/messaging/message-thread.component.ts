import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, ViewEncapsulation } from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsAvatar } from '../avatar/avatar.component';
import { bapsReadableFileSize } from '../file-upload/file-upload-item.component';
import { BapsIcon } from '../icon/icon.component';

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
    .map((w) => w[0].toUpperCase())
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
      file: a?.kind === 'file' ? a : undefined,
      image: a?.kind === 'image' ? a : undefined,
      audio: a?.kind === 'audio' ? a : undefined,
      link: a?.kind === 'link' ? a : undefined,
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

const STATUS_LABEL: Record<BapsChatMessageStatus, string> = { sending: 'Sending', sent: 'Sent', delivered: 'Delivered', read: 'Read' };

/**
 * baps-message-thread — a conversation: incoming and outgoing messages,
 * grouped by author, with date dividers, replies, reactions, attachments,
 * voice messages, link previews, read receipts and a typing indicator.
 *
 * Untitled UI "Messaging" geometry: 40px avatar column (BAPS avatar m, 36px),
 * 12px avatar gap; name 14px medium and time 12px above the first message
 * of a group; bubbles 10px 14px, 8px radius with the corner nearest the
 * author squared, 16px text; 4px between messages in a group, 16px between
 * groups; reactions 2px 8px pills; dividers 14px medium between hairlines.
 *
 *   <baps-message-thread [messages]="messages" currentUserId="u-nilesh" [typing]="typingAuthor" (reactionToggle)="toggle($event)" />
 *
 * The list is a role="log" with aria-live="polite", so a new message is
 * announced without moving focus. The thread draws messages; the consumer
 * owns sending, reactions and scrolling.
 */
@Component({
  selector: 'baps-message-thread',
  imports: [BapsAvatar, BapsIcon],
  template: `
    <div class="baps-message-thread__log" role="log" aria-live="polite" [attr.aria-label]="ariaLabel">
      @for (row of rows; track row.message.id) {
        @if (row.divider) {
          <div class="baps-message-thread__divider"><span>{{ row.divider }}</span></div>
        }
        <div
          class="baps-message-thread__message"
          [class.baps-message-thread__message--outgoing]="row.outgoing"
          [class.baps-message-thread__message--continued]="row.continued"
        >
          @if (!row.outgoing) {
            <span class="baps-message-thread__avatar">
              @if (!row.continued) {
                <baps-avatar
                  aria-hidden="true"
                  shape="circle"
                  size="s"
                  [label]="row.message.author.avatar ? undefined : row.initials"
                  [image]="row.message.author.avatar"
                  [statusDot]="row.message.author.status ?? false"
                  [brand]="brand"
                />
              }
            </span>
          }
          <div class="baps-message-thread__body">
            @if (row.continued) {
              <span class="baps-message-thread__sr">{{ row.outgoing ? youLabel : row.message.author.name }}, {{ row.time }}</span>
            } @else {
              <div class="baps-message-thread__meta">
                <span class="baps-message-thread__name">{{ row.outgoing ? youLabel : row.message.author.name }}</span>
                @if (!row.outgoing && row.message.author.status) {
                  <span class="baps-message-thread__sr">{{ row.message.author.status === 'online' ? 'Online' : 'Offline' }}</span>
                }
                <time class="baps-message-thread__time" [attr.datetime]="row.message.sentAt.toISOString()">{{ row.time }}</time>
              </div>
            }
            @if (row.message.replyTo; as reply) {
              <blockquote class="baps-message-thread__reply">
                <span class="baps-message-thread__reply-author">{{ reply.author }}</span>
                <span class="baps-message-thread__reply-text">{{ reply.text }}</span>
              </blockquote>
            }
            @if (row.file; as f) {
              <a class="baps-message-thread__file" [attr.href]="f.url ?? null" [attr.download]="f.url ? f.name : null">
                <svg class="baps-message-thread__file-icon" viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false">
                  <path class="baps-message-thread__file-page" d="M7.75 4A3.25 3.25 0 0 1 11 .75h16c.121 0 .238.048.323.134l10.793 10.793a.457.457 0 0 1 .134.323V36A3.25 3.25 0 0 1 35 39.25H11A3.25 3.25 0 0 1 7.75 36V4Z" />
                  <path class="baps-message-thread__file-page" d="M27 .5V8a4 4 0 0 0 4 4h7.5" />
                  <rect class="baps-message-thread__file-badge" x="1" y="18" width="27" height="16" rx="2" />
                  <text class="baps-message-thread__file-ext" x="14.5" y="29" text-anchor="middle">{{ extension(f.name) }}</text>
                </svg>
                <span class="baps-message-thread__file-text">
                  <span class="baps-message-thread__file-name">{{ f.name }}</span>
                  <span class="baps-message-thread__file-size">{{ fileSize(f.size) }}</span>
                </span>
              </a>
            }
            @if (row.image; as img) {
              <img class="baps-message-thread__image" [src]="img.src" [alt]="img.alt" loading="lazy" />
            }
            @if (row.audio; as a) {
              <div class="baps-message-thread__audio">
                <button
                  type="button"
                  class="baps-message-thread__play"
                  [attr.aria-label]="(playing === row.message.id ? 'Pause' : 'Play') + ' voice message, ' + duration(a.duration)"
                  (click)="toggleAudio(player)"
                >
                  <baps-icon [name]="playing === row.message.id ? 'pause' : 'play'" [size]="16" />
                </button>
                <span class="baps-message-thread__wave" aria-hidden="true">
                  @for (bar of a.waveform ?? defaultWaveform; track $index) {
                    <span
                      class="baps-message-thread__bar"
                      [class.baps-message-thread__bar--played]="$index / (a.waveform ?? defaultWaveform).length < (progress[row.message.id] ?? 0)"
                      [style.height.%]="bar * 100"
                    ></span>
                  }
                </span>
                <span class="baps-message-thread__duration">{{ duration(a.duration) }}</span>
                <audio
                  #player
                  preload="metadata"
                  [src]="a.src"
                  (play)="playing = row.message.id"
                  (pause)="onPause(row.message.id)"
                  (timeupdate)="onTime(row.message.id, player)"
                ></audio>
              </div>
            }
            @if (row.link; as l) {
              <a class="baps-message-thread__link" [href]="l.url" target="_blank" rel="noopener noreferrer">
                @if (l.image) {
                  <img class="baps-message-thread__link-image" [src]="l.image" alt="" loading="lazy" />
                }
                <span class="baps-message-thread__link-body">
                  @if (l.site) {
                    <span class="baps-message-thread__link-site">{{ l.site }}</span>
                  }
                  <span class="baps-message-thread__link-title">{{ l.title }}</span>
                  @if (l.description) {
                    <span class="baps-message-thread__link-description">{{ l.description }}</span>
                  }
                </span>
              </a>
            }
            @if (row.message.text) {
              <p class="baps-message-thread__bubble">{{ row.message.text }}</p>
            }
            @if (row.message.reactions?.length) {
              <div class="baps-message-thread__reactions" role="group" aria-label="Reactions">
                @for (r of row.message.reactions; track r.emoji) {
                  <button
                    type="button"
                    class="baps-message-thread__reaction"
                    [attr.aria-pressed]="!!r.reacted"
                    [attr.aria-label]="r.label ?? null"
                    (click)="reactionToggle.emit({ message: row.message, reaction: r })"
                  >
                    <span class="baps-message-thread__reaction-emoji">{{ r.emoji }}</span>
                    <span class="baps-message-thread__reaction-count">{{ r.count }}</span>
                  </button>
                }
              </div>
            }
            @if (row.outgoing && row.message.status; as status) {
              <span class="baps-message-thread__status" [class.baps-message-thread__status--read]="status === 'read'">
                @if (status !== 'sending') {
                  <baps-icon [name]="status === 'sent' ? 'check' : 'check-read'" [size]="16" />
                }
                <span [class.baps-message-thread__sr]="status !== 'sending'">{{ statusLabel(status) }}</span>
              </span>
            }
          </div>
        </div>
      }
    </div>
    @if (typing) {
      <div class="baps-message-thread__message baps-message-thread__typing" role="status">
        <span class="baps-message-thread__avatar">
          <baps-avatar
            aria-hidden="true"
            shape="circle"
            size="s"
            [label]="typing.avatar ? undefined : initials(typing.name)"
            [image]="typing.avatar"
            [brand]="brand"
          />
        </span>
        <div class="baps-message-thread__body">
          <span class="baps-message-thread__bubble baps-message-thread__dots" aria-hidden="true"><span></span><span></span><span></span></span>
          <span class="baps-message-thread__sr">{{ typing.name }} is typing</span>
        </div>
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/messaging/_message-thread.scss'],
  host: {
    '[class.baps-sampark]': "brand === 'sampark'",
  },
})
export class BapsMessageThread implements OnChanges {
  @Input() messages: readonly BapsChatMessage[] = [];
  /** Messages from this author id sit on the right, in the brand colour. */
  @Input() currentUserId = '';
  /** Who is typing now, or null. */
  @Input() typing: BapsChatAuthor | null = null;
  /** Decides "Today" and "Yesterday" in the dividers. */
  @Input() today: Date = new Date();
  /** Name shown on the user's own messages. */
  @Input() youLabel = 'You';
  @Input() ariaLabel = 'Conversation';
  /** Visual skin. Defaults to the app's provided brand, else mybky. */
  @Input() brand: BapsBrand = injectBapsBrand();

  @Output() reactionToggle = new EventEmitter<BapsChatReactionToggle>();

  rows: BapsChatRow[] = [];
  playing: string | null = null;
  progress: Partial<Record<string, number>> = {};
  readonly defaultWaveform = BAPS_CHAT_DEFAULT_WAVEFORM;
  readonly initials = bapsChatInitials;
  readonly duration = bapsChatDuration;
  readonly fileSize = bapsReadableFileSize;

  ngOnChanges(): void {
    this.rows = bapsChatRows(this.messages, this.currentUserId, this.today);
  }

  statusLabel(status: BapsChatMessageStatus): string {
    return STATUS_LABEL[status];
  }

  extension(name: string): string {
    const dot = name.lastIndexOf('.');
    return dot > 0 ? name.slice(dot + 1, dot + 5).toUpperCase() : 'FILE';
  }

  onPause(id: string): void {
    if (this.playing === id) this.playing = null;
  }

  onTime(id: string, player: HTMLAudioElement): void {
    this.progress = { ...this.progress, [id]: player.duration ? player.currentTime / player.duration : 0 };
  }

  toggleAudio(player: HTMLAudioElement): void {
    if (player.paused) {
      // A rejected play() (autoplay policy, missing file) leaves the button showing Play.
      player.play()?.catch(() => undefined);
    } else {
      player.pause();
    }
  }
}
