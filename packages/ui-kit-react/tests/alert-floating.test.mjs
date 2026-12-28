import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsAlertFloating, BapsAlertFullWidth, bapsAlertIcon } from '../dist/index.js';

test('bapsAlertIcon maps Untitled colours to featured icons', () => {
  assert.deepEqual(bapsAlertIcon('default'), { icon: 'info-circle', severity: 'grey', theme: 'modern' });
  assert.equal(bapsAlertIcon('brand').severity, 'primary');
  assert.equal(bapsAlertIcon('success').icon, 'check-circle');
});

test('BapsAlertFloating renders the canonical host contract', () => {
  const html = renderToStaticMarkup(
    createElement(BapsAlertFloating, {
      color: 'error',
      brand: 'sampark',
      title: 'Receipt could not be sent',
      description: 'Check the email address.',
      confirmLabel: 'Update details',
    }),
  );
  assert.match(html, /<baps-alert-floating role="alert" class="baps-alert-floating--error baps-sampark">/);
  assert.match(html, /baps-featured-icon--error/);
  assert.match(html, /baps-alert-floating__link--gray">Dismiss</);
  assert.match(html, /baps-alert-floating__link--color">Update details</);
  assert.match(html, /aria-label="Close"/);
});

test('BapsAlertFullWidth swaps buttons for links with actionType=link', () => {
  const buttons = renderToStaticMarkup(
    createElement(BapsAlertFullWidth, { title: 'Open', confirmLabel: 'Register now' }),
  );
  assert.match(buttons, /role="status" class="baps-alert-floating--default baps-alert-full-width--button"/);
  assert.doesNotMatch(buttons, /baps-alert-floating__link/);

  const links = renderToStaticMarkup(
    createElement(BapsAlertFullWidth, { title: 'Open', confirmLabel: 'Register now', actionType: 'link' }),
  );
  assert.match(links, /baps-alert-full-width--link/);
  assert.match(links, /baps-alert-floating__link--color">Register now</);
});
