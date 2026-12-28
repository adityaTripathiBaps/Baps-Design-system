// The DOM has to exist before React's renderer is imported.
import './dom.mjs';

import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsEditor } from '../dist/index.js';

// Quill itself does not run under jsdom (parchment's blot registry fails), so
// loading, typing, the count and onChange are checked in a browser instead.

test('BapsEditor renders PrimeNG Editor structure with the kit toolbar and count', () => {
  const html = renderToStaticMarkup(h(BapsEditor, { ariaLabel: 'Notes', maxLength: 200, brand: 'sampark', invalid: true }));
  assert.match(html, /^<baps-editor class="baps-editor baps-sampark baps-editor--invalid"><div class="p-editor"><div class="p-editor-toolbar">/);
  for (const label of ['Bold', 'Italic', 'Underline', 'Strikethrough', 'Align left', 'Align centre', 'Align right', 'Bulleted list', 'Numbered list', 'Attach file'])
    assert.ok(html.includes(`aria-label="${label}"`), label);
  assert.match(html, /<div class="p-editor-content"><\/div><\/div><span class="baps-editor__count" aria-live="polite">0 \/ 200<\/span>/);

  const compact = renderToStaticMarkup(h(BapsEditor, { ariaLabel: 'Notes', toolbar: 'compact' }));
  assert.ok(compact.includes('class="ql-align" aria-label="Alignment"'));
  assert.ok(!compact.includes('Strikethrough'));
  assert.ok(!compact.includes('baps-editor__count'), 'no count without maxLength');
});

test('BapsEditor Untitled options: size, floating, advanced bar and limit hint', async () => {
  const { editorLimitHint, bubbleButtonOn, BAPS_EDITOR_BUBBLE_BUTTONS } = await import('../dist/index.js');
  const html = renderToStaticMarkup(
    h(BapsEditor, { ariaLabel: 'Sabha notes', size: 'md', floatingToolbar: true, toolbar: 'advanced', characterLimit: 120 }),
  );
  assert.match(html, /^<baps-editor class="baps-editor baps-editor--md baps-editor--floating baps-editor--overlay">/);
  assert.match(html, /<select class="ql-font" aria-label="Font"><\/select>/);
  assert.ok(html.indexOf('aria-label="Link"') < html.indexOf('aria-label="Attach file"'));
  assert.ok(html.includes('aria-label="Insert image"'));
  assert.match(html, /<span class="baps-editor__hint" aria-live="polite">120 characters left<\/span>/);
  assert.equal(editorLimitHint(10, 16), '6 characters over the limit');
  assert.equal(bubbleButtonOn(BAPS_EDITOR_BUBBLE_BUTTONS[3], {}), true, 'align left = no align format');
});
