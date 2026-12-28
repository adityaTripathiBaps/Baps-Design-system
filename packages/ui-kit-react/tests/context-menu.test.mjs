// The DOM has to exist before React's renderer is imported.
import './dom.mjs';
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

import assert from 'node:assert/strict';
import test from 'node:test';
import { act, createElement, createRef } from 'react';
import { createRoot } from 'react-dom/client';
import { BapsContextMenu } from '../dist/index.js';

const picked = [];
const MODEL = [
  { label: 'Copy', icon: 'pi pi-copy', command: () => picked.push('copy') },
  { separator: true },
  { label: 'Share', items: [{ label: 'Email' }] },
];

test('BapsContextMenu opens at the pointer on right-click of its target, runs commands, closes', async () => {
  const host = document.createElement('div');
  const target = document.createElement('div');
  document.body.append(host, target);
  const root = createRoot(host);
  await act(async () =>
    root.render(createElement(BapsContextMenu, { model: MODEL, target, ariaLabel: 'Image actions', brand: 'sampark' })),
  );
  assert.equal(document.querySelector('.p-contextmenu'), null);

  const evt = new window.MouseEvent('contextmenu', { bubbles: true, cancelable: true });
  Object.defineProperty(evt, 'pageX', { value: 40 });
  Object.defineProperty(evt, 'pageY', { value: 60 });
  await act(async () => target.dispatchEvent(evt));
  assert.equal(evt.defaultPrevented, true);
  const panel = document.querySelector('.p-contextmenu');
  assert.ok(panel);
  assert.equal(panel.parentElement, document.body);
  assert.equal(panel.className, 'p-contextmenu p-component baps-ds-sampark');
  const list = panel.querySelector('ul.p-contextmenu-root-list[role="menu"][aria-label="Image actions"]');
  assert.ok(list);
  assert.equal(document.activeElement, list);
  assert.ok(panel.querySelector('li.p-contextmenu-separator[role="separator"]'));

  await act(async () => panel.querySelector('li[aria-label="Share"] .p-contextmenu-item-content').click());
  assert.ok(panel.querySelector('ul.p-contextmenu-submenu'));
  await act(async () => panel.querySelector('li[aria-label="Copy"] .p-contextmenu-item-content').click());
  assert.deepEqual(picked, ['copy']);
  assert.equal(document.querySelector('.p-contextmenu'), null);

  await act(async () => root.unmount());
  host.remove();
  target.remove();
});

test('BapsContextMenu global and ref.show; Escape closes', async () => {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  const ref = createRef();
  await act(async () => root.render(createElement(BapsContextMenu, { model: MODEL, global: true, ref })));
  await act(async () => document.body.dispatchEvent(new window.MouseEvent('contextmenu', { bubbles: true, cancelable: true })));
  assert.ok(document.querySelector('.p-contextmenu'));
  const list = document.querySelector('.p-contextmenu-root-list');
  await act(async () => list.dispatchEvent(new window.KeyboardEvent('keydown', { code: 'Escape', key: 'Escape', bubbles: true })));
  assert.equal(document.querySelector('.p-contextmenu'), null);
  await act(async () => ref.current.show({ pageX: 5, pageY: 5 }));
  assert.ok(document.querySelector('.p-contextmenu'));
  await act(async () => ref.current.hide());
  assert.equal(document.querySelector('.p-contextmenu'), null);
  await act(async () => root.unmount());
  host.remove();
});

test('BapsContextMenu rich rows: section header, shortcut, checkable roles and indicators', async () => {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  const ref = createRef();
  await act(async () =>
    root.render(
      createElement(BapsContextMenu, {
        ref,
        ariaLabel: 'Task actions',
        model: [
          { label: 'Share', sectionHeader: true },
          { label: 'Copy link', icon: 'pi pi-link', shortcut: '⌘C' },
          { label: 'Pin to top', checked: true },
          { label: 'Compact view', checked: false, selectionIndicator: 'toggle' },
          { label: 'Due date', checked: true, selectionIndicator: 'radio' },
          { label: 'Show done', checked: false, selectionIndicator: 'checkbox' },
        ],
      }),
    ),
  );
  await act(async () => ref.current.show({ pageX: 10, pageY: 10 }));
  const panel = document.querySelector('.p-contextmenu');
  const rows = [...panel.querySelectorAll('ul.p-contextmenu-root-list > li')];

  assert.equal(rows[0].getAttribute('role'), 'presentation');
  assert.equal(rows[0].getAttribute('aria-label'), null);
  assert.equal(rows[0].getAttribute('aria-disabled'), null);
  assert.ok(rows[0].querySelector('a.p-contextmenu-item-link.baps-menu-row.baps-menu-row--header'));

  assert.equal(rows[1].getAttribute('role'), 'menuitem');
  assert.equal(rows[1].querySelector('kbd.baps-menu-row__shortcut').textContent, '⌘C');

  assert.equal(rows[2].getAttribute('role'), 'menuitemcheckbox');
  assert.equal(rows[2].getAttribute('aria-checked'), 'true');
  assert.ok(rows[2].querySelector('svg.baps-menu-row__checkmark'));

  assert.equal(rows[3].getAttribute('aria-checked'), 'false');
  assert.ok(rows[3].querySelector('.baps-menu-row__toggle:not(.is-checked)'));

  assert.equal(rows[4].getAttribute('role'), 'menuitemradio');
  assert.ok(rows[4].querySelector('.baps-menu-row__control--radio.is-checked'));

  assert.ok(rows[5].querySelector('.baps-menu-row__control--checkbox:not(.is-checked) svg'));

  // The heading is skipped: the first arrow press lands on "Copy link".
  const list = panel.querySelector('ul.p-contextmenu-root-list');
  await act(async () => list.dispatchEvent(new window.KeyboardEvent('keydown', { code: 'ArrowDown', key: 'ArrowDown', bubbles: true })));
  assert.equal(list.getAttribute('aria-activedescendant'), rows[1].id);

  await act(async () => root.unmount());
  host.remove();
});
