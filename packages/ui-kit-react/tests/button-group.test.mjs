import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsButton, BapsButtonGroup } from '../dist/index.js';

test('BapsButtonGroup renders a role="group" bar around its buttons', () => {
  const html = renderToStaticMarkup(
    createElement(
      BapsButtonGroup,
      { 'aria-label': 'Record actions', className: 'extra' },
      createElement(BapsButton, { label: 'Save' }),
      createElement(BapsButton, { label: 'Cancel' }),
    ),
  );
  assert.match(html, /^<div role="group" aria-label="Record actions" class="baps-button-group extra"><button/);
  assert.equal(html.match(/class="baps-button /g)?.length, 2);
});

test('BapsButtonGroup role can be overridden, e.g. toolbar', () => {
  const html = renderToStaticMarkup(createElement(BapsButtonGroup, { role: 'toolbar' }));
  assert.equal(html, '<div role="toolbar" class="baps-button-group"></div>');
});

test('BapsButtonGroup items carry dot, disabled and several aria-pressed', () => {
  const html = renderToStaticMarkup(
    createElement(
      BapsButtonGroup,
      { 'aria-label': 'Text formatting' },
      createElement(BapsButton, { label: 'Bold', dot: true, 'aria-pressed': true }),
      createElement(BapsButton, { label: 'Italic', 'aria-pressed': true }),
      createElement(BapsButton, { label: 'Underline', 'aria-pressed': false, disabled: true }),
    ),
  );
  assert.equal(html.match(/aria-pressed="true"/g)?.length, 2);
  assert.match(html, /baps-button--dot/);
  assert.match(html, /aria-pressed="false"[^>]*disabled=""|disabled=""[^>]*aria-pressed="false"/);
});
