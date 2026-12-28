/*
 * Route B: no Custom tab.
 *
 * This component's stylesheet is a DELTA over the rules PrimeNG generates at
 * runtime from the preset — it restyles PrimeNG's own class names rather than
 * defining the whole look. Raw markup would pick up the delta and none of the
 * base, so it would render wrong while looking plausible. That is worse than
 * having no Custom tab, so there is none.
 *
 * The React component emits the same class names, so a consuming app that
 * loads the kit's CSS gets both layers.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('slider', false, '@org/ui-kit-react/styles')}

import { BapsSlider } from '@org/ui-kit-react';`;

const next = (source: string) =>
  `'use client';\n\n${source.replace(
    'export function Example()',
    'export default function Example()',
  )}`;

const example = (props: string) => `${SETUP}

export function Example() {
  return <BapsSlider ariaLabel="Value" ${props} />;
}`;

const HOURS = `${SETUP}
import { useState } from 'react';

export function Example() {
  const [hours, setHours] = useState(6);
  return (
    <div style={{ maxWidth: '20rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span id="hours-label">Hours per week</span>
        <span>{hours} hours</span>
      </div>
      <BapsSlider ariaLabelledBy="hours-label" min={1} max={20} value={hours} onValueChange={setHours} />
    </div>
  );
}`;

const LABELS = `${SETUP}

const toPercent = (v: number) => v + '%';

export function Example() {
  return (
    <div style={{ maxWidth: '20rem', display: 'grid', gap: '1.5rem' }}>
      <BapsSlider ariaLabel="Share of seva slots" range labelLayout="bottom" defaultValue={[25, 50]} valueFormatter={toPercent} />
      <BapsSlider ariaLabel="Share of seva slots" labelLayout="bottom-floating" defaultValue={40} valueFormatter={toPercent} />
    </div>
  );
}`;

export const sliderSnippets: Record<string, SnippetSet> = {
  Example: {
    react: HOURS,
    next: next(HOURS),
    primeng: `<span id="hours-label">Hours per week</span>
<span>{{ hours }} hours</span>
<baps-slider ariaLabelledBy="hours-label" [min]="1" [max]="20" [(ngModel)]="hours" />`,
  },
  Default: {
    react: example('defaultValue={40}'),
    next: next(example('defaultValue={40}')),
    primeng: `<baps-slider ariaLabel="Value" [(ngModel)]="value" />`,
  },
  Range: {
    react: example(
      'range ariaLabels={["Minimum value", "Maximum value"]} defaultValue={[20, 80]}',
    ),
    next: next(
      example(
        'range ariaLabels={["Minimum value", "Maximum value"]} defaultValue={[20, 80]}',
      ),
    ),
    primeng: `<baps-slider ariaLabel="Value range" [range]="true" [(ngModel)]="range" />`,
  },
  ValueTooltip: {
    react: example('defaultValue={40} showValueTooltip brand="sampark"'),
    next: next(example('defaultValue={40} showValueTooltip brand="sampark"')),
    primeng: `<baps-slider ariaLabel="Value" [showValueTooltip]="true" brand="sampark" [(ngModel)]="value" />`,
  },
  ValueLabels: {
    react: LABELS,
    next: next(LABELS),
    primeng: `<!-- in the component: toPercent = (v: number) => v + '%'; -->
<baps-slider ariaLabel="Share of seva slots" [range]="true" labelLayout="bottom"
  [valueFormatter]="toPercent" [(ngModel)]="range" />
<baps-slider ariaLabel="Share of seva slots" labelLayout="bottom-floating"
  [valueFormatter]="toPercent" [(ngModel)]="value" />`,
  },
  LargeSize: {
    react: example(
      'size="lg" range labelLayout="bottom" defaultValue={[25, 50]} valueFormatter={(v) => v + \'%\'}',
    ),
    next: next(
      example(
        'size="lg" range labelLayout="bottom" defaultValue={[25, 50]} valueFormatter={(v) => v + \'%\'}',
      ),
    ),
    primeng: `<baps-slider ariaLabel="Mandal age range" size="lg" [range]="true" labelLayout="bottom"
  [valueFormatter]="toPercent" [(ngModel)]="range" />`,
  },
  Disabled: {
    react: example('defaultValue={40} disabled'),
    next: next(example('defaultValue={40} disabled')),
    primeng: `<baps-slider ariaLabel="Value" [disabled]="true" [(ngModel)]="value" />`,
  },
};
