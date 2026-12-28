import assert from 'node:assert/strict';
import test from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsActivityGauge } from '../dist/index.js';

const DATA = [
  { label: 'Kitchen seva', value: 82 },
  { label: 'Parking seva', value: 64 },
];

test('BapsActivityGauge: host contract and one summary image', () => {
  const el = BapsActivityGauge({ data: DATA, size: 'lg', label: 'Shifts filled', value: '64%', brand: 'sampark', className: 'consumer' });
  assert.equal(el.type, 'baps-activity-gauge');
  for (const cls of ['baps-activity-gauge', 'baps-sampark', 'consumer']) assert.match(el.props.className, new RegExp(`\\b${cls}\\b`));
  const html = renderToStaticMarkup(el);
  assert.ok(html.includes('role="img"'));
  assert.ok(html.includes('aria-label="Shifts filled 64%: Kitchen seva 82%, Parking seva 64%"'));
  assert.ok(html.includes('width:280px'));
});

test('BapsActivityGauge reads a count out of max', () => {
  const html = renderToStaticMarkup(BapsActivityGauge({ data: [{ label: 'Checked in', value: 312 }], max: 500, 'aria-label': 'Seats' }));
  assert.ok(html.includes('Checked in 312 of 500'));
});
