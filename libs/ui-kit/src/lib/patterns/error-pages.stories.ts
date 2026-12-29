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
import { errorPageSnippets as S, SHARED_PAGE_QUOTES } from './shared-pages.snippets';

/**
 * 404 and error pages — the 14 Untitled UI 404 sections, including the maintenance screen.
 *
 * Templates are the snippets' Angular strings, so the canvas is the code. No
 * brand is passed: the toolbar's design-system scope drives every part.
 */
const meta: Meta = {
  title: 'Patterns/Error pages',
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

/** Centred eyebrow, title, text, Go back and Take me home. */
export const Simple01: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['Simple01'].primeng ?? '' }),
};

/** Centred, with a featured search icon above. */
export const Simple04: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['Simple04'].primeng ?? '' }),
};

/** Text left, photo right. */
export const SplitImage01: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['SplitImage01'].primeng ?? '' }),
};

/** Photo left, text right. */
export const SplitImage04: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['SplitImage04'].primeng ?? '' }),
};

/** A baps-illustration above the centred text. */
export const Illustration01: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['Illustration01'].primeng ?? '' }),
};

/** Centred, with a site search in place of the buttons. */
export const Simple02: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['Simple02'].primeng ?? '' }),
};

/** Start-aligned text and buttons. */
export const Simple05: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['Simple05'].primeng ?? '' }),
};

/** Text and search left, photo right. */
export const SplitImage02: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['SplitImage02'].primeng ?? '' }),
};

/** Text left, inset photo right. */
export const SplitImage05: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['SplitImage05'].primeng ?? '' }),
};

/** Text left, illustration right. */
export const Illustration02: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['Illustration02'].primeng ?? '' }),
};

/** Centred, with three helpful-link cards below. */
export const Simple03: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['Simple03'].primeng ?? '' }),
};

/** Start-aligned, with a stacked list of helpful links. */
export const Simple06: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['Simple06'].primeng ?? '' }),
};

/** Helpful links left, inset photo right. */
export const SplitImage03: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['SplitImage03'].primeng ?? '' }),
};

/** Under maintenance: when it is back, a notify field, and a product frame. */
export const ScreenMockup: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['ScreenMockup'].primeng ?? '' }),
};
