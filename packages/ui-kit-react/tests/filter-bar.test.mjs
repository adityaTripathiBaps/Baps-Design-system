import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsFilterBar, BapsFilterRows, bapsNewFilterRow } from '../dist/index.js';

test('BapsFilterBar closed: trigger is a disclosure, panel hidden, no count or clear', () => {
  const html = renderToStaticMarkup(h(BapsFilterBar, { start: h('span', null, 'Search'), panel: 'Rows' }));
  assert.match(html, /^<baps-filter-bar>/);
  assert.match(html, /<div class="baps-filter-bar__start"><span>Search<\/span><\/div>/);
  assert.match(html, /aria-expanded="false"/);
  assert.match(html, /class="baps-filter-bar__panel"[^>]*hidden=""/);
  assert.doesNotMatch(html, /__count|__clear/);
});

test('BapsFilterBar applied: count, screen reader text, Clear all; open panel shows', () => {
  const html = renderToStaticMarkup(h(BapsFilterBar, { appliedCount: 2, defaultFiltersOpen: true, brand: 'sampark' }));
  assert.match(html, /^<baps-filter-bar class="baps-sampark baps-filter-bar--open">/);
  assert.match(html, /baps-filter-bar__trigger baps-filter-bar__trigger--applied/);
  assert.match(html, /<span class="baps-filter-bar__count" aria-hidden="true">2<\/span>/);
  assert.match(html, /<span class="baps-filter-bar__sr">, 2 applied<\/span>/);
  assert.match(html, /<button type="button" class="baps-filter-bar__clear">Clear all<\/button>/);
  assert.doesNotMatch(html, /hidden=""/);
});

test('BapsFilterRows names each control by row and uses a select for option fields', () => {
  const fields = [
    { label: 'Mandir', value: 'mandir', options: [{ label: 'London', value: 'london' }] },
    { label: 'Name', value: 'name' },
  ];
  const rows = [bapsNewFilterRow(fields), { field: 'name', operator: 'contains', value: 'Patel' }];
  const html = renderToStaticMarkup(h(BapsFilterRows, { fields, rows }));
  assert.deepEqual(rows[0], { field: 'mandir', operator: 'is', value: '' });
  assert.match(html, /<span class="baps-filter-rows__join">Where<\/span>/);
  assert.match(html, /<span class="baps-filter-rows__join">and<\/span>/);
  assert.match(html, /<select class="baps-filter-rows__control baps-filter-rows__value" aria-label="Value, filter 1"/);
  assert.match(html, /<input class="baps-filter-rows__control baps-filter-rows__value" type="text" aria-label="Value, filter 2"/);
  assert.match(html, /aria-label="Remove filter 2"/);
  assert.match(html, /Add filter<\/button>/);
});
