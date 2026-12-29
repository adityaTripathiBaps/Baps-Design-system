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
import { verificationPageSnippets as S, SHARED_PAGE_QUOTES } from './shared-pages.snippets';

/**
 * Email verification — Untitled UI steps 1 to 3: check email, enter the code, verified.
 *
 * Templates are the snippets' Angular strings, so the canvas is the code. No
 * brand is passed: the toolbar's design-system scope drives every part.
 */
const meta: Meta = {
  title: 'Patterns/Verification',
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

/** Step 1: the link went out; enter the code by hand or resend. */
export const CheckEmail: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['CheckEmail'].primeng ?? '' }),
};

/** Step 2: a 4-digit baps-input-otp. Each digit is named "Digit n of 4" by the component. */
export const EnterCode: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['EnterCode'].primeng ?? '' }),
};

/** Step 3: verified, continue. */
export const Success: Story = {
  render: () => ({ props: { quotes: SHARED_PAGE_QUOTES }, template: S['Success'].primeng ?? '' }),
};
