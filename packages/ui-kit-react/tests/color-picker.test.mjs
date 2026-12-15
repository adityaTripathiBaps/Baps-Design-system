// The DOM has to exist before React's renderer is imported.
import './dom.mjs';

import assert from 'node:assert/strict';
import test from 'node:test';
import { act, createElement as h } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsColorPicker, hexToRgb, hsbToHex, hsbToRgb, rgbToHsb } from '../dist/index.js';
import { mount, cleanup } from './dom.mjs';

test('colour maths round-trips the way PrimeNG does', () => {
  assert.deepEqual(hexToRgb('#6466f1'), { r: 100, g: 102, b: 241 });
  assert.deepEqual(hsbToRgb({ h: 239, s: 59, b: 95 }), { r: 99, g: 102, b: 242 });
  assert.equal(hsbToHex(rgbToHsb({ r: 100, g: 102, b: 241 })), '6466f1');
  assert.equal(hsbToHex({ h: 0, s: 0, b: 100 }), 'ffffff');
  assert.equal(hsbToHex({ h: 360, s: 100, b: 100 }), 'ff0000');
});

test('BapsColorPicker renders the PrimeNG swatch, or the panel inline', () => {
  const swatch = renderToStaticMarkup(h(BapsColorPicker, { defaultValue: '#6466f1', inputId: 'c', brand: 'sampark' }));
  assert.match(swatch, /^<baps-color-picker class="baps-sampark"><div class="p-colorpicker p-component p-colorpicker-overlay">/);
  assert.match(swatch, /<input type="text" readOnly="" id="c" aria-label="Select a color" class="p-colorpicker-preview" style="background-color:#6466f1"\/>/);

  const inline = renderToStaticMarkup(h(BapsColorPicker, { inline: true, format: 'rgb', defaultValue: null }));
  assert.match(inline, /class="p-colorpicker-panel p-colorpicker-panel-inline"/);
  // No value: the panel sits on defaultColor (ff0000), handle top-right, hue at the bottom.
  assert.match(inline, /class="p-colorpicker-color-selector" style="background-color:#ff0000"/);
  assert.match(inline, /class="p-colorpicker-color-handle" style="left:150px;top:0"/);
  assert.match(inline, /class="p-colorpicker-hue-handle" style="top:150px"/);

  const off = renderToStaticMarkup(h(BapsColorPicker, { disabled: true }));
  assert.match(off, /disabled="" .*class="p-colorpicker-preview p-disabled"/);
});

test('BapsColorPicker opens with Space, closes with Escape, reports show and hide', async () => {
  const host = mount();
  const root = createRoot(host);
  const log = [];
  await act(async () => root.render(h(BapsColorPicker, { defaultValue: '#6466f1', onShow: () => log.push('show'), onHide: () => log.push('hide') })));
  const input = host.querySelector('input');
  const key = (code) => act(async () => input.dispatchEvent(new KeyboardEvent('keydown', { code, bubbles: true })));
  await key('Space');
  assert.ok(document.body.querySelector('.p-overlay > .p-overlay-content > .p-colorpicker-panel'), 'popup portalled to body');
  await key('Escape');
  assert.equal(document.body.querySelector('.p-overlay'), null);
  assert.deepEqual(log, ['show', 'hide']);
  await act(async () => root.unmount());
  cleanup(host);
});
