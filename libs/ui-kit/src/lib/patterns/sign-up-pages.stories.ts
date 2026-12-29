import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { SharedModule } from 'primeng/api';
import { BapsAvatar } from '../components/avatar/avatar.component';
import { BapsButton } from '../components/button/button.component';
import { BapsCard } from '../components/card/card.component';
import { BapsCarousel } from '../components/carousel/carousel.component';
import { BapsCheckbox } from '../components/checkbox/checkbox.component';
import { BapsDivider } from '../components/divider/divider.component';
import { BapsFeaturedIcon } from '../components/featured-icon/featured-icon.component';
import { BapsInputText } from '../components/form-field/directives/input-text.directive';
import { BapsIllustration } from '../components/illustration/illustration.component';
import { BapsInputOtp } from '../components/input-otp/input-otp.component';
import { BapsLink } from '../components/link/link.component';
import { BapsPassword } from '../components/password/password.component';
import { BapsSkeleton } from '../components/skeleton/skeleton.component';
import { BapsSocialButton } from '../components/social-button/social-button.component';
import { signUpPageSnippets as S, SHARED_PAGE_QUOTES } from './shared-pages.snippets';

/**
 * Sign up pages — the 21 Untitled UI sign up examples, built from baps-* parts
 * and the .baps-auth layout classes (styles/components/shared-pages).
 *
 * Templates are the snippets' Angular strings, so the canvas is the code. No
 * brand is passed: the toolbar's design-system scope drives every part.
 */
const meta: Meta = {
  title: 'Patterns/Sign up',
  tags: ['ds:mybky', 'ds:sampark'],
  parameters: { layout: 'fullscreen' },
  decorators: [
    moduleMetadata({
      imports: [
        SharedModule, BapsAvatar, BapsButton, BapsCard, BapsCarousel, BapsCheckbox, BapsDivider, BapsFeaturedIcon,
        BapsInputText, BapsIllustration, BapsInputOtp, BapsLink, BapsPassword, BapsSkeleton, BapsSocialButton,
      ],
    }),
  ],
};

export default meta;
type Story = StoryObj;

/** Logo, name / email / password, Get started and Google, log-in link. */
export const Simple: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['Simple'].primeng ?? '' }),
};

/** The simple form under a top bar with logo, links and log in / sign up. */
export const SimpleHeaderNavigation: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['SimpleHeaderNavigation'].primeng ?? '' }),
};

/** Step 2 of 4 with icon steps above the form. */
export const Progress01: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['Progress01'].primeng ?? '' }),
};

/** Form left, a product frame on the grey aside. */
export const SplitMockup: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['SplitMockup'].primeng ?? '' }),
};

/** Form left, an inset photo right. */
export const SplitImage: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['SplitImage'].primeng ?? '' }),
};

/** Form left, the product frame on the brand-coloured aside. */
export const SplitAppMockup: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['SplitAppMockup'].primeng ?? '' }),
};

/** Form left, rotating volunteer quotes on the grey aside. */
export const SplitQuoteCarousel: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['SplitQuoteCarousel'].primeng ?? '' }),
};

/** Get started followed by Google, Facebook and Apple. */
export const SimpleSocialLogins: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['SimpleSocialLogins'].primeng ?? '' }),
};

/** Header above, the form inside baps-card. */
export const CardSeparated: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['CardSeparated'].primeng ?? '' }),
};

/** Step 2 of 4 with a segmented bar under the form. */
export const Progress02: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['Progress02'].primeng ?? '' }),
};

/** Form left, a quote above the product frame. */
export const SplitMockupQuote: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['SplitMockupQuote'].primeng ?? '' }),
};

/** Full photo on the left with a quote on a scrim, form right. */
export const SplitQuoteImage01: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['SplitQuoteImage01'].primeng ?? '' }),
};

/** Form left, brand aside with a pointer and one line of encouragement. */
export const SplitArrow: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['SplitArrow'].primeng ?? '' }),
};

/** Vertical steps with a second line in a side column. */
export const SidebarProgress01: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['SidebarProgress01'].primeng ?? '' }),
};

/** Icon-only social buttons first, then "or", then the form. */
export const SimpleSocialLoginLeading: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['SimpleSocialLoginLeading'].primeng ?? '' }),
};

/** Header and form together in one baps-card. */
export const CardCombined: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['CardCombined'].primeng ?? '' }),
};

/** Step 2 of 4 with icon steps that carry a second line. */
export const Progress03: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['Progress03'].primeng ?? '' }),
};

/** Form left, rotating quotes on the brand-coloured aside. */
export const SplitCarousel: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['SplitCarousel'].primeng ?? '' }),
};

/** Form left, inset photo with a quote on a scrim. */
export const SplitQuoteImage02: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['SplitQuoteImage02'].primeng ?? '' }),
};

/** Form left, a full-bleed photo right. */
export const SplitImageBackground: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['SplitImageBackground'].primeng ?? '' }),
};

/** Vertical steps, labels only, in a side column. */
export const SidebarProgress02: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['SidebarProgress02'].primeng ?? '' }),
};
