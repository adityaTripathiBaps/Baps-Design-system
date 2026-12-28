import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { expect, userEvent, within } from '@storybook/test';

import { BapsPieChart } from './pie-chart.component';

/**
 * Pie chart — Untitled UI pie charts: donut and pie, sizes xxs–lg, legend
 * beside or under. Every story binds `[brand]="brand"`; none pins a brand.
 */
const SEVA = [
  { label: 'Kitchen', value: 42 },
  { label: 'Parking', value: 24 },
  { label: 'Seating', value: 18 },
  { label: 'Security', value: 10 },
  { label: 'First aid', value: 6 },
];

const meta: Meta<BapsPieChart> = {
  title: 'Components/Molecules/Pie Chart',
  id: 'components-pie-chart',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsPieChart,
  decorators: [moduleMetadata({ imports: [BapsPieChart] })],
  argTypes: {
    brand: { control: 'select', options: ['mybky', 'sampark'] },
    size: { control: 'inline-radio', options: ['xxs', 'xs', 'sm', 'md', 'lg'] },
    donut: { control: 'boolean' },
    legend: { control: 'inline-radio', options: ['right', 'bottom', 'none'] },
    showShare: { control: 'boolean' },
    centerLabel: { control: 'text' },
    centerValue: { control: 'text' },
    ariaLabel: { control: 'text' },
  },
  args: {
    size: 'sm',
    donut: true,
    legend: 'right',
    showShare: true,
    centerLabel: 'Volunteers',
    centerValue: '100',
    ariaLabel: 'Diwali volunteers by seva',
  },
};

export default meta;
type Story = StoryObj<BapsPieChart>;

export const Playground: Story = {
  render: (args) => ({
    props: { ...args, data: SEVA },
    template: `
      <baps-pie-chart [brand]="brand" [ariaLabel]="ariaLabel" [data]="data" [size]="size" [donut]="donut" [legend]="legend"
        [showShare]="showShare" [centerLabel]="centerLabel" [centerValue]="centerValue" />
    `,
  }),
};

/** Untitled donut with the total in the hole and the legend beside it. */
export const Donut: Story = {
  render: (args) => ({
    props: { brand: args.brand, data: SEVA },
    template: `<baps-pie-chart [brand]="brand" ariaLabel="Diwali volunteers by seva" [data]="data" size="md" centerLabel="Volunteers" centerValue="100" />`,
  }),
};

/** A full pie (no hole), legend under it. */
export const Pie: Story = {
  render: (args) => ({
    props: { brand: args.brand, data: SEVA.slice(0, 3) },
    template: `<baps-pie-chart [brand]="brand" ariaLabel="Annakut seva by team" [data]="data" [donut]="false" legend="bottom" />`,
  }),
};

/** xxs 64 · xs 160 · sm 200 · md 240 · lg 280. xxs drops the centre figure and suits a table cell. */
export const Sizes: Story = {
  render: (args) => ({
    props: { brand: args.brand, data: SEVA.slice(0, 3) },
    template: `
      <div style="display:flex; align-items:center; gap:2rem; flex-wrap:wrap">
        <baps-pie-chart [brand]="brand" ariaLabel="Seva split, xxs" [data]="data" size="xxs" legend="none" />
        <baps-pie-chart [brand]="brand" ariaLabel="Seva split, xs" [data]="data" size="xs" legend="none" centerValue="84" />
        <baps-pie-chart [brand]="brand" ariaLabel="Seva split, sm" [data]="data" size="sm" legend="none" centerValue="84" />
        <baps-pie-chart [brand]="brand" ariaLabel="Seva split, md" [data]="data" size="md" legend="none" centerValue="84" />
        <baps-pie-chart [brand]="brand" ariaLabel="Seva split, lg" [data]="data" size="lg" legend="none" centerValue="84" />
      </div>
    `,
  }),
};

/** Arrow keys walk the slices; the tooltip and live region read each. */
export const KeyboardInteraction: Story = {
  name: 'Interaction — keyboard',
  render: (args) => ({
    props: { brand: args.brand, data: SEVA.slice(0, 2) },
    template: `<baps-pie-chart [brand]="brand" ariaLabel="Seva split" [data]="data" />`,
  }),
  play: async ({ canvasElement }) => {
    const plot = within(canvasElement).getByRole('group', { name: 'Seva split' });
    plot.focus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(canvasElement.querySelector('[aria-live]')?.textContent?.trim()).toBe('Parking: 24 (36%)');
  },
};
