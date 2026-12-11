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
