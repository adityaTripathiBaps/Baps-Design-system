import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsGradientPicker, bapsGradientCss, bapsGradientDefaultStops } from '../dist/index.js';

test('bapsGradientCss sorts stops and rounds', () => {
  assert.equal(
    bapsGradientCss([{ color: 'red', position: 100 }, { color: 'blue', position: 12.4 }], 44.6),
    'linear-gradient(45deg, blue 12%, red 100%)',
  );
  assert.equal(bapsGradientDefaultStops('sampark')[0].color, 'var(--color-sampark-primary-80)');
});

test('BapsGradientPicker renders two slider stops, the CSS and a minimal panel by default', () => {
  const html = renderToStaticMarkup(h(BapsGradientPicker, {}));
  assert.match(html, /^<baps-gradient-picker><div class="baps-gradient-picker__card" role="group" aria-label="Gradient">/);
  assert.equal(html.match(/role="slider"/g).length, 2);
  assert.match(html, /linear-gradient\(90deg, var\(--color-mybky-blue-700\) 0%, var\(--color-mybky-blue-100\) 100%\)<\/output>/);
  assert.doesNotMatch(html, /Add stop/);
  assert.match(html, /baps-color-picker-panel--minimal/);
});

test('BapsGradientPicker multi-stop shows add/remove; remove disabled at two stops', () => {
  const html = renderToStaticMarkup(
    h(BapsGradientPicker, { multiStop: true, brand: 'sampark', defaultAngle: 45, swatches: ['#ffffff', '#000000'] }),
  );
  assert.match(html, /^<baps-gradient-picker class="baps-sampark">/);
  assert.match(html, /Add stop/);
  assert.match(html, /disabled="">Remove stop/);
  assert.match(html, /linear-gradient\(45deg, /);
  assert.match(html, /baps-color-picker-panel--swatch/);
});
