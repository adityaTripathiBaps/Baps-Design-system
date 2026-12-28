import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsPageHeader } from '../dist/index.js';

test('BapsPageHeader renders an h1, slots in order and the host classes', () => {
  const html = renderToStaticMarkup(
    h(BapsPageHeader, {
      title: 'Volunteers',
      description: 'Everyone on seva for Diwali.',
      divider: true,
      brand: 'sampark',
      breadcrumbs: h('nav', null, 'Trail'),
      actions: h('button', null, 'Add volunteer'),
      tabs: h('div', null, 'Tabs'),
    }),
  );
  assert.match(html, /^<baps-page-header class="baps-page-header--divider baps-sampark">/);
  assert.match(html, /<h1 class="baps-page-header__title">Volunteers<\/h1>/);
  assert.ok(html.indexOf('Trail') < html.indexOf('baps-page-header__main'));
  assert.ok(html.indexOf('baps-page-header__end') < html.indexOf('Tabs'));
});

test('BapsPageHeader banner draws the band and a profile-md avatar', () => {
  const html = renderToStaticMarkup(h(BapsPageHeader, { title: 'Nilesh Patel', banner: true, avatarLabel: 'NP', centered: true }));
  assert.match(html, /baps-page-header--centered baps-page-header--banner/);
  assert.match(html, /baps-page-header__banner/);
  assert.match(html, /baps-avatar-profile-md|profile-md/);
  assert.doesNotMatch(html, /baps-page-header__end/);
});
