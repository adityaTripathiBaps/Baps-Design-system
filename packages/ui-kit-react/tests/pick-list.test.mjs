// The DOM has to exist before React's renderer is imported.
import './dom.mjs';

import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { act } from 'react';
import { BapsPickList } from '../dist/index.js';
import { mount, cleanup } from './dom.mjs';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const PEOPLE = ['Hari Patel', 'Mira Shah', 'Dev Joshi', 'Asha Desai'].map((name, i) => ({ id: i + 1, name }));
const names = (host, side) => [...host.querySelectorAll(`.p-picklist-${side}-list-container li`)].map((li) => li.getAttribute('aria-label'));
const click = (el, type = 'click') => act(() => el.dispatchEvent(new window.MouseEvent(type, { bubbles: true })));
const btn = (host, label, n = 0) => host.querySelectorAll(`[aria-label="${label}"]`)[n];

test('BapsPickList renders PrimeNG structure: controls, two listboxes, transfer buttons', () => {
  const html = renderToStaticMarkup(h(BapsPickList, { defaultSource: PEOPLE, dataKey: 'id', sourceHeader: 'Available', targetHeader: 'Assigned', brand: 'sampark' }));
  assert.match(html, /^<baps-picklist><div class="p-picklist p-component baps-sampark" data-baps-picklist="[^"]+"><div class="p-picklist-controls p-picklist-source-controls">/);
  for (const part of ['p-picklist-source-list-container', 'p-picklist-transfer-controls', 'p-picklist-target-list-container', 'p-picklist-target-controls'])
    assert.ok(html.includes(part), part);
  assert.equal(html.match(/aria-label="Move (Up|Top|Down|Bottom)"/g).length, 8);
  assert.match(html, /<div class="p-listbox-header"><div>Available<\/div><\/div>/);
  // Only "Move All to Target" is live: the source has items, nothing is selected.
  assert.equal(html.match(/<button[^>]*disabled=""/g).length, 11);
});

test('BapsPickList moves selected, all, and double-clicked items; keepSelection carries them', async () => {
  const host = mount();
  const root = createRoot(host);
  const events = [];
  await act(() =>
    root.render(
      h(BapsPickList, {
        defaultSource: PEOPLE,
        dataKey: 'id',
        keepSelection: true,
        onMoveToTarget: (e) => events.push(['to', e.items.map((p) => p.name)]),
        onMoveAllToSource: (e) => events.push(['allBack', e.items.length]),
        onTargetChange: (t) => events.push(['target', t.length]),
      }),
    ),
  );
  await click(host.querySelectorAll('.p-picklist-source-list-container li')[1]);
  await click(btn(host, 'Move to Target'));
  assert.deepEqual(names(host, 'target'), ['Mira Shah']);
  assert.equal(host.querySelector('.p-picklist-target-list-container li').getAttribute('aria-selected'), 'true', 'keepSelection');
  await click(host.querySelector('.p-picklist-source-list-container li'), 'dblclick');
  assert.deepEqual(names(host, 'target'), ['Mira Shah', 'Hari Patel']);
  await click(host.querySelectorAll('.p-picklist-target-list-container li')[1]); // unselect Hari, keep Mira
  await click(btn(host, 'Move Down', 1));
  assert.deepEqual(names(host, 'target'), ['Hari Patel', 'Mira Shah'], 'target reorder moves the kept selection');
  await click(btn(host, 'Move All to Source'));
  assert.deepEqual(names(host, 'source'), ['Dev Joshi', 'Asha Desai', 'Hari Patel', 'Mira Shah']);
  assert.deepEqual(events.filter((e) => e[0] !== 'target'), [['to', ['Mira Shah']], ['to', ['Hari Patel']], ['allBack', 2]]);
  await act(() => root.unmount());
  cleanup();
});

test('BapsPickList "Move All" moves only rows the filter shows', async () => {
  const host = mount();
  const root = createRoot(host);
  await act(() => root.render(h(BapsPickList, { defaultSource: PEOPLE, dataKey: 'id', filterBy: 'name' })));
  const input = host.querySelector('.p-picklist-source-list-container input');
  const set = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  await act(() => {
    set.call(input, 'shah');
    input.dispatchEvent(new window.Event('input', { bubbles: true }));
  });
  assert.deepEqual(names(host, 'source'), ['Mira Shah']);
  await click(btn(host, 'Move All to Target'));
  assert.deepEqual(names(host, 'target'), ['Mira Shah']);
  await act(() => root.unmount());
  cleanup();
});
