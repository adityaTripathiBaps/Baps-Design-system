import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsInternalNavbar, BapsSidebarCard } from '../dist/index.js';

test('BapsSidebarCard usage card: text, named progress bar, actions, dismiss', () => {
  const html = renderToStaticMarkup(
    h(BapsSidebarCard, {
      heading: 'Seva hours used',
      text: "Your team has used 80% of this month's hours.",
      progress: 80,
      actions: h('a', { href: '#' }, 'View report'),
      onDismiss: () => undefined,
    }),
  );
  assert.match(html, /^<baps-sidebar-card class="baps-sidebar-card--default baps-sidebar-card--stack baps-sidebar-card--dismissible">/);
  assert.match(html, /<p class="baps-sidebar-card__heading">Seva hours used<\/p>/);
  assert.match(html, /aria-label="Seva hours used"/);
  assert.match(html, /<div class="baps-sidebar-card__actions"><a href="#">View report<\/a><\/div>/);
  assert.match(html, /aria-label="Dismiss"/);
});

test('BapsSidebarCard account card renders only what it is given', () => {
  const html = renderToStaticMarkup(h(BapsSidebarCard, { layout: 'row', tone: 'outline', brand: 'sampark' }, 'Nilesh Patel'));
  assert.match(html, /^<baps-sidebar-card class="baps-sidebar-card--outline baps-sidebar-card--row baps-sampark">/);
  assert.doesNotMatch(html, /__text|__actions|__media|progressbar|close-button/);
});

test('BapsInternalNavbar heading rows are text, hidden when collapsed; drawer sets the host class', () => {
  const items = [{ label: 'Seva', heading: true }, { label: 'Volunteers', iconName: 'users-2' }];
  const open = renderToStaticMarkup(h(BapsInternalNavbar, { items, drawer: true }));
  assert.match(open, /<li class="baps-internal-nav__heading">Seva<\/li>/);
  assert.match(open, /^<baps-internal-navbar class="baps-internal-navbar-drawer">/);
  assert.equal((open.match(/baps-internal-nav__link/g) ?? []).length, 1);
  const slim = renderToStaticMarkup(h(BapsInternalNavbar, { items, collapsed: true, tooltips: true }));
  assert.doesNotMatch(slim, /baps-internal-nav__heading/);
  assert.match(slim, /aria-label="Volunteers"/);
});
