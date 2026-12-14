// The DOM has to exist before React's renderer is imported.
import './dom.mjs';

import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsOrderList } from '../dist/index.js';
import { mount, cleanup } from './dom.mjs';

const flush = () => new Promise((r) => setTimeout(r, 40));
const until = async (ok) => {
  for (let i = 0; i < 50 && !ok(); i++) await flush();
};
const STEPS = ['Welcome', 'Family details', 'Satsang activity', 'Notes'].map((name, i) => ({ id: i + 1, name }));

test('BapsOrderList renders PrimeNG controls and a multi-select listbox', () => {
  const html = renderToStaticMarkup(h(BapsOrderList, { ariaLabel: 'Steps', defaultValue: STEPS, dataKey: 'id', brand: 'sampark' }));
  assert.match(html, /^<baps-orderlist><div class="p-orderlist p-component baps-sampark"><div class="p-orderlist-controls">/);
  assert.equal(html.match(/aria-label="Move (Up|Top|Down|Bottom)"/g).length, 4);
  assert.equal(html.match(/disabled=""/g).length, 4, 'move buttons wait for a selection');
  assert.match(html, /role="listbox" class="p-listbox-list" tabindex="0" aria-multiselectable="true" aria-label="Steps"/);
  assert.match(html, /<li id="[^"]+_0" role="option" class="p-listbox-option" aria-label="Welcome" aria-selected="false"/);
});

test('BapsOrderList moves the selected rows with the buttons', async () => {
  const host = mount();
  const root = createRoot(host);
  const orders = [];
  root.render(h(BapsOrderList, { ariaLabel: 'Steps', defaultValue: STEPS, dataKey: 'id', onReorder: (next) => orders.push(next.map((s) => s.name)) }));
  await until(() => host.querySelector('li'));
  const names = () => [...host.querySelectorAll('li')].map((li) => li.getAttribute('aria-label'));
  const click = async (el) => {
    el.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    await flush();
  };
  await click(host.querySelectorAll('li')[2]); // Satsang activity
  assert.equal(host.querySelectorAll('li')[2].getAttribute('aria-selected'), 'true');
  await click(host.querySelector('[aria-label="Move Up"]'));
  assert.deepEqual(names(), ['Welcome', 'Satsang activity', 'Family details', 'Notes']);
  await click(host.querySelector('[aria-label="Move Bottom"]'));
  assert.deepEqual(names(), ['Welcome', 'Family details', 'Notes', 'Satsang activity']);
  await click(host.querySelector('[aria-label="Move Top"]'));
  assert.deepEqual(names(), ['Satsang activity', 'Welcome', 'Family details', 'Notes']);
  assert.equal(orders.length, 3);
  root.unmount();
  cleanup();
});

test('BapsOrderList filters rows and selects with the keyboard', async () => {
  const host = mount();
  const root = createRoot(host);
  const picked = [];
  root.render(h(BapsOrderList, { ariaLabel: 'Steps', defaultValue: STEPS, dataKey: 'id', filterBy: 'name', onSelectionChange: (s) => picked.push(s.map((x) => x.name)) }));
  await until(() => host.querySelector('input'));
  const input = host.querySelector('input');
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  setter.call(input, 'sa');
  input.dispatchEvent(new window.Event('input', { bubbles: true }));
  await until(() => host.querySelectorAll('li').length === 1);
  assert.equal(host.querySelector('li').getAttribute('aria-label'), 'Satsang activity');
  const list = host.querySelector('ul');
  list.focus();
  list.dispatchEvent(new window.FocusEvent('focusin', { bubbles: true }));
  await flush();
  list.dispatchEvent(new window.KeyboardEvent('keydown', { key: ' ', bubbles: true }));
  await flush();
  assert.deepEqual(picked.at(-1), ['Satsang activity']);
  root.unmount();
  cleanup();
});
