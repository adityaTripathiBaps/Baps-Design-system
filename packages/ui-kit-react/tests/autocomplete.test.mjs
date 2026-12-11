// The DOM has to exist before React's renderer is imported.
import './dom.mjs';

import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsAutocomplete } from '../dist/index.js';
import { mount, cleanup } from './dom.mjs';

const flush = () => new Promise((r) => setTimeout(r, 40));
const until = async (ok) => {
  for (let i = 0; i < 50 && !ok(); i++) await flush();
};
const CITIES = [{ name: 'Atlanta' }, { name: 'Ahmedabad' }, { name: 'Chicago' }];

test('BapsAutocomplete renders a named combobox with PrimeNG classes', () => {
  const html = renderToStaticMarkup(
    h(BapsAutocomplete, { ariaLabel: 'City', suggestions: [], dropdown: true, brand: 'sampark' }),
  );
  assert.match(html, /^<baps-autocomplete class="baps-sampark"><div class="p-autocomplete p-component p-inputwrapper"/);
  assert.match(html, /<input type="text" role="combobox" aria-autocomplete="list" aria-label="City" aria-expanded="false"/);
  assert.match(html, /class="p-autocomplete-input p-component p-inputtext"/);
  assert.match(html, /<button type="button" class="p-autocomplete-dropdown" aria-label="Show suggestions">/);
});

/** A consumer that filters on complete, as the docs show. */
function Harness({ onPick }) {
  const [items, setItems] = useState([]);
  return h(BapsAutocomplete, {
    ariaLabel: 'City',
    optionLabel: 'name',
    delay: 0,
    suggestions: items,
    onComplete: ({ query }) => setItems(CITIES.filter((c) => c.name.toLowerCase().startsWith(query.toLowerCase()))),
    onSelect: onPick,
  });
}

test('BapsAutocomplete asks for matches, opens the panel and picks with the keyboard', async () => {
  const host = mount();
  const root = createRoot(host);
  const picked = [];
  root.render(h(Harness, { onPick: (item) => picked.push(item.name) }));
  await until(() => host.querySelector('input'));
  const input = host.querySelector('input');
  input.focus();
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  setter.call(input, 'a');
  input.dispatchEvent(new window.Event('input', { bubbles: true }));
  await until(() => document.querySelector('.p-autocomplete-overlay'));
  const options = [...document.querySelectorAll('.p-autocomplete-option')].map((li) => li.textContent);
  assert.deepEqual(options, ['Atlanta', 'Ahmedabad']);
  assert.equal(input.getAttribute('aria-expanded'), 'true');
  const key = (k) => input.dispatchEvent(new window.KeyboardEvent('keydown', { key: k, bubbles: true }));
  key('ArrowDown');
  await flush();
  key('ArrowDown');
  await flush();
  assert.equal(input.getAttribute('aria-activedescendant'), document.querySelectorAll('.p-autocomplete-option')[1].id);
  key('Enter');
  await until(() => !document.querySelector('.p-autocomplete-overlay'));
  assert.deepEqual(picked, ['Ahmedabad']);
  assert.equal(input.value, 'Ahmedabad');
  root.unmount();
  cleanup();
});

test('BapsAutocomplete shows the empty message when nothing matches', async () => {
  const host = mount();
  const root = createRoot(host);
  root.render(h(Harness, { onPick: () => undefined }));
  await until(() => host.querySelector('input'));
  const input = host.querySelector('input');
  input.focus();
  Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set.call(input, 'zz');
  input.dispatchEvent(new window.Event('input', { bubbles: true }));
  await until(() => document.querySelector('.p-autocomplete-empty-message'));
  assert.equal(document.querySelector('.p-autocomplete-empty-message').textContent, 'No results found');
  root.unmount();
  cleanup();
});
