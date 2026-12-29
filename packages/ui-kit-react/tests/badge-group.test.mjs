import assert from 'node:assert/strict';
import test from 'node:test';
import { BapsBadgeGroup, BapsIcon } from '../dist/index.js';

test('BapsBadgeGroup defaults to a leading primary md group', () => {
  const element = BapsBadgeGroup({ badge: 'New', message: 'Volunteer sign-up is open' });
  assert.equal(element.type, 'baps-badge-group');
  assert.equal(
    element.props.className,
    'baps-badge-group--primary baps-badge-group--md baps-badge-group--leading',
  );
  const [badge, content] = element.props.children;
  assert.equal(badge.props.className, 'baps-badge-group__badge');
  assert.equal(badge.props.children, 'New');
  assert.equal(content.props.className, 'baps-badge-group__content');
  const [message, arrow] = content.props.children;
  assert.equal(message.props.children, 'Volunteer sign-up is open');
  assert.equal(arrow, false);
});

test('BapsBadgeGroup leading arrow follows the message at 16px', () => {
  const element = BapsBadgeGroup({ badge: 'New', message: 'Read', arrow: true });
  const [, arrow] = element.props.children[1].props.children;
  assert.equal(arrow.type, BapsIcon);
  assert.equal(arrow.props.name, 'arrow-right');
  assert.equal(arrow.props.size, 16);
});

test('BapsBadgeGroup trailing puts the message first and a 12px arrow in the badge', () => {
  const ref = { current: null };
  const element = BapsBadgeGroup({
    badge: 'Update',
    message: 'Seat passes are ready',
    badgePosition: 'trailing',
    color: 'success',
    size: 'lg',
    brand: 'sampark',
    arrow: true,
    className: 'consumer',
    ref,
  });
  assert.equal(element.props.ref, ref);
  assert.equal(
    element.props.className,
    'baps-badge-group--success baps-badge-group--lg baps-badge-group--trailing baps-sampark consumer',
  );
  const [message, badge] = element.props.children;
  assert.equal(message.props.className, 'baps-badge-group__message');
  const [label, arrow] = badge.props.children;
  assert.equal(label, 'Update');
  assert.equal(arrow.props.size, 12);
});

test('BapsBadgeGroup theme="modern" adds the modifier and a decorative dot before the badge text', () => {
  const element = BapsBadgeGroup({ badge: 'Live', message: 'Sabha is streaming', theme: 'modern', color: 'success' });
  assert.equal(
    element.props.className,
    'baps-badge-group--success baps-badge-group--md baps-badge-group--leading baps-badge-group--modern',
  );
  const [dot, label] = element.props.children[0].props.children.props.children;
  assert.equal(dot.props.className, 'baps-badge-group__dot');
  assert.equal(dot.props['aria-hidden'], 'true');
  assert.equal(label, 'Live');
});

test('BapsBadgeGroup modern trailing leads the pill with the dot, as Angular does', () => {
  const element = BapsBadgeGroup({ badge: 'New', message: 'Read', badgePosition: 'trailing', theme: 'modern' });
  const [dot, message, badge] = element.props.children;
  assert.equal(dot.props.className, 'baps-badge-group__dot');
  assert.equal(dot.props['aria-hidden'], 'true');
  assert.equal(message.props.className, 'baps-badge-group__message');
  assert.equal(badge.props.className, 'baps-badge-group__badge');
});
