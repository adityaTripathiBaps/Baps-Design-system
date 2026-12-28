import assert from 'node:assert/strict';
import test from 'node:test';
import { BapsRadio } from '../dist/index.js';

test('BapsRadio renders a native grouped input with label and ref', () => {
  const ref = { current: null };
  const onChange = () => undefined;
  const element = BapsRadio({
    id: 'scope-all',
    name: 'scope',
    value: 'all',
    label: 'All members',
    checked: true,
    radioSize: 'large',
    brand: 'sampark',
    onChange,
    ref,
  });
  const wrapper = element.props.children;
  const control = wrapper.props.children[0];
  const input = control.props.children[0];
  const label = wrapper.props.children[1];

  assert.equal(input.type, 'input');
  assert.equal(input.props.type, 'radio');
  assert.equal(input.props.name, 'scope');
  assert.equal(input.props.value, 'all');
  assert.equal(input.props.onChange, onChange);
  assert.equal(input.props.ref, ref);
  assert.equal(label.props.htmlFor, 'scope-all');
  assert.match(element.props.className, /\bbaps-radio-lg\b/);
  assert.match(element.props.className, /\bbaps-sampark\b/);
  assert.match(control.props.className, /\bp-radiobutton-checked\b/);
});

test('BapsRadio renders a hint as aria-describedby, keeping a caller describedby', () => {
  const element = BapsRadio({
    id: 'shift-am',
    name: 'shift',
    label: 'Morning seva',
    hint: 'Gate 2, 7 to 11 AM.',
    'aria-describedby': 'policy',
  });
  const wrapper = element.props.children;
  const input = wrapper.props.children[0].props.children[0];
  const hint = wrapper.props.children[2];
  assert.match(wrapper.props.className, /\bbaps-radio-has-hint\b/);
  assert.equal(hint.props.id, 'shift-am-hint');
  assert.equal(hint.props.className, 'baps-radio-hint');
  assert.equal(input.props['aria-describedby'], 'policy shift-am-hint');

  const bare = BapsRadio({ 'aria-label': 'Evening' });
  const bareInput = bare.props.children.props.children[0].props.children[0];
  assert.equal(bareInput.props['aria-describedby'], undefined);
  assert.equal(bare.props.children.props.children[2], undefined);
});
