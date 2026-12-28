/**
 * Framework snippets for the Activity Gauge docs page.
 *
 * No Custom tab (Route B): ring lengths are computed in script from the data.
 * activity-gauge.css itself is framework-free.
 *
 * Inputs: data [{ label, value }], max, size (xs | sm | md | lg), label, value,
 * legend (bottom | right | none), valueFormatter, ariaLabel (React:
 * aria-label), brand.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('activity-gauge', false, '@org/ui-kit-react/styles')}

import { BapsActivityGauge } from '@org/ui-kit-react';`;

const DATA = `const SEVA = [
  { label: 'Kitchen seva', value: 82 },
  { label: 'Parking seva', value: 64 },
  { label: 'Cleaning seva', value: 45 },
];`;

const set = (primeng: string, jsx: string) => ({
  primeng: `<!-- component.ts:
seva = [
  { label: 'Kitchen seva', value: 82 },
  { label: 'Parking seva', value: 64 },
  { label: 'Cleaning seva', value: 45 },
];
-->
${primeng}`,
  react: `${SETUP}

${DATA}

export function Example() {
  return (
${jsx}
  );
}`,
  next: `${SETUP}

${DATA}

export default function Example() {
  return (
${jsx}
  );
}`,
});

export const activityGaugeSnippets: Record<string, SnippetSet> = {
  Playground: set(
    `<baps-activity-gauge ariaLabel="Seva shifts filled this week" [data]="seva" label="Shifts filled" value="64%" />`,
    `    <BapsActivityGauge aria-label="Seva shifts filled this week" data={SEVA} label="Shifts filled" value="64%" />`,
  ),
  LegendRight: set(
    `<baps-activity-gauge ariaLabel="Seva shifts filled this week" [data]="seva" legend="right" label="Shifts filled" value="64%" />`,
    `    <BapsActivityGauge aria-label="Seva shifts filled this week" data={SEVA} legend="right" label="Shifts filled" value="64%" />`,
  ),
  Sizes: set(
    `<baps-activity-gauge ariaLabel="Seva shifts filled" [data]="seva" size="xs" legend="none" label="Filled" value="64%" />
<baps-activity-gauge ariaLabel="Seva shifts filled" [data]="seva" size="sm" legend="none" label="Filled" value="64%" />
<baps-activity-gauge ariaLabel="Seva shifts filled" [data]="seva" size="md" legend="none" label="Filled" value="64%" />
<baps-activity-gauge ariaLabel="Seva shifts filled" [data]="seva" size="lg" legend="none" label="Filled" value="64%" />`,
    `    <>
      <BapsActivityGauge aria-label="Seva shifts filled" data={SEVA} size="xs" legend="none" label="Filled" value="64%" />
      <BapsActivityGauge aria-label="Seva shifts filled" data={SEVA} size="sm" legend="none" label="Filled" value="64%" />
      <BapsActivityGauge aria-label="Seva shifts filled" data={SEVA} size="md" legend="none" label="Filled" value="64%" />
      <BapsActivityGauge aria-label="Seva shifts filled" data={SEVA} size="lg" legend="none" label="Filled" value="64%" />
    </>`,
  ),
  OutOfTotal: set(
    `<baps-activity-gauge ariaLabel="Shibir attendance, out of 500 seats" [data]="[{ label: 'Registered', value: 420 }, { label: 'Checked in', value: 312 }]" [max]="500" label="Checked in" value="312" />`,
    `    <BapsActivityGauge aria-label="Shibir attendance, out of 500 seats" data={[{ label: 'Registered', value: 420 }, { label: 'Checked in', value: 312 }]} max={500} label="Checked in" value="312" />`,
  ),
};
