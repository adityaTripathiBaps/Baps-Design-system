import assert from 'node:assert/strict';
import test from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsActivityFeed } from '../dist/index.js';

const ITEMS = [
  { name: 'Nilesh Patel', initials: 'NP', time: '2 mins ago', text: 'Signed up for', target: 'Diwali kitchen seva', unread: true },
  { name: 'Kiran Desai', initials: 'KD', time: '3 hours ago', attachment: { name: 'Parking plan.pdf', size: '720 KB' } },
];

test('BapsActivityFeed: named ordered list, a list item per activity', () => {
  const el = BapsActivityFeed({ items: ITEMS, layout: 'connected', 'aria-label': 'Recent activity', brand: 'sampark' });
  assert.equal(el.type, 'baps-activity-feed');
  assert.match(el.props.className, /\bbaps-activity-feed--connected\b/);
  assert.match(el.props.className, /\bbaps-sampark\b/);
  const html = renderToStaticMarkup(el);
  assert.ok(html.includes('aria-label="Recent activity"'));
  assert.equal((html.match(/<li/g) ?? []).length, 2);
  assert.ok(html.includes('Unread'));
  assert.ok(html.includes('Parking plan.pdf'));
});
