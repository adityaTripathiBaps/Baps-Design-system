import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { expect, userEvent, within } from '@storybook/test';

import { BapsRadarChart } from './radar-chart.component';

/**
 * Radar chart — Untitled UI radar charts: one series, and two series compared
 * with a legend. Every story binds `[brand]="brand"`; none pins a brand.
 */
const AREAS = ['Kitchen', 'Parking', 'Seating', 'Sound', 'Security', 'First aid'];
const THIS_WEEK = [8, 6, 9, 7, 5, 8];
const LAST_WEEK = [6, 6, 7, 5, 4, 6];

const meta: Meta<BapsRadarChart> = {
  title: 'Components/Molecules/Radar Chart',
  id: 'components-radar-chart',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsRadarChart,
  decorators: [moduleMetadata({ imports: [BapsRadarChart] })],
  argTypes: {
    brand: { control: 'select', options: ['mybky', 'sampark'] },
    levels: { control: { type: 'number', min: 2, max: 8 } },
    max: { control: 'number' },
    height: { control: { type: 'number', min: 200, max: 480, step: 20 } },
    ariaLabel: { control: 'text' },
  },
  args: {
    levels: 5,
    max: 10,
    height: 320,
    ariaLabel: 'Mandir readiness by area, out of 10',
  },
};

export default meta;
type Story = StoryObj<BapsRadarChart>;

export const Playground: Story = {
  render: (args) => ({
    props: { ...args, labels: AREAS, series: [{ name: 'This week', data: THIS_WEEK }, { name: 'Last week', data: LAST_WEEK }] },
    template: `<baps-radar-chart [brand]="brand" [ariaLabel]="ariaLabel" [labels]="labels" [series]="series" [levels]="levels" [max]="max" [height]="height" />`,
  }),
};

/** One series, scored out of 10. */
export const Single: Story = {
  render: (args) => ({
    props: { brand: args.brand, labels: AREAS, series: [{ name: 'Readiness', data: THIS_WEEK }] },
    template: `<baps-radar-chart [brand]="brand" ariaLabel="Mandir readiness by area, out of 10" [labels]="labels" [series]="series" [max]="10" [levels]="5" style="max-width:36rem" />`,
  }),
};

/** Two weeks compared; the legend names both. */
export const Compare: Story = {
  render: (args) => ({
    props: { brand: args.brand, labels: AREAS, series: [{ name: 'This week', data: THIS_WEEK }, { name: 'Last week', data: LAST_WEEK }] },
    template: `<baps-radar-chart [brand]="brand" ariaLabel="Mandir readiness, this week against last" [labels]="labels" [series]="series" [max]="10" [levels]="5" style="max-width:36rem" />`,
  }),
};

export const KeyboardInteraction: Story = {
  name: 'Interaction — keyboard',
  render: (args) => ({
    props: { brand: args.brand, labels: AREAS.slice(0, 3), series: [{ name: 'Readiness', data: [8, 6, 9] }] },
    template: `<baps-radar-chart [brand]="brand" ariaLabel="Readiness" [labels]="labels" [series]="series" [max]="10" style="max-width:32rem" />`,
  }),
  play: async ({ canvasElement }) => {
    const plot = within(canvasElement).getByRole('group', { name: 'Readiness' });
    plot.focus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(canvasElement.querySelector('[aria-live]')?.textContent?.trim()).toBe('Parking: Readiness 6');
  },
};
