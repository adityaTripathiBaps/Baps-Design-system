import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';

import { BapsProgressCircle } from './progress-circle.component';

/**
 * Progress circle — anatomy, sizes and type after Untitled UI "Progress
 * circle" (xxs–lg, circle and half). Colours are BAPS tokens and follow the
 * brand toolbar; no story pins a brand.
 */
const meta: Meta<BapsProgressCircle> = {
  title: 'Components/Atoms/Progress Circle',
  id: 'components-progress-circle',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsProgressCircle,
  decorators: [moduleMetadata({ imports: [BapsProgressCircle] })],
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/zXcpCj6tGToI8RVYKsSZll/?node-id=1154-89981',
    },
  },
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
    size: { control: 'radio', options: ['xxs', 'xs', 'sm', 'md', 'lg'] },
    shape: { control: 'radio', options: ['circle', 'half'] },
    label: { control: 'text' },
    ariaLabel: { control: 'text' },
  },
  args: {
    value: 40,
    size: 'md',
    shape: 'circle',
    label: 'Registrations',
  },
};

export default meta;

type Story = StoryObj<BapsProgressCircle>;

export const Playground: Story = {
  render: (args) => ({
    props: args,
    template: `
      <baps-progress-circle [value]="value" [size]="size" [shape]="shape" [label]="label" [ariaLabel]="ariaLabel" />
    `,
  }),
};

/** A mandal's Diwali registration goal on the coordinator's dashboard. */
export const Example: Story = {
  render: () => ({
    template: `
      <div style="display:flex; align-items:center; gap:1.5rem">
        <baps-progress-circle [value]="72" size="xs" label="Registrations" />
        <div style="display:flex; flex-direction:column; gap:0.25rem">
          <strong>Diwali registrations</strong>
          <span>216 of 300 families have registered for the annakut.</span>
        </div>
      </div>
    `,
  }),
};

/** Five sizes, 64 to 280px. At xxs the caption sits under the ring. */
export const Sizes: Story = {
  render: () => ({
    template: `
      <div style="display:flex; align-items:center; gap:2rem; flex-wrap:wrap">
        <baps-progress-circle [value]="40" size="xxs" label="Seva" />
        <baps-progress-circle [value]="40" size="xs" label="Seva hours" />
        <baps-progress-circle [value]="40" size="sm" label="Seva hours" />
        <baps-progress-circle [value]="40" size="md" label="Seva hours" />
        <baps-progress-circle [value]="40" size="lg" label="Seva hours" />
      </div>
    `,
  }),
};

/** The half ring is a gauge: the value sits along its floor. */
export const HalfCircle: Story = {
  render: () => ({
    template: `
      <div style="display:flex; align-items:flex-end; gap:2rem; flex-wrap:wrap">
        <baps-progress-circle [value]="40" shape="half" size="xxs" label="Seva" />
        <baps-progress-circle [value]="40" shape="half" size="xs" label="Volunteers" />
        <baps-progress-circle [value]="40" shape="half" size="sm" label="Volunteers" />
        <baps-progress-circle [value]="40" shape="half" size="md" label="Volunteers" />
        <baps-progress-circle [value]="40" shape="half" size="lg" label="Volunteers" />
      </div>
    `,
  }),
};

/** Without a label only the value shows; give it an ariaLabel instead. */
export const WithoutLabel: Story = {
  render: () => ({
    template: `
      <div style="display:flex; align-items:center; gap:2rem">
        <baps-progress-circle [value]="64" size="xs" ariaLabel="Mandal attendance" />
        <baps-progress-circle [value]="64" size="xs" shape="half" ariaLabel="Mandal attendance" />
      </div>
    `,
  }),
};
