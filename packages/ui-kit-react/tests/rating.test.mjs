// The DOM has to exist before React's renderer is imported.
import './dom.mjs';

import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsRating } from '../dist/index.js';
import { mount, cleanup } from './dom.mjs';

const flush = () => new Promise((r) => setTimeout(r, 40));

test('BapsRating renders the shared p-rating markup with brand and state', () => {
  const html = renderToStaticMarkup(
    createElement(BapsRating, { defaultValue: 3, brand: 'sampark', readOnly: true }),
  );
  assert.match(html, /^<baps-rating class="baps-sampark">/);
  assert.match(html, /class="p-rating p-readonly"/);
  assert.equal(html.match(/p-rating-option-active/g).length, 3);
  assert.equal(html.match(/p-rating-off-icon/g).length, 2);
  assert.match(html, /aria-label="1 star"/);
  assert.match(html, /aria-label="5 stars"/);
});

test('BapsRating picks a star, and clicking it again clears to null', async (t) => {
  const host = mount();
  const root = createRoot(host);
  t.after(() => {
    root.unmount();
    cleanup();
  });
  const seen = [];
  root.render(createElement(BapsRating, { stars: 4, onValueChange: (v) => seen.push(v) }));
  await flush();
  const options = () => [...host.querySelectorAll('.p-rating-option')];
  assert.equal(options().length, 4);

  options()[1].dispatchEvent(new MouseEvent('click', { bubbles: true }));
  await flush();
  assert.equal(host.querySelectorAll('.p-rating-option-active').length, 2);

  options()[1].dispatchEvent(new MouseEvent('click', { bubbles: true }));
  await flush();
  assert.equal(host.querySelectorAll('.p-rating-option-active').length, 0);
  assert.deepEqual(seen, [2, null]);
});

test('BapsRating disabled ignores clicks', async (t) => {
  const host = mount();
  const root = createRoot(host);
  t.after(() => {
    root.unmount();
    cleanup();
  });
  const seen = [];
  root.render(createElement(BapsRating, { disabled: true, onValueChange: (v) => seen.push(v) }));
  await flush();
  host.querySelector('.p-rating-option').dispatchEvent(new MouseEvent('click', { bubbles: true }));
  await flush();
  assert.match(host.querySelector('.p-rating').className, /p-disabled/);
  assert.deepEqual(seen, []);
});
