// The DOM has to exist before React's renderer is imported.
import './dom.mjs';

import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { BapsMenuItem } from '../dist/index.js';
import { mount, cleanup } from './dom.mjs';

const flush = () => new Promise((r) => setTimeout(r, 40));

test('BapsMenuItem keeps activation when the caller passes onClick and onKeyDown', async (t) => {
  const host = mount();
  const root = createRoot(host);
  t.after(() => {
    root.unmount();
    cleanup();
  });
  const calls = [];
  root.render(
    createElement(BapsMenuItem, {
      title: 'Export',
      onActivated: () => calls.push('activated'),
      onClick: () => calls.push('click'),
      onKeyDown: () => calls.push('keydown'),
    }),
  );
  await flush();
  const row = host.querySelector('.menu-item');
  row.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  row.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
  // Before the fix the caller's handlers were spread over the component's, so
  // only 'click' and 'keydown' arrived and the row never activated.
  assert.deepEqual(calls, ['activated', 'click', 'activated', 'keydown']);
});
