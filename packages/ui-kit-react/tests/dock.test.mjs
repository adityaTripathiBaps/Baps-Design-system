// The DOM has to exist before React's renderer is imported.
import './dom.mjs';
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

import assert from 'node:assert/strict';
import test from 'node:test';
import { act, createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createRoot } from 'react-dom/client';
import { BapsDock } from '../dist/index.js';

const picked = [];
const MODEL = [
  { label: 'Home', icon: 'pi pi-home', command: () => picked.push('home') },
  { label: 'Search', icon: 'pi pi-search', disabled: true },
  { label: 'Messages', icon: 'pi pi-envelope', badge: '4' },
  { label: 'Settings', icon: 'pi pi-cog', command: () => picked.push('settings') },
];

const key = (el, code) =>
  act(async () => el.dispatchEvent(new window.KeyboardEvent('keydown', { code, key: code, bubbles: true })));

test('BapsDock renders PrimeNG dock markup on the chosen edge', () => {
  const html = renderToStaticMarkup(createElement(BapsDock, { model: MODEL, position: 'left', ariaLabel: 'Apps', brand: 'sampark' }));
  assert.match(html, /^<div class="p-dock p-component p-dock-left baps-sampark"><div class="p-dock-list-container"><ul id="[^"]+" class="p-dock-list" role="menu" aria-orientation="vertical" tabindex="0" aria-label="Apps">/);
  assert.match(html, /<li id="[^"]+_0" role="menuitem" aria-label="Home" aria-disabled="false" data-p-disabled="false" data-p-focused="false" class="p-dock-item"><div class="p-dock-item-content"><a class="p-dock-item-link" tabindex="-1" aria-hidden="true"><span class="p-dock-item-icon pi pi-home"><\/span><\/a>/);
  assert.match(html, /aria-label="Search" aria-disabled="true" data-p-disabled="true" data-p-focused="false" class="p-dock-item p-disabled"><div class="p-dock-item-content"><a class="p-dock-item-link" aria-hidden="true">/);
  assert.match(html, /<span class="p-badge p-component">4<\/span>/);
});

test('BapsDock: an item render prop replaces the icon', () => {
  const html = renderToStaticMarkup(
    createElement(BapsDock, { model: [{ label: 'Finder', icon: '/finder.svg' }], item: (it) => createElement('img', { src: it.icon, alt: it.label }) }),
  );
  assert.match(html, /<a class="p-dock-item-link" tabindex="-1" aria-hidden="true"><img src="\/finder.svg" alt="Finder"\/><\/a>/);
});

test('BapsDock keyboard: focus lands on the first item, arrows follow the edge, disabled items are skipped', async () => {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  const seen = [];
  await act(async () => root.render(createElement(BapsDock, { model: MODEL, onFocus: () => seen.push('focus'), onBlur: () => seen.push('blur') })));
  const list = host.querySelector('.p-dock-list');
  const focused = () => host.querySelector('.p-dock-item.p-focus')?.getAttribute('aria-label');
  await act(async () => list.focus());
  assert.equal(focused(), 'Home');
  assert.equal(list.getAttribute('aria-activedescendant'), host.querySelector('li[aria-label="Home"]').id);
  await key(list, 'ArrowDown');
  assert.equal(focused(), 'Home', 'Down does nothing on a bottom dock');
  await key(list, 'ArrowRight');
  assert.equal(focused(), 'Messages');
  await key(list, 'End');
  assert.equal(focused(), 'Settings');
  await key(list, 'Enter');
  assert.deepEqual(picked, ['settings']);
  await key(list, 'Home');
  assert.equal(focused(), 'Home');
  await act(async () => host.querySelector('li[aria-label="Home"]').click());
  assert.deepEqual(picked, ['settings', 'home']);
  await act(async () => list.blur());
  assert.equal(focused(), undefined);
  assert.deepEqual(seen, ['focus', 'blur']);
  await act(async () => root.unmount());
  host.remove();
});
