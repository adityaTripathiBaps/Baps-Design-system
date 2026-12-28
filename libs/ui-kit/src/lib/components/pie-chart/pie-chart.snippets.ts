/**
 * Framework snippets for the Pie Chart docs page.
 *
 * No Custom tab (Route B): slice paths are computed in script from the data.
 * pie-chart.css itself is framework-free.
 *
 * Inputs: data [{ label, value }], size xxs | xs | sm | md | lg, donut,
 * legend right | bottom | none, showShare, centerLabel, centerValue,
 * valueFormatter, ariaLabel (React: aria-label), brand.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('pie-chart', false, '@org/ui-kit-react/styles')}

import { BapsPieChart } from '@org/ui-kit-react';`;

const DATA = `const SEVA = [
  { label: 'Kitchen', value: 42 },
  { label: 'Parking', value: 24 },
  { label: 'Seating', value: 18 },
  { label: 'Security', value: 10 },
  { label: 'First aid', value: 6 },
];`;

const set = (primeng: string, jsx: string) => ({
  primeng: `<!-- component.ts:
seva = [
  { label: 'Kitchen', value: 42 },
  { label: 'Parking', value: 24 },
  { label: 'Seating', value: 18 },
  { label: 'Security', value: 10 },
  { label: 'First aid', value: 6 },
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
  next: `'use client'; // the chart tracks hover and focus

${SETUP}

${DATA}

export default function Example() {
  return (
${jsx}
  );
}`,
});

export const pieChartSnippets: Record<string, SnippetSet> = {
  Playground: set(
    `<baps-pie-chart ariaLabel="Diwali volunteers by seva" [data]="seva" centerLabel="Volunteers" centerValue="100" />`,
    `    <BapsPieChart aria-label="Diwali volunteers by seva" data={SEVA} centerLabel="Volunteers" centerValue="100" />`,
  ),
  Donut: set(
    `<baps-pie-chart ariaLabel="Diwali volunteers by seva" [data]="seva" size="md" centerLabel="Volunteers" centerValue="100" />`,
    `    <BapsPieChart aria-label="Diwali volunteers by seva" data={SEVA} size="md" centerLabel="Volunteers" centerValue="100" />`,
  ),
  Pie: set(
    `<baps-pie-chart ariaLabel="Annakut seva by team" [data]="seva.slice(0, 3)" [donut]="false" legend="bottom" />`,
    `    <BapsPieChart aria-label="Annakut seva by team" data={SEVA.slice(0, 3)} donut={false} legend="bottom" />`,
  ),
  Sizes: set(
    `<baps-pie-chart ariaLabel="Seva split" [data]="seva" size="xxs" legend="none" />
<baps-pie-chart ariaLabel="Seva split" [data]="seva" size="xs" legend="none" centerValue="84" />
<baps-pie-chart ariaLabel="Seva split" [data]="seva" size="sm" legend="none" centerValue="84" />
<baps-pie-chart ariaLabel="Seva split" [data]="seva" size="md" legend="none" centerValue="84" />
<baps-pie-chart ariaLabel="Seva split" [data]="seva" size="lg" legend="none" centerValue="84" />`,
    `    <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
      {['xxs', 'xs', 'sm', 'md', 'lg'].map((size) => (
        <BapsPieChart key={size} aria-label="Seva split" data={SEVA} size={size} legend="none" centerValue="100" />
      ))}
    </div>`,
  ),
};
