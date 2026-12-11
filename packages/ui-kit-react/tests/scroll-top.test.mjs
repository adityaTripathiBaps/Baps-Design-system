// The DOM has to exist before React's renderer is imported.
import './dom.mjs';

import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsScrollTop } from '../dist/index.js';
import { mount, cleanup } from './dom.mjs';

const flush = () => new Promise((r) => setTimeout(r, 120));

test('BapsScrollTop renders only its anchor until scrolled', () => {
  assert.equal(
    renderToStaticMarkup(createElement(BapsScrollTop)),
    '<baps-scroll-top style="display:contents"></baps-scroll-top>',
  );
});

test('BapsScrollTop in a parent: shows past the threshold, scrolls the parent up', async () => {
  const box = mount();
  const root = createRoot(box);
  root.render(createElement(BapsScrollTop, { target: 'parent', threshold: 100, icon: 'pi pi-arrow-up', brand: 'sampark' }));
  await flush();
  assert.equal(box.querySelector('button'), null);

  let scrolledTo = null;
  box.scroll = (options) => { scrolledTo = options; };
  box.scrollTop = 150;
  box.dispatchEvent(new window.Event('scroll'));
  await flush();
  const button = box.querySelector('button');
  assert.ok(button, 'visible past the threshold');
  assert.equal(button.getAttribute('aria-label'), 'Scroll to top');
  assert.match(button.className, /^baps-button baps-sampark baps-button--primary baps-button--icon-only baps-scroll-top baps-scroll-top--sticky baps-scroll-top--enter$/);
  assert.ok(button.querySelector('span.baps-scroll-top__icon.pi.pi-arrow-up'));

  button.click();
  assert.deepEqual(scrolledTo, { top: 0, behavior: 'smooth' });

  box.scrollTop = 20;
  box.dispatchEvent(new window.Event('scroll'));
  await flush();
  assert.equal(box.querySelector('button'), null);
  root.unmount();
  cleanup();
});
