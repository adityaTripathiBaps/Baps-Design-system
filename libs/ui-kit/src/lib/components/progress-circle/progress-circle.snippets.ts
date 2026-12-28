/**
 * Framework snippets for the Progress Circle docs page.
 *
 * ## Inputs become classes
 *
 *   size="md"        -> baps-progress-circle--md      xxs | xs | sm | md | lg
 *   shape="circle"   -> baps-progress-circle--circle  circle | half
 *   brand="sampark"  -> baps-sampark (or a page-wide .baps-ds-sampark)
 *
 * `_progress-circle.scss` has no `.p-*` selector — nothing from PrimeNG is
 * wrapped — so the Custom markup below is the markup the component renders.
 * The SVG path and stroke width are the component's own geometry
 * (`progressCircleGeometry`), written out for one size.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';
import { progressCircleGeometry } from './progress-circle.geometry';

export type { SnippetSet };

const SETUP = `${setupFor('progress-circle', false, '@org/ui-kit-react/styles')}

import { BapsProgressCircle } from '@org/ui-kit-react';`;

/** Raw markup for one circle, as the component renders it. */
const raw = (
  size: 'xs' | 'md',
  shape: 'circle' | 'half',
  value: number,
  label: string,
): string => {
  const g = progressCircleGeometry(size, shape);
  const attrs = 'd="' + g.path + '" stroke-width="' + g.stroke + '" pathLength="100"';
  return (
    '<baps-progress-circle class="baps-progress-circle--' + size + ' baps-progress-circle--' + shape + '"\n' +
    '  role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + value + '" aria-label="' + label + '">\n' +
    '  <span class="baps-progress-circle__ring">\n' +
    '    <svg viewBox="' + g.viewBox + '" aria-hidden="true" focusable="false">\n' +
    '      <path class="baps-progress-circle__track" ' + attrs + ' />\n' +
    '      <path class="baps-progress-circle__fill" ' + attrs + ' stroke-dasharray="' + value + ' 100" />\n' +
    '    </svg>\n' +
    '    <span class="baps-progress-circle__content" aria-hidden="true">\n' +
    '      <span class="baps-progress-circle__caption">' + label + '</span>\n' +
    '      <span class="baps-progress-circle__value">' + value + '%</span>\n' +
    '    </span>\n' +
    '  </span>\n' +
    '</baps-progress-circle>'
  );
};

const react = (body: string) => `${SETUP}

export function Example() {
  return (
${body}
  );
}`;

const next = (body: string) => `${SETUP}

/* No 'use client': a progress circle is markup. */
export default function Example() {
  return (
${body}
  );
}`;

const both = (body: string) => ({ react: react(body), next: next(body) });

export const progressCircleSnippets: Record<string, SnippetSet> = {
  Example: {
    primeng: `<div style="display:flex; align-items:center; gap:1.5rem">
  <baps-progress-circle [value]="72" size="xs" label="Registrations" />
  <div style="display:flex; flex-direction:column; gap:0.25rem">
    <strong>Diwali registrations</strong>
    <span>216 of 300 families have registered for the annakut.</span>
  </div>
</div>`,
    ...both(`    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
      <BapsProgressCircle value={72} size="xs" label="Registrations" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
        <strong>Diwali registrations</strong>
        <span>216 of 300 families have registered for the annakut.</span>
      </div>
    </div>`),
  },

  Playground: {
    primeng: `<baps-progress-circle [value]="40" size="md" shape="circle" label="Registrations" />`,
    custom: raw('md', 'circle', 40, 'Registrations'),
    ...both(`    <BapsProgressCircle value={40} size="md" shape="circle" label="Registrations" />`),
  },

  Sizes: {
    primeng: `<div style="display:flex; align-items:center; gap:2rem; flex-wrap:wrap">
  <baps-progress-circle [value]="40" size="xxs" label="Seva" />
  <baps-progress-circle [value]="40" size="xs" label="Seva hours" />
  <baps-progress-circle [value]="40" size="sm" label="Seva hours" />
  <baps-progress-circle [value]="40" size="md" label="Seva hours" />
  <baps-progress-circle [value]="40" size="lg" label="Seva hours" />
</div>`,
    custom: raw('xs', 'circle', 40, 'Seva hours'),
    ...both(`    <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
      <BapsProgressCircle value={40} size="xxs" label="Seva" />
      <BapsProgressCircle value={40} size="xs" label="Seva hours" />
      <BapsProgressCircle value={40} size="sm" label="Seva hours" />
      <BapsProgressCircle value={40} size="md" label="Seva hours" />
      <BapsProgressCircle value={40} size="lg" label="Seva hours" />
    </div>`),
  },

  HalfCircle: {
    primeng: `<div style="display:flex; align-items:flex-end; gap:2rem; flex-wrap:wrap">
  <baps-progress-circle [value]="40" shape="half" size="xxs" label="Seva" />
  <baps-progress-circle [value]="40" shape="half" size="xs" label="Volunteers" />
  <baps-progress-circle [value]="40" shape="half" size="sm" label="Volunteers" />
  <baps-progress-circle [value]="40" shape="half" size="md" label="Volunteers" />
  <baps-progress-circle [value]="40" shape="half" size="lg" label="Volunteers" />
</div>`,
    custom: raw('md', 'half', 40, 'Volunteers'),
    ...both(`    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2rem', flexWrap: 'wrap' }}>
      <BapsProgressCircle value={40} shape="half" size="xxs" label="Seva" />
      <BapsProgressCircle value={40} shape="half" size="xs" label="Volunteers" />
      <BapsProgressCircle value={40} shape="half" size="sm" label="Volunteers" />
      <BapsProgressCircle value={40} shape="half" size="md" label="Volunteers" />
      <BapsProgressCircle value={40} shape="half" size="lg" label="Volunteers" />
    </div>`),
  },

  WithoutLabel: {
    primeng: `<baps-progress-circle [value]="64" size="xs" ariaLabel="Mandal attendance" />
<baps-progress-circle [value]="64" size="xs" shape="half" ariaLabel="Mandal attendance" />`,
    ...both(`    <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
      <BapsProgressCircle value={64} size="xs" aria-label="Mandal attendance" />
      <BapsProgressCircle value={64} size="xs" shape="half" aria-label="Mandal attendance" />
    </div>`),
  },
};
