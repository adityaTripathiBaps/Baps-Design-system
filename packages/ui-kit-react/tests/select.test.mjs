import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsSelect } from '../dist/index.js';

const SELECTION_OPTIONS = [
  { label: 'Ahmedabad', value: 'amd' },
  { label: 'London', value: 'ldn' },
  { label: 'Nairobi', value: 'nbo', disabled: true },
];

test('BapsSelect server markup exposes a named native combobox contract', () => {
  const html = renderToStaticMarkup(
    createElement(BapsSelect, {
      ariaLabel: 'City',
      options: SELECTION_OPTIONS,
      defaultValue: 'ldn',
      brand: 'sampark',
      showClear: true,
    }),
  );

  assert.match(html, /<baps-select class="baps-sampark">/);
  assert.match(html, /role="combobox"/);
  assert.match(html, /aria-label="City"/);
  assert.match(html, /aria-expanded="false"/);
  assert.match(html, />London</);
});

test('BapsSelect loading swaps the chevron for the spinning loading icon', () => {
  const html = renderToStaticMarkup(
    createElement(BapsSelect, { ariaLabel: 'Role', options: SELECTION_OPTIONS, loading: true }),
  );
  assert.match(html, /<span class="p-select-dropdown" aria-hidden="true"><svg class="p-select-loading-icon p-icon p-icon-spin"/);
});

test('BapsSelect toggleOnClick: a click picks the next enabled option and wraps', async () => {
  await import('./dom.mjs');
  const { act } = await import('react');
  const { createRoot } = await import('react-dom/client');
  const { mount, cleanup } = await import('./dom.mjs');
  const host = mount();
  const root = createRoot(host);
  const seen = [];
  await act(async () =>
    root.render(createElement(BapsSelect, { ariaLabel: 'Role', options: SELECTION_OPTIONS, defaultValue: 'amd', toggleOnClick: true, onValueChange: (v) => seen.push(v) })),
  );
  const combo = host.querySelector('[role="combobox"]');
  await act(async () => combo.click());
  await act(async () => combo.click());
  assert.deepEqual(seen, ['ldn', 'amd'], 'Nairobi is disabled, so it wraps to Ahmedabad');
  assert.equal(combo.getAttribute('aria-expanded'), 'false');
  await act(async () => root.unmount());
  cleanup(host);
});

test('BapsSelect footer renders inside the open panel, under the list', async () => {
  await import('./dom.mjs');
  const { act } = await import('react');
  const { createRoot } = await import('react-dom/client');
  const { mount, cleanup } = await import('./dom.mjs');
  const host = mount();
  const root = createRoot(host);
  const footer = createElement('div', { className: 'baps-select-footer' }, createElement('button', { type: 'button' }, 'Add volunteer'));
  await act(async () => root.render(createElement(BapsSelect, { ariaLabel: 'Volunteer', options: SELECTION_OPTIONS, footer })));
  await act(async () => host.querySelector('[role="combobox"]').click());
  const panel = document.querySelector('.p-select-overlay');
  const row = panel.querySelector('.baps-select-footer');
  assert.ok(row, 'footer is in the panel');
  assert.equal(row.previousElementSibling.className, 'p-select-list-container');
  assert.equal(row.textContent, 'Add volunteer');
  await act(async () => root.unmount());
  cleanup(host);
});
