import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { action } from '@storybook/addon-actions';

import { BapsInlineCta } from './inline-cta.component';
import { inlineCtaSnippets as S } from './inline-cta.snippets';
import { BapsButton } from '../button/button.component';
import { BapsInputText } from '../form-field/directives/input-text.directive';

/**
 * Inline CTA — Untitled UI "Inline CTAs": with image, actions, email capture,
 * change plan, upgrade, payment method and receipt. Each example binds [brand]
 * from the toolbar. Templates are the snippets' PrimeNG strings plus that binding.
 */
const brandOn = (template: string) => template.replace(/<baps-inline-cta(?=[\s>])/, '<baps-inline-cta [brand]="brand"');

const narrow = (template: string) => `<div style="max-width: 32rem">${template}</div>`;

const meta: Meta<BapsInlineCta> = {
  title: 'Components/Molecules/Inline CTA',
  id: 'components-inline-cta',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsInlineCta,
  decorators: [moduleMetadata({ imports: [BapsInlineCta, BapsButton, BapsInputText] })],
  argTypes: {
    brand: { control: 'select', options: ['mybky', 'sampark'] },
    layout: { control: 'inline-radio', options: ['row', 'column'] },
    tinted: { control: 'boolean' },
    dismissible: { control: 'boolean' },
    icon: { control: 'text' },
  },
};

export default meta;

type Story = StoryObj<BapsInlineCta>;

export const Playground: Story = {
  args: {
    icon: 'calendar',
    title: 'Diwali seva sign-up is open',
    description: 'Choose a shift at Bochasan mandir before 20 October.',
    layout: 'row',
    tinted: false,
    dismissible: true,
  },
  render: (args) => ({
    props: { ...args, onDismissed: action('dismissed') },
    template: narrow(`
      <baps-inline-cta [brand]="brand" [icon]="icon" [title]="title" [description]="description" [layout]="layout"
        [tinted]="tinted" [dismissible]="dismissible" (dismissed)="onDismissed()">
        <baps-button inlineCtaActions label="Choose a shift" size="small" />
      </baps-inline-cta>
    `),
  }),
};

/** Image on top, a link pair under the text, dismissible. */
export const WithImage: Story = {
  render: (args) => ({
    props: { ...args, onDismissed: action('dismissed') },
    template: narrow(brandOn(S['WithImage'].primeng ?? '').replace('[dismissible]="true"', '[dismissible]="true" (dismissed)="onDismissed()"')),
  }),
};

/** Featured icon, text and two buttons. */
export const WithActions: Story = {
  render: (args) => ({ props: args, template: narrow(brandOn(S['WithActions'].primeng ?? '')) }),
};

/** An email field and button in the default slot. */
export const EmailCapture: Story = {
  render: (args) => ({ props: args, template: narrow(brandOn(S['EmailCapture'].primeng ?? '')) }),
};

/** Untitled "Change plan": the current recurring seva and a change button, tinted. */
export const ChangePlan: Story = {
  render: (args) => ({ props: args, template: narrow(brandOn(S['ChangePlan'].primeng ?? '')) }),
};

/** Untitled "Upgrade": a limit reached and a request link. */
export const Upgrade: Story = {
  render: (args) => ({ props: args, template: narrow(brandOn(S['Upgrade'].primeng ?? '')) }),
};

/** Untitled "Payment method": the saved card and an edit button. */
export const PaymentMethod: Story = {
  render: (args) => ({ props: args, template: narrow(brandOn(S['PaymentMethod'].primeng ?? '')) }),
};

/** Untitled "Receipt": the donation receipt and a download. */
export const Receipt: Story = {
  render: (args) => ({ props: args, template: narrow(brandOn(S['Receipt'].primeng ?? '')) }),
};
