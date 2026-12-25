import type { Meta, StoryObj } from '@storybook/angular';
import { expect, fireEvent, userEvent, within } from '@storybook/test';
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

/**
 * Choosing the banner photo for an event page: the organiser drags between
 * the dusk and the night shot of the same view before picking one.
 */
export const Example: Story = {
  render: () => ({
    template: `<div style="display:flex;flex-direction:column;gap:var(--space-2);max-width:40rem">
      <strong>Banner photo</strong>
      <baps-image-compare ariaLabel="Compare the dusk and night shots">
        <ng-template pTemplate="left"><img src="${CDN}/island1.jpg" alt="Dusk shot" style="width:100%" /></ng-template>
        <ng-template pTemplate="right"><img src="${CDN}/island2.jpg" alt="Night shot" style="width:100%" /></ng-template>
      </baps-image-compare>
      <span>Drag to compare. The shot you pick appears at the top of the event page.</span>
    </div>`,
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

/* ── Interactions ────────────────────────────────────────────────────────── */

export const KeyboardInteraction: Story = {
  name: 'Interaction — move the divider by keyboard',
  render: () => ({
    template: `<baps-image-compare ariaLabel="Compare the island at dusk and at night" style="max-width:40rem">
      <ng-template pTemplate="left"><img src="${CDN}/island1.jpg" alt="Island at dusk" /></ng-template>
      <ng-template pTemplate="right"><img src="${CDN}/island2.jpg" alt="Island at night" /></ng-template>
    </baps-image-compare>`,
  }),
  play: async ({ canvasElement }) => {
    const slider = within(canvasElement).getByRole<HTMLInputElement>('slider', {
      name: 'Compare the island at dusk and at night',
    });
    // The slider is the component's only tab stop, so Tab must land on it.
    await userEvent.tab();
    await expect(slider).toHaveFocus();
    // ArrowRight on a native range is a browser default action. The keydown
    // userEvent dispatches is untrusted, so the browser never moves the thumb
    // (measured: value stays 50; a real key press gives 51). Do what the
    // browser does for two ArrowRight presses (step up twice, fire `input`)
    // and check the kit's part: the reveal follows the value.
    const reveal = canvasElement.querySelectorAll<HTMLImageElement>('p-imagecompare img')[1];
    slider.stepUp(2);
    await fireEvent.input(slider);
    await expect(slider.value).toBe('52');
    await expect(reveal.style.clipPath).toContain('52%');
    await expect(slider).toHaveFocus();
  },
};
