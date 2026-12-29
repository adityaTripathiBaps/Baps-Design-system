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
import { emailTemplateSnippets as S, SHARED_PAGE_QUOTES } from './shared-pages.snippets';

/**
 * Email templates — the 10 Untitled UI emails as a visual reference.
 * A real send needs inlined, table-based HTML: see the docs page.
 *
 * Templates are the snippets' Angular strings, so the canvas is the code. No
 * brand is passed: the toolbar's design-system scope drives every part.
 */
const meta: Meta = {
  title: 'Patterns/Email templates',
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

/** Logo, greeting, first shift, one button, sign-off, footer. */
export const SimpleWelcome01: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['SimpleWelcome01'].primeng ?? '' }),
};

/** The code digit by digit, with how long it works. */
export const SimpleVerification: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['SimpleVerification'].primeng ?? '' }),
};

/** Title, then a linked video thumbnail, then the text. */
export const VideoWelcome02: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['VideoWelcome02'].primeng ?? '' }),
};

/** Centred title, product frame, one button. */
export const Mockup02: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['Mockup02'].primeng ?? '' }),
};

/** The simple welcome, centred, with a title. */
export const SimpleWelcome02: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['SimpleWelcome02'].primeng ?? '' }),
};

/** A hero photo above the welcome. */
export const ImageWelcome: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['ImageWelcome'].primeng ?? '' }),
};

/** Centred, video first. */
export const VideoWelcome03: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['VideoWelcome03'].primeng ?? '' }),
};

/** Inviter avatar, invite line, Accept the invite. */
export const SimpleInvite: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['SimpleInvite'].primeng ?? '' }),
};

/** Video under the logo, then the letter. */
export const VideoWelcome01: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['VideoWelcome01'].primeng ?? '' }),
};

/** Letter with a product frame before the button. */
export const Mockup01: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['Mockup01'].primeng ?? '' }),
};
