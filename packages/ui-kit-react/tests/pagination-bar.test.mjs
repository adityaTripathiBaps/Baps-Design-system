import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsPaginationBar, BapsPaginationDots, getPaginationBarPages } from '../dist/index.js';

const render = (type, props) => renderToStaticMarkup(createElement(type, props));

test('getPaginationBarPages keeps three pages at each end and the current neighbours', () => {
  assert.deepEqual(getPaginationBarPages(1, 10), [1, 2, 3, null, 8, 9, 10]);
  assert.deepEqual(getPaginationBarPages(7, 14), [1, 2, 3, null, 6, 7, 8, null, 12, 13, 14]);
  assert.deepEqual(getPaginationBarPages(5, 10), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  assert.deepEqual(getPaginationBarPages(9, 0), [1]);
});

test('BapsPaginationBar page type: named nav, aria-current, disabled Previous on page 1', () => {
  const html = render(BapsPaginationBar, { total: 10, brand: 'sampark', className: 'consumer' });
  assert.match(html, /^<baps-pagination-bar class="baps-pagination-bar--page baps-pagination-bar--align-right baps-sampark consumer">/);
  assert.match(html, /<nav class="baps-pagination-bar__nav" aria-label="Pagination">/);
  assert.match(html, /aria-current="page" aria-label="Page 1"/);
  assert.match(html, /baps-pagination-bar__prev" aria-label="Previous" disabled=""/);
  assert.doesNotMatch(html, /baps-pagination-bar__next"[^>]*disabled/);
  assert.equal((html.match(/baps-pagination-bar__gap/g) ?? []).length, 1);
});

test('BapsPaginationBar card-minimal and button-group layouts', () => {
  const minimal = render(BapsPaginationBar, { type: 'card-minimal', align: 'center', page: 10, total: 10 });
  assert.match(minimal, /baps-pagination-bar--card-minimal baps-pagination-bar--align-center/);
  assert.match(minimal, /Page 10 of 10/);
  assert.match(minimal, /baps-pagination-bar__next" disabled=""/);
  const group = render(BapsPaginationBar, { type: 'button-group', page: 2, total: 10 });
  assert.match(group, /baps-pagination-bar__group/);
  assert.match(group, /baps-pagination-bar__segment baps-pagination-bar__page baps-pagination-bar__page--current" aria-current="page" aria-label="Page 2"/);
});

test('BapsPaginationBar card-advanced: rows select 10/25/50/100, page field, first and last', () => {
  const html = render(BapsPaginationBar, { type: 'card-advanced', page: 3, total: 10, rows: 25 });
  for (const n of [10, 25, 50, 100]) assert.match(html, new RegExp(`<option value="${n}"`));
  assert.match(html, /<option value="25" selected="">/);
  assert.match(html, /aria-label="Current page" value="3"/);
  assert.match(html, /aria-label="First page"/);
  assert.match(html, /aria-label="Last page"/);
});

test('BapsPaginationDots renders a named group of named marks', () => {
  const html = render(BapsPaginationDots, { type: 'line', size: 'lg', framed: true, page: 2, total: 3, ariaLabel: 'Shibir photos' });
  assert.match(html, /^<baps-pagination-dots class="baps-pagination-dots--line baps-pagination-dots--lg baps-pagination-dots--framed">/);
  assert.match(html, /role="group" aria-label="Shibir photos"/);
  assert.equal((html.match(/baps-pagination-dots__mark/g) ?? []).length, 4);
  assert.match(html, /mark--current" aria-current="true" aria-label="Go to slide 2 of 3"/);
  assert.doesNotMatch(render(BapsPaginationDots, { total: 3 }), /--framed|baps-sampark/);
});
