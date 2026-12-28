import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsSlider, normaliseSliderValue } from '../dist/index.js';

test('BapsSlider aligns values to step and exposes native slider semantics', () => {
  assert.equal(normaliseSliderValue(52, 0, 100, 5), 50);
  assert.equal(normaliseSliderValue(120, 0, 100, 5), 100);
  const html = renderToStaticMarkup(
    createElement(BapsSlider, {
      ariaLabel: 'Attendance target',
      defaultValue: 50,
      min: 0,
      max: 100,
      step: 5,
    }),
  );
  assert.match(html, /role="slider"/);
  assert.match(html, /aria-valuenow="50"/);
  assert.match(html, /aria-valuemin="0"/);
  assert.match(html, /aria-valuemax="100"/);
});

test('BapsSlider labelLayout renders a formatted label per handle', () => {
  const html = renderToStaticMarkup(
    createElement(BapsSlider, {
      ariaLabel: 'Seva hours',
      range: true,
      defaultValue: [25, 50],
      labelLayout: 'bottom-floating',
      valueFormatter: (v) => `${v}%`,
      size: 'lg',
    }),
  );
  assert.match(html, /class="baps-slider--label-bottom-floating baps-slider--lg"/);
  assert.match(html, /class="baps-slider-label" aria-hidden="true" style="inset-inline-start:25%">25%</);
  assert.match(html, /class="baps-slider-label" aria-hidden="true" style="inset-inline-start:50%">50%</);
  // The formatter is visual only: the handle still reports the number.
  assert.match(html, /aria-valuenow="25"/);
});

test('BapsSlider draws no labels on a vertical slider and formats the tooltip', () => {
  const vertical = renderToStaticMarkup(
    createElement(BapsSlider, {
      ariaLabel: 'Volume',
      orientation: 'vertical',
      labelLayout: 'bottom',
    }),
  );
  assert.doesNotMatch(vertical, /baps-slider-label/);

  const tooltip = renderToStaticMarkup(
    createElement(BapsSlider, {
      ariaLabel: 'Volume',
      defaultValue: 40,
      showValueTooltip: true,
      valueFormatter: (v) => `${v} hours`,
    }),
  );
  assert.match(tooltip, />40 hours</);
});
