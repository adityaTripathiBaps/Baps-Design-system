import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsCalendar, bapsEventsOn, bapsLayoutTimed, bapsMonthGrid } from '../dist/index.js';

const at = (day, h = 0, m = 0) => new Date(2026, 10, day, h, m);
const EVENTS = [
  { id: 'aarti', title: 'Mangla aarti', start: at(3, 6, 30), end: at(3, 7, 0) },
  { id: 'kitchen', title: 'Kitchen seva', start: at(3, 9), end: at(3, 11), color: 'sage' },
  { id: 'meeting', title: 'Volunteer meeting', start: at(3, 9, 30), end: at(3, 10, 30), color: 'slate' },
  { id: 'yuva', title: 'Yuva sabha', start: at(3, 18, 30), end: at(3, 20), color: 'indigo' },
  { id: 'annakut', title: 'Annakut darshan', start: at(9), end: at(11), allDay: true, color: 'clay' },
];
const render = (props) => renderToStaticMarkup(createElement(BapsCalendar, { events: EVENTS, date: at(3), today: at(3, 10), ...props }));

test('date maths matches the Angular calendar', () => {
  assert.equal(bapsMonthGrid(at(15)).length, 5);
  assert.equal(bapsEventsOn(at(10), EVENTS)[0].label, 'Annakut darshan, 9 Nov to 11 Nov, day 2 of 3');
  const placed = bapsLayoutTimed(bapsEventsOn(at(3), EVENTS), 6, 22);
  assert.equal(placed.find((p) => p.event.id === 'meeting').left, 50);
});

test('month view: labelled grid, today, one tab stop, +N more', () => {
  const html = render({ brand: 'sampark', className: 'consumer' });
  assert.match(html, /^<baps-calendar class="baps-calendar--month baps-sampark consumer">/);
  assert.match(html, /role="grid" aria-labelledby="[^"]+"/);
  assert.equal((html.match(/role="gridcell"/g) || []).length, 35);
  assert.equal((html.match(/role="gridcell"[^>]*tabindex="0"/g) || []).length, 1);
  assert.match(html, /data-date="2026-11-03" tabindex="0" aria-selected="true" aria-current="date"/);
  assert.match(html, /aria-label="2 more events on Tuesday 3 November 2026">2(?:<!-- -->)? more</);
  assert.match(html, /baps-calendar__event--middle baps-calendar--clay/);
  assert.match(html, /aria-pressed="true"[^>]*><span class="baps-button__label">Month/);
});

test('week view: blocks on the hour grid and the current-time line', () => {
  const html = render({ view: 'week' });
  assert.equal((html.match(/class="baps-calendar__block /g) || []).length, 4);
  assert.match(html, /class="baps-calendar__now" style="top:25%" aria-hidden="true"/);
  assert.match(html, /aria-label="Mangla aarti, 6:30 AM to 7:00 AM"/);
});
