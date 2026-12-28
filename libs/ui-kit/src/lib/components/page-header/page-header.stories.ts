import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { Tab, TabList, Tabs } from 'primeng/tabs';

import { BapsPageHeader } from './page-header.component';
import { pageHeaderSnippets as S } from './page-header.snippets';
import { BapsBreadcrumb } from '../breadcrumb/breadcrumb.component';
import { BapsButton } from '../button/button.component';
import { BapsInputText } from '../form-field/directives/input-text.directive';

/**
 * Page header — Untitled UI "Page headers" (simple, avatar, banner, banner
 * with avatar, centred) with breadcrumb, search, action and tab slots.
 * Each example binds [brand] from the toolbar, so the page shows one brand.
 * The templates are the snippets' PrimeNG strings plus that binding.
 */
const brandOn = (template: string) => template.replace('<baps-page-header ', '<baps-page-header [brand]="brand" ');

const meta: Meta<BapsPageHeader> = {
  title: 'Components/Organisms/Page Header',
  id: 'components-page-header',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsPageHeader,
  decorators: [
    moduleMetadata({ imports: [BapsPageHeader, BapsButton, BapsBreadcrumb, BapsInputText, Tabs, TabList, Tab] }),
  ],
  argTypes: {
    brand: { control: 'select', options: ['mybky', 'sampark'] },
    centered: { control: 'boolean' },
    banner: { control: 'boolean' },
    divider: { control: 'boolean' },
    avatarLabel: { control: 'text' },
  },
};

export default meta;

type Story = StoryObj<BapsPageHeader>;

export const Playground: Story = {
  args: {
    title: 'Volunteers',
    description: 'Everyone on seva for Diwali at Bochasan mandir.',
    centered: false,
    banner: false,
    divider: false,
  },
  render: (args) => ({
    props: args,
    template: `
      <baps-page-header [brand]="brand" [title]="title" [description]="description" [centered]="centered"
        [banner]="banner" [divider]="divider" [avatarLabel]="avatarLabel">
        <baps-button pageHeaderActions label="Add volunteer" icon="plus" />
      </baps-page-header>
    `,
  }),
};

/** Title, supporting text and two actions. */
export const Simple: Story = {
  render: (args) => ({ props: args, template: brandOn(S['Simple'].primeng ?? '') }),
};

/** Breadcrumbs above, search and an action on the right, tabs below, divider under. */
export const WithSlots: Story = {
  render: (args) => ({ props: args, template: brandOn(S['WithSlots'].primeng ?? '') }),
};

/** A 60px avatar beside the title, for a person or a mandir. */
export const WithAvatar: Story = {
  render: (args) => ({ props: args, template: brandOn(S['WithAvatar'].primeng ?? '') }),
};

/** A 240px banner above the title, in the brand tint unless bannerImage is set. */
export const Banner: Story = {
  render: (args) => ({ props: args, template: brandOn(S['Banner'].primeng ?? '') }),
};

/** A 96px avatar rising into the banner, for a profile page. */
export const BannerWithAvatar: Story = {
  render: (args) => ({ props: args, template: brandOn(S['BannerWithAvatar'].primeng ?? '') }),
};

/** Larger title, text and actions on the centre line, for a landing page. */
export const Centered: Story = {
  render: (args) => ({ props: args, template: brandOn(S['Centered'].primeng ?? '') }),
};
