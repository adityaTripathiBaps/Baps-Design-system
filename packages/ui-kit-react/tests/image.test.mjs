// The DOM has to exist before React's renderer is imported.
import './dom.mjs';

import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsImage } from '../dist/index.js';
import { mount, cleanup } from './dom.mjs';

const flush = () => new Promise((r) => setTimeout(r, 80));

test('BapsImage without preview is a plain img in the p-image root', () => {
  assert.equal(
    // React 19 adds an image preload hint ahead of the markup on the server.
    renderToStaticMarkup(createElement(BapsImage, { src: 'a.jpg', alt: 'A', width: '250' })).replace(/^<link[^>]*>/, ''),
    '<baps-image><span class="p-image p-component"><img src="a.jpg" alt="A" width="250"/></span></baps-image>',
  );
});

test('BapsImage preview: mask button, then rotate/zoom/close toolbar and Escape', async () => {
  const host = mount();
  const root = createRoot(host);
  const log = [];
  root.render(createElement(BapsImage, {
    src: 'a.jpg', previewImageSrc: 'big.jpg', alt: 'A', width: '250', preview: true, brand: 'sampark',
    onShow: () => log.push('show'), onHide: () => log.push('hide'),
  }));
  await flush();
  const trigger = host.querySelector('button.p-image-preview-mask');
  assert.equal(trigger.getAttribute('aria-label'), 'Zoom Image');
  assert.equal(trigger.style.width, '250px');
  trigger.click();
  await flush();

  const mask = document.body.querySelector(':scope > .p-image-mask');
  assert.ok(mask, 'preview is portalled to body');
  assert.equal(mask.getAttribute('role'), 'dialog');
  assert.match(mask.className, /baps-sampark/);
  assert.equal(document.body.style.overflow, 'hidden');
  const close = mask.querySelector('.p-image-close-button');
  assert.equal(document.activeElement, close, 'focus moves to close');
  assert.deepEqual([...mask.querySelectorAll('.p-image-action')].map((b) => b.getAttribute('aria-label')),
    ['Rotate Right', 'Rotate Left', 'Zoom Out', 'Zoom In', 'Close']);
  const img = mask.querySelector('img.p-image-original');
  assert.equal(img.getAttribute('src'), 'big.jpg');

  mask.querySelector('.p-image-rotate-right-button').click();
  for (let i = 0; i < 5; i++) {
    mask.querySelector('.p-image-zoom-in-button').click();
    await flush();
  }
  await flush();
  assert.match(img.style.transform, /rotate\(90deg\) scale\(1\.4/);
  assert.ok(mask.querySelector('.p-image-zoom-in-button').disabled, 'zoom in stops at the max');

  mask.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  await flush();
  assert.equal(document.body.querySelector(':scope > .p-image-mask'), null);
  assert.equal(document.body.style.overflow, '');
  assert.deepEqual(log, ['show', 'hide']);
  root.unmount();
  cleanup();
});
