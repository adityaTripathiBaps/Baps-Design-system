import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsCloseButton, BapsUtilityButton } from '../dist/index.js';

test('BapsUtilityButton renders a named secondary sm button with a 20px icon', () => {
  const html = renderToStaticMarkup(createElement(BapsUtilityButton, { icon: 'copy', tooltip: 'Copy receipt number' }));
  assert.match(html, /^<baps-utility-button class="baps-utility-button--secondary baps-utility-button--sm">/);
  assert.match(html, /<button type="button" class="baps-utility-button__control" aria-label="Copy receipt number"/);
  assert.match(html, /--baps-icon-size:20px/);
});

test('BapsUtilityButton href renders a link; disabled renders a disabled button', () => {
  const link = renderToStaticMarkup(createElement(BapsUtilityButton, { icon: 'download', tooltip: 'Download', href: '/a.pdf', size: 'xs', color: 'tertiary' }));
  assert.match(link, /<a class="baps-utility-button__control" href="\/a.pdf" aria-label="Download"/);
  assert.match(link, /--baps-icon-size:16px/);
  const off = renderToStaticMarkup(createElement(BapsUtilityButton, { icon: 'download', tooltip: 'Download', href: '/a.pdf', disabled: true }));
  assert.doesNotMatch(off, /<a /);
  assert.match(off, /disabled=""/);
  assert.match(off, /baps-utility-button--disabled/);
});

test('BapsCloseButton defaults to light sm "Close"; dark lg takes a label and a 24px X', () => {
  const plain = renderToStaticMarkup(createElement(BapsCloseButton, {}));
  assert.match(plain, /class="baps-close-button--light baps-close-button--sm"/);
  assert.match(plain, /aria-label="Close"/);
  assert.match(plain, /--baps-icon-size:20px/);
  const dark = renderToStaticMarkup(createElement(BapsCloseButton, { theme: 'dark', size: 'lg', label: 'Close video' }));
  assert.match(dark, /baps-close-button--dark baps-close-button--lg/);
  assert.match(dark, /aria-label="Close video"/);
  assert.match(dark, /--baps-icon-size:24px/);
});
