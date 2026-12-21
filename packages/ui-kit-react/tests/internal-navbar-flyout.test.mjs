// The DOM has to exist before React's renderer is imported.
import './dom.mjs';

import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { BapsInternalNavbar } from '../dist/index.js';
import { mount, cleanup } from './dom.mjs';

const flush = () => new Promise((r) => setTimeout(r, 40));

test('BapsInternalNavbar Sampark rail opens a flyout that stays open, picks and closes', async (t) => {
  const host = mount();
  const root = createRoot(host);
  t.after(() => {
    root.unmount();
    cleanup();
  });
  const picked = [];
  root.render(
    createElement(BapsInternalNavbar, {
      brand: 'sampark',
      collapsed: true,
      compact: true,
      onItemClick: (item) => picked.push(item.label),
      items: [
        { label: 'Sampark', iconName: 'users-2', children: [{ label: 'Dashboard' }, { label: 'Templates' }] },
      ],
    }),
  );
  await flush();
  assert.ok(host.querySelector('baps-internal-navbar').classList.contains('baps-internal-navbar-compact'));
  const parent = host.querySelector('.baps-internal-nav__link');
  assert.equal(parent.getAttribute('aria-haspopup'), 'menu');

  // Click the icon inside the tile, as a pointer does. The flyout used to
  // close in the same click, because the icon was re-rendered out of the DOM
  // before the outside-click check saw it.
  host.querySelector('.baps-internal-nav__icon').dispatchEvent(new MouseEvent('click', { bubbles: true }));
  await flush();
  assert.equal(parent.getAttribute('aria-expanded'), 'true');
  const links = [...host.querySelectorAll('.baps-internal-nav__flyout [role="menuitem"]')];
  assert.deepEqual(links.map((l) => l.textContent), ['Dashboard', 'Templates']);

  links[1].click();
  await flush();
  assert.deepEqual(picked, ['Templates']);
  assert.equal(host.querySelector('.baps-internal-nav__flyout'), null, 'picking closes it');

  parent.click();
  await flush();
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
  await flush();
  assert.equal(host.querySelector('.baps-internal-nav__flyout'), null, 'Escape closes it');
});
