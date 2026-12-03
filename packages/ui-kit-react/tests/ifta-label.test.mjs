import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsIftaLabel, BapsInputText } from '../dist/index.js';

test('BapsIftaLabel renders the shared p-iftalabel markup around the field and label', () => {
  const html = renderToStaticMarkup(
    createElement(
      BapsIftaLabel,
      { brand: 'sampark', style: { maxWidth: '18rem' } },
      createElement(BapsInputText, { id: 'u', invalid: true }),
      createElement('label', { htmlFor: 'u' }, 'Username'),
    ),
  );
  assert.equal(
    html,
    '<baps-iftalabel style="max-width:18rem" class="baps-sampark"><span class="p-iftalabel"><input id="u" aria-invalid="true" class="p-inputtext p-component p-invalid"/><label for="u">Username</label></span></baps-iftalabel>',
  );
});

test('BapsIftaLabel defaults to MyBKY and passes fieldClassName to the p-iftalabel span', () => {
  const html = renderToStaticMarkup(createElement(BapsIftaLabel, { fieldClassName: 'x' }, 'a'));
  assert.equal(html, '<baps-iftalabel><span class="p-iftalabel x">a</span></baps-iftalabel>');
});
