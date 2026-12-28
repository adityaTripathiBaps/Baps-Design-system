import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsTable, BapsTableCard, BapsTableState } from '../dist/index.js';

const render = (type, props) => renderToStaticMarkup(createElement(type, props));

test('BapsTableCard renders header, badge, actions, body and footer', () => {
  const html = render(BapsTableCard, {
    title: 'Volunteers',
    description: 'Everyone on seva this Diwali.',
    badge: createElement('span', { className: 'badge' }, '86 volunteers'),
    actions: createElement('button', { type: 'button' }, 'Add volunteer'),
    footer: createElement('footer', null, 'pages'),
    size: 'sm',
    brand: 'sampark',
    children: createElement('table'),
  });
  assert.match(html, /^<baps-table-card class="baps-table-card--sm baps-sampark">/);
  assert.match(html, /<h2 class="baps-table-card__title">Volunteers<\/h2><span class="badge">86 volunteers<\/span>/);
  assert.match(html, /<p class="baps-table-card__description">Everyone on seva this Diwali.<\/p>/);
  assert.match(html, /<div class="baps-table-card__actions"><button type="button">Add volunteer<\/button><\/div>/);
  assert.match(html, /<div class="baps-table-card__body"><table><\/table><\/div><footer>pages<\/footer>/);
});

test('BapsTableCard headingLevel sets aria-level, md by default', () => {
  const html = render(BapsTableCard, { title: 'Sabha attendance', headingLevel: 3 });
  assert.match(html, /^<baps-table-card>/);
  assert.match(html, /<h2 class="baps-table-card__title" aria-level="3">/);
  assert.doesNotMatch(html, /baps-table-card__description/);
});

test('BapsTableState is a status with a featured icon, text and actions', () => {
  const html = render(BapsTableState, {
    icon: 'info-circle',
    severity: 'error',
    title: 'Something went wrong',
    description: 'We could not load the volunteers.',
    children: createElement('button', { type: 'button' }, 'Try again'),
  });
  assert.match(html, /^<baps-table-state role="status">/);
  assert.match(html, /baps-featured-icon/);
  assert.match(html, /<p class="baps-table-state__title">Something went wrong<\/p>/);
  assert.match(html, /<div class="baps-table-state__actions"><button type="button">Try again<\/button><\/div>/);
});

test('BapsTable striped and showGridlines map to PrimeNG classes', () => {
  const html = render(BapsTable, {
    columns: [{ field: 'name', header: 'Name' }],
    value: [{ name: 'Hiren' }],
    striped: true,
    showGridlines: true,
    size: 'small',
  });
  assert.match(html, /p-datatable-striped/);
  assert.match(html, /p-datatable-gridlines/);
  assert.match(html, /p-datatable-sm/);
});
