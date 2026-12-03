import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsTimeline } from '../dist/index.js';

const events = [
  { status: 'Created', date: '12 Nov' },
  { status: 'Assigned', date: '15 Nov' },
  { status: 'Submitted', date: '26 Nov' },
];

test('BapsTimeline renders one event per item, a connector between them', () => {
  const html = renderToStaticMarkup(
    createElement(BapsTimeline, {
      value: events,
      brand: 'sampark',
      content: (e) => e.status,
      opposite: (e) => e.date,
    }),
  );
  assert.match(html, /^<baps-timeline class="baps-sampark"><div class="p-component p-timeline p-timeline-left p-timeline-vertical baps-sampark">/);
  assert.equal(html.match(/class="p-timeline-event"/g).length, 3);
  assert.equal(html.match(/p-timeline-event-marker/g).length, 3);
  // No connector after the last event, as in PrimeNG.
  assert.equal(html.match(/p-timeline-event-connector/g).length, 2);
  assert.match(html, /<div class="p-timeline-event-opposite">15 Nov<\/div>/);
  assert.match(html, /<div class="p-timeline-event-content">Assigned<\/div>/);
});

test('BapsTimeline layout, align and a marker template', () => {
  const html = renderToStaticMarkup(
    createElement(BapsTimeline, {
      value: events,
      layout: 'horizontal',
      align: 'alternate',
      marker: (_e, i) => createElement('span', { className: 'custom-marker' }, i + 1),
    }),
  );
  assert.match(html, /p-timeline-alternate p-timeline-horizontal/);
  assert.doesNotMatch(html, /p-timeline-event-marker/);
  assert.match(html, /<span class="custom-marker">3<\/span>/);
});
