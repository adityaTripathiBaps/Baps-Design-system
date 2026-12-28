import assert from 'node:assert/strict';
import test from 'node:test';
import { BapsTag } from '../dist/index.js';

test('BapsTag maps severity, size and brand to the shared standalone classes', () => {
  const ref = { current: null };
  const element = BapsTag({
    value: 'Registered',
    severity: 'contrast',
    size: 'l',
    brand: 'sampark',
    icon: 'check',
    ref,
  });

  assert.equal(element.type, 'span');
  assert.equal(element.props.ref, ref);
  assert.match(element.props.className, /\bbaps-tag--primary\b/);
  assert.match(element.props.className, /\bbaps-tag--l\b/);
  assert.match(element.props.className, /\bbaps-sampark\b/);
  const label = element.props.children.find((child) => child?.props?.className === 'baps-tag__label');
  assert.equal(label.props.children, 'Registered');
});

test('BapsTag trailing action is a labelled native button with disabled behavior', () => {
  const onAction = () => undefined;
  const element = BapsTag({
    value: 'Filter',
    action: true,
    actionLabel: 'Remove filter',
    onAction,
    disabled: true,
  });
  const action = element.props.children.find((child) => child?.type === 'button');

  assert.equal(action.type, 'button');
  assert.equal(action.props.type, 'button');
  assert.equal(action.props['aria-label'], 'Remove filter');
  assert.equal(action.props.onClick, onAction);
  assert.equal(action.props.disabled, true);
  assert.equal(element.props['aria-disabled'], true);
});

test('BapsTag flag and iconRight are decorative and sit either side of the label', () => {
  const element = BapsTag({ value: 'India', flag: '/assets/flags/in.svg', iconRight: 'arrow-right' });
  const kids = element.props.children.filter(Boolean);
  const [flag, label, iconRight] = kids;
  assert.equal(flag.type, 'img');
  assert.equal(flag.props.className, 'baps-tag-flag');
  assert.equal(flag.props.src, '/assets/flags/in.svg');
  assert.equal(flag.props.alt, '');
  assert.equal(label.props.className, 'baps-tag__label');
  assert.equal(iconRight.props.className, 'baps-tag-icon-right');
  assert.equal(iconRight.props['aria-hidden'], true);
  assert.equal(iconRight.props.children.props.size, 'inherit');
});

test('BapsTag count renders after the label', async () => {
  const { BapsTag } = await import('../dist/index.js');
  const { renderToStaticMarkup } = await import('react-dom/server');
  const { createElement } = await import('react');
  const html = renderToStaticMarkup(createElement(BapsTag, { value: 'Kitchen', count: 12 }));
  assert.match(html, /<span class="baps-tag__label">Kitchen<\/span><span class="baps-tag-count">12<\/span>/);
});

test('BapsTagGroup multiple: checkboxes, group role, selection and remove', async () => {
  await import('./dom.mjs');
  const { act, createElement } = await import('react');
  const { createRoot } = await import('react-dom/client');
  const { mount, cleanup } = await import('./dom.mjs');
  const { BapsTag } = await import('../dist/index.js');
  const { BapsTagGroup, getNextTagSelection } = await import('../dist/lib/tag/tag-group.js');
  const host = mount();
  const root = createRoot(host);
  const seen = [];
  const removed = [];
  await act(async () =>
    root.render(
      createElement(
        BapsTagGroup,
        { label: 'Seva areas', selectionMode: 'multiple', defaultSelectedKeys: ['kitchen'], onSelectionChange: (k) => seen.push(k), onRemove: (k) => removed.push(k) },
        createElement(BapsTag, { key: 'kitchen', value: 'Kitchen', count: 12 }),
        createElement(BapsTag, { key: 'parking', value: 'Parking' }),
      ),
    ),
  );
  const list = host.querySelector('.baps-tag-group__list');
  assert.equal(list.getAttribute('role'), 'group');
  assert.equal(list.getAttribute('aria-labelledby'), host.querySelector('.baps-tag-group__label').id);
  const boxes = host.querySelectorAll('input[type="checkbox"]');
  assert.equal(boxes.length, 2);
  assert.equal(boxes[0].checked, true);
  assert.equal(boxes[0].getAttribute('aria-label'), 'Kitchen, 12');
  await act(async () => boxes[1].click());
  assert.deepEqual(seen.at(-1), ['kitchen', 'parking']);
  await act(async () => host.querySelector('button[aria-label="Remove Parking"]').click());
  assert.deepEqual(removed, ['parking']);
  assert.deepEqual(getNextTagSelection('single', ['a'], 'b', true), ['b']);
  await act(async () => root.unmount());
  cleanup(host);
});
