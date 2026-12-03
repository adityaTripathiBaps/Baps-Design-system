// The DOM has to exist before React's renderer is imported.
import './dom.mjs';

import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsPanel } from '../dist/index.js';
import { mount, cleanup } from './dom.mjs';

const flush = () => new Promise((r) => setTimeout(r, 40));

test('BapsPanel renders the shared p-panel markup with title, actions and footer', () => {
  const html = renderToStaticMarkup(
    createElement(BapsPanel, { header: 'Robbinsville', brand: 'sampark', icons: 'ACT', footer: 'FOOT' }, 'Body'),
  );
  assert.match(html, /^<baps-panel class="baps-sampark"><div class="p-component p-panel p-panel-expanded baps-sampark">/);
  assert.match(html, /<span class="p-panel-title"[^>]*>Robbinsville<\/span>/);
  assert.match(html, /<div class="p-panel-header-actions p-panel-icons-end">ACT<\/div>/);
  assert.match(html, /<div class="p-panel-content">Body<\/div><div class="p-panel-footer">FOOT<\/div>/);
  assert.doesNotMatch(html, /p-panel-toggle-button/);
});

test('BapsPanel toggle button folds the body, header toggler folds from anywhere', async (t) => {
  const host = mount();
  const root = createRoot(host);
  t.after(() => {
    root.unmount();
    cleanup();
  });
  const seen = [];
  const render = (props) =>
    root.render(createElement(BapsPanel, { header: 'Robbinsville', toggleable: true, onCollapsedChange: (v) => seen.push(v), ...props }, 'Body'));
  render({});
  await flush();
  const btn = host.querySelector('.p-panel-toggle-button');
  const content = host.querySelector('.p-panel-content-container');
  assert.equal(btn.getAttribute('aria-expanded'), 'true');
  assert.equal(btn.getAttribute('aria-controls'), content.id);
  btn.click();
  await flush();
  assert.equal(content.hidden, true);
  assert.match(host.querySelector('.p-panel').className, /p-panel-collapsed/);

  render({ toggler: 'header' });
  await flush();
  host.querySelector('.p-panel-title').click();
  await flush();
  assert.equal(content.hidden, false);
  btn.click();
  await flush();
  // One toggle per click, even though the button sits inside the header.
  assert.deepEqual(seen, [true, false, true]);
});
