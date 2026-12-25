import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { SharedModule } from 'primeng/api';
import { BapsImage } from './image.component';

const meta: Meta<BapsImage> = {
  title: 'Components/Molecules/Image',
  id: 'components-image',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsImage,
  decorators: [moduleMetadata({ imports: [BapsImage, SharedModule] })],
};
export default meta;
type Story = StoryObj<BapsImage>;

const CDN = 'https://primefaces.org/cdn/primeng/images/galleria';

/** One image driven by the Controls panel. */
export const Playground: Story = {
  args: {
    src: `${CDN}/galleria10.jpg`,
    alt: 'Canal and townhouses at night',
    width: '250',
    preview: true,
  },
  argTypes: {
    loading: { control: 'inline-radio', options: [undefined, 'lazy', 'eager'] },
  },
  render: (args) => ({
    props: args,
    template: `<baps-image
      [src]="src"
      [previewImageSrc]="previewImageSrc"
      [alt]="alt"
      [width]="width"
      [height]="height"
      [loading]="loading"
      [preview]="preview"
    />`,
  }),
};

/**
 * A site option in a shibir planning task: a small thumbnail beside the
 * details, which opens the full-size photo when the team wants a closer look.
 */
export const Example: Story = {
  render: () => ({
    template: `<div style="display:flex;align-items:flex-start;gap:var(--space-4);max-width:32rem">
      <baps-image
        src="${CDN}/galleria11s.jpg"
        previewImageSrc="${CDN}/galleria11.jpg"
        alt="Rocky coast at sunset beside the campsite"
        width="160"
        [preview]="true"
      />
      <div style="display:flex;flex-direction:column;gap:var(--space-1)">
        <strong>Site option 2: coastal campsite</strong>
        <span>Room for 120 campers. Two hours from the mandir.</span>
      </div>
    </div>`,
  }),
};

/** PrimeNG "Basic". */
export const Basic: Story = {
  render: () => ({
    template: `<baps-image src="${CDN}/galleria10.jpg" alt="Canal and townhouses at night" width="250" />`,
  }),
};

/** PrimeNG "Preview": hover shows the mask, click opens zoom and rotate. */
export const Preview: Story = {
  render: () => ({
    template: `<baps-image src="${CDN}/galleria10.jpg" alt="Canal and townhouses at night" width="250" [preview]="true" />`,
  }),
};

/** PrimeNG "Preview Image": a small thumbnail opens a large original. */
export const PreviewImage: Story = {
  render: () => ({
    template: `<baps-image
      src="${CDN}/galleria11s.jpg"
      previewImageSrc="${CDN}/galleria11.jpg"
      alt="Rocky coast at sunset"
      width="250"
      [preview]="true"
    />`,
  }),
};

/** PrimeNG "Template": a custom indicator on the hover mask. */
export const Template: Story = {
  render: () => ({
    template: `<baps-image src="${CDN}/galleria12.jpg" alt="City street under a skybridge" width="250" [preview]="true">
      <ng-template pTemplate="indicator">
        <span style="display:inline-flex;align-items:center;gap:var(--space-2)"><i class="pi pi-search" aria-hidden="true"></i>View</span>
      </ng-template>
    </baps-image>`,
  }),
};
