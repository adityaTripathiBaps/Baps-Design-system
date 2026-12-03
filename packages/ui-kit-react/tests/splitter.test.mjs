// The DOM has to exist before React's renderer is imported.
import './dom.mjs';

import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsSplitter } from '../dist/index.js';
import { mount, cleanup } from './dom.mjs';

const flush = () => new Promise((r) => setTimeout(r, 40));

test('BapsSplitter renders the shared p-splitter markup with PrimeNG flex-basis', () => {
  const html = renderToStaticMarkup(
    createElement(BapsSplitter, { brand: 'sampark', panelSizes: [25, 75] }, createElement('b', null, 'A'), createElement('b', null, 'B')),
  );
  assert.match(html, /^<baps-splitter class="baps-sampark"><div class="p-splitter p-component p-splitter-horizontal baps-sampark">/);
  assert.match(html, /<div class="p-splitterpanel" style="flex-basis:calc\(25% - 4px\)" tabindex="-1"><b>A<\/b><\/div>/);
  assert.match(html, /<div class="p-splitter-gutter" role="separator" tabindex="-1"><div class="p-splitter-gutter-handle" tabindex="0" style="width:4px" aria-orientation="horizontal" aria-valuenow="25"><\/div><\/div>/);
  assert.match(html, /style="flex-basis:calc\(75% - 4px\)"/);
});

test('BapsSplitter keyboard: ArrowRight grows the first panel by step px, keyup ends the resize', async (t) => {
  const host = mount();
  const root = createRoot(host);
  t.after(() => {
    root.unmount();
    cleanup();
  });
  const ends = [];
  const render = (minSizes) =>
    root.render(
      createElement(
        BapsSplitter,
        { step: 5, minSizes, onResizeEnd: (e) => ends.push(e.sizes.map((n) => Number(n.toFixed(2)))) },
        createElement('b', null, 'A'),
        createElement('b', null, 'B'),
      ),
    );
  render([]);
  await flush();
  // jsdom has no layout: a 1000px splitter, 498px panels either side of a 4px gutter.
  Object.defineProperty(host.querySelector('.p-splitter'), 'clientWidth', { value: 1000 });
  for (const p of host.querySelectorAll('.p-splitterpanel')) p.getBoundingClientRect = () => ({ width: 498, height: 100 });
  const handle = host.querySelector('.p-splitter-gutter-handle');
  const key = async (type, code) => {
    handle.dispatchEvent(new KeyboardEvent(type, { code, bubbles: true, cancelable: true }));
    await flush();
  };
  await key('keydown', 'ArrowRight');
  assert.equal(host.querySelector('.p-splitterpanel').style.flexBasis, 'calc(50.3% - 4px)');
  await key('keyup', 'ArrowRight');
  assert.deepEqual(ends, [[50.3, 49.3]]);
  // minSizes[1] = 49.9 refuses shrinking the second panel to 49.3.
  render([0, 49.9]);
  await flush();
  await key('keydown', 'ArrowRight');
  assert.equal(host.querySelector('.p-splitterpanel').style.flexBasis, 'calc(50.3% - 4px)');
});
