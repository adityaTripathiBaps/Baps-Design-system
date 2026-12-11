// The DOM has to exist before React's renderer is imported.
import './dom.mjs';
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

import assert from 'node:assert/strict';
import test from 'node:test';
import { act, createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createRoot } from 'react-dom/client';
import { BapsMegaMenu } from '../dist/index.js';

const picked = [];
const MODEL = [
  {
    label: 'Furniture',
    icon: 'pi pi-box',
    items: [
      [{ label: 'Living room', items: [{ label: 'Accessories' }, { label: 'Armchair', command: () => picked.push('armchair') }] }],
      [{ label: 'Kitchen', items: [{ label: 'Bar stool' }, { label: 'Chair', disabled: true }, { label: 'Table' }] }],
    ],
  },
  { label: 'Sports', items: [[{ label: 'Football', items: [{ label: 'Kits' }] }]] },
  { label: 'Help', command: () => picked.push('help') },
];

const key = (el, code, extra = {}) =>
  act(async () => el.dispatchEvent(new window.KeyboardEvent('keydown', { code, key: code, bubbles: true, ...extra })));

async function mount(props = {}) {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  await act(async () => root.render(createElement(BapsMegaMenu, { model: MODEL, ...props })));
  const list = host.querySelector('.p-megamenu-root-list');
  return {
    host,
    list,
    content: (label) => host.querySelector(`li[aria-label="${label}"] > .p-megamenu-item-content`),
    focused: () => host.querySelector(`#${list.getAttribute('aria-activedescendant')}`)?.getAttribute('aria-label'),
    open: () => host.querySelector('.p-megamenu-item-active')?.getAttribute('aria-label'),
    done: async () => {
      await act(async () => root.unmount());
      host.remove();
    },
  };
}

test('BapsMegaMenu renders PrimeNG megamenu markup: bar, columns, groups', () => {
  const html = renderToStaticMarkup(
    createElement(BapsMegaMenu, { model: MODEL, ariaLabel: 'Shop', brand: 'sampark', start: createElement('b', null, 'Logo'), end: createElement('i', null, 'End') }),
  );
  assert.match(html, /^<div id="([^"]+)" class="p-megamenu p-component p-megamenu-horizontal baps-sampark"><div class="p-megamenu-start"><b>Logo<\/b><\/div><a role="button" tabindex="0" class="p-megamenu-button" aria-haspopup="true" aria-expanded="false" aria-controls="\1" aria-label="Navigation">/);
  assert.match(html, /<ul id="[^"]+_list" class="p-megamenu-root-list" role="menubar" aria-orientation="horizontal" aria-label="Shop" tabindex="0" style="max-height:20rem;overflow:auto">/);
  assert.match(html, /aria-label="Furniture" aria-haspopup="menu" aria-expanded="false" aria-setsize="3" aria-posinset="1" class="p-megamenu-item">/);
  // Two columns: col-6 each, a labelled group per list.
  assert.equal(html.match(/class="p-megamenu-col-6"/g).length, 2);
  assert.match(html, /<ul class="p-megamenu-submenu" role="menu" id="[^"]+_0_0_0_list"><li class="p-megamenu-submenu-label" role="presentation">Living room<\/li>/);
  assert.match(html, /aria-label="Chair" aria-disabled="true" aria-setsize="3" aria-posinset="2" class="p-megamenu-item p-disabled"/);
  assert.match(html, /<svg [^>]*class="p-megamenu-submenu-icon p-icon"/);
  assert.match(html, /<div class="p-megamenu-end"><i>End<\/i><\/div><\/div>$/);
  // No aria-level on menuitems (the Angular wrapper strips it for axe).
  assert.doesNotMatch(html, /aria-level/);
});

test('BapsMegaMenu: click opens a panel, hover then follows, a leaf runs and closes', async () => {
  const m = await mount();
  await act(async () => m.content('Furniture').click());
  assert.equal(m.open(), 'Furniture');
  assert.equal(m.host.querySelector('li[aria-label="Furniture"]').getAttribute('aria-expanded'), 'true');
  await act(async () => m.content('Sports').dispatchEvent(new window.MouseEvent('mouseover', { bubbles: true })));
  assert.equal(m.open(), 'Sports');
  await act(async () => m.content('Sports').click());
  assert.equal(m.open(), undefined);
  await act(async () => m.content('Furniture').click());
  await act(async () => m.content('Armchair').click());
  assert.deepEqual(picked, ['armchair']);
  assert.equal(m.open(), undefined);
  await act(async () => m.content('Furniture').click());
  await act(async () => document.body.click());
  assert.equal(m.open(), undefined);
  await m.done();
});

test('BapsMegaMenu keyboard: Down opens and walks rows, Right/Left jump columns, Escape closes', async () => {
  const m = await mount();
  await act(async () => m.list.focus());
  assert.equal(m.focused(), 'Furniture');
  await key(m.list, 'ArrowRight');
  assert.equal(m.focused(), 'Sports');
  await key(m.list, 'ArrowLeft');
  await key(m.list, 'ArrowDown');
  assert.equal(m.open(), 'Furniture');
  assert.equal(m.focused(), 'Accessories');
  await key(m.list, 'ArrowDown');
  assert.equal(m.focused(), 'Armchair');
  await key(m.list, 'ArrowRight');
  assert.equal(m.focused(), 'Bar stool');
  await key(m.list, 'ArrowDown');
  assert.equal(m.focused(), 'Table', 'disabled row skipped');
  await key(m.list, 'ArrowLeft');
  assert.equal(m.focused(), 'Accessories');
  await key(m.list, 'End');
  assert.equal(m.focused(), 'Table');
  await key(m.list, 'Home');
  assert.equal(m.focused(), 'Accessories');
  await key(m.list, 'Escape');
  assert.equal(m.open(), undefined);
  assert.equal(m.focused(), 'Furniture');
  await key(m.list, 'h', { key: 'h' });
  assert.equal(m.focused(), 'Help');
  await key(m.list, 'Enter');
  assert.deepEqual(picked, ['armchair', 'help']);
  await m.done();
});

test('BapsMegaMenu vertical: Right opens the panel, Left from column one returns to the bar', async () => {
  const m = await mount({ orientation: 'vertical' });
  assert.ok(m.host.querySelector('.p-megamenu-vertical'));
  await act(async () => m.list.focus());
  await key(m.list, 'ArrowRight');
  assert.equal(m.open(), 'Furniture');
  assert.equal(m.focused(), 'Accessories');
  await key(m.list, 'ArrowLeft');
  assert.equal(m.open(), undefined);
  assert.equal(m.focused(), 'Furniture');
  await key(m.list, 'ArrowDown');
  assert.equal(m.focused(), 'Sports');
  await m.done();
});
