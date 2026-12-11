// The DOM has to exist before React's renderer is imported.
import './dom.mjs';
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

import assert from 'node:assert/strict';
import test from 'node:test';
import { act, createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createRoot } from 'react-dom/client';
import { BapsMenubar } from '../dist/index.js';

const picked = [];
const MODEL = [
  { label: 'Home', icon: 'pi pi-home', command: () => picked.push('home') },
  { label: 'Projects', items: [{ label: 'Core', items: [{ label: 'Build' }] }, { label: 'Blocks', command: () => picked.push('blocks') }] },
  { label: 'Contact', items: [{ label: 'Email' }] },
];

const key = (el, code) =>
  act(async () => el.dispatchEvent(new window.KeyboardEvent('keydown', { code, key: code, bubbles: true })));

test('BapsMenubar renders PrimeNG menubar markup with start, end and the menu button', () => {
  const html = renderToStaticMarkup(
    createElement(BapsMenubar, { model: MODEL, ariaLabel: 'Main', brand: 'sampark', start: createElement('b', null, 'Logo'), end: createElement('i', null, 'End') }),
  );
  assert.match(html, /^<baps-menubar class="baps-sampark"><div class="p-menubar p-component"><div class="p-menubar-start"><b>Logo<\/b><\/div><a tabindex="0" role="button" class="p-menubar-button" aria-haspopup="true" aria-expanded="false" aria-controls="[^"]+_list" aria-label="Navigation">/);
  assert.match(html, /<ul role="menubar" class="p-menubar-root-list" id="[^"]+_list" tabindex="0" aria-label="Main" aria-orientation="horizontal">/);
  assert.match(html, /aria-label="Projects" aria-haspopup="menu" aria-expanded="false"/);
  assert.match(html, /<span class="p-menubar-item-label" id="[^"]+_1_label">Projects<\/span><svg [^>]*class="p-menubar-submenu-icon p-icon"/);
  assert.match(html, /<div class="p-menubar-end"><i>End<\/i><\/div><\/div><\/baps-menubar>$/);
});

test('BapsMenubar: click opens a dropdown, hover then follows, a leaf runs and closes', async () => {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  await act(async () => root.render(createElement(BapsMenubar, { model: MODEL })));
  const content = (label) => host.querySelector(`li[aria-label="${label}"] > .p-menubar-item-content`);
  await act(async () => content('Projects').click());
  const sub = host.querySelector('ul.p-menubar-submenu');
  assert.ok(sub);
  assert.equal(sub.style.display, "flex");
  assert.equal(sub.getAttribute("aria-labelledby"), host.querySelector("li[aria-label=Projects] .p-menubar-item-label").id);
  await act(async () => content('Contact').dispatchEvent(new window.MouseEvent('mouseover', { bubbles: true })));
  assert.equal(host.querySelector('li[aria-label="Contact"]').getAttribute('aria-expanded'), 'true');
  await act(async () => content('Contact').click());
  assert.equal(host.querySelector('ul.p-menubar-submenu'), null);
  await act(async () => content('Projects').click());
  await act(async () => content('Blocks').click());
  assert.deepEqual(picked, ['blocks']);
  assert.equal(host.querySelector('ul.p-menubar-submenu'), null);
  await act(async () => root.unmount());
  host.remove();
});

test('BapsMenubar keyboard: Right walks the bar, Down opens, Right from a submenu moves to the next root', async () => {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  await act(async () => root.render(createElement(BapsMenubar, { model: MODEL })));
  const list = host.querySelector('.p-menubar-root-list');
  list.focus();
  const focused = () => host.querySelector(`#${list.getAttribute('aria-activedescendant')}`)?.getAttribute('aria-label');
  await key(list, 'ArrowRight');
  assert.equal(focused(), 'Home');
  await key(list, 'ArrowRight');
  assert.equal(focused(), 'Projects');
  await key(list, 'ArrowDown');
  assert.equal(focused(), 'Core');
  await key(list, 'ArrowDown');
  assert.equal(focused(), 'Blocks');
  await key(list, 'ArrowRight');
  assert.equal(focused(), 'Email');
  await key(list, 'ArrowLeft');
  assert.equal(focused(), 'Core');
  await key(list, 'Escape');
  assert.equal(host.querySelector('ul.p-menubar-submenu'), null);
  await act(async () => root.unmount());
  host.remove();
});
