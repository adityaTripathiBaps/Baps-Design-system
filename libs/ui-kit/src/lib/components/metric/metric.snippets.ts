/**
 * Framework snippets for the Metric docs page.
 *
 * No Custom tab (Route B): the sparkline path is computed in script from
 * chartData. metric.css itself is framework-free.
 *
 * Inputs: label, value, change, trend (up | down | neutral), changeLabel,
 * layout (simple | icon-01..04 | chart-01..04), icon, chartData, menu,
 * menuLabel, actionLabel, brand. Outputs: menuClick, actionClick. React shows
 * the menu when onMenuClick is given, and takes onActionClick.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('metric', false, '@org/ui-kit-react/styles')}

import { BapsMetric } from '@org/ui-kit-react';`;

const DATA = `const VOLUNTEERS = [2010, 2080, 2150, 2210, 2330, 2420];
const ATTENDANCE = [1320, 1310, 1350, 1290, 1300, 1284];`;

const set = (primeng: string, jsx: string, client = false) => ({
  primeng: `<!-- component.ts:
volunteers = [2010, 2080, 2150, 2210, 2330, 2420];
attendance = [1320, 1310, 1350, 1290, 1300, 1284];
-->
${primeng}`,
  react: `${SETUP}

${DATA}

export function Example() {
  return (
${jsx}
  );
}`,
  next: `${client ? "'use client'; // passes a click handler\n\n" : ''}${SETUP}

${DATA}

export default function Example() {
  return (
${jsx}
  );
}`,
});

export const metricSnippets: Record<string, SnippetSet> = {
  Playground: set(
    `<baps-metric layout="chart-01" label="Active volunteers" value="2,420" change="12%" trend="up" changeLabel="vs last month" [chartData]="volunteers" />`,
    `    <BapsMetric layout="chart-01" label="Active volunteers" value="2,420" change="12%" trend="up" changeLabel="vs last month" chartData={VOLUNTEERS} />`,
  ),
  Simple: set(
    `<baps-metric label="Active volunteers" value="2,420" change="12%" trend="up" changeLabel="vs last month" />
<baps-metric label="Sabha attendance" value="1,284" change="4%" trend="down" changeLabel="vs last month" />
<baps-metric label="Mandir visits" value="8,610" change="0%" trend="neutral" changeLabel="vs last month" />`,
    `    <>
      <BapsMetric label="Active volunteers" value="2,420" change="12%" trend="up" changeLabel="vs last month" />
      <BapsMetric label="Sabha attendance" value="1,284" change="4%" trend="down" changeLabel="vs last month" />
      <BapsMetric label="Mandir visits" value="8,610" change="0%" trend="neutral" changeLabel="vs last month" />
    </>`,
  ),
  IconLayouts: set(
    `<baps-metric layout="icon-01" icon="user-plus" label="New volunteers" value="148" change="9%" trend="up" changeLabel="vs last month" />
<baps-metric layout="icon-02" icon="calendar" label="Events this month" value="24" change="3%" trend="up" />
<baps-metric layout="icon-03" icon="heart" label="Seva hours" value="6,430" change="2%" trend="down" />
<baps-metric layout="icon-04" icon="clock" label="Average shift" value="3.5 h" change="0%" trend="neutral" />`,
    `    <>
      <BapsMetric layout="icon-01" icon="user-plus" label="New volunteers" value="148" change="9%" trend="up" changeLabel="vs last month" />
      <BapsMetric layout="icon-02" icon="calendar" label="Events this month" value="24" change="3%" trend="up" />
      <BapsMetric layout="icon-03" icon="heart" label="Seva hours" value="6,430" change="2%" trend="down" />
      <BapsMetric layout="icon-04" icon="clock" label="Average shift" value="3.5 h" change="0%" trend="neutral" />
    </>`,
  ),
  ChartLayouts: set(
    `<baps-metric layout="chart-01" label="Active volunteers" value="2,420" change="12%" trend="up" [chartData]="volunteers" />
<baps-metric layout="chart-02" label="Sabha attendance" value="1,284" change="4%" trend="down" changeLabel="vs last month" [chartData]="attendance" />
<baps-metric layout="chart-03" label="Active volunteers" value="2,420" change="12%" trend="up" [chartData]="volunteers" />
<baps-metric layout="chart-04" label="Sabha attendance" value="1,284" change="4%" trend="down" [chartData]="attendance" />`,
    `    <>
      <BapsMetric layout="chart-01" label="Active volunteers" value="2,420" change="12%" trend="up" chartData={VOLUNTEERS} />
      <BapsMetric layout="chart-02" label="Sabha attendance" value="1,284" change="4%" trend="down" changeLabel="vs last month" chartData={ATTENDANCE} />
      <BapsMetric layout="chart-03" label="Active volunteers" value="2,420" change="12%" trend="up" chartData={VOLUNTEERS} />
      <BapsMetric layout="chart-04" label="Sabha attendance" value="1,284" change="4%" trend="down" chartData={ATTENDANCE} />
    </>`,
  ),
  WithMenu: set(
    `<baps-metric layout="chart-01" label="Active volunteers" value="2,420" change="12%" trend="up" changeLabel="vs last month" [chartData]="volunteers" [menu]="true" (menuClick)="openMenu($event)" />`,
    `    <BapsMetric layout="chart-01" label="Active volunteers" value="2,420" change="12%" trend="up" changeLabel="vs last month" chartData={VOLUNTEERS} onMenuClick={() => console.log('menu')} />`,
    true,
  ),
  WithAction: set(
    `<baps-metric layout="icon-01" icon="calendar" label="Events this month" value="24" change="3%" trend="up" changeLabel="vs last month" actionLabel="View report" (actionClick)="openReport()" />`,
    `    <BapsMetric layout="icon-01" icon="calendar" label="Events this month" value="24" change="3%" trend="up" changeLabel="vs last month" actionLabel="View report" onActionClick={() => console.log('report')} />`,
    true,
  ),
};
