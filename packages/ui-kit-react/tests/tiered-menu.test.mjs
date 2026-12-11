// The DOM has to exist before React's renderer is imported.
import './dom.mjs';
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

import assert from 'node:assert/strict';
import test from 'node:test';
import { act, createElement, createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createRoot } from 'react-dom/client';
import { BapsTieredMenu } from '../dist/index.js';

const picked = [];
const MODEL = [
  { label: 'File', icon: 'pi pi-file', items: [{ label: 'New', items: [{ label: 'Document' }] }, { label: 'Open', command: () => picked.push('open') }] },
  { label: 'Edit', disabled: true },
  { separator: true },
  { label: 'Search' },
];

const key = (el, code, extra = {}) =>
  act(async () => el.dispatchEvent(new window.KeyboardEvent('keydown', { code, key: code, bubbles: true, ...extra })));

async function mount(props) {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  await act(async () => root.render(createElement(BapsTieredMenu, props)));
  return { host, done: async () => { await act(async () => root.unmount()); host.remove(); } };
}

test('BapsTieredMenu renders PrimeNG tieredmenu markup', () => {
  const html = renderToStaticMarkup(createElement(BapsTieredMenu, { model: MODEL, ariaLabel: 'Actions', brand: 'sampark' }));
  assert.match(html, /^<baps-tiered-menu style="display:inline-block"><div class="p-tieredmenu p-component baps-ds-sampark"><ul role="menu" class="p-tieredmenu-root-list" id="[^"]+_list" tabindex="0" aria-label="Actions" aria-orientation="vertical">/);
  assert.match(html, /<li id="[^"]+_0" role="menuitem" data-p-highlight="false" data-p-focused="false" data-p-disabled="false" aria-label="File" aria-haspopup="menu" aria-expanded="false" aria-setsize="3" aria-posinset="1" class="p-tieredmenu-item"><div class="p-tieredmenu-item-content"><a class="p-tieredmenu-item-link" tabindex="-1"><span class="p-tieredmenu-item-icon pi pi-file" aria-hidden="true"><\/span><span class="p-tieredmenu-item-label">File<\/span><svg/);
  assert.match(html, /aria-disabled="true"[^>]*class="p-tieredmenu-item p-disabled"/);
  assert.match(html, /<li id="[^"]+_2" role="separator" class="p-tieredmenu-separator"><\/li>/);
  assert.doesNotMatch(html, /class="p-tieredmenu-submenu"/);
  assert.match(html, /aria-label="Search" aria-setsize="3" aria-posinset="3"/);
});

test('BapsTieredMenu opens on click, closes again, runs a leaf command', async () => {
  const { host, done } = await mount({ model: MODEL });
  const file = host.querySelector('.p-tieredmenu-item-content');
  await act(async () => file.click());
  assert.equal(host.querySelector('li[aria-label="File"]').getAttribute('aria-expanded'), 'true');
  assert.ok(host.querySelector('.p-tieredmenu-submenu'));
  await act(async () => host.querySelector('li[aria-label="Open"] .p-tieredmenu-item-content').click());
  assert.deepEqual(picked, ['open']);
  assert.equal(host.querySelector('.p-tieredmenu-submenu'), null);
  await done();
});

test('BapsTieredMenu keyboard: arrows skip disabled and separators, Right opens, Left closes, Escape resets', async () => {
  const { host, done } = await mount({ model: MODEL });
  const list = host.querySelector('.p-tieredmenu-root-list');
  list.focus();
  const focused = () => host.querySelector(`#${list.getAttribute('aria-activedescendant')}`)?.getAttribute('aria-label');
  await key(list, 'ArrowDown');
  assert.equal(focused(), 'File');
  await key(list, 'ArrowDown');
  assert.equal(focused(), 'Search');
  await key(list, 'Home');
  await key(list, 'ArrowRight');
  assert.equal(focused(), 'New');
  await key(list, 'ArrowRight');
  assert.equal(focused(), 'Document');
  await key(list, 'ArrowLeft');
  assert.equal(focused(), 'New');
  assert.equal(host.querySelectorAll('.p-tieredmenu-submenu').length, 1);
  await key(list, 's', { code: 'KeyS', key: 's' });
  await key(list, 'Escape');
  assert.equal(host.querySelector('.p-tieredmenu-submenu'), null);
  await done();
});

test('BapsTieredMenu popup portals to body, opens from ref.toggle and closes on outside click', async () => {
  const ref = createRef();
  const { host, done } = await mount({ model: MODEL, popup: true, ref, brand: 'sampark' });
  assert.equal(document.querySelector('.p-tieredmenu-overlay'), null);
  const button = document.createElement('button');
  host.append(button);
  await act(async () => ref.current.toggle({ currentTarget: button }));
  const panel = document.querySelector('.p-tieredmenu-overlay');
  assert.ok(panel);
  assert.equal(panel.parentElement, document.body);
  assert.match(panel.className, /baps-ds-sampark/);
  await act(async () => document.body.dispatchEvent(new window.MouseEvent('click', { bubbles: true })));
  assert.equal(document.querySelector('.p-tieredmenu-overlay'), null);
  await done();
});
