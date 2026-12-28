import assert from 'node:assert/strict';
import test from 'node:test';
import { BapsAvatar } from '../dist/index.js';

test('BapsAvatar normalizes aliases and applies brand, size and variant classes', () => {
  const ref = { current: null };
  const element = BapsAvatar({
    label: 'GP',
    brand: 'sampark',
    size: 'large',
    variant: 'success',
    ref,
  });
  const visual = element.props.children[0];

  assert.equal(element.type, 'span');
  assert.equal(element.props.ref, ref);
  assert.match(element.props.className, /\bbaps-avatar-wrap--l\b/);
  assert.match(visual.props.className, /\bbaps-sampark\b/);
  assert.match(visual.props.className, /\bbaps-avatar-html--l\b/);
  assert.match(visual.props.className, /\bbaps-avatar-html--success\b/);
  assert.doesNotMatch(visual.props.className, /\bbaps-avatar-html--circle\b/);
});

test('BapsAvatar image and icon forms preserve accessible names', () => {
  const image = BapsAvatar({
    image: '/person.jpg',
    imageAlt: 'Ghanshyam Patel',
  });
  const imageElement = image.props.children[0].props.children;
  assert.equal(imageElement.type, 'img');
  assert.equal(imageElement.props.alt, 'Ghanshyam Patel');

  const icon = BapsAvatar({
    children: 'icon',
    'aria-label': 'Profile',
  });
  assert.equal(icon.props.role, 'img');
  assert.equal(icon.props['aria-label'], 'Profile');
  assert.equal(
    icon.props.children[0].props.children.props['aria-hidden'],
    true,
  );
});

test('BapsAvatar status markers are decorative and token-styled by shared CSS', () => {
  const element = BapsAvatar({
    label: 'GP',
    size: 'xl',
    statusDot: true,
    iconBadge: true,
  });
  const markers = element.props.children[1];

  assert.match(element.props.className, /\bbaps-avatar-wrap--dot\b/);
  assert.match(element.props.className, /\bbaps-avatar-wrap--icon-badge\b/);
  assert.equal(markers.props['aria-hidden'], true);
  assert.equal(markers.props.children.length, 2);
});

test('BapsAvatar online/offline markers carry a modifier and a screen-reader status', () => {
  const online = BapsAvatar({ label: 'NP', statusDot: 'online' });
  const [, markers, company, sr] = online.props.children;
  assert.match(markers.props.children[0].props.className, /\bbaps-avatar-wrap__status-dot--online\b/);
  assert.equal(company, undefined);
  assert.equal(sr.props.className, 'baps-avatar-wrap__sr');
  assert.equal(sr.props.children, 'Online');

  const offline = BapsAvatar({ label: 'NP', statusDot: 'offline', statusLabel: 'Away' });
  assert.match(offline.props.children[1].props.children[0].props.className, /--offline\b/);
  assert.equal(offline.props.children[3].props.children, 'Away');

  // The legacy boolean keeps its bare class and says nothing extra.
  const legacy = BapsAvatar({ label: 'NP', statusDot: true });
  assert.equal(legacy.props.children[1].props.children[0].props.className, 'baps-avatar-wrap__status-dot');
  assert.equal(legacy.props.children[3], undefined);
});

test('BapsAvatar company logo and profile sizes', () => {
  const element = BapsAvatar({ label: 'NP', companyImage: '/logo.png' });
  const company = element.props.children[2];
  assert.equal(company.type, 'img');
  assert.equal(company.props.className, 'baps-avatar-wrap__company');
  assert.equal(company.props.alt, '');

  const profile = BapsAvatar({ label: 'NP', size: 'profile-lg' });
  assert.match(profile.props.className, /\bbaps-avatar-wrap--profile-lg\b/);
  assert.match(profile.props.children[0].props.className, /\bbaps-avatar-html--profile-lg\b/);
});

test('BapsAvatar placeholder, verified tick and border ring', () => {
  const placeholder = BapsAvatar({ 'aria-label': 'Guest' });
  const icon = placeholder.props.children[0].props.children;
  assert.equal(icon.props.className, 'baps-avatar-html__icon');
  assert.equal(icon.props.children.props.className, 'baps-avatar-html__placeholder');

  const verified = BapsAvatar({ label: 'NP', verified: true, companyImage: '/logo.png' });
  const [, , company, , tick, sr] = verified.props.children;
  assert.equal(company, false);
  assert.equal(tick.props.className, 'baps-avatar-wrap__verified');
  assert.equal(sr.props.children, 'Verified');

  // A status wins over the tick.
  const online = BapsAvatar({ label: 'NP', verified: true, statusDot: 'online' });
  assert.equal(online.props.children[4], false);

  const ringed = BapsAvatar({ label: '+5', border: true });
  assert.match(ringed.props.className, /\bbaps-avatar-wrap--border\b/);
});
