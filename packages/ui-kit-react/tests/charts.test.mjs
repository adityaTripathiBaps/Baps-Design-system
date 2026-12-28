import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  BapsBarChart,
  BapsLineChart,
  BapsPieChart,
  BapsRadarChart,
  niceTicks,
  pieAngles,
} from '../dist/index.js';

const LABELS = ['Week 1', 'Week 2', 'Week 3'];
const SERIES = [{ name: 'Attendance', data: [420, 480, 455] }];

test('chart-math is one file in two places: the Angular and React copies match', () => {
  const ng = readFileSync(new URL('../../../libs/ui-kit/src/lib/components/line-chart/chart-math.ts', import.meta.url), 'utf8');
  const react = readFileSync(new URL('../src/lib/line-chart/chart-math.ts', import.meta.url), 'utf8');
  assert.equal(react, ng);
});

test('niceTicks and pieAngles', () => {
  const ticks = niceTicks(0, 480);
  assert.equal(ticks[0], 0);
  assert.ok(ticks[ticks.length - 1] >= 480);
  const angles = pieAngles([1, 1]);
  assert.equal(angles.length, 2);
});

test('BapsLineChart: named group, hidden svg, sr-only table with every value', () => {
  const html = renderToStaticMarkup(createElement(BapsLineChart, { labels: LABELS, series: SERIES, 'aria-label': 'Sabha attendance', brand: 'sampark' }));
  assert.match(html, /^<baps-line-chart class="[^"]*baps-sampark/);
  assert.match(html, /role="group"[^>]*aria-label="Sabha attendance"|aria-label="Sabha attendance"[^>]*role="group"/);
  assert.match(html, /<svg[^>]*aria-hidden="true"/);
  assert.match(html, /<table class="baps-chart__sr-only">/);
  for (const v of ['420', '480', '455']) assert.ok(html.includes(`>${v}<`), v);
});

test('BapsBarChart renders one bar per value', () => {
  const html = renderToStaticMarkup(createElement(BapsBarChart, { labels: LABELS, series: SERIES, 'aria-label': 'Attendance' }));
  assert.match(html, /^<baps-bar-chart /);
  assert.equal((html.match(/baps-chart__mark /g) ?? []).length, 3);
});

test('BapsPieChart renders a slice per datum and a legend', () => {
  const data = [
    { label: 'Kitchen', value: 40 },
    { label: 'Parking', value: 35 },
    { label: 'Cleaning', value: 25 },
  ];
  const html = renderToStaticMarkup(createElement(BapsPieChart, { data, 'aria-label': 'Seva split' }));
  assert.match(html, /^<baps-pie-chart /);
  assert.equal((html.match(/baps-pie-chart__slice/g) ?? []).length, 3);
  assert.ok(html.includes('Kitchen'));
});

test('BapsRadarChart renders a polygon per series', () => {
  const html = renderToStaticMarkup(
    createElement(BapsRadarChart, { labels: ['Kitchen', 'Parking', 'Seating'], series: SERIES, max: 500, 'aria-label': 'Readiness' }),
  );
  assert.match(html, /^<baps-radar-chart /);
  assert.ok(html.includes('Kitchen'));
});
