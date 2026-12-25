import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { SharedModule } from 'primeng/api';
import { BapsMeterGroup, MeterItem } from './meter-group.component';
import { BapsCard } from '../card/card.component';

const meta: Meta<BapsMeterGroup> = {
  title: 'Components/Molecules/MeterGroup',
  id: 'components-metergroup',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsMeterGroup,
  decorators: [
    moduleMetadata({ imports: [BapsMeterGroup, SharedModule, BapsCard] }),
  ],
};
export default meta;
type Story = StoryObj<BapsMeterGroup>;

/**
 * Segment colours come from the active preset: the brand primary first, then
 * PrimeNG's own palette steps, so both brands read correctly.
 */
const STORAGE: MeterItem[] = [
  {
    label: 'Apps',
    value: 14,
    color: 'var(--baps-meter-group-primary)',
    icon: 'pi pi-table',
  },
  {
    label: 'Messages',
    value: 16,
    color: 'var(--baps-meter-group-success)',
    icon: 'pi pi-inbox',
  },
  {
    label: 'Media',
    value: 24,
    color: 'var(--baps-meter-group-warning)',
    icon: 'pi pi-image',
  },
  { label: 'System', value: 10, color: 'var(--baps-meter-group-info)', icon: 'pi pi-cog' },
];

/** Its args drive the Controls panel; the other stories are fixed examples. */
export const Playground: Story = {
  args: {
    value: STORAGE,
    min: 0,
    max: 100,
    orientation: 'horizontal',
    labelPosition: 'end',
    labelOrientation: 'horizontal',
  },
  argTypes: {
    orientation: {
      control: 'inline-radio',
      options: ['horizontal', 'vertical'],
    },
    labelPosition: { control: 'inline-radio', options: ['start', 'end'] },
    labelOrientation: {
      control: 'inline-radio',
      options: ['horizontal', 'vertical'],
    },
    brand: { control: false },
  },
  render: (args) => ({
    props: args,
    template: `<div [style.height]="orientation === 'vertical' ? '22rem' : null">
      <baps-meter-group ariaLabel="Storage" [value]="value" [min]="min" [max]="max" [orientation]="orientation"
        [labelPosition]="labelPosition" [labelOrientation]="labelOrientation" />
    </div>`,
  }),
};

/** Use case: how much of an event's budget each category has used so far. */
export const Example: Story = {
  render: () => ({
    props: {
      value: [
        { label: 'Venue', value: 35, color: 'var(--baps-meter-group-primary)', icon: 'pi pi-building' },
        { label: 'Food', value: 25, color: 'var(--baps-meter-group-success)', icon: 'pi pi-shopping-cart' },
        { label: 'Decoration', value: 10, color: 'var(--baps-meter-group-warning)', icon: 'pi pi-star' },
        { label: 'Transport', value: 8, color: 'var(--baps-meter-group-info)', icon: 'pi pi-car' },
      ],
    },
    template: `<baps-meter-group ariaLabel="Event budget used" [value]="value" />`,
  }),
};

/** PrimeNG "Basic": one value. */
export const Basic: Story = {
  render: () => ({
    props: {
      value: [
        { label: 'Space used', value: 15, color: 'var(--baps-meter-group-primary)' },
      ],
    },
    template: `<baps-meter-group ariaLabel="Storage" [value]="value" />`,
  }),
};

/** PrimeNG "Multiple": several segments with a legend. */
export const Multiple: Story = {
  render: () => ({
    props: { value: STORAGE },
    template: `<baps-meter-group ariaLabel="Storage" [value]="value" />`,
  }),
};

/** PrimeNG "Icon": each legend entry shows the item's icon. */
export const Icon: Story = {
  render: () => ({
    props: { value: STORAGE },
    template: `<baps-meter-group ariaLabel="Storage" [value]="value" />`,
  }),
};

/** PrimeNG "Label": legend before the bar, stacked. */
export const Label: Story = {
  render: () => ({
    props: { value: STORAGE },
    template: `<baps-meter-group ariaLabel="Storage" [value]="value" labelPosition="start" labelOrientation="vertical" />`,
  }),
};

/** PrimeNG "Vertical". */
export const Vertical: Story = {
  render: () => ({
    props: { value: STORAGE },
    template: `<div style="height:22rem"><baps-meter-group ariaLabel="Storage" [value]="value" orientation="vertical" labelOrientation="vertical" /></div>`,
  }),
};

/** PrimeNG "Min Max": the bar measures against 0–200. */
export const MinMax: Story = {
  render: () => ({
    props: { value: STORAGE },
    template: `<baps-meter-group ariaLabel="Storage" [value]="value" [max]="200" />`,
  }),
};

/** PrimeNG "Template": cards above the bar, a scale below. */
export const Template: Story = {
  render: () => ({
    props: { value: STORAGE },
    template: `<baps-meter-group ariaLabel="Storage" [value]="value" labelPosition="start">
      <ng-template pTemplate="label" let-value>
        <div style="display:flex;flex-wrap:wrap;gap:var(--space-4)">
          @for (item of value; track item.label) {
            <baps-card style="flex:1;min-width:8rem">
              <div style="display:flex;justify-content:space-between;gap:var(--space-4)">
                <div style="display:flex;flex-direction:column;gap:var(--space-1)">
                  <span>{{ item.label }}</span>
                  <span style="font-weight:var(--font-weight-semibold, 600)">{{ item.value }}%</span>
                </div>
                <i [class]="item.icon" [style.color]="item.color" aria-hidden="true"></i>
              </div>
            </baps-card>
          }
        </div>
      </ng-template>
      <ng-template pTemplate="start" let-totalPercent="totalPercent">
        <div style="display:flex;justify-content:space-between;margin-block:var(--space-4) var(--space-2)">
          <span>Storage</span><span>{{ totalPercent }}% of 1 TB</span>
        </div>
      </ng-template>
      <ng-template pTemplate="end">
        <div style="display:flex;justify-content:space-between;margin-top:var(--space-2)">
          <span>0 GB</span><span>1 TB</span>
        </div>
      </ng-template>
    </baps-meter-group>`,
  }),
};
