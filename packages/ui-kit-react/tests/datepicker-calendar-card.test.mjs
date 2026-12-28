import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsCalendarCard, bapsDatePresets, toIsoDate, fromIsoDate } from '../dist/index.js';

test('bapsDatePresets counts the nine presets from today, weeks from Sunday', () => {
  const presets = bapsDatePresets(new Date(2026, 10, 11));
  assert.equal(presets.length, 9);
  assert.deepEqual(presets[2].range.map(toIsoDate), ['2026-11-08', '2026-11-14']);
  assert.deepEqual(presets[5].range.map(toIsoDate), ['2026-10-01', '2026-10-31']);
  assert.equal(toIsoDate(fromIsoDate('2026-01-05')), '2026-01-05');
});

test('BapsCalendarCard renders the single card with Today, Cancel and Apply', () => {
  const html = renderToStaticMarkup(
    createElement(BapsCalendarCard, { defaultValue: new Date(2026, 10, 8, 18, 30), showTime: true, brand: 'sampark' }),
  );
  assert.match(html, /^<baps-calendar-card class="baps-sampark">/);
  assert.match(html, /role="group" aria-label="Calendar"/);
  assert.match(html, /type="date" class="baps-calendar-card__input" aria-label="Date" value="2026-11-08"/);
  assert.match(html, /aria-label="Time" value="18:30"/);
  for (const label of ['Today', 'Cancel', 'Apply']) assert.match(html, new RegExp(`>${label}<`));
  assert.doesNotMatch(html, /baps-calendar-card__presets/);
});

test('BapsCalendarCard range mode renders presets and start / end fields', () => {
  const html = renderToStaticMarkup(
    createElement(BapsCalendarCard, {
      selectionMode: 'range',
      showPresets: true,
      today: new Date(2026, 10, 11),
      defaultValue: [new Date(2026, 9, 1), new Date(2026, 9, 31)],
    }),
  );
  assert.match(html, /^<baps-calendar-card class="baps-calendar-card--range">/);
  assert.equal(html.match(/class="baps-calendar-card__preset[ "]/g).length, 9);
  assert.match(html, /baps-calendar-card__preset--active" aria-pressed="true">Last month</);
  assert.match(html, /aria-label="Start date" value="2026-10-01"/);
  assert.match(html, /aria-label="End date" value="2026-10-31"/);
});
