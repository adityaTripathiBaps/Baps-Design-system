import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { BapsAppStoreBadge, APP_STORE_BADGES } from '../dist/index.js';

test('BapsAppStoreBadge maps props to the canonical host contract', () => {
  const ref = { current: null };
  const element = BapsAppStoreBadge({
    store: 'galaxy-store',
    theme: 'black-outline',
    size: 'lg',
    href: 'https://galaxystore.samsung.com/detail/org.baps.app',
    target: '_blank',
    rootClassName: 'consumer',
    ref,
  });

  assert.equal(element.type, 'baps-app-store-badge');
  assert.equal(
    element.props.className,
    'baps-app-store-badge--galaxy-store baps-app-store-badge--black-outline baps-app-store-badge--lg consumer',
  );
  const link = element.props.children;
  assert.equal(link.type, 'a');
  assert.equal(link.props.ref, ref);
  assert.equal(link.props.href, 'https://galaxystore.samsung.com/detail/org.baps.app');
  assert.equal(link.props.rel, 'noopener noreferrer');
  assert.equal(link.props['aria-label'], 'Available on Galaxy Store');
  const art = link.props.children;
  assert.equal(art.props['aria-hidden'], 'true');
  assert.equal(art.props.dangerouslySetInnerHTML.__html, APP_STORE_BADGES['galaxy-store-black-outline']);
});

test('BapsAppStoreBadge defaults to brand md with the store wording', () => {
  const element = BapsAppStoreBadge({ store: 'google-play', href: '#', label: undefined });
  const link = element.props.children;
  assert.equal(element.props.className, 'baps-app-store-badge--google-play baps-app-store-badge--brand baps-app-store-badge--md');
  assert.equal(link.props['aria-label'], 'Get it on Google Play');
  assert.equal(link.props.rel, undefined);
});

test('the React badge map is a byte copy of the Angular one', () => {
  const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
  assert.equal(
    read('../src/lib/app-store-badge/app-store-badges.ts'),
    read('../../../libs/ui-kit/src/lib/components/app-store-badge/app-store-badges.ts'),
  );
});
