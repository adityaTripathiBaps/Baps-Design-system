import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { action } from '@storybook/addon-actions';
import { Tab, TabList, Tabs } from 'primeng/tabs';

import { BapsSectionHeader } from './section-header.component';
import { sectionHeaderSnippets as S } from './section-header.snippets';
import { BapsButton } from '../button/button.component';
import { BapsButtonGroup } from '../button-group/button-group.component';
import { BapsInputText } from '../form-field/directives/input-text.directive';

/**
 * Section header — Untitled UI "Section headers": buttons, search, button
 * group, tabs, dots menu, description and divider. Each example binds [brand]
 * from the toolbar. Templates are the snippets' PrimeNG strings plus that binding.
 */
const brandOn = (template: string) =>
  template.replace('<baps-section-header ', '<baps-section-header [brand]="brand" ');

const meta: Meta<BapsSectionHeader> = {
  title: 'Components/Molecules/Section Header',
  id: 'components-section-header',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsSectionHeader,
  decorators: [
    moduleMetadata({ imports: [BapsSectionHeader, BapsButton, BapsButtonGroup, BapsInputText, Tabs, TabList, Tab] }),
  ],
  argTypes: {
    brand: { control: 'select', options: ['mybky', 'sampark'] },
    menu: { control: 'boolean' },
    divider: { control: 'boolean' },
  },
};

export default meta;

type Story = StoryObj<BapsSectionHeader>;

export const Playground: Story = {
  args: { title: 'Seva teams', description: 'Who serves where this weekend.', menu: true, divider: true },
  render: (args) => ({
    props: { ...args, onMenuClick: action('menuClick') },
    template: `
      <baps-section-header [brand]="brand" [title]="title" [description]="description" [menu]="menu"
        [divider]="divider" (menuClick)="onMenuClick($event)">
        <baps-button sectionHeaderActions label="Add team" icon="plus" />
      </baps-section-header>
    `,
  }),
};

/** A secondary and a primary action. */
export const WithButtons: Story = {
  render: (args) => ({ props: args, template: brandOn(S['WithButtons'].primeng ?? '') }),
};

/** A search field in place of actions. */
export const WithSearch: Story = {
  render: (args) => ({ props: args, template: brandOn(S['WithSearch'].primeng ?? '') }),
};

/** A baps-button-group, the current segment pressed. */
export const WithButtonGroup: Story = {
  render: (args) => ({ props: args, template: brandOn(S['WithButtonGroup'].primeng ?? '') }),
};

/** Tabs under the heading row; the tab strip's own line replaces the divider. */
export const WithTabs: Story = {
  render: (args) => ({ props: args, template: brandOn(S['WithTabs'].primeng ?? '') }),
};

/** The dots button alone; open your menu from menuClick. */
export const WithMenu: Story = {
  render: (args) => ({
    props: { ...args, onMenuClick: action('menuClick') },
    template: brandOn(S['WithMenu'].primeng ?? '').replace(' />', ' (menuClick)="onMenuClick($event)" />'),
  }),
};
