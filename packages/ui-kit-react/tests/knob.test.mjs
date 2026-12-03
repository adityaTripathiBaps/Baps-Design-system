// The DOM has to exist before React's renderer is imported.
import './dom.mjs';

import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsKnob, knobPaths } from '../dist/index.js';
import { mount, cleanup } from './dom.mjs';

const flush = () => new Promise((r) => setTimeout(r, 40));

test('knobPaths draws the same arcs PrimeNG drew for 50 of 0..100', () => {
  // Measured from the Angular Basic story (p-knob, value 50).
  const r6 = (d) => d.replace(/-?\d+\.\d+/g, (n) => Number(n).toFixed(6));
  const p = knobPaths(50, 0, 100);
  assert.equal(r6(p.range), r6('M 29.999999999999982 84.64101615137753 A 40 40 0 1 1 70 84.64101615137754'));
  assert.equal(r6(p.value), r6('M 29.999999999999982 84.64101615137753 A 40 40 0 0 1 49.999999999999986 10'));
});

test('BapsKnob renders the shared p-knob markup with slider semantics', () => {
  const html = renderToStaticMarkup(
    createElement(BapsKnob, { defaultValue: 40, valueTemplate: '{value}%', ariaLabel: 'Progress', brand: 'sampark' }),
  );
  assert.match(html, /^<baps-knob class="baps-sampark"><div class="p-component p-knob">/);
  assert.match(html, /role="slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="40" aria-label="Progress"/);
  assert.match(html, /class="p-knob-text"[^>]*>40%<\/text>/);
  assert.match(html, /stroke="var\(--p-knob-value-background, var\(--baps-knob-value\)\)"/);
});

test('BapsKnob keyboard follows PrimeNG: arrows by 1, Page by 10, Home/End, clamped', async (t) => {
  const host = mount();
  const root = createRoot(host);
  t.after(() => {
    root.unmount();
    cleanup();
  });
  const seen = [];
  root.render(createElement(BapsKnob, { defaultValue: 95, ariaLabel: 'Volume', onValueChange: (v) => seen.push(v) }));
  await flush();
  const key = async (code) => {
    host.querySelector('svg').dispatchEvent(new KeyboardEvent('keydown', { code, bubbles: true }));
    await flush();
  };
  await key('ArrowUp');
  await key('PageUp');
  await key('Home');
  await key('ArrowDown');
  assert.deepEqual(seen, [96, 100, 0, 0]);
  assert.equal(host.querySelector('svg').getAttribute('aria-valuenow'), '0');
});
