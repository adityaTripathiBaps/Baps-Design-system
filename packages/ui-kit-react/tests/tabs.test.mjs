import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsTab, BapsTabList, BapsTabPanel, BapsTabPanels, BapsTabs } from '../dist/index.js';

test('BapsTabs marks one tab selected and the rest not', () => {
  const html = renderToStaticMarkup(
    createElement(
      BapsTabs,
      { defaultValue: 'b' },
      createElement(
        BapsTabList,
        null,
        createElement(BapsTab, { value: 'a' }, 'First'),
        createElement(BapsTab, { value: 'b' }, 'Second'),
      ),
    ),
  );
  // role="tab" with aria-selected is the contract a screen reader reads; the
  // painted underline is not.
  assert.equal((html.match(/aria-selected="true"/g) ?? []).length, 1);
  assert.equal((html.match(/aria-selected="false"/g) ?? []).length, 1);
});

test('BapsTabs renders the PrimeNG elements the kit skin is keyed on', () => {
  const html = renderToStaticMarkup(
    createElement(
      BapsTabs,
      { defaultValue: 'a', id: 't', brand: 'sampark' },
      createElement(
        BapsTabList,
        null,
        createElement(BapsTab, { value: 'a' }, 'First'),
        createElement(BapsTab, { value: 'b', disabled: true }, 'Second'),
      ),
      createElement(
        BapsTabPanels,
        null,
        createElement(BapsTabPanel, { value: 'a' }, 'One'),
        createElement(BapsTabPanel, { value: 'b' }, 'Two'),
      ),
    ),
  );
  // _tabs-sampark.scss keys on p-tabs.baps-sampark; _tabs.scss on the frame flag.
  assert.match(html, /^<p-tabs id="t" class="p-component p-tabs baps-sampark"[^>]* data-baps-framework="react"/);
  assert.match(html, /<p-tablist class="p-tablist"/);
  assert.match(html, /<span role="presentation" class="p-tablist-active-bar"/);
  // Roving tabindex + aria wiring, ids derived from the root id as in PrimeNG.
  assert.match(html, /<p-tab id="t_tab_a" class="p-tab p-tab-active" role="tab" aria-controls="t_tabpanel_a" aria-selected="true" aria-disabled="false" tabindex="0"/);
  assert.match(html, /<p-tab id="t_tab_b" class="p-tab p-disabled"[^>]* tabindex="-1"[^>]* data-p-disabled="true"/);
  // Inactive panel stays in the DOM, hidden, so aria-controls resolves.
  assert.match(html, /<p-tabpanel id="t_tabpanel_a" role="tabpanel" aria-labelledby="t_tab_a"[^>]*>One<\/p-tabpanel>/);
  assert.match(html, /<p-tabpanel id="t_tabpanel_b"[^>]* hidden=""[^>]*><\/p-tabpanel>/);
});
