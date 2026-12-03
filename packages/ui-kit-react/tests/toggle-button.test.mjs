// The DOM has to exist before React's renderer is imported.
import './dom.mjs';

import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsToggleButton } from '../dist/index.js';
import { mount, cleanup } from './dom.mjs';

const flush = () => new Promise((r) => setTimeout(r, 40));

test('BapsToggleButton renders the shared p-togglebutton markup', () => {
  const html = renderToStaticMarkup(
    createElement(BapsToggleButton, {
      defaultPressed: true,
      onLabel: 'Locked',
      offLabel: 'Unlocked',
      onIcon: 'pi pi-lock',
      size: 'large',
      invalid: true,
      brand: 'sampark',
    }),
  );
  assert.match(html, /^<baps-toggle-button class="baps-sampark">/);
  assert.match(html, /aria-pressed="true"/);
  assert.match(html, /class="p-togglebutton p-togglebutton-checked p-togglebutton-lg p-invalid"/);
  assert.match(html, /p-togglebutton-icon p-togglebutton-icon-left pi pi-lock/);
  assert.match(html, />Locked</);
});

test('BapsToggleButton toggles, and allowEmpty=false keeps it pressed', async (t) => {
  const host = mount();
  const root = createRoot(host);
  t.after(() => {
    root.unmount();
    cleanup();
  });
  const seen = [];
  root.render(createElement(BapsToggleButton, { onPressedChange: (v) => seen.push(v), allowEmpty: false }));
  await flush();
  const btn = () => host.querySelector('button');
  assert.equal(btn().textContent, 'No');
  btn().click();
  await flush();
  assert.equal(btn().getAttribute('aria-pressed'), 'true');
  assert.equal(btn().textContent, 'Yes');
  btn().click();
  await flush();
  assert.equal(btn().getAttribute('aria-pressed'), 'true');
  assert.deepEqual(seen, [true]);
});

test('BapsToggleButton disabled does not toggle', async (t) => {
  const host = mount();
  const root = createRoot(host);
  t.after(() => {
    root.unmount();
    cleanup();
  });
  const seen = [];
  root.render(createElement(BapsToggleButton, { disabled: true, onPressedChange: (v) => seen.push(v) }));
  await flush();
  host.querySelector('button').click();
  await flush();
  assert.match(host.querySelector('button').className, /p-disabled/);
  assert.deepEqual(seen, []);
});
