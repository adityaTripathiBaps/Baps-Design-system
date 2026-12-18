// The DOM has to exist before React's renderer is imported.
import './dom.mjs';

import assert from 'node:assert/strict';
import test from 'node:test';
import { act, createElement as h } from 'react';
import { createRoot } from 'react-dom/client';
import { BapsDataView, sortDataViewItems } from '../dist/index.js';
import { mount, cleanup } from './dom.mjs';

const CENTERS = [
  { name: 'Robbinsville', families: 412 },
  { name: 'Atlanta', families: 296 },
  { name: 'Chicago', families: null },
];
const list = (items) => h('ul', null, items.map((c) => h('li', { key: c.name }, c.name)));
const names = (host) => [...host.querySelectorAll('li')].map((li) => li.textContent);

test('sortDataViewItems: empty values first, numbers by value, order flips, input untouched', () => {
  const asc = sortDataViewItems(CENTERS, 'families', 1).map((c) => c.name);
  assert.deepEqual(asc, ['Chicago', 'Atlanta', 'Robbinsville']);
  assert.deepEqual(sortDataViewItems(CENTERS, 'families', -1).map((c) => c.name), ['Robbinsville', 'Atlanta', 'Chicago']);
  assert.deepEqual(sortDataViewItems(CENTERS, 'name', 1).map((c) => c.name), ['Atlanta', 'Chicago', 'Robbinsville']);
  assert.equal(CENTERS[0].name, 'Robbinsville');
});

test('BapsDataView renders PrimeNG markup, layout, header, footer and brand', async () => {
  const host = mount();
  const root = createRoot(host);
  await act(async () =>
    root.render(h(BapsDataView, { value: CENTERS, layout: 'grid', renderList: list, header: 'Centers', footer: 'End', sortField: 'name', brand: 'sampark' })),
  );
  const dv = host.querySelector('baps-data-view > .p-dataview');
  assert.match(dv.className, /^p-dataview p-component p-dataview-grid baps-sampark$/);
  assert.equal(dv.querySelector(':scope > .p-dataview-header').textContent, 'Centers');
  assert.equal(dv.querySelector(':scope > .p-dataview-footer').textContent, 'End');
  assert.deepEqual(names(host), ['Atlanta', 'Chicago', 'Robbinsville'], 'grid falls back to renderList, sorted');
  await act(async () => root.unmount());
  cleanup(host);
});

test('BapsDataView: empty message, loading mask, built-in paginator', async () => {
  const host = mount();
  const root = createRoot(host);
  await act(async () => root.render(h(BapsDataView, { value: [], renderList: list, emptyMessage: 'No centers match these filters.', loading: true })));
  assert.equal(host.querySelector('.p-dataview-content > .p-dataview-empty-message').textContent, 'No centers match these filters.');
  assert.ok(host.querySelector('.p-dataview-loading > .p-dataview-loading-overlay.p-overlay-mask > svg.p-dataview-loading-icon'));
  assert.equal(host.querySelector('.p-dataview').getAttribute('aria-busy'), 'true');

  let paged;
  await act(async () => root.render(h(BapsDataView, { value: CENTERS, renderList: list, paginator: true, rows: 2, onPage: (e) => (paged = e) })));
  assert.deepEqual(names(host), ['Robbinsville', 'Atlanta']);
  const next = host.querySelector('.p-dataview-paginator-bottom button[aria-label*="Next" i]');
  assert.ok(next, 'paginator below the content');
  await act(async () => next.click());
  assert.equal(paged.first, 2);
  assert.deepEqual(names(host), ['Chicago']);
  await act(async () => root.unmount());
  cleanup(host);
});
