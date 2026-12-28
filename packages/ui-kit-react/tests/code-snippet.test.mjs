import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsCodeSnippet } from '../dist/index.js';

test('BapsCodeSnippet renders one line span per line, a named region and the copy button', () => {
  const html = renderToStaticMarkup(h(BapsCodeSnippet, { code: 'a\n\nb\n' }));
  assert.equal((html.match(/class="baps-code-snippet__line"/g) ?? []).length, 3);
  assert.match(html, /role="region" tabindex="0"[^>]*aria-label="Code"/);
  assert.match(html, /aria-label="Copy code"/);
  assert.match(html, /aria-live="polite"/);
});

test('BapsCodeSnippet collapses past maxLines, tabs two files, dark adds .baps-dark', () => {
  const html = renderToStaticMarkup(
    h(BapsCodeSnippet, { maxLines: 1, theme: 'dark', files: [{ name: 'a.ts', code: '1\n2' }, { name: 'b.html', code: '3' }] }),
  );
  assert.match(html, /baps-code-snippet--dark baps-dark baps-code-snippet--collapsed/);
  assert.match(html, /--baps-code-snippet-max-lines:1/);
  assert.equal((html.match(/role="tab"/g) ?? []).length, 2);
  assert.match(html, />Show more</);
});
