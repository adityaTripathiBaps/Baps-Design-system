import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsPriority } from '../dist/index.js';

test('BapsPriority renders the baps-priority markup the shared CSS targets', () => {
  const html = renderToStaticMarkup(createElement(BapsPriority, { level: 'high', interactive: true, brand: 'sampark' }));
  assert.match(
    html,
    /^<baps-priority role="img" aria-label="High priority" class="baps-priority baps-priority--high baps-priority--interactive baps-sampark"><span class="baps-priority__glyph"><svg viewBox="0 0 24 24"/,
  );
  assert.match(html, /fill-rule="evenodd"/);
});

test('BapsPriority defaults to none, and label overrides the accessible name', () => {
  const none = renderToStaticMarkup(createElement(BapsPriority));
  assert.match(none, /aria-label="No priority" class="baps-priority baps-priority--none"/);
  const medium = renderToStaticMarkup(createElement(BapsPriority, { level: 'medium', label: 'P2' }));
  assert.match(medium, /aria-label="P2"/);
  assert.doesNotMatch(medium, /fill-rule/, 'the medium glyph is not even-odd');
});
