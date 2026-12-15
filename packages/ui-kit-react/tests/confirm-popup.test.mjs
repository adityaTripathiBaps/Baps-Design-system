// The DOM has to exist before React's renderer is imported.
import './dom.mjs';

import assert from 'node:assert/strict';
import test from 'node:test';
import { act, createElement as h } from 'react';
import { createRoot } from 'react-dom/client';
import { BapsConfirmPopup, BapsConfirmProvider, useConfirm } from '../dist/index.js';
import { mount, cleanup } from './dom.mjs';

const flush = () => new Promise((r) => setTimeout(r, 20));

test('BapsConfirmPopup renders PrimeNG markup on body and focuses accept', async () => {
  const host = mount();
  const target = document.createElement('button');
  document.body.append(target);
  const root = createRoot(host);
  await act(async () =>
    root.render(h(BapsConfirmPopup, { target, message: 'Delete this visit note?', icon: 'pi pi-info-circle', acceptLabel: 'Delete', rejectLabel: 'Cancel', acceptSeverity: 'danger', brand: 'sampark' })),
  );
  const popup = document.body.querySelector(':scope > .p-confirmpopup');
  assert.ok(popup, 'portalled to body');
  assert.equal(popup.getAttribute('role'), 'alertdialog');
  assert.match(popup.className, /p-confirmpopup p-component baps-ds-sampark/);
  assert.ok(popup.querySelector('.p-confirmpopup-content > i.p-confirmpopup-icon.pi.pi-info-circle'));
  assert.equal(popup.querySelector('.p-confirmpopup-message').textContent, 'Delete this visit note?');
  const buttons = [...popup.querySelectorAll('.p-confirmpopup-footer > button')];
  assert.deepEqual(buttons.map((b) => b.textContent), ['Cancel', 'Delete']);
  assert.match(buttons[1].className, /baps-button--s p-confirmpopup-accept-button/);
  await act(flush);
  assert.equal(document.activeElement, buttons[1], 'defaultFocus accept');
  await act(async () => root.unmount());
  target.remove();
  cleanup(host);
});

test('BapsConfirmProvider sends a confirm() with a target to the popup; Escape rejects', async () => {
  const host = mount();
  const root = createRoot(host);
  let api;
  const Grab = () => {
    api = useConfirm();
    return h('button', { id: 'ask' }, 'Delete');
  };
  await act(async () => root.render(h(BapsConfirmProvider, null, h(Grab))));
  const target = host.querySelector('#ask');

  let answer;
  await act(async () => {
    answer = api.confirm({ target, message: 'Save the changes?' });
  });
  assert.ok(document.body.querySelector('.p-confirmpopup'), 'popup, not dialog');
  assert.equal(document.body.querySelector('.p-dialog'), null);
  await act(async () => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })));
  assert.equal(await answer, false);
  assert.equal(document.body.querySelector('.p-confirmpopup'), null);

  await act(async () => {
    answer = api.confirm({ target, message: 'Save the changes?' });
  });
  await act(async () => document.body.querySelector('.p-confirmpopup-accept-button').click());
  assert.equal(await answer, true);
  assert.equal(document.activeElement, target, 'focus goes back to the target');
  await act(async () => root.unmount());
  cleanup(host);
});
