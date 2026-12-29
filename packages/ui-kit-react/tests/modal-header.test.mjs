import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsModalHeader } from '../dist/index.js';

test('BapsModalHeader renders media then heading, description and children', () => {
  const html = renderToStaticMarkup(
    h(
      BapsModalHeader,
      { heading: 'Seva shift confirmed', description: 'Parking team, Diwali.', media: h('i', null, 'icon') },
      h('a', { href: '#' }, 'Guidelines'),
    ),
  );
  assert.match(html, /^<baps-modal-header><div class="baps-modal-header__media"><i>icon<\/i><\/div>/);
  assert.match(html, /<span class="baps-modal-header__title">Seva shift confirmed<\/span>/);
  assert.match(html, /<p class="baps-modal-header__description">Parking team, Diwali.<\/p><a href="#">Guidelines<\/a>/);
});

test('BapsModalHeader maps layout and align, horizontal winning over centre', () => {
  assert.match(renderToStaticMarkup(h(BapsModalHeader, { align: 'center' })), /class="baps-modal-header--center"/);
  assert.match(
    renderToStaticMarkup(h(BapsModalHeader, { align: 'center', layout: 'horizontal', brand: 'sampark' })),
    /class="baps-modal-header--horizontal baps-sampark"/,
  );
  assert.doesNotMatch(renderToStaticMarkup(h(BapsModalHeader, null)), /__title|__description/);
});
