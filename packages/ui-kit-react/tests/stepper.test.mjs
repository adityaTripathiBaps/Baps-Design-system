import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsStep, BapsStepList, BapsStepper } from '../dist/index.js';

test('BapsStepper marks the current step with aria-current', () => {
  const html = renderToStaticMarkup(
    createElement(
      BapsStepper,
      { value: 2 },
      createElement(
        BapsStepList,
        null,
        createElement(BapsStep, { value: 1 }, 'Details'),
        createElement(BapsStep, { value: 2 }, 'Payment'),
        createElement(BapsStep, { value: 3 }, 'Review'),
      ),
    ),
  );
  // One step is where the user is. More than one would be a lie; none leaves
  // a screen reader with no position at all.
  assert.equal((html.match(/aria-current="step"/g) ?? []).length, 1);
});

test('BapsStepper renders the elements the kit skin is keyed on', () => {
  const html = renderToStaticMarkup(
    createElement(
      BapsStepper,
      { value: 1, linear: true },
      createElement(
        BapsStepList,
        null,
        createElement(BapsStep, { value: 1, label: 'Basic info', icon: 'checklist', required: true }),
        createElement(BapsStep, { value: 2, label: 'Payment', icon: 'checklist' }),
      ),
    ),
  );
  // _stepper.scss selects p-stepper / p-step, not divs: with divs it was unstyled.
  assert.match(html, /<p-stepper[^>]*class="p-component p-stepper"/);
  assert.equal((html.match(/<p-step /g) ?? []).length, 2);
  // PrimeNG draws no separator after the last step.
  assert.equal((html.match(/<p-stepper-separator/g) ?? []).length, 1);
  // The required dot is hidden on the step that is not required.
  assert.equal((html.match(/ hidden=""/g) ?? []).length, 1);
  // Linear: the step that is not open cannot be reached.
  assert.match(html, /class="p-step p-disabled"/);
});
