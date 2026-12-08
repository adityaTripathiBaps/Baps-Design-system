import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { SharedModule } from 'primeng/api';
import { BapsImageCompare } from './image-compare.component';

const meta: Meta<BapsImageCompare> = {
  title: 'Components/Molecules/ImageCompare',
  id: 'components-imagecompare',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsImageCompare,
  decorators: [moduleMetadata({ imports: [BapsImageCompare, SharedModule] })],
};
export default meta;
type Story = StoryObj<BapsImageCompare>;

const CDN = 'https://primefaces.org/cdn/primevue/images/compare';

/** One comparison driven by the Controls panel. */
export const Playground: Story = {
  args: { ariaLabel: 'Compare the island at dusk and at night', tabindex: 0 },
  render: (args) => ({
    props: args,
    template: `<baps-image-compare [ariaLabel]="ariaLabel" [tabindex]="tabindex" style="max-width:40rem">
      <ng-template pTemplate="left"><img src="${CDN}/island1.jpg" alt="Island at dusk" /></ng-template>
      <ng-template pTemplate="right"><img src="${CDN}/island2.jpg" alt="Island at night" /></ng-template>
    </baps-image-compare>`,
  }),
};

/** PrimeNG "Basic": drag the slider (or use the arrow keys) to compare. */
export const Basic: Story = {
  render: () => ({
    template: `<baps-image-compare ariaLabel="Compare the island at dusk and at night" style="max-width:40rem">
      <ng-template pTemplate="left"><img src="${CDN}/island1.jpg" alt="Island at dusk" /></ng-template>
      <ng-template pTemplate="right"><img src="${CDN}/island2.jpg" alt="Island at night" /></ng-template>
    </baps-image-compare>`,
  }),
};

/** PrimeNG "Responsive": the images fill the width of the container. */
export const Responsive: Story = {
  render: () => ({
    template: `<div style="width:100%;max-width:24rem">
      <baps-image-compare ariaLabel="Compare the island at dusk and at night">
        <ng-template pTemplate="left"><img src="${CDN}/island1.jpg" alt="Island at dusk" style="width:100%" /></ng-template>
        <ng-template pTemplate="right"><img src="${CDN}/island2.jpg" alt="Island at night" style="width:100%" /></ng-template>
      </baps-image-compare>
    </div>`,
  }),
};
