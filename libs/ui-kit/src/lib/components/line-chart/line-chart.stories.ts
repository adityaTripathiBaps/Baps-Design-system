import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { expect, userEvent, within } from '@storybook/test';

import { BapsLineChart } from './line-chart.component';

/**
 * Line chart — the four Untitled UI line chart use cases: one series, several
 * series with a legend, an area chart, and a chart with axis titles. Every
 * story binds `[brand]="brand"`, so the toolbar picks the brand; none pins one.
 */
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const ATTENDANCE = [420, 455, 470, 510, 498, 530, 560, 548, 590, 640, 720, 680];
const VOLUNTEERS = [180, 190, 205, 220, 214, 240, 262, 250, 275, 310, 380, 340];
const NEW_MEMBERS = [24, 30, 28, 35, 33, 41, 46, 44, 52, 60, 75, 66];

const meta: Meta<BapsLineChart> = {
  title: 'Components/Molecules/Line Chart',
  id: 'components-line-chart',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsLineChart,
  decorators: [moduleMetadata({ imports: [BapsLineChart] })],
  argTypes: {
    brand: { control: 'select', options: ['mybky', 'sampark'] },
    type: { control: 'inline-radio', options: ['line', 'area'] },
    curved: { control: 'boolean' },
    showGrid: { control: 'boolean' },
    showXAxis: { control: 'boolean' },
    showYAxis: { control: 'boolean' },
    legendPosition: { control: 'inline-radio', options: ['top', 'bottom'] },
    height: { control: { type: 'number', min: 120, max: 480, step: 20 } },
    ariaLabel: { control: 'text' },
  },
  args: {
    type: 'line',
    curved: true,
    showGrid: true,
    showXAxis: true,
    showYAxis: true,
    legendPosition: 'top',
    height: 240,
    ariaLabel: 'Sabha attendance and volunteers, 2026',
  },
};

export default meta;
type Story = StoryObj<BapsLineChart>;

export const Playground: Story = {
  render: (args) => ({
    props: { ...args, labels: MONTHS, series: [{ name: 'Attendance', data: ATTENDANCE }, { name: 'Volunteers', data: VOLUNTEERS }] },
    template: `
      <baps-line-chart [brand]="brand" [ariaLabel]="ariaLabel" [labels]="labels" [series]="series" [type]="type" [curved]="curved"
        [showGrid]="showGrid" [showXAxis]="showXAxis" [showYAxis]="showYAxis" [legendPosition]="legendPosition" [height]="height" />
    `,
  }),
};

/** Untitled "Line chart 01": one series, no legend; the heading names it. */
export const SingleLine: Story = {
  render: (args) => ({
    props: { brand: args.brand, labels: MONTHS, series: [{ name: 'Attendance', data: ATTENDANCE }] },
    template: `
      <section style="max-width:44rem">
        <h3 style="margin:0 0 1rem">Sunday sabha attendance</h3>
        <baps-line-chart [brand]="brand" ariaLabel="Sunday sabha attendance, 2026" [labels]="labels" [series]="series" />
      </section>
    `,
  }),
};

/** Untitled "Line chart 02": three series with the legend top-right. */
export const MultiLine: Story = {
  render: (args) => ({
    props: {
      brand: args.brand,
      labels: MONTHS,
      series: [
        { name: 'Attendance', data: ATTENDANCE },
        { name: 'Volunteers', data: VOLUNTEERS },
        { name: 'New members', data: NEW_MEMBERS },
      ],
    },
    template: `
      <baps-line-chart [brand]="brand" ariaLabel="Attendance, volunteers and new members, 2026" [labels]="labels" [series]="series" style="max-width:44rem" />
    `,
  }),
};

/** Untitled "Line chart 03": area chart, each line over a light wash of its colour. */
export const Area: Story = {
  render: (args) => ({
    props: {
      brand: args.brand,
      labels: MONTHS,
      series: [
        { name: 'Attendance', data: ATTENDANCE },
        { name: 'Volunteers', data: VOLUNTEERS },
      ],
    },
    template: `
      <baps-line-chart [brand]="brand" type="area" ariaLabel="Attendance and volunteers, 2026" [labels]="labels" [series]="series" style="max-width:44rem" />
    `,
  }),
};

/** Untitled "Line chart 04": axis titles, legend under the plot, straight segments. */
export const AxisTitles: Story = {
  render: (args) => ({
    props: { brand: args.brand, labels: MONTHS.slice(0, 6), series: [{ name: 'Seva hours', data: [320, 410, 380, 460, 520, 610] }, { name: 'Target', data: [400, 400, 450, 450, 500, 500] }] },
    template: `
      <baps-line-chart [brand]="brand" ariaLabel="Seva hours against target, January to June" [labels]="labels" [series]="series"
        [curved]="false" xAxisTitle="Month" yAxisTitle="Hours" legendPosition="bottom" [height]="280" style="max-width:44rem" />
    `,
  }),
};

/** Arrow keys walk the points; the tooltip and live region follow. */
export const KeyboardInteraction: Story = {
  name: 'Interaction — keyboard',
  render: (args) => ({
    props: { brand: args.brand, labels: ['Week 1', 'Week 2', 'Week 3'], series: [{ name: 'Attendance', data: [420, 480, 510] }] },
    template: `<baps-line-chart [brand]="brand" ariaLabel="Weekly attendance" [labels]="labels" [series]="series" style="max-width:32rem" />`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const plot = canvas.getByRole('group', { name: 'Weekly attendance' });
    plot.focus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(canvasElement.querySelector('[aria-live]')?.textContent?.trim()).toBe('Week 2: Attendance 480');
  },
};
