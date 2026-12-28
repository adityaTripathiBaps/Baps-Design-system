import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsColorSwatches, BapsColorSlider, BapsColorPickerPanel, formatColor, parseColor, swatchName } from '../dist/index.js';

const TOKENS = ['var(--color-mybky-blue-500)', 'var(--color-mybky-blue-600)', 'var(--color-mybky-mono-500)'];

test('colour maths: hex, rgb and hsl fields', () => {
  assert.equal(formatColor('#5f78b8', 'hsl'), '223, 39%, 55%');
  assert.equal(parseColor('120, 100%, 25%', 'hsl'), '#008000');
  assert.equal(parseColor('abc', 'hex'), '#aabbcc');
  assert.equal(parseColor('seva', 'hex'), null);
  assert.equal(swatchName(TOKENS[1]), 'mybky blue 600');
});

test('BapsColorSwatches renders a radio group with a roving tab stop and Add', () => {
  const html = renderToStaticMarkup(
    h(BapsColorSwatches, { colors: TOKENS, value: TOKENS[1], size: 'sm', addable: true, ariaLabel: 'Saved colours', brand: 'sampark' }),
  );
  assert.match(html, /^<baps-color-swatches class="baps-sampark baps-color-swatches--sm">/);
  assert.match(html, /role="radiogroup" aria-label="Saved colours"/);
  assert.equal(html.match(/role="radio"/g).length, 3);
  assert.match(html, /aria-checked="true" aria-label="mybky blue 600" tabindex="0"/);
  assert.match(html, /aria-label="Add colour"/);
});

test('BapsColorSlider is a native range input with a spoken value', () => {
  const html = renderToStaticMarkup(h(BapsColorSlider, { channel: 'alpha', value: 60, color: TOKENS[0] }));
  assert.match(html, /^<baps-color-slider class="baps-color-slider--alpha"><input type="range"/);
  assert.match(html, /max="100"/);
  assert.match(html, /aria-label="Transparency" aria-valuetext="60% opacity"/);
});

test('BapsColorPickerPanel minimal: sliders, Hex / RGB / HSL select, value and opacity', () => {
  const html = renderToStaticMarkup(h(BapsColorPickerPanel, { mode: 'minimal', defaultValue: '#5f78b8' }));
  for (const label of ['Hue', 'Transparency', 'Colour format', 'Hex colour', 'Opacity, percent']) assert.ok(html.includes(`aria-label="${label}"`), label);
  assert.match(html, /<option value="hsl">HSL<\/option>/);
  assert.ok(!html.includes('baps-color-picker-panel__dropper'), 'no eye dropper without window.EyeDropper');
});
