import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';

import { BapsVideoPlayer } from './video-player.component';

/*
 * The clip and thumbnail are the Storybook host's own tile recordings
 * (apps/storybook-host/card-stills, served at /card-stills): a few seconds
 * of the dialog story, so no story fetches media from the network.
 */
const CLIP = 'card-stills/components-dialog--mybky.webm';
const STILL = 'card-stills/components-dialog--mybky.jpg';

/**
 * Video player — Untitled UI "Video player": sm, md and lg controls, and the
 * thumbnail cover with and without its overlay. Follows the brand toolbar.
 */
const meta: Meta<BapsVideoPlayer> = {
  title: 'Components/Molecules/Video Player',
  id: 'components-video-player',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsVideoPlayer,
  decorators: [moduleMetadata({ imports: [BapsVideoPlayer] })],
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    src: { control: 'text' },
    thumbnail: { control: 'text' },
    thumbnailOverlay: { control: 'boolean' },
    label: { control: 'text' },
  },
  args: {
    size: 'md',
    src: CLIP,
    thumbnail: STILL,
    thumbnailOverlay: false,
    label: 'Dialog walkthrough',
  },
};

export default meta;

type Story = StoryObj<BapsVideoPlayer>;

export const Playground: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div style="max-width:40rem">
        <baps-video-player [src]="src" [thumbnail]="thumbnail" [thumbnailOverlay]="thumbnailOverlay" [size]="size" [label]="label" />
      </div>
    `,
  }),
};

/** A recording on the volunteer training page, with its title and length beside it. */
export const Example: Story = {
  render: () => ({
    template: `
      <div style="display:flex; flex-direction:column; gap:0.75rem; max-width:40rem">
        <baps-video-player src="${CLIP}" thumbnail="${STILL}" size="lg" label="Dialog walkthrough" />
        <div style="display:flex; flex-direction:column; gap:0.25rem">
          <strong>Volunteer training: the sign-up form</strong>
          <span>How a volunteer opens and completes the seva sign-up dialog.</span>
        </div>
      </div>
    `,
  }),
};

/** size="sm": play, mute and full screen. For a card or a narrow column. */
export const Small: Story = {
  render: () => ({
    template: `
      <div style="max-width:20rem">
        <baps-video-player src="${CLIP}" thumbnail="${STILL}" size="sm" label="Dialog walkthrough" />
      </div>
    `,
  }),
};

/** size="md" (default): adds the time and a progress bar you can drag. */
export const Medium: Story = {
  render: () => ({
    template: `
      <div style="max-width:32rem">
        <baps-video-player src="${CLIP}" thumbnail="${STILL}" label="Dialog walkthrough" />
      </div>
    `,
  }),
};

/** size="lg": adds a volume slider and a speed button, 1x to 2x. */
export const Large: Story = {
  render: () => ({
    template: `
      <div style="max-width:40rem">
        <baps-video-player src="${CLIP}" thumbnail="${STILL}" size="lg" label="Dialog walkthrough" />
      </div>
    `,
  }),
};

/** [thumbnailOverlay]="true": a light scrim over the thumbnail so the play button stands out. */
export const ThumbnailOverlay: Story = {
  render: () => ({
    template: `
      <div style="max-width:32rem">
        <baps-video-player src="${CLIP}" thumbnail="${STILL}" [thumbnailOverlay]="true" label="Dialog walkthrough" />
      </div>
    `,
  }),
};
