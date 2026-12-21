// The DOM has to exist before React's renderer is imported.
import './dom.mjs';

import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { BapsAccordion, BapsAccordionPanel } from '../dist/index.js';
import { mount, cleanup } from './dom.mjs';

const flush = () => new Promise((r) => setTimeout(r, 40));

test('BapsAccordion headers follow PrimeNG keyboard map', async (t) => {
  const host = mount();
  const root = createRoot(host);
  t.after(() => {
    root.unmount();
    cleanup();
  });
  root.render(
    createElement(
      BapsAccordion,
      { defaultValue: '' },
      createElement(BapsAccordionPanel, { value: 'a', label: 'A' }, 'one'),
      createElement(BapsAccordionPanel, { value: 'b', label: 'B', disabled: true }, 'two'),
      createElement(BapsAccordionPanel, { value: 'c', label: 'C' }, 'three'),
    ),
  );
  await flush();
  const headers = [...host.querySelectorAll('p-accordion-header')];
  const key = (el, k) => el.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }));

  headers[0].focus();
  key(headers[0], 'ArrowDown');
  // B is disabled, so focus skips it.
  assert.equal(document.activeElement, headers[2]);
  key(headers[2], 'ArrowDown');
  assert.equal(document.activeElement, headers[0], 'wraps to the first header');

  key(headers[0], 'Enter');
  await flush();
  assert.equal(headers[0].getAttribute('aria-expanded'), 'true');
  key(headers[0], ' ');
  await flush();
  assert.equal(headers[0].getAttribute('aria-expanded'), 'false');
});
