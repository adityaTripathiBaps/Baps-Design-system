import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import {
  BapsMessageThread,
  type BapsChatAuthor,
  type BapsChatMessage,
  type BapsChatReactionToggle,
  bapsChatDuration,
  bapsChatInitials,
  bapsChatRows,
} from './message-thread.component';

const ME: BapsChatAuthor = { id: 'u-nilesh', name: 'Nilesh Patel' };
const HETAL: BapsChatAuthor = { id: 'u-hetal', name: 'Hetal Shah', status: 'online' };
const t = (day: number, h: number, m: number) => new Date(2026, 10, day, h, m);

const MESSAGES: BapsChatMessage[] = [
  { id: 'm1', author: HETAL, sentAt: t(2, 18, 0), text: 'Sabha starts at 6:30 PM tomorrow.' },
  { id: 'm2', author: HETAL, sentAt: t(3, 9, 0), text: 'Can you cover kitchen seva?' },
  { id: 'm3', author: HETAL, sentAt: t(3, 9, 2), text: 'Only until 11.', reactions: [{ emoji: '🙏', count: 2, reacted: true }] },
  { id: 'm4', author: ME, sentAt: t(3, 9, 5), text: 'Yes, I will be there.', replyTo: { author: 'Hetal Shah', text: 'Can you cover kitchen seva?' }, status: 'read' },
  { id: 'm5', author: ME, sentAt: t(3, 9, 6), attachment: { kind: 'file', name: 'Seva-roster.pdf', size: 1_200_000 }, status: 'sent' },
  { id: 'm6', author: HETAL, sentAt: t(3, 9, 20), attachment: { kind: 'audio', src: 'voice.mp3', duration: 65 } },
  { id: 'm7', author: HETAL, sentAt: t(3, 9, 21), attachment: { kind: 'link', url: 'https://www.baps.org', title: 'BAPS Swaminarayan Sanstha', site: 'baps.org' } },
];

@Component({
  imports: [BapsMessageThread],
  template: `<baps-message-thread [messages]="messages" currentUserId="u-nilesh" [today]="today" [typing]="typing" (reactionToggle)="toggled = $event" />`,
})
class HostComponent {
  messages = MESSAGES;
  today = t(3, 12, 0);
  typing: BapsChatAuthor | null = HETAL;
  toggled?: BapsChatReactionToggle;
}

describe('message thread helpers', () => {
  it('groups by author within five minutes and adds day dividers', () => {
    const rows = bapsChatRows(MESSAGES, 'u-nilesh', t(3, 12, 0));
    expect(rows.map((r) => r.divider)).toEqual(['Yesterday', 'Today', '', '', '', '', '']);
    expect(rows.map((r) => r.continued)).toEqual([false, false, true, false, true, false, true]);
    expect(rows.map((r) => r.outgoing)).toEqual([false, false, false, true, true, false, false]);
    expect(rows[1].time).toBe('9:00 AM');
    expect(bapsChatRows(MESSAGES.slice(0, 1), 'x', t(20, 9, 0))[0].divider).toBe('Monday 2 November 2026');
  });

  it('initials and durations', () => {
    expect(bapsChatInitials('Hetal  Shah')).toBe('HS');
    expect(bapsChatDuration(65)).toBe('1:05');
  });
});

describe('BapsMessageThread', () => {
  let fixture: ComponentFixture<HostComponent>;
  const q = (sel: string) => fixture.nativeElement.querySelector(sel) as HTMLElement;
  const qa = (sel: string) => Array.from(fixture.nativeElement.querySelectorAll(sel)) as HTMLElement[];

  beforeEach(() => {
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
  });

  it('is a polite, named log with dividers and grouped messages', () => {
    const log = q('[role="log"]');
    expect(log.getAttribute('aria-live')).toBe('polite');
    expect(log.getAttribute('aria-label')).toBe('Conversation');
    expect(qa('.baps-message-thread__divider').map((d) => d.textContent?.trim())).toEqual(['Yesterday', 'Today']);
    expect(qa('.baps-message-thread__message--continued').length).toBe(3);
    expect(qa('.baps-message-thread__message--outgoing').length).toBe(2);
    expect(qa('[role="log"] baps-avatar').length).toBe(3);
    expect(q('[role="log"] baps-avatar').getAttribute('aria-hidden')).toBe('true');
  });

  it('a continued message still names its author for screen readers', () => {
    const continued = q('.baps-message-thread__message--continued .baps-message-thread__sr');
    expect(continued.textContent?.trim()).toBe('Hetal Shah, 9:02 AM');
  });

  it('reactions are pressed toggle buttons that emit', () => {
    const chip = q('.baps-message-thread__reaction');
    expect(chip.getAttribute('aria-pressed')).toBe('true');
    expect(chip.textContent?.replace(/\s+/g, '')).toBe('🙏2');
    chip.click();
    expect(fixture.componentInstance.toggled?.message.id).toBe('m3');
    expect(q('[aria-label="Reactions"]').getAttribute('role')).toBe('group');
  });

  it('reply, file, voice, link and read receipt', () => {
    expect(q('.baps-message-thread__reply-author').textContent).toBe('Hetal Shah');
    expect(q('.baps-message-thread__file-name').textContent).toBe('Seva-roster.pdf');
    expect(q('.baps-message-thread__file-size').textContent).toBe('1 MB');
    expect(q('.baps-message-thread__file-ext').textContent).toBe('PDF');
    expect(q('.baps-message-thread__play').getAttribute('aria-label')).toBe('Play voice message, 1:05');
    expect(qa('.baps-message-thread__bar').length).toBe(36);
    expect(q('audio').getAttribute('src')).toBe('voice.mp3');
    const link = q('.baps-message-thread__link') as HTMLAnchorElement;
    expect(link.getAttribute('href')).toBe('https://www.baps.org');
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
    const statuses = qa('.baps-message-thread__status');
    expect(statuses.map((s) => s.textContent?.trim())).toEqual(['Read', 'Sent']);
    expect(statuses[0].classList.contains('baps-message-thread__status--read')).toBe(true);
  });

  it('typing indicator is a status outside the log, decorative dots', () => {
    const typing = q('.baps-message-thread__typing');
    expect(typing.getAttribute('role')).toBe('status');
    expect(typing.closest('[role="log"]')).toBeNull();
    expect(typing.querySelector('.baps-message-thread__sr')?.textContent).toBe('Hetal Shah is typing');
    expect(q('.baps-message-thread__dots').getAttribute('aria-hidden')).toBe('true');
  });
});
