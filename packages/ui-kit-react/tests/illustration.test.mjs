import assert from 'node:assert/strict';
import test from 'node:test';
import { BapsIcon, BapsIllustration } from '../dist/index.js';

test('BapsIllustration defaults to a decorative lg box with a 28px cloud-upload badge', () => {
  const element = BapsIllustration({});
  assert.equal(element.type, 'baps-illustration');
  assert.equal(element.props.className, 'baps-illustration--box baps-illustration--lg');
  assert.equal(element.props['aria-hidden'], 'true');
  const [, badge] = element.props.children;
  assert.equal(badge.props.children.type, BapsIcon);
  assert.equal(badge.props.children.props.name, 'cloud-upload');
  assert.equal(badge.props.children.props.size, 28);
});

test('BapsIllustration type picks its glyph; sm is 24px; icon="none" drops the badge; label makes an image', () => {
  const cloud = BapsIllustration({ type: 'cloud', size: 'sm' });
  assert.equal(cloud.props.children[1].props.children.props.name, 'search-2');
  assert.equal(cloud.props.children[1].props.children.props.size, 24);
  const card = BapsIllustration({ type: 'credit-card', 'aria-label': 'No saved cards', brand: 'sampark' });
  assert.equal(card.props.children[1].props.children.props.name, 'alert-circle');
  assert.equal(card.props.role, 'img');
  assert.equal(card.props.className, 'baps-illustration--credit-card baps-illustration--lg baps-sampark');
  assert.equal(BapsIllustration({ icon: 'none' }).props.children[1], null);
});
