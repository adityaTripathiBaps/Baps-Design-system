// The DOM has to exist before React's renderer is imported.
import './dom.mjs';

import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsFieldset } from '../dist/index.js';
import { mount, cleanup } from './dom.mjs';

const flush = () => new Promise((r) => setTimeout(r, 40));

test('BapsFieldset renders the shared p-fieldset markup with a legend', () => {
  const html = renderToStaticMarkup(
    createElement(BapsFieldset, { legend: 'Family', brand: 'sampark' }, 'Body'),
  );
  assert.match(html, /^<baps-fieldset class="baps-sampark"><fieldset class="p-component p-fieldset baps-sampark">/);
  assert.match(html, /<legend class="p-fieldset-legend"><span class="p-fieldset-legend-label">Family<\/span><\/legend>/);
  assert.match(html, /<div class="p-fieldset-content">Body<\/div>/);
  assert.doesNotMatch(html, /button/);
});

test('BapsFieldset toggleable folds the content and reports it', async (t) => {
  const host = mount();
  const root = createRoot(host);
  t.after(() => {
    root.unmount();
    cleanup();
  });
  const seen = [];
  root.render(
    createElement(BapsFieldset, { legend: 'Family', toggleable: true, onCollapsedChange: (v) => seen.push(v) }, 'Body'),
  );
  await flush();
  const btn = host.querySelector('.p-fieldset-toggle-button');
  const content = host.querySelector('.p-fieldset-content-container');
  assert.equal(btn.getAttribute('aria-expanded'), 'true');
  assert.equal(btn.getAttribute('aria-controls'), content.id);
  assert.equal(content.hidden, false);
  btn.click();
  await flush();
  assert.equal(btn.getAttribute('aria-expanded'), 'false');
  assert.equal(content.hidden, true);
  assert.deepEqual(seen, [true]);
});
