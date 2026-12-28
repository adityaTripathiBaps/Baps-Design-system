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

test('BapsBreadcrumb type and divider are host classes', () => {
  const html = renderToStaticMarkup(
    createElement(BapsBreadcrumb, { type: 'button', divider: 'slash', model: [{ label: 'Events' }] }),
  );
  assert.match(
    html,
    /^<baps-breadcrumb class="baps-breadcrumb--untitled baps-breadcrumb--button baps-breadcrumb--slash" data-baps-framework="react">/,
  );
});

test('BapsBreadcrumb maxVisibleItems folds the middle into a named ellipsis button', () => {
  const html = renderToStaticMarkup(
    createElement(BapsBreadcrumb, {
      maxVisibleItems: 3,
      model: [
        { label: 'Mandirs', url: '/m' },
        { label: 'Gujarat', url: '/g' },
        { label: 'Bochasan', url: '/b' },
        { label: 'Sabha', url: '/s' },
        { label: 'Attendance' },
      ],
    }),
  );
  assert.match(
    html,
    /<li class="p-breadcrumb-item baps-breadcrumb__ellipsis"><button type="button" class="p-breadcrumb-item-link" aria-label="See all breadcrumb items">/,
  );
  assert.ok(html.includes('Mandirs') && html.includes('Sabha') && html.includes('Attendance'));
  assert.ok(!html.includes('Gujarat') && !html.includes('Bochasan'));
  assert.equal((html.match(/aria-current="page"/g) ?? []).length, 1);
});

test('BapsBreadcrumb avatar and account switcher items', () => {
  const html = renderToStaticMarkup(
    createElement(BapsBreadcrumb, {
      model: [
        { label: 'Sanstha HQ', avatar: '/logo.png', url: '/' },
        { label: 'Yuva mandal', accounts: [{ label: 'Bal mandal' }] },
        { label: 'Members' },
      ],
    }),
  );
  assert.match(html, /<span class="p-breadcrumb-item-icon baps-breadcrumb__avatar" style="background-image:url\(&quot;\/logo.png&quot;\)"><\/span>/);
  assert.match(html, /<button type="button" class="p-breadcrumb-item-link baps-breadcrumb__switcher" aria-haspopup="menu">/);
});
