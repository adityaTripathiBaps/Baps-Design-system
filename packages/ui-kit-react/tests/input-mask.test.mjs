// The DOM has to exist before React's renderer is imported.
import './dom.mjs';

import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsInputMask } from '../dist/index.js';
import { mount, cleanup } from './dom.mjs';

const flush = () => new Promise((r) => setTimeout(r, 50));

test('BapsInputMask renders the shared p-inputmask markup with the kit input classes', () => {
  const html = renderToStaticMarkup(
    createElement(BapsInputMask, { mask: '99-999999', id: 'm', brand: 'sampark', pSize: 'small', variant: 'filled', invalid: true }),
  );
  assert.equal(
    html,
    '<baps-input-mask class="baps-sampark"><span class="p-inputmask p-component p-inputwrapper p-variant-filled"><input type="text" id="m" aria-invalid="true" class="p-component p-inputtext p-inputtext-sm p-variant-filled p-invalid"/></span></baps-input-mask>',
  );
});

test('BapsInputMask writes an outside value through the mask and clears it', async (t) => {
  const host = mount();
  const root = createRoot(host);
  t.after(() => {
    root.unmount();
    cleanup();
  });
  const seen = [];
  const render = (value) =>
    root.render(createElement(BapsInputMask, { mask: '(999) 999-9999', value, showClear: true, onValueChange: (v) => seen.push(v) }));
  render('5551234567');
  await flush();
  const input = host.querySelector('input');
  // checkVal keeps the digits and lays them into the literals.
  assert.equal(input.value, '(555) 123-4567');
  // Incomplete outside value: autoClear empties it, as PrimeNG writeControlValue does.
  render('55');
  await flush();
  assert.equal(input.value, '');
  render('5551234567');
  await flush();
  host.querySelector('.p-inputmask-clear-icon').dispatchEvent(new MouseEvent('click', { bubbles: true }));
  await flush();
  assert.equal(input.value, '');
  assert.deepEqual(seen, [null]);
});
