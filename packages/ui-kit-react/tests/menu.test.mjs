// The DOM has to exist before React's renderer is imported.
import './dom.mjs';

import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement, createRef } from 'react';
import { createRoot } from 'react-dom/client';
import { BapsMenu } from '../dist/index.js';
import { mount, cleanup } from './dom.mjs';

function clickFrom(el) {
  const event = new MouseEvent('click', { bubbles: true });
  Object.defineProperty(event, 'currentTarget', { value: el });
  Object.defineProperty(event, 'target', { value: el });
  return event;
}

function trigger() {
  const button = document.createElement('button');
  document.body.appendChild(button);
  return button;
}

const flush = () => new Promise((r) => setTimeout(r, 40));

let active = null;

function teardown() {
  active?.unmount();
  active = null;
  cleanup();
}

test('BapsMenu renders inline when popup is false', async (t) => {
  t.after(teardown);
  const host = mount();
  const root = createRoot(host);
  active = root;

  let clicked = false;
  const items = [
    { label: 'Edit', icon: 'pi pi-pencil', command: () => { clicked = true; } },
    { label: 'Hidden', visible: false },
    { label: 'Disabled item', disabled: true },
    {
      label: 'Group',
      items: [{ label: 'Sub-1' }],
    },
  ];

  root.render(createElement(BapsMenu, { model: items, popup: false }));
  await flush();

  const menuEl = host.querySelector('.p-menu');
  assert.ok(menuEl, 'p-menu should exist in inline container');

  const links = host.querySelectorAll('.p-menu-item-link');
  assert.ok(links.length >= 2, 'items should render links');

  // Verify visible: false item is not rendered
  assert.equal(host.querySelector('.p-menu-item-label:contains("Hidden")'), null);

  // Verify disabled item
  const disabledItem = host.querySelector('.p-menu-item.p-disabled');
  assert.ok(disabledItem, 'disabled item has p-disabled class');

  // Verify click command
  const editLink = Array.from(links).find((el) => el.textContent.includes('Edit'));
  assert.ok(editLink);
  editLink.click();
  assert.equal(clicked, true, 'command should fire on click');
});

test('BapsMenu stays out of DOM when popup is true until triggered', async (t) => {
  t.after(teardown);
  const host = mount();
  const root = createRoot(host);
  active = root;

  const items = [{ label: 'Action 1' }];
  root.render(createElement(BapsMenu, { model: items, popup: true }));
  await flush();

  assert.equal(document.querySelector('.p-menu'), null);
});

test('BapsMenu popup opens and closes through the approved toggle ref', async (t) => {
  t.after(teardown);
  const ref = createRef();
  const host = mount();
  const root = createRoot(host);
  active = root;

  const items = [{ label: 'Action 1' }];
  root.render(createElement(BapsMenu, { ref, model: items, popup: true }));
  await flush();

  const trig = trigger();
  ref.current.toggle(clickFrom(trig));
  await flush();

  const menuEl = document.querySelector('.p-menu.p-menu-overlay');
  assert.ok(menuEl, 'overlay menu should be in document');

  ref.current.toggle(clickFrom(trig));
  await flush();

  assert.equal(document.querySelector('.p-menu'), null);
});

test('BapsMenu header renders above a role="menu" list', async (t) => {
  t.after(teardown);
  const host = mount();
  const root = createRoot(host);
  active = root;

  root.render(
    createElement(BapsMenu, {
      model: [{ label: 'View profile' }],
      popup: false,
      header: 'Account menu',
    }),
  );
  await flush();

  const start = host.querySelector('.p-menu > .p-menu-start');
  assert.ok(start, 'header area renders inside the panel');
  assert.equal(start.querySelector('.baps-menu-header').textContent, 'Account menu');
  assert.equal(host.querySelector('.p-menu').getAttribute('role'), null);
  assert.equal(host.querySelector('.p-menu > ul').getAttribute('role'), 'menu');
});

test('BapsMenu draws the rich row for Untitled fields, with the same classes as Angular', async (t) => {
  t.after(teardown);
  const host = mount();
  const root = createRoot(host);
  active = root;

  root.render(
    createElement(BapsMenu, {
      model: [
        { label: 'Google', description: 'Sabha calendar', imageUrl: 'data:image/svg+xml,%3Csvg/%3E' },
        { label: 'Nilesh Patel', avatarUrl: 'data:image/svg+xml,%3Csvg/%3E' },
        { label: 'Copy link', shortcut: '⌘C', icon: 'pi pi-link' },
      ],
      popup: false,
    }),
  );
  await flush();

  const links = host.querySelectorAll('a.p-menu-item-link.baps-menu-row[role="menuitem"]');
  assert.equal(links.length, 3);
  assert.equal(links[0].querySelector('img.baps-menu-row__image').getAttribute('alt'), '');
  assert.equal(links[0].querySelector('.baps-menu-row__text .p-menu-item-label').textContent, 'Google');
  assert.equal(links[0].querySelector('.baps-menu-row__description').textContent, 'Sabha calendar');
  assert.ok(links[1].querySelector('img.baps-menu-row__avatar'));
  assert.equal(links[2].querySelector('kbd.baps-menu-row__shortcut').textContent, '⌘C');
  assert.ok(links[2].querySelector('.p-menu-item-icon.pi-link'));
});

test('BapsMenu keeps the plain row when no Untitled field is used', async (t) => {
  t.after(teardown);
  const host = mount();
  const root = createRoot(host);
  active = root;

  root.render(createElement(BapsMenu, { model: [{ label: 'Settings' }], popup: false }));
  await flush();

  assert.equal(host.querySelector('.baps-menu-row'), null);
  assert.equal(host.querySelector('a.p-menu-item-link > .p-menu-item-label').textContent, 'Settings');
});

test('BapsMenu filter keeps matching rows and groups, arrow down enters the list', async (t) => {
  t.after(teardown);
  const host = mount();
  const root = createRoot(host);
  active = root;

  root.render(
    createElement(BapsMenu, {
      model: [
        { label: 'Google' },
        { label: 'Figma' },
        { label: 'Social', items: [{ label: 'Facebook' }, { label: 'Dribbble' }] },
      ],
      popup: false,
      filter: true,
      filterPlaceholder: 'Search integrations',
    }),
  );
  await flush();

  const input = host.querySelector('.p-menu-start .baps-menu-search input.baps-menu-search__input');
  assert.equal(input.getAttribute('aria-label'), 'Search integrations');
  assert.equal(input.getAttribute('type'), 'search');

  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  setter.call(input, 'BOOK');
  input.dispatchEvent(new window.Event('input', { bubbles: true }));
  await flush();

  const labels = [...host.querySelectorAll('[role="menuitem"]')].map((a) => a.textContent);
  assert.deepEqual(labels, ['Facebook']);
  assert.equal(host.querySelector('.p-menu-submenu-label').textContent, 'Social');

  input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
  assert.equal(document.activeElement, host.querySelector('[role="menuitem"]'));
});
