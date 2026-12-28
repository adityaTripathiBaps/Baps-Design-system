import assert from 'node:assert/strict';
import test from 'node:test';
import { BapsAvatarLabelGroup } from '../dist/index.js';

test('BapsAvatarLabelGroup renders the host tag, size class and a hidden avatar', () => {
  const element = BapsAvatarLabelGroup({
    name: 'Nilesh Patel',
    supportingText: 'nilesh@example.org',
    size: 'lg',
    brand: 'sampark',
  });
  const [avatar, text] = element.props.children;

  assert.equal(element.type, 'baps-avatar-label-group');
  assert.match(element.props.className, /\bbaps-avatar-label-group--lg\b/);
  assert.match(element.props.className, /\bbaps-sampark\b/);
  assert.equal(avatar.props.size, 'l');
  assert.equal(avatar.props.label, 'NP');
  assert.equal(avatar.props['aria-hidden'], true);
  assert.equal(text.props.children[0].props.children, 'Nilesh Patel');
  assert.equal(text.props.children[1].props.children, 'nilesh@example.org');
});

test('BapsAvatarLabelGroup reads the status after the name and prefers the image', () => {
  const element = BapsAvatarLabelGroup({
    name: 'Nilesh Patel',
    image: '/nilesh.jpg',
    statusDot: 'online',
  });
  const [avatar, text] = element.props.children;

  assert.equal(avatar.props.image, '/nilesh.jpg');
  assert.equal(avatar.props.imageAlt, '');
  assert.equal(avatar.props.label, undefined);
  assert.equal(text.props.children[2].props.children, 'Online');
});
