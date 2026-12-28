import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsSectionHeader } from '../dist/index.js';

test('BapsSectionHeader renders an h2 and a named dots button only with onMenuClick', () => {
  const plain = renderToStaticMarkup(h(BapsSectionHeader, { title: 'Seva teams', divider: true }));
  assert.match(plain, /class="baps-section-header--divider"/);
  assert.match(plain, /<h2 class="baps-section-header__title">Seva teams<\/h2>/);
  assert.doesNotMatch(plain, /baps-section-header__end/);

  const withMenu = renderToStaticMarkup(
    h(BapsSectionHeader, { title: 'Seva teams', headingLevel: 3, onMenuClick: () => undefined, tabs: h('div', null, 'Tabs') }),
  );
  assert.match(withMenu, /aria-level="3"/);
  assert.match(withMenu, /aria-label="More actions"/);
  assert.ok(withMenu.indexOf('baps-section-header__main') < withMenu.indexOf('Tabs'));
});
