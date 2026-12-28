import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';

import { BapsIcon } from '../icon/icon.component';
import { BapsIllustration, type BapsIllustrationSize, type BapsIllustrationType } from './illustration.component';

/**
 * Illustration — Untitled UI "Illustrations": box, cloud, documents and
 * credit card at sm, md and lg, with the badge default, overridden or
 * removed. The art is the kit's own; colours follow the brand toolbar.
 */
const meta: Meta<BapsIllustration> = {
  title: 'Components/Atoms/Illustration',
  id: 'components-illustration',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsIllustration,
  decorators: [moduleMetadata({ imports: [BapsIllustration, BapsIcon] })],
  argTypes: {
    type: { control: 'inline-radio', options: ['box', 'cloud', 'documents', 'credit-card'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    icon: { control: 'text' },
    ariaLabel: { control: 'text' },
  },
  args: {
    type: 'cloud',
    size: 'lg',
  },
};

export default meta;

type Story = StoryObj<BapsIllustration>;

export const Playground: Story = {
  render: (args) => ({
    props: args,
    template: `<baps-illustration [type]="type" [size]="size" [icon]="icon" [ariaLabel]="ariaLabel" />`,
  }),
};

/** An empty search on the volunteer directory: picture, heading, one line, one action. */
export const Example: Story = {
  render: () => ({
    template: `
      <div style="display:flex; flex-direction:column; align-items:center; gap:1rem; max-width:22rem; text-align:center">
        <baps-illustration type="cloud" size="md" />
        <div style="display:flex; flex-direction:column; gap:0.25rem">
          <strong>No volunteers found</strong>
          <span>No one matches "Yuva parking seva". Check the spelling or clear the filters.</span>
        </div>
      </div>
    `,
  }),
};

const one = (type: BapsIllustrationType, size: BapsIllustrationSize): Story => ({
  render: () => ({ template: `<baps-illustration type="${type}" size="${size}" />` }),
});

/** Box, sm (152 x 126, 48px badge). Default badge: upload. */
export const BoxSm: Story = one('box', 'sm');
/** Box, md (172 x 148, 56px badge). */
export const BoxMd: Story = one('box', 'md');
/** Box, lg (220 x 181, 56px badge). */
export const BoxLg: Story = one('box', 'lg');
/** Cloud, sm. Default badge: search. */
export const CloudSm: Story = one('cloud', 'sm');
/** Cloud, md. */
export const CloudMd: Story = one('cloud', 'md');
/** Cloud, lg. */
export const CloudLg: Story = one('cloud', 'lg');
/** Documents, sm. Default badge: upload. */
export const DocumentsSm: Story = one('documents', 'sm');
/** Documents, md. */
export const DocumentsMd: Story = one('documents', 'md');
/** Documents, lg. */
export const DocumentsLg: Story = one('documents', 'lg');
/** Credit card, sm. Default badge: alert. */
export const CreditCardSm: Story = one('credit-card', 'sm');
/** Credit card, md. */
export const CreditCardMd: Story = one('credit-card', 'md');
/** Credit card, lg. */
export const CreditCardLg: Story = one('credit-card', 'lg');

/** icon swaps the glyph by name; projected content replaces it with anything. */
export const BadgeOverride: Story = {
  render: () => ({
    template: `
      <div style="display:flex; flex-wrap:wrap; align-items:flex-end; gap:2rem">
        <baps-illustration type="box" size="md" icon="gift" />
        <baps-illustration type="cloud" size="md">
          <baps-icon name="map-pin" [size]="28" />
        </baps-illustration>
      </div>
    `,
  }),
};

/** icon="none" removes the badge. */
export const NoBadge: Story = {
  render: () => ({
    template: `
      <div style="display:flex; flex-wrap:wrap; align-items:flex-end; gap:2rem">
        <baps-illustration type="documents" size="md" icon="none" />
        <baps-illustration type="credit-card" size="md" icon="none" />
      </div>
    `,
  }),
};
