import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { expect, within } from '@storybook/test';

import { BapsActivityGauge } from './activity-gauge.component';

/**
 * Activity gauge — Untitled UI activity gauges: concentric rings, one per
 * series, with a centre figure and a legend. Sizes xs, sm, md and lg.
 * Every story binds `[brand]="brand"`; none pins a brand.
 */
const SEVA = [
  { label: 'Kitchen seva', value: 82 },
  { label: 'Parking seva', value: 64 },
  { label: 'Cleaning seva', value: 45 },
];

const meta: Meta<BapsActivityGauge> = {
  title: 'Components/Molecules/Activity Gauge',
  id: 'components-activity-gauge',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsActivityGauge,
  decorators: [moduleMetadata({ imports: [BapsActivityGauge] })],
  argTypes: {
    brand: { control: 'select', options: ['mybky', 'sampark'] },
    size: { control: 'select', options: ['xs', 'sm', 'md', 'lg'] },
    legend: { control: 'select', options: ['bottom', 'right', 'none'] },
    max: { control: 'number' },
    label: { control: 'text' },
    value: { control: 'text' },
    ariaLabel: { control: 'text' },
  },
  args: {
    size: 'md',
    legend: 'bottom',
    max: 100,
    label: 'Shifts filled',
    value: '64%',
    ariaLabel: 'Seva shifts filled this week',
  },
};

export default meta;
type Story = StoryObj<BapsActivityGauge>;

export const Playground: Story = {
  render: (args) => ({
    props: { ...args, data: SEVA },
    template: `<baps-activity-gauge [brand]="brand" [data]="data" [size]="size" [legend]="legend" [max]="max" [label]="label" [value]="value" [ariaLabel]="ariaLabel" />`,
  }),
};

/** Legend to the right of the rings, for a wide card. */
export const LegendRight: Story = {
  render: (args) => ({
    props: { brand: args.brand, data: SEVA },
    template: `<baps-activity-gauge [brand]="brand" [data]="data" legend="right" label="Shifts filled" value="64%" ariaLabel="Seva shifts filled this week" />`,
  }),
};

/** The four sizes. The centre figure scales with the ring. */
export const Sizes: Story = {
  render: (args) => ({
    props: { brand: args.brand, data: SEVA },
    template: `
      <div style="display:flex;flex-wrap:wrap;gap:var(--baps-space-8);align-items:flex-start">
        <baps-activity-gauge [brand]="brand" [data]="data" size="xs" legend="none" label="Filled" value="64%" ariaLabel="Seva shifts filled, extra small" />
        <baps-activity-gauge [brand]="brand" [data]="data" size="sm" legend="none" label="Filled" value="64%" ariaLabel="Seva shifts filled, small" />
        <baps-activity-gauge [brand]="brand" [data]="data" size="md" legend="none" label="Filled" value="64%" ariaLabel="Seva shifts filled, medium" />
        <baps-activity-gauge [brand]="brand" [data]="data" size="lg" legend="none" label="Filled" value="64%" ariaLabel="Seva shifts filled, large" />
      </div>`,
  }),
};

/** A count out of a fixed total instead of a percentage. */
export const OutOfTotal: Story = {
  render: (args) => ({
    props: {
      brand: args.brand,
      data: [
        { label: 'Registered', value: 420 },
        { label: 'Checked in', value: 312 },
      ],
    },
    template: `<baps-activity-gauge [brand]="brand" [data]="data" [max]="500" label="Checked in" value="312" ariaLabel="Shibir attendance, out of 500 seats" />`,
  }),
};

export const AccessibleSummaryInteraction: Story = {
  name: 'Interaction — accessible summary',
  render: (args) => ({
    props: { brand: args.brand, data: SEVA.slice(0, 2) },
    template: `<baps-activity-gauge [brand]="brand" [data]="data" label="Shifts filled" value="64%" ariaLabel="Seva shifts" />`,
  }),
  play: async ({ canvasElement }) => {
    const figure = within(canvasElement).getByRole('img');
    await expect(figure.getAttribute('aria-label')).toBe('Seva shifts 64%: Kitchen seva 82%, Parking seva 64%');
  },
};
