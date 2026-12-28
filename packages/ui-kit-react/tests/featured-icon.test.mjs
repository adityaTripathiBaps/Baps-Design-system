import assert from 'node:assert/strict';
import test from 'node:test';
import { BapsFeaturedIcon, BapsIcon } from '../dist/index.js';

test('BapsFeaturedIcon maps inputs to the canonical host contract', () => {
  const ref = { current: null };
  const element = BapsFeaturedIcon({
    icon: 'check-circle',
    severity: 'warning',
    theme: 'outline',
    size: 'xl',
    brand: 'sampark',
    className: 'consumer',
    'aria-label': 'Verified',
    ref,
  });

  assert.equal(element.type, 'baps-featured-icon');
  assert.equal(element.props.ref, ref);
  assert.equal(element.props.role, 'img');
  assert.equal(element.props['aria-label'], 'Verified');
  for (const cls of [
    'baps-featured-icon--outline',
    'baps-featured-icon--warning',
    'baps-featured-icon--xl',
    'baps-sampark',
    'consumer',
  ]) {
    assert.match(element.props.className, new RegExp(`\\b${cls}\\b`));
  }
  const glyph = element.props.children;
  assert.equal(glyph.props.className, 'baps-featured-icon__glyph');
  assert.equal(glyph.props['aria-hidden'], undefined);
  const [icon] = glyph.props.children;
  assert.equal(icon.type, BapsIcon);
  assert.equal(icon.props.size, 28);
});

test('BapsFeaturedIcon defaults to a decorative light primary md icon', () => {
  const element = BapsFeaturedIcon({ icon: 'inbox' });

  assert.equal(element.props.role, undefined);
  assert.equal(element.props.children.props['aria-hidden'], true);
  assert.equal(
    element.props.className,
    'baps-featured-icon--light baps-featured-icon--primary baps-featured-icon--md',
  );
});

test('BapsFeaturedIcon gradient sizes the glyph to the disc; dark-square and modern-neue keep half the box', () => {
  const glyphPx = (theme, size) =>
    BapsFeaturedIcon({ icon: 'inbox', theme, size }).props.children.props.children[0].props.size;
  assert.deepEqual(['sm', 'md', 'lg', 'xl'].map((s) => glyphPx('gradient', s)), [16, 16, 20, 20]);
  assert.equal(glyphPx('dark-square', 'md'), 20);
  assert.equal(glyphPx('modern-neue', 'lg'), 24);
  assert.match(
    BapsFeaturedIcon({ icon: 'inbox', theme: 'modern-neue' }).props.className,
    /\bbaps-featured-icon--modern-neue\b/,
  );
});
