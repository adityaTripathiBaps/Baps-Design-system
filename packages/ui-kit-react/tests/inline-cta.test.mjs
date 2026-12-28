import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsInlineCta } from '../dist/index.js';

test('BapsInlineCta: icon media, text, children then actions; X only with onDismiss', () => {
  const html = renderToStaticMarkup(
    h(BapsInlineCta, { icon: 'calendar', title: 'Sign-up is open', description: 'Before 20 October.', actions: h('button', null, 'Choose'), tinted: true }, h('input', { 'aria-label': 'Email' })),
  );
  assert.match(html, /class="baps-inline-cta--tinted"/);
  assert.match(html, /baps-inline-cta__media"><baps-featured-icon/);
  assert.ok(html.indexOf('baps-inline-cta__text') < html.indexOf('<input') && html.indexOf('<input') < html.indexOf('baps-inline-cta__actions'));
  assert.doesNotMatch(html, /Dismiss/);
});

test('BapsInlineCta image wins over icon and onDismiss adds a named X', () => {
  const html = renderToStaticMarkup(h(BapsInlineCta, { icon: 'calendar', image: 'm.jpg', layout: 'column', onDismiss: () => undefined }));
  assert.doesNotMatch(html, /baps-featured-icon/);
  assert.match(html, /<img class="baps-inline-cta__image" src="m.jpg" alt=""/);
  assert.match(html, /baps-inline-cta--column baps-inline-cta--dismissible/);
  assert.match(html, /aria-label="Dismiss"/);
});
