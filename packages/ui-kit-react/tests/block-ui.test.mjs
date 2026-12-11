// The DOM has to exist before React's renderer is imported.
import './dom.mjs';

import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement, createRef } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsBlockUI } from '../dist/index.js';
import { mount, cleanup } from './dom.mjs';

const flush = () => new Promise((r) => setTimeout(r, 120));
/** Polls instead of guessing a delay: a loaded machine runs effects late. */
const until = async (ok) => {
  for (let i = 0; i < 40 && !ok(); i++) await flush();
};

test('BapsBlockUI renders nothing on the server or while unblocked', () => {
  assert.equal(renderToStaticMarkup(createElement(BapsBlockUI, { blocked: false })), '');
});

test('BapsBlockUI masks its target with the p-blockui mask, and unmasks', async () => {
  const host = mount();
  const box = document.createElement('section');
  document.body.appendChild(box);
  const ref = createRef();
  ref.current = box;
  const root = createRoot(host);
  root.render(createElement(BapsBlockUI, { blocked: true, target: ref, brand: 'sampark' }, 'Saving'));
  await until(() => box.querySelector('.p-blockui'));
  const mask = box.querySelector('.p-blockui');
  assert.ok(mask, 'mask is portalled into the target');
  assert.equal(mask.getAttribute('aria-busy'), 'true');
  assert.equal(
    mask.className,
    'p-overlay-mask p-overlay-mask-enter-active p-blockui p-blockui-mask baps-sampark',
  );
  assert.equal(mask.style.zIndex, '1100');
  assert.equal(mask.textContent, 'Saving');
  assert.equal(box.style.position, 'relative', 'the target becomes the positioning box');

  root.render(createElement(BapsBlockUI, { blocked: false, target: ref }));
  await flush();
  assert.equal(box.querySelector('.p-blockui'), null);
  root.unmount();
  cleanup();
});

test('BapsBlockUI without a target masks the page and locks its scroll', async () => {
  const host = mount();
  const root = createRoot(host);
  root.render(createElement(BapsBlockUI, { blocked: true, baseZIndex: 5, autoZIndex: true }));
  await flush();
  const mask = document.body.querySelector(':scope > .p-blockui');
  assert.ok(mask?.classList.contains('p-blockui-mask-document'));
  assert.equal(mask.style.zIndex, '1105');
  assert.equal(document.body.style.overflow, 'hidden');

  root.render(createElement(BapsBlockUI, { blocked: false }));
  await flush();
  assert.equal(document.body.style.overflow, '');
  root.unmount();
  cleanup();
});
