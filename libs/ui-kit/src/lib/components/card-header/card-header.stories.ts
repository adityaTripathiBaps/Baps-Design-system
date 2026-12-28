import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { action } from '@storybook/addon-actions';

import { BapsCardHeader } from './card-header.component';
import { cardHeaderSnippets as S } from './card-header.snippets';
import { BapsButton } from '../button/button.component';
import { BapsCard } from '../card/card.component';
import { BapsTag } from '../tag/tag.component';

/**
 * Card header — Untitled UI "Card headers": title + badge, avatar,
 * supporting text, actions and a dots menu. Each example binds [brand] from
 * the toolbar. Templates are the snippets' PrimeNG strings plus that binding.
 */
const brandOn = (template: string) =>
  template.replace(/<baps-card-header(?=[\s>])/, '<baps-card-header [brand]="brand"');

const meta: Meta<BapsCardHeader> = {
  title: 'Components/Molecules/Card Header',
  id: 'components-card-header',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsCardHeader,
  decorators: [moduleMetadata({ imports: [BapsCardHeader, BapsCard, BapsButton, BapsTag] })],
  argTypes: {
    brand: { control: 'select', options: ['mybky', 'sampark'] },
    menu: { control: 'boolean' },
    divider: { control: 'boolean' },
    avatarLabel: { control: 'text' },
  },
};

export default meta;

type Story = StoryObj<BapsCardHeader>;

export const Playground: Story = {
  args: { title: 'Sabha attendance', description: 'Last 7 days, all mandirs.', menu: true, divider: true },
  render: (args) => ({
    props: { ...args, onMenuClick: action('menuClick') },
    template: `
      <baps-card padding="none">
        <baps-card-header [brand]="brand" [title]="title" [description]="description" [avatarLabel]="avatarLabel"
          [menu]="menu" [divider]="divider" (menuClick)="onMenuClick($event)">
          <baps-tag cardHeaderBadge [rounded]="true" severity="success" value="Live" />
        </baps-card-header>
      </baps-card>
    `,
  }),
};

/** Title with a rounded badge, supporting text under it. */
export const TitleAndBadge: Story = {
  render: (args) => ({ props: args, template: brandOn(S['TitleAndBadge'].primeng ?? '') }),
};

/** A 48px avatar leads the title. */
export const WithAvatar: Story = {
  render: (args) => ({ props: args, template: brandOn(S['WithAvatar'].primeng ?? '') }),
};

/** Trailing actions and the dots menu. */
export const WithActions: Story = {
  render: (args) => ({ props: args, template: brandOn(S['WithActions'].primeng ?? '') }),
};

/** Title only, no divider, dots menu. */
export const TitleOnly: Story = {
  render: (args) => ({ props: args, template: brandOn(S['TitleOnly'].primeng ?? '') }),
};
