// The DOM has to exist before React's renderer is imported.
import './dom.mjs';
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

import assert from 'node:assert/strict';
import test from 'node:test';
import { act, createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createRoot } from 'react-dom/client';
import { BapsTree } from '../dist/index.js';

const nodes = () => [
  {
    key: 'na', label: 'North America', icon: 'pi pi-globe', expanded: true,
    children: [
      { key: 'ne', label: 'Northeast', children: [{ key: 'rb', label: 'Robbinsville' }, { key: 'ed', label: 'Edison' }] },
      { key: 'se', label: 'Southeast', children: [{ key: 'at', label: 'Atlanta' }] },
    ],
  },
  { key: 'in', label: 'India', children: [{ key: 'sa', label: 'Sarangpur' }] },
];

const key = (el, code) =>
  act(async () => el.dispatchEvent(new window.KeyboardEvent('keydown', { code, key: code, bubbles: true })));

async function mount(props) {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  const render = (p) => act(async () => root.render(createElement(BapsTree, p)));
  await render(props);
  return { host, render, done: async () => (await act(async () => root.unmount()), host.remove()) };
}

test('BapsTree renders PrimeNG tree markup', () => {
  const html = renderToStaticMarkup(createElement(BapsTree, { value: nodes(), selectionMode: 'single', ariaLabel: 'Centres', brand: 'sampark' }));
  assert.match(html, /^<div bapstree="" class="p-tree p-component p-tree-selectable baps-sampark"><div class="p-tree-root"><ul class="p-tree-root-children" role="tree" aria-label="Centres">/);
  assert.match(html, /<li class="p-tree-node" aria-label="North America" aria-setsize="2" aria-selected="false" aria-expanded="true" aria-posinset="1" aria-level="1" tabindex="0" data-id="na" role="treeitem"><div class="p-tree-node-content p-tree-node-selectable" draggable="false"><button type="button" class="p-tree-node-toggle-button" tabindex="-1" aria-hidden="true"><svg[^>]*class="p-tree-node-toggle-icon p-icon"/);
  assert.match(html, /<span class="p-tree-node-icon pi pi-globe"><\/span><span class="p-tree-node-label"><span>North America<\/span><\/span>/);
  assert.match(html, /<ul class="p-tree-node-children" role="group"><li class="p-tree-node" aria-label="Northeast"[^>]*aria-level="2" tabindex="-1"/);
  // Collapsed: children not rendered. Leaf rows carry the leaf class.
  assert.doesNotMatch(html, /Robbinsville/);
  assert.match(renderToStaticMarkup(createElement(BapsTree, { value: [{ key: 'x', label: 'Leaf' }] })), /class="p-tree-node p-tree-node-leaf"/);
  assert.match(renderToStaticMarkup(createElement(BapsTree, { value: [] })), /<div class="p-tree-empty-message">No results found<\/div>/);
});

test('BapsTree: toggle, single selection and checkbox propagation', async () => {
  let single = null;
  const t = await mount({ value: nodes(), selectionMode: 'single', onSelectionChange: (s) => (single = s) });
  const toggles = t.host.querySelectorAll('.p-tree-node-toggle-button');
  await act(async () => toggles[1].click()); // Northeast
  assert.ok(t.host.textContent.includes('Robbinsville'));
  await act(async () => t.host.querySelector('[data-id="rb"] .p-tree-node-content').click());
  assert.equal(single.key, 'rb');
  await t.done();

  const picked = [];
  const value = nodes();
  let sel = [];
  const c = await mount({ value, selectionMode: 'checkbox', selection: sel, onSelectionChange: (s) => picked.push((sel = s)) });
  await act(async () => c.host.querySelectorAll('.p-tree-node-toggle-button')[1].click());
  await act(async () => c.host.querySelector('[data-id="rb"] .p-tree-node-content').click());
  await c.render({ value, selectionMode: 'checkbox', selection: sel, onSelectionChange: (s) => (sel = s) });
  assert.deepEqual(sel.map((n) => n.key), ['rb']);
  assert.equal(c.host.querySelector('[data-id="ne"] .p-checkbox').getAttribute('data-p-partialchecked'), 'true', 'half-checked parent');
  for (const input of c.host.querySelectorAll('.p-tree-node-checkbox input')) assert.equal(input.getAttribute('aria-hidden'), 'true', 'decorative checkbox hidden, treeitem carries aria-checked');
  await act(async () => c.host.querySelector('[data-id="ed"] .p-tree-node-content').click());
  await c.render({ value, selectionMode: 'checkbox', selection: sel, onSelectionChange: (s) => (sel = s) });
  assert.deepEqual(sel.map((n) => n.key).sort(), ['ed', 'ne', 'rb'], 'both children checked: parent joins');
  await act(async () => c.host.querySelector('[data-id="na"] .p-tree-node-content').click());
  assert.equal(sel.length, 6, 'checking the root takes the whole branch');
  await c.done();
});

test('BapsTree filter keeps matching branches open', async () => {
  const seen = [];
  const t = await mount({ value: nodes(), filter: true, onFilter: (e) => seen.push(e.filter) });
  const input = t.host.querySelector('input.p-tree-filter-input');
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  await act(async () => {
    setter.call(input, 'atl');
    input.dispatchEvent(new window.Event('input', { bubbles: true }));
  });
  const labels = [...t.host.querySelectorAll('.p-tree-node-label')].map((l) => l.textContent);
  assert.deepEqual(labels, ['North America', 'Southeast', 'Atlanta']);
  assert.deepEqual(seen, ['atl']);
  await act(async () => {
    setter.call(input, 'zzz');
    input.dispatchEvent(new window.Event('input', { bubbles: true }));
  });
  assert.ok(t.host.querySelector('.p-tree-empty-message'));
  await t.done();
});

test('BapsTree keyboard: arrows walk the rows, Right opens, Left closes and climbs', async () => {
  const opened = [];
  const t = await mount({ value: nodes(), onNodeExpand: (e) => opened.push(e.node.key) });
  const row = (k) => t.host.querySelector(`[data-id="${k}"]`);
  row('na').focus();
  await key(row('na'), 'ArrowDown');
  assert.equal(document.activeElement, row('ne'));
  assert.equal(row('ne').tabIndex, 0);
  await key(row('ne'), 'ArrowRight');
  assert.deepEqual(opened, ['ne']);
  await act(async () => new Promise((r) => setTimeout(r, 10)));
  assert.equal(document.activeElement, row('rb'));
  await key(row('rb'), 'ArrowLeft');
  assert.equal(document.activeElement, row('ne'));
  await key(row('ne'), 'ArrowLeft');
  assert.equal(row('rb'), null, 'Left on an open row closes it');
  await key(row('ne'), 'ArrowUp');
  assert.equal(document.activeElement, row('na'));
  await t.done();
});
