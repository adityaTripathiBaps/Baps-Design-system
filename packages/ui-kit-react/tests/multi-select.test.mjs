import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsMultiSelect, getNextMultiSelectValue } from '../dist/index.js';

const SELECTION_OPTIONS = [
  { label: 'Ahmedabad', value: 'amd' },
  { label: 'London', value: 'ldn' },
  { label: 'Nairobi', value: 'nbo', disabled: true },
];

test('BapsMultiSelect preserves multi-selection and selection limits', () => {
  assert.deepEqual(getNextMultiSelectValue(['amd'], 'ldn'), ['amd', 'ldn']);
  assert.deepEqual(getNextMultiSelectValue(['amd'], 'amd'), []);
  assert.deepEqual(getNextMultiSelectValue(['amd'], 'ldn', 1), ['amd']);

  const html = renderToStaticMarkup(
    createElement(BapsMultiSelect, {
      ariaLabel: 'Cities',
      options: SELECTION_OPTIONS,
      defaultValue: ['amd', 'ldn'],
      display: 'chip',
    }),
  );
  assert.match(html, /role="combobox"/);
  assert.match(html, /p-multiselect-chip-item/);
  assert.match(html, /Remove Ahmedabad/);
});

test('BapsMultiSelect lockedValues, keepOneSelected and chipOverflow', async () => {
  await import('./dom.mjs');
  const { act } = await import('react');
  const { createRoot } = await import('react-dom/client');
  const { mount, cleanup } = await import('./dom.mjs');
  const cities = [
    { label: 'Ahmedabad', value: 'AMD' },
    { label: 'London', value: 'LDN' },
    { label: 'Nairobi', value: 'NBO' },
    { label: 'New Jersey', value: 'NJ' },
  ];
  const host = mount();
  const root = createRoot(host);
  const seen = [];
  await act(async () =>
    root.render(createElement(BapsMultiSelect, { ariaLabel: 'Cities', options: cities, defaultValue: ['AMD', 'LDN', 'NBO', 'NJ'], display: 'chip', chipOverflow: true, maxSelectedLabels: 2, lockedValues: ['AMD'], showClear: true, onValueChange: (v) => seen.push(v) })),
  );
  const chips = [...host.querySelectorAll('.p-multiselect-chip-item')];
  assert.deepEqual(chips.map((c) => c.textContent), ['Ahmedabad', 'London', '+2']);
  assert.equal(chips[0].querySelector('.p-chip-remove-icon'), null, 'locked chip has no remove icon');
  assert.equal(chips[2].getAttribute('title'), 'Nairobi, New Jersey');
  await act(async () => host.querySelector('.p-multiselect-clear-icon').click());
  assert.deepEqual(seen.at(-1), ['AMD'], 'clear keeps the locked value');

  await act(async () =>
    root.render(createElement(BapsMultiSelect, { key: 'b', ariaLabel: 'At least one', options: cities, defaultValue: ['LDN'], display: 'chip', keepOneSelected: true, showClear: true, onValueChange: (v) => seen.push(v) })),
  );
  assert.equal(host.querySelector('.p-chip-remove-icon'), null, 'the last chip cannot be removed');
  await act(async () => host.querySelector('.p-multiselect-clear-icon').click());
  assert.deepEqual(seen.at(-1), ['LDN']);
  await act(async () => root.unmount());
  cleanup(host);
});
