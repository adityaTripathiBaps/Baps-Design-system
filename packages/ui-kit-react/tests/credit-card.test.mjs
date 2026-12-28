import assert from 'node:assert/strict';
import test from 'node:test';
import { BapsCreditCard } from '../dist/index.js';

test('BapsCreditCard defaults to brand-dark 316x190, one labelled image', () => {
  const element = BapsCreditCard({
    company: 'BAPS Charities',
    cardNumber: '•••• 2100',
    cardHolder: 'Nilesh Patel',
    cardExpiration: '08/29',
  });
  assert.equal(element.type, 'baps-credit-card');
  assert.equal(element.props.className, 'baps-credit-card--brand-dark');
  assert.equal(element.props.role, 'img');
  assert.equal(element.props['aria-label'], 'BAPS Charities card, •••• 2100, Nilesh Patel, expires 08/29');
  assert.deepEqual(element.props.style, { width: '316px', height: '190px' });
  const face = element.props.children;
  assert.equal(face.props.style, undefined);
});

test('BapsCreditCard width scales the face; strip types draw the stripe', () => {
  const element = BapsCreditCard({ type: 'gray-strip', width: 240, brand: 'sampark', className: 'consumer' });
  assert.equal(element.props.className, 'baps-credit-card--gray-strip baps-sampark consumer');
  assert.equal(element.props.style.width, '240px');
  assert.equal(element.props.style.height, `${(240 * 190) / 316}px`);
  assert.equal(element.props.children.props.style.transform, `scale(${240 / 316})`);
  const [diffuser, stripe] = element.props.children.props.children;
  assert.equal(diffuser, false);
  assert.equal(stripe.props.className, 'baps-credit-card__stripe');
  assert.equal(element.props['aria-label'], 'Payment card');
});
