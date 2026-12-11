// The DOM has to exist before React's renderer is imported.
import './dom.mjs';
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

import assert from 'node:assert/strict';
import test from 'node:test';
import { act, createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createRoot } from 'react-dom/client';
import { BapsPanelMenu } from '../dist/index.js';

const picked = [];
const model = () => [
  {
    label: 'Files',
    icon: 'pi pi-file',
    items: [
      { label: 'Documents', items: [{ label: 'Invoices' }, { label: 'Clients' }] },
      { label: 'Archived', disabled: true },
      { label: 'Images', command: () => picked.push('images') },
    ],
  },
  { label: 'Cloud', items: [{ label: 'Upload', badge: '2' }] },
  { label: 'Locked', disabled: true, items: [{ label: 'Hidden' }] },
];

const key = (el, code, extra = {}) =>
  act(async () => el.dispatchEvent(new window.KeyboardEvent('keydown', { code, key: code, bubbles: true, ...extra })));

async function mount(props = {}) {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  await act(async () => root.render(createElement(BapsPanelMenu, { model: model(), ...props })));
  const header = (label) => host.querySelector(`.p-panelmenu-header[aria-label="${label}"]`);
  return {
    host,
    header,
    list: (label) => header(label).nextElementSibling.querySelector('.p-panelmenu-root-list'),
    focused: () => host.querySelector('.p-panelmenu-item.p-focus')?.getAttribute('aria-label'),
    done: async () => {
      await act(async () => root.unmount());
      host.remove();
    },
  };
}

test('BapsPanelMenu renders PrimeNG panelmenu markup; expanded seeds an open panel', () => {
  const m = model();
  m[0].expanded = true;
  const html = renderToStaticMarkup(createElement(BapsPanelMenu, { model: m, brand: 'sampark' }));
  assert.match(html, /^<div class="p-panelmenu p-component baps-sampark"><div class="p-panelmenu-panel"><div role="button" tabindex="0" id="([^"]+)_0_header" aria-expanded="true" aria-label="Files" aria-controls="\1_0_content" class="p-panelmenu-header p-panelmenu-header-active">/);
  assert.match(html, /<span class="p-panelmenu-header-icon pi pi-file"><\/span><span class="p-panelmenu-header-label">Files<\/span>/);
  assert.match(html, /<div role="region" id="[^"]+_0_content" aria-labelledby="[^"]+_0_header" class="p-panelmenu-content-container p-panelmenu-expanded">/);
  assert.match(html, /<ul role="tree" id="[^"]+_0_list" tabindex="-1" aria-hidden="false" class="p-panelmenu-root-list p-panelmenu-submenu">/);
  assert.match(html, /<li role="treeitem" id="[^"]+_0_0" aria-label="Documents" aria-expanded="false" aria-level="1" aria-setsize="3" aria-posinset="1" class="p-panelmenu-item">/);
  assert.match(html, /aria-label="Archived" aria-level="1" aria-setsize="3" aria-posinset="2" class="p-panelmenu-item p-disabled"/);
  // Closed panels are hidden and their rows leave the tab order.
  assert.match(html, /aria-label="Cloud" aria-controls="[^"]+_1_content" class="p-panelmenu-header">/);
  assert.match(html, /class="p-panelmenu-content-container" style="display:none"><div class="p-panelmenu-content-wrapper"><div class="p-panelmenu-content"><ul role="tree" id="[^"]+_1_list" tabindex="-1" aria-hidden="true"/);
  assert.match(html, /<span class="p-menuitem-badge">2<\/span>/);
  assert.match(html, /aria-disabled="true" class="p-panelmenu-header p-disabled"/);
});

test('BapsPanelMenu: a header click opens one panel at a time; multiple keeps both', async () => {
  const m = await mount();
  await act(async () => m.header('Files').click());
  assert.equal(m.header('Files').getAttribute('aria-expanded'), 'true');
  await act(async () => m.header('Cloud').click());
  assert.equal(m.header('Files').getAttribute('aria-expanded'), 'false');
  assert.equal(m.header('Cloud').getAttribute('aria-expanded'), 'true');
  await act(async () => m.header('Locked').click());
  assert.equal(m.header('Locked').getAttribute('aria-expanded'), 'false', 'disabled header stays shut');
  await m.done();

  const n = await mount({ multiple: true });
  await act(async () => n.header('Files').click());
  await act(async () => n.header('Cloud').click());
  assert.equal(n.header('Files').getAttribute('aria-expanded'), 'true');
  assert.equal(n.header('Cloud').getAttribute('aria-expanded'), 'true');
  await n.done();
});

test('BapsPanelMenu: a row click runs its command and toggles nested rows', async () => {
  const m = await mount();
  await act(async () => m.header('Files').click());
  const row = (label) => m.host.querySelector(`li[aria-label="${label}"] > .p-panelmenu-item-content`);
  await act(async () => row('Documents').click());
  assert.equal(m.host.querySelector('li[aria-label="Documents"]').getAttribute('aria-expanded'), 'true');
  assert.equal(m.host.querySelector('li[aria-label="Invoices"] a').tabIndex, 0);
  await act(async () => row('Images').click());
  assert.deepEqual(picked, ['images']);
  await m.done();
});

test('BapsPanelMenu keyboard: headers walk with arrows, Down enters an open panel, rows open with Right and close with Left', async () => {
  const m = await mount();
  await act(async () => m.header('Files').focus());
  await key(m.header('Files'), 'ArrowDown');
  assert.equal(document.activeElement, m.header('Cloud'));
  await key(m.header('Cloud'), 'ArrowDown');
  assert.equal(document.activeElement, m.header('Files'), 'disabled header skipped, wraps to first');
  await key(m.header('Files'), 'Enter');
  assert.equal(m.header('Files').getAttribute('aria-expanded'), 'true');
  await key(m.header('Files'), 'ArrowDown');
  const list = m.list('Files');
  assert.equal(document.activeElement, list);
  assert.equal(m.focused(), 'Documents');
  await key(list, 'ArrowRight');
  assert.equal(m.host.querySelector('li[aria-label="Documents"]').getAttribute('aria-expanded'), 'true');
  await key(list, 'ArrowDown');
  assert.equal(m.focused(), 'Invoices');
  await key(list, 'ArrowLeft');
  assert.equal(m.focused(), 'Documents');
  await key(list, 'ArrowLeft');
  assert.equal(m.host.querySelector('li[aria-label="Documents"]').getAttribute('aria-expanded'), 'false');
  await key(list, 'ArrowDown');
  assert.equal(m.focused(), 'Images', 'disabled row skipped');
  await key(list, 'Enter');
  assert.deepEqual(picked, ['images', 'images']);
  await key(list, 'ArrowDown');
  assert.equal(document.activeElement, m.header('Cloud'), 'past the last row moves to the next header');
  await m.done();
});
