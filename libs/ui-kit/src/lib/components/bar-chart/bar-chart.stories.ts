import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { expect, userEvent, within } from '@storybook/test';

import { BapsBarChart } from './bar-chart.component';

/**
 * Bar chart — Untitled UI's three bar charts: vertical (grouped), stacked and
 * horizontal. Every story binds `[brand]="brand"`; none pins a brand.
 */
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const KITCHEN = [320, 410, 380, 460, 520, 610];
const PARKING = [120, 160, 150, 190, 210, 260];
const SECURITY = [80, 90, 110, 100, 140, 170];

const meta: Meta<BapsBarChart> = {
  title: 'Components/Molecules/Bar Chart',
  id: 'components-bar-chart',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsBarChart,
  decorators: [moduleMetadata({ imports: [BapsBarChart] })],
  argTypes: {
    brand: { control: 'select', options: ['mybky', 'sampark'] },
    orientation: { control: 'inline-radio', options: ['vertical', 'horizontal'] },
    stacked: { control: 'boolean' },
    showGrid: { control: 'boolean' },
    showValueAxis: { control: 'boolean' },
    showCategoryAxis: { control: 'boolean' },
    legendPosition: { control: 'inline-radio', options: ['top', 'bottom'] },
    height: { control: { type: 'number', min: 120, max: 480, step: 20 } },
    ariaLabel: { control: 'text' },
  },
  args: {
    orientation: 'vertical',
    stacked: false,
    showGrid: true,
    showValueAxis: true,
    showCategoryAxis: true,
    legendPosition: 'top',
    height: 240,
    ariaLabel: 'Seva hours by team, January to June',
  },
};

export default meta;
type Story = StoryObj<BapsBarChart>;

export const Playground: Story = {
  render: (args) => ({
    props: { ...args, labels: MONTHS, series: [{ name: 'Kitchen', data: KITCHEN }, { name: 'Parking', data: PARKING }] },
    template: `
      <baps-bar-chart [brand]="brand" [ariaLabel]="ariaLabel" [labels]="labels" [series]="series" [orientation]="orientation" [stacked]="stacked"
        [showGrid]="showGrid" [showValueAxis]="showValueAxis" [showCategoryAxis]="showCategoryAxis" [legendPosition]="legendPosition" [height]="height" />
    `,
  }),
};

/** Untitled "Bar chart 01": vertical columns, grouped side by side. */
export const Vertical: Story = {
  render: (args) => ({
    props: { brand: args.brand, labels: MONTHS, series: [{ name: 'Kitchen', data: KITCHEN }, { name: 'Parking', data: PARKING }] },
    template: `<baps-bar-chart [brand]="brand" ariaLabel="Seva hours by team, January to June" [labels]="labels" [series]="series" valueAxisTitle="Hours" style="max-width:44rem" />`,
  }),
};

/** Untitled "Bar chart 02": one stacked column per month, 2px surface gap between segments. */
export const Stacked: Story = {
  render: (args) => ({
    props: {
      brand: args.brand,
      labels: MONTHS,
      series: [
        { name: 'Kitchen', data: KITCHEN },
        { name: 'Parking', data: PARKING },
        { name: 'Security', data: SECURITY },
      ],
    },
    template: `<baps-bar-chart [brand]="brand" [stacked]="true" ariaLabel="Total seva hours by team, January to June" [labels]="labels" [series]="series" style="max-width:44rem" />`,
  }),
};

/** Untitled "Bar chart 03": horizontal bars, for long category names. */
export const Horizontal: Story = {
  render: (args) => ({
    props: {
      brand: args.brand,
      labels: ['Annakut kitchen', 'Parking and traffic', 'Sabha hall seating', 'Shoe stand', 'First aid'],
      series: [{ name: 'Volunteers', data: [86, 64, 52, 28, 12] }],
    },
    template: `<baps-bar-chart [brand]="brand" orientation="horizontal" ariaLabel="Diwali volunteers by seva" [labels]="labels" [series]="series" [height]="260" style="max-width:44rem" />`,
  }),
};

/** End jumps to the last category; the live region reads it. */
export const KeyboardInteraction: Story = {
  name: 'Interaction — keyboard',
  render: (args) => ({
    props: { brand: args.brand, labels: ['Jan', 'Feb', 'Mar'], series: [{ name: 'Seva hours', data: [320, 410, 380] }] },
    template: `<baps-bar-chart [brand]="brand" ariaLabel="Seva hours" [labels]="labels" [series]="series" style="max-width:32rem" />`,
  }),
  play: async ({ canvasElement }) => {
    const plot = within(canvasElement).getByRole('group', { name: 'Seva hours' });
    plot.focus();
    await userEvent.keyboard('{End}');
    await expect(canvasElement.querySelector('[aria-live]')?.textContent?.trim()).toBe('Mar: Seva hours 380');
  },
};
