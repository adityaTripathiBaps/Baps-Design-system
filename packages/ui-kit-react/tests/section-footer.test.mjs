import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsSectionFooter } from '../dist/index.js';

test('BapsSectionFooter maps variant, align and divider to classes and splits start from the buttons', () => {
  const html = renderToStaticMarkup(
    h(BapsSectionFooter, { variant: 'card', align: 'start', divider: false, start: h('a', { href: '#' }, 'Guidelines') }, h('button', null, 'Save')),
  );
  assert.match(html, /class="baps-section-footer--card baps-section-footer--start baps-section-footer--plain"/);
  assert.match(html, /<div class="baps-section-footer__start"><a href="#">Guidelines<\/a><\/div>/);
  assert.match(html, /<div class="baps-section-footer__end"><button>Save<\/button><\/div>/);
  assert.doesNotMatch(renderToStaticMarkup(h(BapsSectionFooter, null, 'x')), /__start/);
});
