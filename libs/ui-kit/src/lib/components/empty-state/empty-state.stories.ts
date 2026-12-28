import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';

import { BapsEmptyState } from './empty-state.component';
import { emptyStateSnippets as S } from './empty-state.snippets';
import { BapsAvatar } from '../avatar/avatar.component';
import { BapsAvatarGroup } from '../avatar/avatar-group.component';
import { BapsButton } from '../button/button.component';
import { BapsIllustration } from '../illustration/illustration.component';

/**
 * Empty state — Untitled UI "Empty states": featured icon, illustration,
 * file icon, avatars (ring, row, grid), grid and circles patterns, sm / md / lg.
 * Each example binds [brand] from the toolbar. Templates are the snippets'
 * PrimeNG strings plus that binding.
 */
const brandOn = (template: string) =>
  template.replace(/<baps-empty-state(?=[\s>])/g, '<baps-empty-state [brand]="brand"');

const meta: Meta<BapsEmptyState> = {
  title: 'Components/Molecules/Empty State',
  id: 'components-empty-state',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsEmptyState,
  decorators: [
    moduleMetadata({ imports: [BapsEmptyState, BapsButton, BapsAvatar, BapsAvatarGroup, BapsIllustration] }),
  ],
  argTypes: {
    brand: { control: 'select', options: ['mybky', 'sampark'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    pattern: { control: 'inline-radio', options: ['none', 'grid', 'circles'] },
    icon: { control: 'text' },
    fileType: { control: 'text' },
  },
};

export default meta;

type Story = StoryObj<BapsEmptyState>;

export const Playground: Story = {
  args: {
    icon: 'calendar',
    title: 'No sabhas scheduled',
    description: 'Plan the first sabha of the month and invite your mandal.',
    size: 'md',
    pattern: 'none',
  },
  render: (args) => ({
    props: args,
    template: `
      <baps-empty-state [brand]="brand" [icon]="icon" [fileType]="fileType" [title]="title"
        [description]="description" [size]="size" [pattern]="pattern">
        <baps-button label="New sabha" icon="plus" />
      </baps-empty-state>
    `,
  }),
};

/** The framed featured icon, title, description and two actions. */
export const FeaturedIcon: Story = {
  render: (args) => ({ props: args, template: brandOn(S['FeaturedIcon'].primeng ?? '') }),
};

/** A baps-illustration in the media slot. */
export const Illustration: Story = {
  render: (args) => ({ props: args, template: brandOn(S['Illustration'].primeng ?? '') }),
};

/** A file icon with its type label, for an import or upload. */
export const FileIcon: Story = {
  render: (args) => ({ props: args, template: brandOn(S['FileIcon'].primeng ?? '') }),
};

/** One avatar in the centre, six on a ring around it. */
export const AvatarRing: Story = {
  render: (args) => ({ props: args, template: brandOn(S['AvatarRing'].primeng ?? '') }),
};

/** An overlapping avatar group in a row. */
export const AvatarRow: Story = {
  render: (args) => ({ props: args, template: brandOn(S['AvatarRow'].primeng ?? '') }),
};

/** Six avatars in a three-column grid. */
export const AvatarGrid: Story = {
  render: (args) => ({ props: args, template: brandOn(S['AvatarGrid'].primeng ?? '') }),
};

/** A faint grid fading out behind the icon. */
export const PatternGrid: Story = {
  render: (args) => ({ props: args, template: brandOn(S['PatternGrid'].primeng ?? '') }),
};

/** Faint rings fading out behind the icon. */
export const PatternCircles: Story = {
  render: (args) => ({ props: args, template: brandOn(S['PatternCircles'].primeng ?? '') }),
};

/** sm, md and lg, stacked. */
export const Sizes: Story = {
  render: (args) => ({
    props: args,
    template: `<div style="display: flex; flex-direction: column; gap: var(--space-12)">${brandOn(S['Sizes'].primeng ?? '')}</div>`,
  }),
};
