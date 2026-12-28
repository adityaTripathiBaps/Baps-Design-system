import assert from 'node:assert/strict';
import test from 'node:test';
import { BapsCheckboxCard, BapsFeaturedIcon } from '../dist/index.js';

const parts = (element) => {
  const body = element.props.children;
  const [input, control, icon, media, text] = body.props.children;
  return { body, input, control, icon, media, text };
};

test('BapsCheckboxCard maps props to the canonical host contract', () => {
  const ref = { current: null };
  const element = BapsCheckboxCard({
    id: 'shift-pm',
    type: 'radio',
    name: 'shift',
    value: 'pm',
    label: 'Evening',
    labelMeta: '4 to 8 PM',
    hint: 'Fireworks area',
    icon: 'clock',
    indicator: 'trailing',
    size: 'md',
    brand: 'sampark',
    rootClassName: 'consumer',
    'aria-describedby': 'policy',
    defaultChecked: true,
    ref,
  });

  assert.equal(element.type, 'baps-checkbox-card');
  for (const cls of [
    'baps-checkbox-card--radio',
    'baps-checkbox-card--trailing',
    'baps-checkbox-card--md',
    'baps-sampark',
    'consumer',
  ]) {
    assert.match(element.props.className, new RegExp(`\\b${cls}\\b`));
  }
  const { body, input, control, icon, text } = parts(element);
  assert.equal(body.type, 'label');
  assert.equal(body.props.htmlFor, 'shift-pm');
  assert.equal(input.props.type, 'radio');
  assert.equal(input.props.name, 'shift');
  assert.equal(input.props.defaultChecked, true);
  assert.equal(input.props.ref, ref);
  assert.equal(input.props['aria-labelledby'], 'shift-pm-label');
  assert.equal(input.props['aria-describedby'], 'policy shift-pm-hint');
  assert.equal(control.props['aria-hidden'], 'true');
  assert.equal(icon.type, BapsFeaturedIcon);
  const [label, hint] = text.props.children;
  assert.equal(label.props.id, 'shift-pm-label');
  assert.equal(hint.props.id, 'shift-pm-hint');
});

test('BapsCheckboxCard defaults to a leading sm checkbox without hint or media', () => {
  const element = BapsCheckboxCard({ id: 'parking', label: 'Parking' });

  assert.equal(
    element.props.className,
    'baps-checkbox-card--checkbox baps-checkbox-card--leading baps-checkbox-card--sm',
  );
  const { input, icon, media, text } = parts(element);
  assert.equal(input.props.type, 'checkbox');
  assert.equal(input.props['aria-describedby'], undefined);
  assert.ok(!icon);
  assert.ok(!media);
  assert.ok(!text.props.children[1]);
});

test('BapsCheckboxCard control="checkbox" adds --box and keeps the radio input', () => {
  const element = BapsCheckboxCard({ id: 'day-sat', type: 'radio', control: 'checkbox', name: 'day', label: 'Saturday' });
  assert.match(element.props.className, /\bbaps-checkbox-card--box\b/);
  assert.match(element.props.className, /\bbaps-checkbox-card--radio\b/);
  assert.equal(parts(element).input.props.type, 'radio');
  assert.doesNotMatch(BapsCheckboxCard({ id: 'x', type: 'radio', label: 'X' }).props.className, /--box/);
});
