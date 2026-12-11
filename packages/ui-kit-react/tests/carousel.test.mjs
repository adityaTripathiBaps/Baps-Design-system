// The DOM has to exist before React's renderer is imported.
import './dom.mjs';
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

import assert from 'node:assert/strict';
import test from 'node:test';
import { act, createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createRoot } from 'react-dom/client';
import { BapsCarousel } from '../dist/index.js';

const ITEMS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const item = (x) => createElement('span', null, x);

async function mount(props) {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  const pages = [];
  await act(async () => root.render(createElement(BapsCarousel, { value: ITEMS, item, onPageChange: (p) => pages.push(p), ...props })));
  const q = (s) => host.querySelector(s);
  return {
    host,
    pages,
    next: () => act(async () => q('.p-carousel-next-button').click()),
    prev: () => act(async () => q('.p-carousel-prev-button').click()),
    shown: () => [...host.querySelectorAll('.p-carousel-item:not(.p-carousel-item-clone).p-carousel-item-active')].map((e) => e.textContent).join(''),
    transform: () => q('.p-carousel-item-list').style.transform,
    dots: () => host.querySelectorAll('.p-carousel-indicator').length,
    activeDot: () => [...host.querySelectorAll('.p-carousel-indicator')].findIndex((li) => li.classList.contains('p-carousel-indicator-active')),
    done: async () => {
      await act(async () => root.unmount());
      host.remove();
    },
  };
}

test('BapsCarousel renders PrimeNG carousel markup: arrows, items, dots', () => {
  const html = renderToStaticMarkup(createElement(BapsCarousel, { value: ITEMS, item, numVisible: 3, numScroll: 3, brand: 'sampark', header: 'New' }));
  assert.match(html, /^<div id="[^"]+" role="region" class="p-carousel p-component p-carousel-horizontal baps-sampark"><div class="p-carousel-header">New<\/div><div class="p-carousel-content-container"><div class="p-carousel-content" aria-live="off">/);
  assert.match(html, /<button type="button" class="p-carousel-prev-button p-disabled p-button p-button-icon-only p-button-rounded p-button-secondary p-button-text p-component" aria-label="Previous Page"><svg/);
  assert.match(html, /<div role="group" class="p-carousel-item p-carousel-item-active p-carousel-item-start" style="flex:1 0 33.33[0-9]*%" aria-hidden="false" aria-label="0" aria-roledescription="Slide"><span>A<\/span><\/div>/);
  assert.match(html, /aria-hidden="true" aria-label="3" aria-roledescription="Slide"/);
  // 8 items, 3 at a time, 3 per step: pages 0-2 (the last is short).
  assert.equal(html.match(/p-carousel-indicator-button/g).length, 3);
  assert.match(html, /<button type="button" class="p-carousel-indicator-button" aria-label="Page 1" aria-current="page" tabindex="0"><\/button>/);
});

test('BapsCarousel paging: steps, a short last page, disabled ends', async () => {
  const m = await mount({ numVisible: 3, numScroll: 3 });
  assert.equal(m.shown(), 'ABC');
  await m.next();
  assert.equal(m.shown(), 'DEF');
  await m.next();
  assert.equal(m.shown(), 'FGH', 'last page shows the final three, as PrimeNG');
  assert.equal(m.activeDot(), 2);
  assert.ok(m.host.querySelector('.p-carousel-next-button').classList.contains('p-disabled'));
  await m.next();
  assert.equal(m.shown(), 'FGH');
  await m.prev();
  assert.equal(m.shown(), 'DEF');
  await act(async () => m.host.querySelectorAll('.p-carousel-indicator-button')[0].click());
  assert.equal(m.shown(), 'ABC');
  assert.deepEqual(m.pages, [1, 2, 1, 0]);
  await m.done();
});

test('BapsCarousel circular: clones on both ends, last page wraps to the first', async () => {
  const m = await mount({ numVisible: 3, numScroll: 1, circular: true });
  assert.equal(m.host.querySelectorAll('.p-carousel-item-clone').length, 6);
  assert.equal(m.transform(), 'translate3d(-100%, 0, 0)', 'rests on the real first item past three clones');
  assert.ok(!m.host.querySelector('.p-carousel-prev-button').classList.contains('p-disabled'));
  await m.prev();
  assert.equal(m.activeDot(), m.dots() - 1, 'back from the first page lands on the last');
  await m.next();
  assert.equal(m.activeDot(), 0, 'and forward wraps to the first');
  await m.done();
});

test('BapsCarousel: dots move focus with arrow keys; vertical uses up/down chevrons and a fixed viewport', async () => {
  const m = await mount({ numVisible: 3, numScroll: 3 });
  const buttons = () => [...m.host.querySelectorAll('.p-carousel-indicator-button')];
  await act(async () => buttons()[0].focus());
  await act(async () => m.host.querySelector('.p-carousel-indicator-list').dispatchEvent(new window.KeyboardEvent('keydown', { code: 'ArrowRight', bubbles: true })));
  assert.equal(document.activeElement, buttons()[1]);
  assert.equal(buttons()[1].tabIndex, 0);
  assert.equal(buttons()[0].tabIndex, -1);
  await m.done();

  const html = renderToStaticMarkup(createElement(BapsCarousel, { value: ITEMS, item, orientation: 'vertical', verticalViewPortHeight: '330px' }));
  assert.match(html, /class="p-carousel p-component p-carousel-vertical"/);
  assert.match(html, /<div class="p-carousel-viewport" style="height:330px">/);
  assert.match(html, /translate3d\(0, 0%, 0\)/);
});
