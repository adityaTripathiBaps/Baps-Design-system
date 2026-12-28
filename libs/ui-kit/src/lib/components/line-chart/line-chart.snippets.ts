/**
 * Framework snippets for the Line Chart docs page.
 *
 * No Custom tab: the chart's geometry (ticks, curve, tooltip position) is
 * computed in script from the data and the measured width, so static markup
 * would only be a picture of one size. Route B for the Custom tab; the
 * stylesheet itself (line-chart.css) is framework-free.
 *
 * Inputs: labels, series [{ name, data }], type line | area, curved,
 * height, showGrid, showXAxis, showYAxis, xAxisTitle, yAxisTitle,
 * showLegend (unset = two or more series), legendPosition top | bottom,
 * valueFormatter, ariaLabel (React: aria-label), brand.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('line-chart', false, '@org/ui-kit-react/styles')}

import { BapsLineChart } from '@org/ui-kit-react';`;

const DATA = `const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const ATTENDANCE = [420, 455, 470, 510, 498, 530, 560, 548, 590, 640, 720, 680];
const VOLUNTEERS = [180, 190, 205, 220, 214, 240, 262, 250, 275, 310, 380, 340];`;

/** Angular markup + one JSX body becomes the three tabs. */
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

const TS = `// component.ts
months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
attendance = { name: 'Attendance', data: [420, 455, 470, 510, 498, 530, 560, 548, 590, 640, 720, 680] };
volunteers = { name: 'Volunteers', data: [180, 190, 205, 220, 214, 240, 262, 250, 275, 310, 380, 340] };`;

export const lineChartSnippets: Record<string, SnippetSet> = {
  Playground: set(
    `<!-- ${TS} -->
<baps-line-chart
  ariaLabel="Sabha attendance and volunteers, 2026"
  [labels]="months"
  [series]="[attendance, volunteers]"
/>`,
    `    <BapsLineChart
      aria-label="Sabha attendance and volunteers, 2026"
      labels={MONTHS}
      series={[{ name: 'Attendance', data: ATTENDANCE }, { name: 'Volunteers', data: VOLUNTEERS }]}
    />`,
  ),
  SingleLine: set(
    `<section>
  <h3>Sunday sabha attendance</h3>
  <baps-line-chart ariaLabel="Sunday sabha attendance, 2026" [labels]="months" [series]="[attendance]" />
</section>`,
    `    <section>
      <h3>Sunday sabha attendance</h3>
      <BapsLineChart aria-label="Sunday sabha attendance, 2026" labels={MONTHS} series={[{ name: 'Attendance', data: ATTENDANCE }]} />
    </section>`,
  ),
  MultiLine: set(
    `<baps-line-chart
  ariaLabel="Attendance, volunteers and new members, 2026"
  [labels]="months"
  [series]="[attendance, volunteers, newMembers]"
/>`,
    `    <BapsLineChart
      aria-label="Attendance and volunteers, 2026"
      labels={MONTHS}
      series={[{ name: 'Attendance', data: ATTENDANCE }, { name: 'Volunteers', data: VOLUNTEERS }]}
    />`,
  ),
  Area: set(
    `<baps-line-chart type="area" ariaLabel="Attendance and volunteers, 2026" [labels]="months" [series]="[attendance, volunteers]" />`,
    `    <BapsLineChart
      type="area"
      aria-label="Attendance and volunteers, 2026"
      labels={MONTHS}
      series={[{ name: 'Attendance', data: ATTENDANCE }, { name: 'Volunteers', data: VOLUNTEERS }]}
    />`,
  ),
  AxisTitles: set(
    `<baps-line-chart
  ariaLabel="Seva hours against target, January to June"
  [labels]="['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']"
  [series]="[{ name: 'Seva hours', data: [320, 410, 380, 460, 520, 610] }, { name: 'Target', data: [400, 400, 450, 450, 500, 500] }]"
  [curved]="false"
  xAxisTitle="Month"
  yAxisTitle="Hours"
  legendPosition="bottom"
  [height]="280"
/>`,
    `    <BapsLineChart
      aria-label="Seva hours against target, January to June"
      labels={MONTHS.slice(0, 6)}
      series={[
        { name: 'Seva hours', data: [320, 410, 380, 460, 520, 610] },
        { name: 'Target', data: [400, 400, 450, 450, 500, 500] },
      ]}
      curved={false}
      xAxisTitle="Month"
      yAxisTitle="Hours"
      legendPosition="bottom"
      height={280}
    />`,
  ),
};
