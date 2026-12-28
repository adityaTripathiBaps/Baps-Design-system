import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsEmptyState } from '../dist/index.js';

test('BapsEmptyState sizes the featured icon by size and maps the pattern', () => {
  const html = renderToStaticMarkup(h(BapsEmptyState, { title: 'No sabhas', icon: 'calendar', size: 'lg', pattern: 'grid' }, h('button', null, 'New sabha')));
  assert.match(html, /^<baps-empty-state class="baps-empty-state--lg baps-empty-state--pattern-grid">/);
  assert.match(html, /baps-featured-icon--xl/);
  assert.match(html, /baps-empty-state__actions"><button>New sabha/);
});

test('BapsEmptyState: media beats fileType beats icon; no actions row without children', () => {
  const file = renderToStaticMarkup(h(BapsEmptyState, { title: 'x', icon: 'calendar', fileType: 'CSV' }));
  assert.match(file, /baps-empty-state__file" aria-hidden="true"/);
  assert.doesNotMatch(file, /baps-featured-icon/);
  assert.doesNotMatch(file, /__actions/);
  const media = renderToStaticMarkup(h(BapsEmptyState, { title: 'x', fileType: 'CSV', media: h('i', null, 'art') }));
  assert.match(media, /baps-empty-state__media"><i>art<\/i>/);
});
