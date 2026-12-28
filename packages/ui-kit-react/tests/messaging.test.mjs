import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsMessageComposer, BapsMessageThread, bapsApplyMessageFormat, bapsChatRows } from '../dist/index.js';

const me = { id: 'u-nilesh', name: 'Nilesh Patel' };
const hetal = { id: 'u-hetal', name: 'Hetal Shah', status: 'online' };
const t = (day, h, m) => new Date(2026, 10, day, h, m);
const MESSAGES = [
  { id: 'm1', author: hetal, sentAt: t(2, 18, 0), text: 'Sabha starts at 6:30 PM tomorrow.' },
  { id: 'm2', author: hetal, sentAt: t(3, 9, 0), text: 'Can you cover kitchen seva?' },
  { id: 'm3', author: hetal, sentAt: t(3, 9, 2), text: 'Only until 11.', reactions: [{ emoji: '🙏', count: 2, reacted: true }] },
  { id: 'm4', author: me, sentAt: t(3, 9, 5), text: 'Yes.', status: 'read' },
];

test('bapsChatRows groups and divides like the Angular thread', () => {
  const rows = bapsChatRows(MESSAGES, 'u-nilesh', t(3, 12, 0));
  assert.deepEqual(rows.map((r) => r.divider), ['Yesterday', 'Today', '', '']);
  assert.deepEqual(rows.map((r) => r.continued), [false, false, true, false]);
});

test('BapsMessageThread: polite log, pressed reaction, read receipt, typing status', () => {
  const html = renderToStaticMarkup(createElement(BapsMessageThread, { messages: MESSAGES, currentUserId: 'u-nilesh', today: t(3, 12, 0), typing: hetal, brand: 'sampark' }));
  assert.match(html, /^<baps-message-thread class="baps-sampark">/);
  assert.match(html, /role="log" aria-live="polite" aria-label="Conversation"/);
  assert.match(html, /aria-pressed="true"/);
  assert.match(html, /baps-message-thread__status--read/);
  assert.match(html, /role="status"/);
  assert.match(html, /Hetal Shah is typing/);
});

test('BapsMessageComposer: named field, disabled Send, formatting maths', () => {
  const html = renderToStaticMarkup(createElement(BapsMessageComposer, { variant: 'toolbar' }));
  assert.match(html, /aria-label="Message"/);
  assert.match(html, /aria-label="Attach a file"/);
  assert.match(html, /disabled=""[^>]*><span class="baps-button__label">Send/);
  assert.equal(bapsApplyMessageFormat('Jai Swaminarayan', 4, 16, 'bold').value, 'Jai **Swaminarayan**');
});
