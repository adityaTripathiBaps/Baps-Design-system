import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsRatingBadge } from '../dist/index.js';

test('BapsRatingBadge renders wreaths, stars, heading and subtitle', () => {
  const html = renderToStaticMarkup(
    createElement(BapsRatingBadge, {
      heading: 'Best seva app',
      subtitle: '2,000+ reviews',
      rating: 4.5,
      theme: 'light',
      brand: 'sampark',
    }),
  );
  assert.match(html, /^<baps-rating-badge class="baps-rating-badge--light baps-sampark">/);
  assert.equal(html.match(/baps-rating-badge__wreath"/g).length, 1);
  assert.equal(html.match(/baps-rating-badge__wreath--end/g).length, 1);
  assert.match(html, /role="img" aria-label="Rated 4.5 out of 5"/);
  assert.equal(html.match(/baps-rating-badge__star-on/g).length, 5);
  assert.match(html, /clip-path:inset\(0 50% 0 0\)/);
  assert.match(html, /baps-rating-badge__heading">Best seva app</);
  assert.match(html, /baps-rating-badge__subtitle">2,000\+ reviews</);
});

test('BapsRatingBadge art is byte-equal to the Angular copy', () => {
  const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
  assert.equal(
    read('../src/lib/rating/rating-badge-art.ts'),
    read('../../../libs/ui-kit/src/lib/components/rating/rating-badge-art.ts'),
  );
});
