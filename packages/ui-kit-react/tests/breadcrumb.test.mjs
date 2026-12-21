import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsBreadcrumb } from '../dist/index.js';

test('BapsBreadcrumb marks only the last crumb as current', () => {
  const html = renderToStaticMarkup(
    createElement(BapsBreadcrumb, {
      model: [{ label: 'Home', url: '/' }, { label: 'Projects', url: '/p' }, { label: 'Detail' }],
    }),
  );
  // aria-current="page", not a class: it is what a screen reader reads for
  // "you are here", and exactly one crumb may claim it.
  assert.equal((html.match(/aria-current="page"/g) ?? []).length, 1);
  assert.ok(html.includes('Detail'));
});

test('BapsBreadcrumb renders PrimeNG v21 markup with named home link and nav', () => {
  const html = renderToStaticMarkup(
    createElement(BapsBreadcrumb, {
      home: { url: '/' },
      model: [{ label: 'Events', url: '/events' }, { label: 'Registrations' }],
    }),
  );
  // The shared skin keys on the framework flag and PrimeNG v21's class names.
  assert.match(html, /^<baps-breadcrumb data-baps-framework="react"><nav class="p-breadcrumb p-component" aria-label="Breadcrumb">/);
  assert.match(html, /<li class="p-breadcrumb-home-item"><a class="p-breadcrumb-item-link" href="\/" aria-label="Home">/);
  assert.match(html, /<li class="p-breadcrumb-separator"><svg class="p-icon p-breadcrumb-separator-icon"/);
  assert.match(html, /<span class="p-breadcrumb-item-link" aria-current="page"><span class="p-breadcrumb-item-label">Registrations/);
  // No PrimeIcons classes: React does not ship that font.
  assert.doesNotMatch(html, /pi-chevron-right/);
});
