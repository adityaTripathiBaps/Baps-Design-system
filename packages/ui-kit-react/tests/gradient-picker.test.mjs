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

test('bapsGradientCss draws radial, angular and diamond as Angular does', () => {
  const stops = [{ color: 'red', position: 0 }, { color: 'blue', position: 100 }];
  assert.equal(bapsGradientCss(stops, 30, 'radial'), 'radial-gradient(circle, red 0%, blue 100%)');
  assert.equal(bapsGradientCss(stops, 30, 'angular'), 'conic-gradient(from 30deg, red 0%, blue 100%)');
  assert.equal(bapsGradientCss(stops, 30, 'diamond').split('linear-gradient').length - 1, 4);
});

test('BapsGradientPicker showType: four pressed-state buttons; radial hides the angle', () => {
  const html = renderToStaticMarkup(h(BapsGradientPicker, { showType: true, defaultType: 'radial' }));
  assert.match(html, /role="group" aria-label="Gradient type"/);
  assert.equal(html.match(/aria-pressed="/g).length, 4);
  assert.match(html, /aria-pressed="true"[^>]*>Radial</);
  assert.doesNotMatch(html, /baps-gradient-picker__angle/);
  assert.match(html, /radial-gradient\(circle, /);
});
