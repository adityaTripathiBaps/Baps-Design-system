// The DOM has to exist before React's renderer is imported.
import './dom.mjs';

import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsInplace } from '../dist/index.js';
import { mount, cleanup } from './dom.mjs';

const flush = () => new Promise((r) => setTimeout(r, 60));

test('BapsInplace renders PrimeNG inplace display markup', () => {
  assert.equal(
    renderToStaticMarkup(createElement(BapsInplace, { display: 'View Content', content: 'Body', brand: 'sampark' })),
    '<baps-inplace class="baps-sampark"><div aria-live="polite" class="p-inplace p-component"><div class="p-inplace-display" tabindex="0" role="button" data-p-disabled="false">View Content</div></div></baps-inplace>',
  );
  assert.match(
    renderToStaticMarkup(createElement(BapsInplace, { display: 'x', disabled: true })),
    /class="p-inplace-display p-disabled"/,
  );
});

test('BapsInplace opens on click and Enter, closes from its button and the callback', async () => {
  const host = mount();
  const root = createRoot(host);
  const log = [];
  root.render(
    createElement(BapsInplace, {
      display: 'View',
      content: (close) => createElement('button', { className: 'mine', onClick: close }, 'done'),
      closable: true,
      closeAriaLabel: 'Close',
      onActiveChange: (v) => log.push(v),
    }),
  );
  await flush();
  host.querySelector('.p-inplace-display').click();
  await flush();
  assert.ok(host.querySelector('.p-inplace-content .mine'));
  const close = host.querySelector('button[aria-label="Close"]');
  assert.match(close.className, /baps-button--icon-only/);
  close.click();
  await flush();
  assert.ok(host.querySelector('.p-inplace-display'));

  host.querySelector('.p-inplace-display').dispatchEvent(new window.KeyboardEvent('keydown', { code: 'Enter', bubbles: true }));
  await flush();
  host.querySelector('.mine').click();
  await flush();
  assert.deepEqual(log, [true, false, true, false]);
  root.unmount();
  cleanup();
});

test('BapsInplace ignores clicks when disabled or preventClick', async () => {
  const host = mount();
  const root = createRoot(host);
  root.render(createElement('div', null,
    createElement(BapsInplace, { display: 'a', content: 'A', disabled: true }),
    createElement(BapsInplace, { display: 'b', content: 'B', preventClick: true })));
  await flush();
  for (const d of host.querySelectorAll('.p-inplace-display')) d.click();
  await flush();
  assert.equal(host.querySelectorAll('.p-inplace-content').length, 0);
  root.unmount();
  cleanup();
});
