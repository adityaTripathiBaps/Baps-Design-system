import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsCardHeader } from '../dist/index.js';

test('BapsCardHeader puts the badge beside an h3 and the dots button after the actions', () => {
  const html = renderToStaticMarkup(
    h(BapsCardHeader, {
      title: 'Sabha attendance',
      description: 'Last 7 days.',
      badge: h('span', null, 'Live'),
      actions: h('button', null, 'Export'),
      onMenuClick: () => undefined,
      avatarLabel: 'YS',
    }),
  );
  assert.match(html, /<h3 class="baps-card-header__title">Sabha attendance<\/h3><span>Live<\/span>/);
  assert.ok(html.indexOf('Export') < html.indexOf('More actions'));
  assert.match(html, /baps-card-header__avatar/);
  assert.match(renderToStaticMarkup(h(BapsCardHeader, { title: 'x', divider: false })), /baps-card-header--plain/);
});
