import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';

import { BAPS_CREDIT_CARD_TYPES, BapsCreditCard, type BapsCreditCardType } from './credit-card.component';

/**
 * Credit card — Untitled UI "Credit card": all thirteen faces, sizes and
 * customisation. Colours follow the brand toolbar; no story pins a brand.
 */
const meta: Meta<BapsCreditCard> = {
  title: 'Components/Atoms/Credit Card',
  id: 'components-credit-card',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsCreditCard,
  decorators: [moduleMetadata({ imports: [BapsCreditCard] })],
  argTypes: {
    type: { control: 'select', options: [...BAPS_CREDIT_CARD_TYPES] },
    width: { control: { type: 'range', min: 200, max: 480, step: 4 } },
    company: { control: 'text' },
    cardNumber: { control: 'text' },
    cardHolder: { control: 'text' },
    cardExpiration: { control: 'text' },
  },
  args: {
    type: 'brand-dark',
    company: 'BAPS Charities',
    cardNumber: '•••• •••• •••• 2100',
    cardHolder: 'Nilesh Patel',
    cardExpiration: '08/29',
    width: 316,
  },
};

export default meta;

type Story = StoryObj<BapsCreditCard>;

export const Playground: Story = {
  render: (args) => ({
    props: args,
    template: `<baps-credit-card [type]="type" [company]="company" [cardNumber]="cardNumber" [cardHolder]="cardHolder" [cardExpiration]="cardExpiration" [width]="width" />`,
  }),
};

/** A saved payment method on the donation page, beside the fund it pays into. */
export const Example: Story = {
  render: () => ({
    template: `
      <div style="display:flex; flex-wrap:wrap; align-items:center; gap:1.5rem">
        <baps-credit-card company="BAPS Charities" cardNumber="•••• •••• •••• 2100" cardHolder="Nilesh Patel" cardExpiration="08/29" />
        <div style="display:flex; flex-direction:column; gap:0.25rem; max-width:16rem">
          <strong>Annadan Seva, monthly</strong>
          <span>₹ 2,100 on the 5th of each month. Next payment 5 January 2027.</span>
        </div>
      </div>
    `,
  }),
};

/* One story per face. The template is literal per story, so Show code is paste-ready. */
const face = (type: BapsCreditCardType, backdrop = false): Story => ({
  render: () => ({
    template: backdrop
      ? `<div style="display:inline-flex; padding:var(--space-3); background:linear-gradient(135deg, var(--color-accent-slate-700), var(--color-accent-indigo-500))">
  <baps-credit-card type="${type}" company="BAPS Charities" cardNumber="•••• •••• •••• 2100" cardHolder="Nilesh Patel" cardExpiration="08/29" />
</div>`
      : `<baps-credit-card type="${type}" company="BAPS Charities" cardNumber="•••• •••• •••• 2100" cardHolder="Nilesh Patel" cardExpiration="08/29" />`,
  }),
});

/** brand-dark (default): the brand primary, darkest step to a lighter one. */
export const BrandDark: Story = face('brand-dark');
/** brand-light: the palest brand step with dark ink. */
export const BrandLight: Story = face('brand-light');
/** gray-dark: the brand's darkest neutrals. */
export const GrayDark: Story = face('gray-dark');
/** gray-light: a pale neutral with dark ink. */
export const GrayLight: Story = face('gray-light');
/** transparent: a light wash for use over a photo or a coloured panel. */
export const Transparent: Story = face('transparent', true);
/** transparent-gradient: the wash with four soft colour discs behind it. */
export const TransparentGradient: Story = face('transparent-gradient', true);
/** transparent-strip: the wash with a dark band across the bottom half. */
export const TransparentStrip: Story = face('transparent-strip', true);
/** gray-strip: pale neutral with a dark band across the bottom half. */
export const GrayStrip: Story = face('gray-strip');
/** gradient-strip: indigo-to-clay gradient with a dark band. */
export const GradientStrip: Story = face('gradient-strip');
/** salmon-strip: clay with a dark band. */
export const SalmonStrip: Story = face('salmon-strip');
/** gray-strip-vertical: the dark band runs down the left. */
export const GrayStripVertical: Story = face('gray-strip-vertical');
/** gradient-strip-vertical. */
export const GradientStripVertical: Story = face('gradient-strip-vertical');
/** salmon-strip-vertical. */
export const SalmonStripVertical: Story = face('salmon-strip-vertical');

/** The three transparent faces side by side over the same backdrop. */
export const TransparentVariants: Story = {
  render: () => ({
    template: `
      <div style="display:flex; flex-wrap:wrap; gap:1.5rem; padding:var(--space-6); background:linear-gradient(135deg, var(--color-accent-slate-700), var(--color-accent-indigo-500))">
        <baps-credit-card type="transparent" company="BAPS Charities" cardNumber="•••• •••• •••• 2100" cardHolder="Nilesh Patel" cardExpiration="08/29" />
        <baps-credit-card type="transparent-gradient" company="BAPS Charities" cardNumber="•••• •••• •••• 2100" cardHolder="Nilesh Patel" cardExpiration="08/29" />
        <baps-credit-card type="transparent-strip" company="BAPS Charities" cardNumber="•••• •••• •••• 2100" cardHolder="Nilesh Patel" cardExpiration="08/29" />
      </div>
    `,
  }),
};

/** width scales the whole face: 240, 316 (designed) and 400. */
export const Sizes: Story = {
  render: () => ({
    template: `
      <div style="display:flex; flex-wrap:wrap; align-items:flex-end; gap:1.5rem">
        <baps-credit-card [width]="240" company="BAPS Charities" cardNumber="•••• •••• •••• 2100" cardHolder="Nilesh Patel" cardExpiration="08/29" />
        <baps-credit-card [width]="316" company="BAPS Charities" cardNumber="•••• •••• •••• 2100" cardHolder="Nilesh Patel" cardExpiration="08/29" />
        <baps-credit-card [width]="400" company="BAPS Charities" cardNumber="•••• •••• •••• 2100" cardHolder="Nilesh Patel" cardExpiration="08/29" />
      </div>
    `,
  }),
};

/** Every text field is an input: a fund name, a masked number, a long name, an empty number. */
export const Customization: Story = {
  render: () => ({
    template: `
      <div style="display:flex; flex-wrap:wrap; gap:1.5rem">
        <baps-credit-card type="gray-light" company="Mandir Nirman Fund" cardNumber="•••• 4410" cardHolder="Hetal Shah" cardExpiration="11/28" />
        <baps-credit-card type="salmon-strip" company="Yuva Sabha" cardNumber="4111 2222 3333 4444" cardHolder="Bhaktipriya Krishnaprasad Upadhyay" cardExpiration="03/30" />
        <baps-credit-card type="gradient-strip-vertical" company="Seva volunteers" cardHolder="Arjun Mehta" cardExpiration="12/27" ariaLabel="Volunteer expense card for Arjun Mehta" />
      </div>
    `,
  }),
};
