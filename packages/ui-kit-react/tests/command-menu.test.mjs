// The DOM has to exist before React's renderer is imported.
import './dom.mjs';
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

import assert from 'node:assert/strict';
import test from 'node:test';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { BapsCommandMenu } from '../dist/index.js';

const SECTIONS = [
  {
    id: 'actions',
    title: 'Actions',
    items: [
      { id: 'sabha', label: 'Create sabha', icon: 'plus', shortcutKeys: ['⌘', 'N'] },
      { id: 'report', label: 'Download seva report', icon: 'download', disabled: true },
      { id: 'invite', label: 'Invite volunteers', icon: 'user-plus' },
    ],
  },
  {
    id: 'people',
    title: 'Volunteers',
    items: [{ id: 'np', label: 'Nilesh Patel', description: 'nilesh@example.org', avatarLabel: 'NP' }],
  },
];

async function render(props) {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  await act(async () => root.render(createElement(BapsCommandMenu, { inline: true, sections: SECTIONS, ...props })));
  return {
    host,
    input: host.querySelector('input[role="combobox"]'),
    done: async () => {
      await act(async () => root.unmount());
      host.remove();
    },
  };
}

const key = (el, k) =>
  act(async () => el.dispatchEvent(new window.KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true })));

test('BapsCommandMenu renders the combobox, grouped listbox and Angular classes', async () => {
  const { host, input, done } = await render({ placeholder: 'Search commands' });
  const list = host.querySelector('.baps-command-menu__list[role="listbox"]');
  assert.equal(input.getAttribute('aria-controls'), list.id);
  assert.equal(input.getAttribute('aria-label'), 'Search commands');
  const groups = list.querySelectorAll('[role="group"]');
  assert.equal(groups.length, 2);
  assert.equal(groups[0].getAttribute('aria-labelledby'), groups[0].querySelector('.baps-command-menu__section-title').id);
  const first = list.querySelector('[role="option"]');
  assert.equal(input.getAttribute('aria-activedescendant'), first.id);
  assert.ok(first.classList.contains('is-active'));
  assert.equal(first.querySelectorAll('kbd.baps-command-menu__key').length, 2);
  assert.ok(host.querySelector('.baps-command-menu__panel--inline .baps-command-menu__footer'));
  assert.equal(list.querySelector('[aria-disabled="true"]').textContent.includes('Download seva report'), true);
  await done();
});

test('BapsCommandMenu arrows skip disabled rows and wrap; Enter selects', async () => {
  const picked = [];
  const { host, input, done } = await render({ onSelectionChange: (i) => picked.push(i.id) });
  await key(input, 'ArrowDown');
  assert.equal(input.getAttribute('aria-activedescendant'), host.querySelectorAll('[role="option"]')[2].id);
  await key(input, 'ArrowDown');
  await key(input, 'ArrowDown');
  assert.equal(input.getAttribute('aria-activedescendant'), host.querySelectorAll('[role="option"]')[0].id);
  await key(input, 'ArrowUp');
  await key(input, 'Enter');
  assert.deepEqual(picked, ['np']);
  await done();
});

test('BapsCommandMenu filters as you type and shows the empty state', async () => {
  const { host, input, done } = await render({ stacked: true });
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  await act(async () => {
    setter.call(input, 'nilesh');
    input.dispatchEvent(new window.Event('input', { bubbles: true }));
  });
  const options = host.querySelectorAll('[role="option"]');
  assert.equal(options.length, 1);
  assert.ok(options[0].classList.contains('baps-command-menu__item--stacked'));
  await act(async () => {
    setter.call(input, 'zzz');
    input.dispatchEvent(new window.Event('input', { bubbles: true }));
  });
  assert.equal(host.querySelectorAll('[role="option"]').length, 0);
  assert.ok(host.querySelector('.baps-command-menu__empty[role="status"]'));
  await done();
});
