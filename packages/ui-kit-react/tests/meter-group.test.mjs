import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsMeterGroup } from '../dist/index.js';

const STORAGE = [
  { label: 'Apps', value: 14, color: 'red', icon: 'pi pi-table' },
  { label: 'Messages', value: 16, color: 'green' },
  { label: 'Empty', value: 0, color: 'blue' },
];

test('BapsMeterGroup renders PrimeNG metergroup markup with meter semantics', () => {
  const html = renderToStaticMarkup(
    createElement(BapsMeterGroup, { value: STORAGE, 'aria-label': 'Storage', brand: 'sampark' }),
  );
  assert.match(
    html,
    /^<baps-meter-group class="baps-sampark"><div role="meter" aria-label="Storage" aria-valuemin="0" aria-valuemax="100" aria-valuenow="30" class="p-metergroup p-component p-metergroup-horizontal">/,
  );
  // Zero-value items get no segment but keep their legend entry.
  assert.equal(html.match(/class="p-metergroup-meter"/g)?.length, 2);
  assert.match(html, /style="background-color:red;width:14%"/);
  assert.match(html, /<i class="pi pi-table p-metergroup-label-icon" style="color:red" aria-hidden="true"><\/i>/);
  assert.match(html, /<span class="p-metergroup-label-marker" style="background-color:green"><\/span>/);
  assert.match(html, /Empty \(0%\)/);
  // Legend after the bar by default.
  assert.ok(html.indexOf('p-metergroup-meters') < html.indexOf('p-metergroup-label-list'));
});

test('BapsMeterGroup scales to min/max, goes vertical, and honours slots', () => {
  const html = renderToStaticMarkup(
    createElement(BapsMeterGroup, {
      value: STORAGE,
      max: 200,
      orientation: 'vertical',
      labelPosition: 'start',
      labelOrientation: 'vertical',
      start: ({ totalPercent, percentages }) => createElement('b', null, `${totalPercent}|${percentages.join(',')}`),
    }),
  );
  assert.match(html, /aria-valuemax="200" aria-valuenow="15"/);
  assert.match(html, /p-metergroup-vertical/);
  assert.match(html, /height:7%/);
  assert.match(html, /p-metergroup-label-list-vertical/);
  assert.match(html, /<b>15\|14,30,30<\/b>/);
  assert.ok(html.indexOf('p-metergroup-label-list') < html.indexOf('p-metergroup-meters'));

  const custom = renderToStaticMarkup(
    createElement(BapsMeterGroup, { value: STORAGE, label: () => createElement('p', null, 'legend') }),
  );
  assert.doesNotMatch(custom, /p-metergroup-label-list/);
  assert.match(custom, /<p>legend<\/p><\/div><\/baps-meter-group>$/);
});
