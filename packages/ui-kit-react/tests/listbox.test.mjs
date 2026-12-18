import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsListbox, getNextListboxValue } from '../dist/index.js';

const SELECTION_OPTIONS = [
  { label: 'Ahmedabad', value: 'amd' },
  { label: 'London', value: 'ldn' },
  { label: 'Nairobi', value: 'nbo', disabled: true },
];

test('BapsListbox state helper covers single, multiple and meta-key selection', () => {
  assert.equal(getNextListboxValue(null, 'amd', false, false, false), 'amd');
  assert.deepEqual(getNextListboxValue(['amd'], 'ldn', true, false, false), [
    'amd',
    'ldn',
  ]);
  assert.deepEqual(getNextListboxValue(['amd'], 'ldn', true, true, false), [
    'ldn',
  ]);

  const html = renderToStaticMarkup(
    createElement(BapsListbox, {
      ariaLabel: 'Centres',
      options: SELECTION_OPTIONS,
      defaultValue: 'amd',
    }),
  );
  assert.match(html, /role="listbox"/);
  assert.match(html, /role="option"/);
  assert.match(html, /aria-selected="true"/);
  assert.match(html, /aria-disabled="true"/);
});

test('BapsListbox checkmark, highlightOnSelect, striped, fluid and emptyFilterMessage', async () => {
  await import('./dom.mjs');
  const { act } = await import('react');
  const { createRoot } = await import('react-dom/client');
  const { mount, cleanup } = await import('./dom.mjs');
  const opts = [{ label: 'New York', value: 'NY' }, { label: 'Rome', value: 'RM' }];
  const host = mount();
  const root = createRoot(host);
  await act(async () =>
    root.render(createElement(BapsListbox, { ariaLabel: 'City', options: opts, defaultValue: 'RM', checkmark: true, highlightOnSelect: false, striped: true, fluid: true, filter: true, emptyFilterMessage: 'No city matches' })),
  );
  const box = host.querySelector('.p-listbox');
  assert.match(box.className, /p-listbox-striped/);
  assert.match(box.className, /p-listbox-fluid/);
  const rows = [...host.querySelectorAll('.p-listbox-option')];
  assert.ok(rows[0].querySelector('.p-listbox-option-blank-icon'));
  assert.ok(rows[1].querySelector('.p-listbox-option-check-icon'));
  assert.ok(!rows[1].className.includes('p-listbox-option-selected'), 'no highlight');
  const input = host.querySelector('.p-listbox-filter');
  const setter = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(input), 'value').set;
  await act(async () => {
    setter.call(input, 'zzz');
    input.dispatchEvent(new window.Event('input', { bubbles: true }));
  });
  assert.equal(host.querySelector('.p-listbox-empty-message').textContent, 'No city matches');
  await act(async () => root.unmount());
  cleanup(host);
});

test('BapsListbox virtualScroll renders a window; dragdrop reorders', async () => {
  const { act } = await import('react');
  const { createRoot } = await import('react-dom/client');
  const { mount, cleanup } = await import('./dom.mjs');
  const items = Array.from({ length: 1000 }, (_, i) => ({ label: 'Item #' + i, value: i }));
  const host = mount();
  const root = createRoot(host);
  await act(async () => root.render(createElement(BapsListbox, { ariaLabel: 'Items', options: items, virtualScroll: true, virtualScrollItemSize: 40, maxHeight: '250px' })));
  const count = host.querySelectorAll('.p-listbox-option').length;
  assert.ok(count > 5 && count < 40, `windowed, rendered ${count}`);
  let order;
  const three = [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }, { label: 'C', value: 'c' }];
  await act(async () => root.render(createElement(BapsListbox, { ariaLabel: 'Letters', options: three, dragdrop: true, onReorder: (o) => (order = o.map((x) => x.value)) })));
  const rows = [...host.querySelectorAll('.p-listbox-option')];
  assert.equal(rows[0].getAttribute('draggable'), 'true');
  await act(async () => {
    rows[0].dispatchEvent(new window.Event('dragstart', { bubbles: true }));
  });
  await act(async () => {
    rows[2].dispatchEvent(new window.Event('drop', { bubbles: true, cancelable: true }));
  });
  assert.deepEqual(order, ['b', 'c', 'a']);
  await act(async () => root.unmount());
  cleanup(host);
});
