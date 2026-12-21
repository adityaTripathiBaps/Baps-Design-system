import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsAccordion, BapsAccordionPanel } from '../dist/index.js';

test('BapsAccordion opens one panel at a time unless multiple is set', () => {
  const single = renderToStaticMarkup(
    createElement(
      BapsAccordion,
      { defaultValue: 'a' },
      createElement(BapsAccordionPanel, { value: 'a', header: 'First' }, 'one'),
      createElement(BapsAccordionPanel, { value: 'b', header: 'Second' }, 'two'),
    ),
  );
  // aria-expanded is the contract; exactly one panel may be open in single mode.
  assert.equal((single.match(/aria-expanded="true"/g) ?? []).length, 1);
  assert.equal((single.match(/aria-expanded="false"/g) ?? []).length, 1);
});

test('BapsAccordion opens several panels when multiple is set', () => {
  const html = renderToStaticMarkup(
    createElement(
      BapsAccordion,
      { multiple: true, defaultValue: ['a', 'b'] },
      createElement(BapsAccordionPanel, { value: 'a', header: 'First' }, 'one'),
      createElement(BapsAccordionPanel, { value: 'b', header: 'Second' }, 'two'),
    ),
  );
  assert.equal((html.match(/aria-expanded="true"/g) ?? []).length, 2);
});

test('BapsAccordion renders the PrimeNG elements and ARIA the skin is keyed on', () => {
  const html = renderToStaticMarkup(
    createElement(
      BapsAccordion,
      { defaultValue: 'a', id: 'f', brand: 'sampark' },
      createElement(BapsAccordionPanel, { value: 'a', label: 'Status', count: 2, clearable: true }, 'one'),
      createElement(BapsAccordionPanel, { value: 'b', label: 'Owner' }, 'two'),
    ),
  );
  // _accordion.scss keys on the p-accordion element and its .p-accordion class.
  assert.match(html, /^<p-accordion id="f" class="p-accordion p-component baps-sampark"/);
  assert.match(html, /<p-accordion-header id="f_accordionheader_a" class="p-accordionheader" role="button" tabindex="0" aria-expanded="true" aria-controls="f_accordioncontent_a"/);
  assert.match(html, /<p-accordion-content id="f_accordioncontent_a" class="p-accordioncontent" role="region" aria-labelledby="f_accordionheader_a"/);
  // The closed panel's region stays in the DOM, hidden, so aria-controls resolves.
  assert.match(html, /<p-accordion-content id="f_accordioncontent_b"[^>]* hidden=""/);
  // The clear button is the header's sibling, never inside its role="button".
  const header = html.match(/<p-accordion-header id="f_accordionheader_a"[\s\S]*?<\/p-accordion-header>/)[0];
  assert.doesNotMatch(header, /<button/);
  assert.match(header, /baps-accordion-clear-slot/);
  assert.match(html, /<\/p-accordion-header><button type="button" class="baps-accordion-clear" aria-label="Clear Status">/);
  assert.doesNotMatch(html, /pi pi-/);
});
