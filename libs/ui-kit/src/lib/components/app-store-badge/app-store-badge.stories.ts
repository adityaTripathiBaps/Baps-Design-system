import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';

import { BapsAppStoreBadge } from './app-store-badge.component';

/**
 * App store badge — Untitled UI "Mobile app store badge" (1303:2162), matched
 * exactly. The store art does not follow the brand toolbar, by design.
 */
const meta: Meta<BapsAppStoreBadge> = {
  title: 'Components/Atoms/App Store Badge',
  id: 'components-app-store-badge',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsAppStoreBadge,
  decorators: [moduleMetadata({ imports: [BapsAppStoreBadge] })],
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/zXcpCj6tGToI8RVYKsSZll/?node-id=1303-2162',
    },
  },
  argTypes: {
    store: {
      control: 'select',
      options: ['google-play', 'app-store', 'galaxy-store', 'app-gallery', 'f-droid'],
    },
    theme: { control: 'radio', options: ['brand', 'black-outline', 'white-outline'] },
    size: { control: 'inline-radio', options: ['md', 'lg'] },
    href: { control: 'text' },
    label: { control: 'text' },
  },
  args: { store: 'google-play', theme: 'brand', size: 'md', href: '#' },
};

export default meta;

type Story = StoryObj<BapsAppStoreBadge>;

export const Playground: Story = {
  render: (args) => ({
    props: args,
    template: `<baps-app-store-badge [store]="store" [theme]="theme" [size]="size" [href]="href" [label]="label" />`,
  }),
};

/** The footer of a festival app's landing page: the two big stores side by side. */
export const Example: Story = {
  render: () => ({
    template: `
      <div style="display:flex; flex-direction:column; gap:0.75rem; align-items:flex-start">
        <span>Get the Shibir app for schedules and seat passes</span>
        <div style="display:flex; gap:0.75rem; flex-wrap:wrap">
          <baps-app-store-badge store="app-store" href="https://apps.apple.com/" />
          <baps-app-store-badge store="google-play" href="https://play.google.com/store/apps" />
        </div>
      </div>
    `,
  }),
};

const ALL = ['google-play', 'app-store', 'galaxy-store', 'app-gallery', 'f-droid'];

/** brand: the stores' black badges with colour logos. Matrix story (loops); copy from the snippets. */
export const Brand: Story = {
  render: () => ({
    props: { all: ALL },
    template: `
      <div style="display:flex; gap:1rem; flex-wrap:wrap; align-items:center">
        @for (s of all; track s) {
          <baps-app-store-badge [store]="s" theme="brand" href="#" />
        }
      </div>
    `,
  }),
};

/** black-outline: white badge, black outline and art, for light pages. */
export const BlackOutline: Story = {
  name: 'Black outline',
  render: () => ({
    props: { all: ALL },
    template: `
      <div style="display:flex; gap:1rem; flex-wrap:wrap; align-items:center">
        @for (s of all; track s) {
          <baps-app-store-badge [store]="s" theme="black-outline" href="#" />
        }
      </div>
    `,
  }),
};

/** white-outline: for dark or photo backgrounds. The dark panel is the story's own. */
export const WhiteOutline: Story = {
  name: 'White outline',
  render: () => ({
    props: { all: ALL },
    template: `
      <div style="display:flex; gap:1rem; flex-wrap:wrap; align-items:center; padding:1rem; background:var(--color-mybky-mono-900, #181b1d)">
        @for (s of all; track s) {
          <baps-app-store-badge [store]="s" theme="white-outline" href="#" />
        }
      </div>
    `,
  }),
};

/** md 40px (default) and lg 44px. */
export const Sizes: Story = {
  render: () => ({
    template: `
      <div style="display:flex; gap:1rem; align-items:center">
        <baps-app-store-badge store="google-play" size="md" href="#" />
        <baps-app-store-badge store="google-play" size="lg" href="#" />
      </div>
    `,
  }),
};
