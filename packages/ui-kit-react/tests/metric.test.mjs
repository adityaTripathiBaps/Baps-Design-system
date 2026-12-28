import assert from 'node:assert/strict';
import test from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsMetric } from '../dist/index.js';

test('BapsMetric: layout and trend classes, change direction in words', () => {
  const el = BapsMetric({ label: 'Active volunteers', value: '2,420', change: '12%', trend: 'down', layout: 'chart-01', chartData: [3, 2, 1] });
  assert.equal(el.type, 'baps-metric');
  assert.match(el.props.className, /\bbaps-metric--chart-01\b/);
  assert.match(el.props.className, /\bbaps-metric--trend-down\b/);
  const html = renderToStaticMarkup(el);
  assert.ok(html.includes('>Down<'));
  assert.ok(html.includes('baps-metric__area'));
  assert.ok(!html.includes('baps-metric__menu'));
});

test('BapsMetric shows the menu only with onMenuClick, named after the label', () => {
  const html = renderToStaticMarkup(BapsMetric({ label: 'Sabha attendance', value: '1,284', onMenuClick: () => undefined }));
  assert.ok(html.includes('aria-label="More options, Sabha attendance"'));
});
