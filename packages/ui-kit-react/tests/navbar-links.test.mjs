import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsNavbar } from '../dist/index.js';

test('BapsNavbar links: <a> with href, <button> without, one aria-current, has-links class', () => {
  const html = renderToStaticMarkup(
    createElement(BapsNavbar, {
      title: 'Mandir',
      links: [{ label: 'Home', href: '#home' }, { label: 'Sabha' }],
      activeLink: 'Sabha',
    }),
  );
  assert.match(html, /^<baps-navbar class="baps-navbar-has-links">/);
  assert.match(html, /<a href="#home" class="baps-navbar__link">Home<\/a>/);
  assert.match(html, /<button type="button" class="baps-navbar__link baps-navbar__link--current" aria-current="page">Sabha<\/button>/);
  assert.doesNotMatch(html, /baps-navbar__subnav/);
});

test('BapsNavbar second tier is its own named nav after the bar', () => {
  const html = renderToStaticMarkup(
    createElement(BapsNavbar, { subLinks: [{ label: 'This week' }, { label: 'Attendance' }], activeSubLink: 'Attendance', subnavLabel: 'Sabha pages' }),
  );
  assert.match(html, /<\/nav><nav class="baps-navbar__subnav" aria-label="Sabha pages">/);
  assert.match(html, /aria-current="page">Attendance<\/button>/);
});
