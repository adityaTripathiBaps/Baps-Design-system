import './dom.mjs';
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createRoot } from 'react-dom/client';
import { act } from 'react';
import { BapsSteps } from '../dist/index.js';

const MODEL = [{ label: 'Personal' }, { label: 'Seat' }, { label: 'Review' }];

test('BapsSteps renders PrimeNG steps markup, readonly by default', () => {
  const html = renderToStaticMarkup(
    createElement(BapsSteps, { model: MODEL, activeIndex: 1, brand: 'sampark' }),
  );
  assert.match(html, /^<baps-steps class="baps-sampark"><nav class="p-steps p-component p-readonly"><ul class="p-steps-list">/);
  assert.equal(html.match(/class="p-steps-item p-disabled"/g)?.length, 2);
  assert.match(
    html,
    /<li aria-current="step" class="p-steps-item p-steps-item-active"><a role="link" class="p-steps-item-link" tabindex="0" aria-disabled="false"><span class="p-steps-item-number">2<\/span><span class="p-steps-item-label">Seat<\/span>/,
  );
});

test('BapsSteps selects on click and keyboard when not readonly', async () => {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  const seen = [];
  await act(async () =>
    root.render(createElement(BapsSteps, { model: MODEL, readonly: false, onActiveIndexChange: (i) => seen.push(i) })),
  );
  const links = host.querySelectorAll('a');
  await act(async () => links[2].click());
  assert.deepEqual(seen, [2]);
  assert.ok(links[2].parentElement.classList.contains('p-steps-item-active'));

  links[2].focus();
  await act(async () => links[2].dispatchEvent(new window.KeyboardEvent('keydown', { code: 'Home', bubbles: true })));
  assert.equal(document.activeElement, links[0]);
  assert.equal(links[0].tabIndex, 0);
  await act(async () => links[0].dispatchEvent(new window.KeyboardEvent('keydown', { code: 'Enter', bubbles: true })));
  assert.deepEqual(seen, [2, 0]);
  await act(async () => root.unmount());
  host.remove();
});
