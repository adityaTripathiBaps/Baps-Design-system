import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';

import { BapsSectionFooter } from './section-footer.component';
import { sectionFooterSnippets as S } from './section-footer.snippets';
import { BapsButton } from '../button/button.component';
import { BapsButtonGroup } from '../button-group/button-group.component';
import { BapsCard } from '../card/card.component';

/**
 * Section footer — Untitled UI "Section footers": divider + buttons, card
 * footer, with a button group, left or right aligned. Each example binds
 * [brand] from the toolbar. Templates are the snippets' PrimeNG strings plus that binding.
 */
const brandOn = (template: string) =>
  template.replace(/<baps-section-footer(?=[\s>])/, '<baps-section-footer [brand]="brand"');

const meta: Meta<BapsSectionFooter> = {
  title: 'Components/Molecules/Section Footer',
  id: 'components-section-footer',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsSectionFooter,
  decorators: [moduleMetadata({ imports: [BapsSectionFooter, BapsButton, BapsButtonGroup, BapsCard] })],
  argTypes: {
    brand: { control: 'select', options: ['mybky', 'sampark'] },
    variant: { control: 'inline-radio', options: ['section', 'card'] },
    align: { control: 'inline-radio', options: ['end', 'start'] },
    divider: { control: 'boolean' },
  },
};

export default meta;

type Story = StoryObj<BapsSectionFooter>;

export const Playground: Story = {
  args: { variant: 'section', align: 'end', divider: true },
  render: (args) => ({
    props: args,
    template: `
      <baps-section-footer [brand]="brand" [variant]="variant" [align]="align" [divider]="divider">
        <baps-button label="Cancel" severity="secondary" [outlined]="true" />
        <baps-button label="Save changes" />
      </baps-section-footer>
    `,
  }),
};

/** A hairline, then Cancel and Save on the right. */
export const Section: Story = {
  render: (args) => ({ props: args, template: brandOn(S['Section'].primeng ?? '') }),
};

/** The footer strip of a baps-card: a link on the left, an action on the right. */
export const CardFooter: Story = {
  render: (args) => ({ props: args, template: brandOn(S['CardFooter'].primeng ?? '') }),
};

/** A button group opposite the primary action. */
export const WithButtonGroup: Story = {
  render: (args) => ({ props: args, template: brandOn(S['WithButtonGroup'].primeng ?? '') }),
};

/** align="start": the buttons sit left, primary first. */
export const AlignStart: Story = {
  render: (args) => ({ props: args, template: brandOn(S['AlignStart'].primeng ?? '') }),
};
