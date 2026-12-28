import assert from 'node:assert/strict';
import test from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsProgressCircle, progressCircleGeometry } from '../dist/index.js';

test('BapsProgressCircle maps props to the canonical host contract', () => {
  const ref = { current: null };
  const element = BapsProgressCircle({
    value: 140,
    size: 'lg',
    shape: 'half',
    label: 'Registrations',
    brand: 'sampark',
    className: 'consumer',
    ref,
  });

  assert.equal(element.type, 'baps-progress-circle');
  assert.equal(element.props.ref, ref);
  assert.equal(element.props.role, 'progressbar');
  assert.equal(element.props['aria-valuemin'], 0);
  assert.equal(element.props['aria-valuemax'], 100);
  assert.equal(element.props['aria-valuenow'], 100);
  assert.equal(element.props['aria-label'], 'Registrations');
  assert.equal(
    element.props.className,
    'baps-progress-circle--lg baps-progress-circle--half baps-sampark consumer',
  );
});

test('BapsProgressCircle renders the same SVG as Angular', () => {
  const html = renderToStaticMarkup(
    BapsProgressCircle({ value: 40, label: 'Seva hours', 'aria-label': 'Seva hours logged' }),
  );
  assert.match(html, /aria-label="Seva hours logged"/);
  assert.match(html, /viewBox="0 0 240 240"/);
  assert.match(html, /stroke-dasharray="40 100"/);
  assert.match(html, /stroke-width="24"/);
  assert.match(html, /class="baps-progress-circle__value">40%</);
  assert.match(html, /baps-progress-circle__content" aria-hidden="true"><span class="baps-progress-circle__caption"/);
});

test('BapsProgressCircle draws no fill at 0 and moves the xxs caption under the ring', () => {
  const html = renderToStaticMarkup(
    BapsProgressCircle({ value: 0, size: 'xxs', label: 'Seva' }),
  );
  assert.doesNotMatch(html, /baps-progress-circle__fill/);
  assert.match(html, /<\/span><\/span><span class="baps-progress-circle__caption" aria-hidden="true">Seva<\/span><\/baps-progress-circle>$/);
});

test('progressCircleGeometry matches the Untitled half ring', () => {
  assert.deepEqual(progressCircleGeometry('md', 'half'), {
    viewBox: '0 0 240 132',
    path: 'M 12 120 A 108 108 0 0 1 228 120',
    stroke: 24,
  });
});
