// The DOM has to exist before React's renderer is imported.
import './dom.mjs';

import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsImageCompare } from '../dist/index.js';
import { mount, cleanup } from './dom.mjs';

const flush = () => new Promise((r) => setTimeout(r, 60));
const until = async (ok) => {
  for (let i = 0; i < 40 && !ok(); i++) await flush();
};
const imgs = { left: h('img', { src: 'a.jpg', alt: 'A' }), right: h('img', { src: 'b.jpg', alt: 'B' }) };

test('BapsImageCompare renders PrimeNG markup with a named slider at 50%', () => {
  const html = renderToStaticMarkup(h(BapsImageCompare, { ...imgs, brand: 'sampark' }))
    .replace(/<link rel="preload"[^>]*>/g, '');
  assert.equal(
    html,
    '<baps-image-compare><div class="p-imagecompare baps-sampark" style="--p-imagecompare-scope-x:50%">' +
      '<img src="a.jpg" alt="A"/><img src="b.jpg" alt="B"/>' +
      '<input type="range" min="0" max="100" class="p-imagecompare-slider" aria-label="Compare images" value="50"/>' +
      '</div></baps-image-compare>',
  );
  const labelled = renderToStaticMarkup(h(BapsImageCompare, { ...imgs, ariaLabelledby: 'cap' }));
  assert.match(labelled, /aria-labelledby="cap"/);
  assert.doesNotMatch(labelled, /aria-label=/);
});

test('BapsImageCompare moves the clip with the slider', async () => {
  const host = mount();
  const root = createRoot(host);
  root.render(h(BapsImageCompare, imgs));
  await until(() => host.querySelector('input'));
  const input = host.querySelector('input');
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  setter.call(input, '70');
  input.dispatchEvent(new window.Event('input', { bubbles: true }));
  const box = host.querySelector('.p-imagecompare');
  await until(() => box.style.getPropertyValue('--p-imagecompare-scope-x') === '70%');
  assert.equal(box.style.getPropertyValue('--p-imagecompare-scope-x'), '70%');
  root.unmount();
  cleanup();
});
