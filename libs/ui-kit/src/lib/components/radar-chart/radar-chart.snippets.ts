/**
 * Framework snippets for the Radar Chart docs page.
 *
 * No Custom tab (Route B): the web and polygons are computed in script from
 * the data and the measured width. radar-chart.css itself is framework-free.
 *
 * Inputs: labels, series [{ name, data }], max, levels, height, showLegend,
 * valueFormatter, ariaLabel (React: aria-label), brand.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('radar-chart', false, '@org/ui-kit-react/styles')}

import { BapsRadarChart } from '@org/ui-kit-react';`;

const DATA = `const AREAS = ['Kitchen', 'Parking', 'Seating', 'Sound', 'Security', 'First aid'];
const THIS_WEEK = { name: 'This week', data: [8, 6, 9, 7, 5, 8] };
const LAST_WEEK = { name: 'Last week', data: [6, 6, 7, 5, 4, 6] };`;

const set = (primeng: string, jsx: string) => ({
  primeng: `<!-- component.ts:
areas = ['Kitchen', 'Parking', 'Seating', 'Sound', 'Security', 'First aid'];
thisWeek = { name: 'This week', data: [8, 6, 9, 7, 5, 8] };
lastWeek = { name: 'Last week', data: [6, 6, 7, 5, 4, 6] };
-->
${primeng}`,
  react: `${SETUP}

${DATA}

export function Example() {
  return (
${jsx}
  );
}`,
  next: `'use client'; // the chart tracks hover, focus and its own width

${SETUP}

${DATA}

export default function Example() {
  return (
${jsx}
  );
}`,
});

export const radarChartSnippets: Record<string, SnippetSet> = {
  Playground: set(
    `<baps-radar-chart ariaLabel="Mandir readiness by area, out of 10" [labels]="areas" [series]="[thisWeek, lastWeek]" [max]="10" [levels]="5" />`,
    `    <BapsRadarChart aria-label="Mandir readiness by area, out of 10" labels={AREAS} series={[THIS_WEEK, LAST_WEEK]} max={10} levels={5} />`,
  ),
  Single: set(
    `<baps-radar-chart ariaLabel="Mandir readiness by area, out of 10" [labels]="areas" [series]="[thisWeek]" [max]="10" [levels]="5" />`,
    `    <BapsRadarChart aria-label="Mandir readiness by area, out of 10" labels={AREAS} series={[THIS_WEEK]} max={10} levels={5} />`,
  ),
  Compare: set(
    `<baps-radar-chart ariaLabel="Mandir readiness, this week against last" [labels]="areas" [series]="[thisWeek, lastWeek]" [max]="10" [levels]="5" />`,
    `    <BapsRadarChart aria-label="Mandir readiness, this week against last" labels={AREAS} series={[THIS_WEEK, LAST_WEEK]} max={10} levels={5} />`,
  ),
};
