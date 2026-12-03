// The DOM has to exist before React's renderer is imported.
import './dom.mjs';

import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement, createRef } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsScrollPanel } from '../dist/index.js';
import { mount, cleanup } from './dom.mjs';

const flush = () => new Promise((r) => setTimeout(r, 40));

test('BapsScrollPanel renders the shared p-scrollpanel markup', () => {
  const html = renderToStaticMarkup(
    createElement(BapsScrollPanel, { brand: 'sampark', style: { height: '12rem' } }, createElement('p', null, 'Body')),
  );
  assert.match(html, /^<baps-scrollpanel style="height:12rem" class="baps-sampark"><div class="p-scrollpanel p-component baps-sampark"/);
  assert.match(html, /<div class="p-scrollpanel-content-container"><div id="[^"]+-content" class="p-scrollpanel-content"><p>Body<\/p><\/div><\/div>/);
  assert.match(html, /class="p-scrollpanel-bar p-scrollpanel-bar-x" tabindex="0" role="scrollbar" aria-orientation="horizontal"/);
  assert.match(html, /class="p-scrollpanel-bar p-scrollpanel-bar-y" tabindex="0" role="scrollbar" aria-orientation="vertical"/);
});

test('BapsScrollPanel: arrow keys on the y bar scroll by step; scrollTop() from the ref', async (t) => {
  const host = mount();
  const root = createRoot(host);
  t.after(() => {
    root.unmount();
    cleanup();
  });
  const ref = createRef();
  root.render(createElement(BapsScrollPanel, { ref, step: 20 }, createElement('p', null, 'Body')));
  await flush();
  const content = host.querySelector('.p-scrollpanel-content');
  // jsdom has no layout: give the content a scrollable size.
  Object.defineProperty(content, 'clientHeight', { value: 100 });
  Object.defineProperty(content, 'scrollHeight', { value: 500 });
  const yBar = host.querySelector('.p-scrollpanel-bar-y');
  const key = (code) => yBar.dispatchEvent(new KeyboardEvent('keydown', { code, bubbles: true, cancelable: true }));
  key('ArrowDown');
  key('ArrowDown');
  assert.equal(content.scrollTop, 40);
  key('ArrowUp');
  assert.equal(content.scrollTop, 20);
  ref.current.scrollTop(1000);
  assert.equal(content.scrollTop, 400);
});
