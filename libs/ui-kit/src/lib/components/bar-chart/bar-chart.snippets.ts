/**
 * Framework snippets for the Bar Chart docs page.
 *
 * No Custom tab (Route B): bar geometry is computed in script from the data
 * and the measured width. bar-chart.css itself is framework-free.
 *
 * Inputs: labels, series [{ name, data }], orientation vertical | horizontal,
 * stacked, height, showGrid, showValueAxis, showCategoryAxis,
 * valueAxisTitle, categoryAxisTitle, showLegend, legendPosition,
 * valueFormatter, ariaLabel (React: aria-label), brand.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('bar-chart', false, '@org/ui-kit-react/styles')}

import { BapsBarChart } from '@org/ui-kit-react';`;

const DATA = `const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const KITCHEN = { name: 'Kitchen', data: [320, 410, 380, 460, 520, 610] };
const PARKING = { name: 'Parking', data: [120, 160, 150, 190, 210, 260] };
const SECURITY = { name: 'Security', data: [80, 90, 110, 100, 140, 170] };`;

const set = (primeng: string, jsx: string) => ({
  primeng,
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

const TS = `months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
kitchen = { name: 'Kitchen', data: [320, 410, 380, 460, 520, 610] };
parking = { name: 'Parking', data: [120, 160, 150, 190, 210, 260] };
security = { name: 'Security', data: [80, 90, 110, 100, 140, 170] };`;

export const barChartSnippets: Record<string, SnippetSet> = {
  Playground: set(
    `<!-- component.ts:
${TS}
-->
<baps-bar-chart ariaLabel="Seva hours by team, January to June" [labels]="months" [series]="[kitchen, parking]" />`,
    `    <BapsBarChart aria-label="Seva hours by team, January to June" labels={MONTHS} series={[KITCHEN, PARKING]} />`,
  ),
  Vertical: set(
    `<baps-bar-chart ariaLabel="Seva hours by team, January to June" [labels]="months" [series]="[kitchen, parking]" valueAxisTitle="Hours" />`,
    `    <BapsBarChart aria-label="Seva hours by team, January to June" labels={MONTHS} series={[KITCHEN, PARKING]} valueAxisTitle="Hours" />`,
  ),
  Stacked: set(
    `<baps-bar-chart [stacked]="true" ariaLabel="Total seva hours by team, January to June" [labels]="months" [series]="[kitchen, parking, security]" />`,
    `    <BapsBarChart stacked aria-label="Total seva hours by team, January to June" labels={MONTHS} series={[KITCHEN, PARKING, SECURITY]} />`,
  ),
  Horizontal: set(
    `<baps-bar-chart
  orientation="horizontal"
  ariaLabel="Diwali volunteers by seva"
  [labels]="['Annakut kitchen', 'Parking and traffic', 'Sabha hall seating', 'Shoe stand', 'First aid']"
  [series]="[{ name: 'Volunteers', data: [86, 64, 52, 28, 12] }]"
  [height]="260"
/>`,
    `    <BapsBarChart
      orientation="horizontal"
      aria-label="Diwali volunteers by seva"
      labels={['Annakut kitchen', 'Parking and traffic', 'Sabha hall seating', 'Shoe stand', 'First aid']}
      series={[{ name: 'Volunteers', data: [86, 64, 52, 28, 12] }]}
      height={260}
    />`,
  ),
};
