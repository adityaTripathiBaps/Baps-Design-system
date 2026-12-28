import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { expect, fn, userEvent, within } from '@storybook/test';

import { BapsMetric } from './metric.component';

/**
 * Metric — Untitled UI metric cards: simple, icon 01–04, chart 01–04, and a
 * dots menu or footer action. Every story binds `[brand]="brand"`; none pins
 * a brand.
 */
const ATTENDANCE = [1320, 1310, 1350, 1290, 1300, 1284];
const VOLUNTEERS = [2010, 2080, 2150, 2210, 2330, 2420];
const GRID = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(18rem,1fr));gap:var(--baps-space-6)';

const meta: Meta<BapsMetric & { onMenu?: () => void }> = {
  title: 'Components/Molecules/Metric',
  id: 'components-metric',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsMetric,
  decorators: [moduleMetadata({ imports: [BapsMetric] })],
  argTypes: {
    brand: { control: 'select', options: ['mybky', 'sampark'] },
    layout: {
      control: 'select',
      options: ['simple', 'icon-01', 'icon-02', 'icon-03', 'icon-04', 'chart-01', 'chart-02', 'chart-03', 'chart-04'],
    },
    trend: { control: 'select', options: ['up', 'down', 'neutral'] },
    onMenu: { action: 'menuClick' },
    label: { control: 'text' },
    value: { control: 'text' },
    change: { control: 'text' },
    changeLabel: { control: 'text' },
    menu: { control: 'boolean' },
    actionLabel: { control: 'text' },
  },
  args: {
    layout: 'chart-01',
    trend: 'up',
    label: 'Active volunteers',
    value: '2,420',
    change: '12%',
    changeLabel: 'vs last month',
    menu: false,
    actionLabel: '',
  },
};

export default meta;
type Story = StoryObj<BapsMetric>;
/** Interaction stories add an fn() spy, which the plain input-typed args reject. */
type SpyStory = StoryObj<BapsMetric & { onMenu: () => void }>;

export const Playground: Story = {
  render: (args) => ({
    props: { ...args, chartData: VOLUNTEERS },
    template: `<baps-metric [brand]="brand" [layout]="layout" icon="user-plus" [label]="label" [value]="value" [change]="change" [trend]="trend" [changeLabel]="changeLabel" [chartData]="chartData" [menu]="menu" [actionLabel]="actionLabel || undefined" style="max-width:22rem" />`,
  }),
};

/** Label, figure and change only. */
export const Simple: Story = {
  render: (args) => ({
    props: { brand: args.brand },
    template: `
      <div style="${GRID}">
        <baps-metric [brand]="brand" label="Active volunteers" value="2,420" change="12%" trend="up" changeLabel="vs last month" />
        <baps-metric [brand]="brand" label="Sabha attendance" value="1,284" change="4%" trend="down" changeLabel="vs last month" />
        <baps-metric [brand]="brand" label="Mandir visits" value="8,610" change="0%" trend="neutral" changeLabel="vs last month" />
      </div>`,
  }),
};

/** Icon 01 to 04: the featured icon above, beside, before or after the label. */
export const IconLayouts: Story = {
  render: (args) => ({
    props: { brand: args.brand },
    template: `
      <div style="${GRID}">
        <baps-metric [brand]="brand" layout="icon-01" icon="user-plus" label="New volunteers" value="148" change="9%" trend="up" changeLabel="vs last month" />
        <baps-metric [brand]="brand" layout="icon-02" icon="calendar" label="Events this month" value="24" change="3%" trend="up" />
        <baps-metric [brand]="brand" layout="icon-03" icon="heart" label="Seva hours" value="6,430" change="2%" trend="down" />
        <baps-metric [brand]="brand" layout="icon-04" icon="clock" label="Average shift" value="3.5 h" change="0%" trend="neutral" />
      </div>`,
  }),
};

/** Chart 01 to 04: area, wide area, line and mini columns. */
export const ChartLayouts: Story = {
  render: (args) => ({
    props: { brand: args.brand, up: VOLUNTEERS, down: ATTENDANCE },
    template: `
      <div style="${GRID}">
        <baps-metric [brand]="brand" layout="chart-01" label="Active volunteers" value="2,420" change="12%" trend="up" [chartData]="up" />
        <baps-metric [brand]="brand" layout="chart-02" label="Sabha attendance" value="1,284" change="4%" trend="down" changeLabel="vs last month" [chartData]="down" />
        <baps-metric [brand]="brand" layout="chart-03" label="Active volunteers" value="2,420" change="12%" trend="up" [chartData]="up" />
        <baps-metric [brand]="brand" layout="chart-04" label="Sabha attendance" value="1,284" change="4%" trend="down" [chartData]="down" />
      </div>`,
  }),
};

/** A dots menu in the header for actions on the card. */
export const WithMenu: Story = {
  render: (args) => ({
    props: { brand: args.brand, data: VOLUNTEERS },
    template: `<baps-metric [brand]="brand" layout="chart-01" label="Active volunteers" value="2,420" change="12%" trend="up" changeLabel="vs last month" [chartData]="data" [menu]="true" style="max-width:22rem" />`,
  }),
};

/** A footer button that opens the full report. */
export const WithAction: Story = {
  render: (args) => ({
    props: { brand: args.brand },
    template: `<baps-metric [brand]="brand" layout="icon-01" icon="calendar" label="Events this month" value="24" change="3%" trend="up" changeLabel="vs last month" actionLabel="View report" style="max-width:22rem" />`,
  }),
};

export const MenuInteraction: SpyStory = {
  name: 'Interaction — menu',
  args: { onMenu: fn() },
  render: (args) => ({
    props: { brand: args.brand, onMenu: args.onMenu },
    template: `<baps-metric [brand]="brand" label="Active volunteers" value="2,420" change="12%" trend="up" [menu]="true" (menuClick)="onMenu()" style="max-width:22rem" />`,
  }),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'More options, Active volunteers' }));
    await expect(args.onMenu).toHaveBeenCalled();
    await expect(canvas.getByText('Up')).toBeTruthy();
  },
};
