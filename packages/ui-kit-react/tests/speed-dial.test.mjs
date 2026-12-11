// The DOM has to exist before React's renderer is imported.
import './dom.mjs';
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

import assert from 'node:assert/strict';
import test from 'node:test';
import { act, createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createRoot } from 'react-dom/client';
import { BapsSpeedDial } from '../dist/index.js';

const ran = [];
const MODEL = [
  { label: 'Add', icon: 'pi pi-pencil', command: () => ran.push('add') },
  { label: 'Update', icon: 'pi pi-refresh', command: () => ran.push('update') },
  { label: 'Delete', icon: 'pi pi-trash', command: () => ran.push('delete') },
];

const key = (el, code) =>
  act(async () => el.dispatchEvent(new window.KeyboardEvent('keydown', { code, key: code, bubbles: true })));

test('BapsSpeedDial renders PrimeNG speeddial markup, closed', () => {
  const html = renderToStaticMarkup(createElement(BapsSpeedDial, { model: MODEL, id: 'sd', ariaLabel: 'Actions', brand: 'sampark' }));
  assert.match(html, /^<div class="p-speeddial p-component p-speeddial-linear p-speeddial-direction-up baps-sampark" style="align-items:center;flex-direction:column-reverse">/);
  assert.match(html, /<button type="button" class="p-button-rounded p-speeddial-button p-button p-component p-button-icon-only p-speeddial-rotate" aria-expanded="false" aria-haspopup="true" aria-controls="sd_list" aria-label="Actions"><svg [^>]*class="p-icon p-button-icon"/);
  assert.match(html, /<ul class="p-speeddial-list" role="menu" id="sd_list" tabindex="-1" style="flex-direction:column-reverse">/);
  // Closed: the actions keep their default tab stop off, delay runs in reverse.
  assert.match(html, /<li id="sd_0" role="menuitem" aria-controls="sd_item" data-p-active="false" class="p-speeddial-item" style="transition-delay:60ms"><button type="button" class="p-speeddial-action [^"]+" role="menuitem" aria-label="Add"><span class="pi pi-pencil p-button-icon"><\/span>/);
});

test('BapsSpeedDial places actions on PrimeNG arcs', () => {
  const html = renderToStaticMarkup(createElement(BapsSpeedDial, { model: MODEL, id: 'c', type: 'circle', radius: 80, visible: true }));
  assert.doesNotMatch(html, /p-speeddial-direction/);
  assert.match(html, /id="c_0"[^>]*style="transition-delay:0ms;left:calc\(80px \+ var\(--item-diff-x, 0px\)\);top:calc\(0px \+ var\(--item-diff-y, 0px\)\)"/);
  const q = renderToStaticMarkup(createElement(BapsSpeedDial, { model: MODEL, id: 'q', type: 'quarter-circle', direction: 'up-left', radius: 120 }));
  assert.match(q, /id="q_0"[^>]*style="transition-delay:60ms;right:calc\(120px \+ var\(--item-diff-x, 0px\)\);bottom:calc\(0px \+ var\(--item-diff-y, 0px\)\)"/);
});

test('BapsSpeedDial: click toggles, an action runs and closes, outside click closes, mask while open', async () => {
  const host = document.createElement('div');
  document.body.append(host);
  const seen = [];
  const root = createRoot(host);
  await act(async () => root.render(createElement(BapsSpeedDial, { model: MODEL, mask: true, showIcon: 'pi pi-plus', hideIcon: 'pi pi-times', onVisibleChange: (v) => seen.push(v) })));
  const btn = host.querySelector('.p-speeddial-button');
  assert.ok(!btn.classList.contains('p-speeddial-rotate'), 'a hideIcon stops the rotation');
  await act(async () => btn.click());
  assert.ok(host.querySelector('.p-speeddial-open'));
  assert.ok(host.querySelector('.p-speeddial-mask.p-overlay-mask'));
  assert.match(btn.innerHTML, /pi pi-times/);
  await act(async () => host.querySelectorAll('.p-speeddial-action')[1].click());
  assert.deepEqual(ran.splice(0), ['update']);
  assert.ok(!host.querySelector('.p-speeddial-open'));
  await act(async () => btn.click());
  await act(async () => document.body.click());
  assert.ok(!host.querySelector('.p-speeddial-open'));
  assert.deepEqual(seen, [true, false, true, false]);
  await act(async () => root.unmount());
  host.remove();
});

test('BapsSpeedDial keyboard: arrows from the button open and walk the actions, Enter runs one', async () => {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  await act(async () => root.render(createElement(BapsSpeedDial, { model: MODEL, id: 'k' })));
  const btn = host.querySelector('.p-speeddial-button');
  const list = host.querySelector('ul');
  await key(btn, 'ArrowDown');
  assert.ok(host.querySelector('.p-speeddial-open'));
  assert.equal(list.getAttribute('aria-activedescendant'), 'k_0');
  await key(list, 'ArrowUp'); // up-opening dial: Up walks outward
  assert.equal(list.getAttribute('aria-activedescendant'), 'k_1');
  await key(list, 'End');
  assert.equal(list.getAttribute('aria-activedescendant'), 'k_2');
  await key(list, 'Home');
  assert.equal(host.querySelector('.p-focus').id, 'k_0');
  await key(list, 'Enter');
  assert.deepEqual(ran.splice(0), ['add']);
  assert.ok(!host.querySelector('.p-speeddial-open'));
  assert.equal(document.activeElement, btn);
  await key(btn, 'ArrowUp');
  await key(list, 'Escape');
  assert.ok(!host.querySelector('.p-speeddial-open'));
  await act(async () => root.unmount());
  host.remove();
});
