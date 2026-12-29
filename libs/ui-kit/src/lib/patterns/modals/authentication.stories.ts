import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { FormsModule } from '@angular/forms';

import { BapsDialog } from '../../components/dialog/dialog.component';
import { BapsModalHeader } from '../../components/modal-header/modal-header.component';
import { BapsButton } from '../../components/button/button.component';
import { BapsFeaturedIcon } from '../../components/featured-icon/featured-icon.component';
import { BapsCheckbox } from '../../components/checkbox/checkbox.component';
import { BapsInputOtp } from '../../components/input-otp/input-otp.component';
import { BapsQrCode } from '../../components/qr-code/qr-code.component';
import { BapsSocialButton } from '../../components/social-button/social-button.component';
import { BapsDivider } from '../../components/divider/divider.component';
import { BapsLink } from '../../components/link/link.component';
import { BapsInputText } from '../../components/form-field/directives/input-text.directive';

/**
 * Untitled UI "Modals" — sign-in and verification: log in, two sign-ups, an
 * emailed code, two-factor set-up and a password re-prompt.
 *
 * The fields sit in a real `<form>` so Enter submits and password managers
 * recognise it; the submit button lives in the body with the form, the way
 * Untitled draws it, so no footer slot is used. Every input has a visible
 * label and an `autocomplete` token.
 */
const meta: Meta = {
  title: 'Patterns/Modals/Authentication',
  id: 'patterns-modals-authentication',
  tags: ['ds:mybky', 'ds:sampark'],
  decorators: [
    moduleMetadata({
      imports: [
        FormsModule,
        BapsDialog,
        BapsModalHeader,
        BapsButton,
        BapsFeaturedIcon,
        BapsCheckbox,
        BapsInputOtp,
        BapsQrCode,
        BapsSocialButton,
        BapsDivider,
        BapsLink,
        BapsInputText,
      ],
    }),
  ],
};

export default meta;
type Story = StoryObj;

/** Trigger plus modal; open on its own page, closed on the docs page. State lives on `ui`. */
const modal =
  (trigger: string, template: string, state: Record<string, unknown> = {}) =>
  (_args: unknown, context: { viewMode?: string }) => ({
    props: { ui: { open: context.viewMode === 'story', ...state } },
    template: `<baps-button label="${trigger}" severity="secondary" [outlined]="true" (click)="ui.open = true" />
${template}`,
  });

/** Untitled "Login": email, password, remember me, a forgot link, then two stacked routes in. */
export const Login: Story = {
  render: modal(
    'Log in',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="25rem" [closable]="true">
  <baps-modal-header dialog-title align="center" heading="Log in to Sampark" description="Welcome back. Enter your details to continue.">
    <baps-featured-icon modalHeaderMedia icon="user" severity="grey" theme="modern" size="lg" />
  </baps-modal-header>
  <form class="baps-modal-body" (ngSubmit)="ui.open = false">
    <div class="baps-modal-field">
      <label for="login-email">Email</label>
      <input id="login-email" name="email" type="email" autocomplete="email" bapsInputText placeholder="Enter your email" [(ngModel)]="ui.email" />
    </div>
    <div class="baps-modal-field">
      <label for="login-password">Password</label>
      <input id="login-password" name="password" type="password" autocomplete="current-password" bapsInputText [(ngModel)]="ui.password" />
    </div>
    <div class="baps-modal-split">
      <baps-checkbox name="remember" [binary]="true" [(ngModel)]="ui.remember" label="Remember me for 30 days" />
      <baps-link href="#">Forgot password</baps-link>
    </div>
    <div class="baps-modal-stack">
      <baps-button type="submit" label="Log in" />
      <baps-social-button social="google" label="Log in with Google" />
    </div>
  </form>
</baps-dialog>`,
    { email: '', password: '', remember: false },
  ),
};

/** Untitled "Signup 01": name, email and password with its rule shown before it is broken. */
export const Signup01: Story = {
  render: modal(
    'Sign up',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="25rem" [closable]="true">
  <baps-modal-header dialog-title align="center" heading="Create your account" description="Join the volunteer portal for your mandir.">
    <baps-featured-icon modalHeaderMedia icon="user-plus" severity="grey" theme="modern" size="lg" />
  </baps-modal-header>
  <form class="baps-modal-body" (ngSubmit)="ui.open = false">
    <div class="baps-modal-field">
      <label for="signup-name">Full name</label>
      <input id="signup-name" name="name" autocomplete="name" bapsInputText placeholder="Enter your name" [(ngModel)]="ui.name" />
    </div>
    <div class="baps-modal-field">
      <label for="signup-email">Email</label>
      <input id="signup-email" name="email" type="email" autocomplete="email" bapsInputText placeholder="Enter your email" [(ngModel)]="ui.email" />
    </div>
    <div class="baps-modal-field">
      <label for="signup-password">Password</label>
      <input id="signup-password" name="password" type="password" autocomplete="new-password" aria-describedby="signup-password-hint" bapsInputText [(ngModel)]="ui.password" />
      <p id="signup-password-hint" class="baps-modal-hint">At least 8 characters.</p>
    </div>
    <div class="baps-modal-stack">
      <baps-button type="submit" label="Create account" />
      <baps-social-button social="google" label="Sign up with Google" />
    </div>
  </form>
</baps-dialog>`,
    { name: '', email: '', password: '' },
  ),
};

/** Untitled "Signup 02": one email field, then an "or" rule and three social routes. */
export const Signup02: Story = {
  render: modal(
    'Sign up',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="25rem" [closable]="true">
  <baps-modal-header dialog-title align="center" heading="Create your account" description="Sign up in a minute. You can add your mandir later.">
    <baps-featured-icon modalHeaderMedia icon="user-plus" severity="grey" theme="modern" size="lg" />
  </baps-modal-header>
  <form class="baps-modal-body" (ngSubmit)="ui.open = false">
    <div class="baps-modal-stack">
      <input name="email" type="email" autocomplete="email" aria-label="Email" bapsInputText placeholder="Enter your email" [(ngModel)]="ui.email" />
      <baps-button type="submit" label="Get started" />
    </div>
    <baps-divider align="center">or</baps-divider>
    <div class="baps-modal-stack">
      <baps-social-button social="google" label="Sign up with Google" />
      <baps-social-button social="facebook" label="Sign up with Facebook" />
      <baps-social-button social="apple" label="Sign up with Apple" />
    </div>
  </form>
</baps-dialog>`,
    { email: '' },
  ),
};

/** Untitled "Verification code": a four-digit code sent to the address shown, with a resend link. */
export const VerificationCode: Story = {
  render: modal(
    'Verify email',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="25.5rem" [closable]="true">
  <baps-modal-header dialog-title align="center" heading="Check your email" description="We sent a code to nilesh.patel@example.org">
    <baps-featured-icon modalHeaderMedia icon="icon-mail" severity="grey" theme="modern" size="lg" />
  </baps-modal-header>
  <div class="baps-modal-body baps-modal-body--center">
    <baps-input-otp inputId="verify-code" [length]="4" [integerOnly]="true" size="lg" [(ngModel)]="ui.code" />
    <p class="baps-modal-hint">Did not get a code? <baps-link href="#">Resend</baps-link></p>
  </div>
  <div dialog-footer>
    <baps-button label="Cancel" severity="secondary" [outlined]="true" (click)="ui.open = false" />
    <baps-button label="Verify" (click)="ui.open = false" />
  </div>
</baps-dialog>`,
    { code: '' },
  ),
};

/**
 * Untitled "Two-factor code": scan a QR code with an authenticator app, then
 * enter the six-digit code it shows, split three and three.
 */
export const TwoFactorCode: Story = {
  render: modal(
    'Set up two-factor',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="32rem" [closable]="true">
  <baps-modal-header dialog-title align="center" heading="Set up two-factor authentication"
    description="Scan this QR code with your authenticator app, then enter the code it shows.">
    <baps-featured-icon modalHeaderMedia icon="shield-check" severity="grey" theme="modern" size="lg" />
  </baps-modal-header>
  <div class="baps-modal-body baps-modal-body--center">
    <baps-qr-code value="otpauth://totp/Sampark:nilesh.patel?secret=JBSWY3DPEHPK3PXP&amp;issuer=Sampark" ariaLabel="QR code for your authenticator app" />
    <div class="baps-modal-field">
      <label for="twofa-code">Verification code</label>
      <baps-input-otp inputId="twofa-code" [length]="6" [separator]="true" [integerOnly]="true" [(ngModel)]="ui.code" />
    </div>
    <p class="baps-modal-hint">Did not get a code? <baps-link href="#">Resend</baps-link></p>
  </div>
  <div dialog-footer>
    <baps-button label="Cancel" severity="secondary" [outlined]="true" (click)="ui.open = false" />
    <baps-button label="Confirm" (click)="ui.open = false" />
  </div>
</baps-dialog>`,
    { code: '' },
  ),
};

/** Untitled "Password prompt": confirm who you are before a sensitive change. */
export const PasswordPrompt: Story = {
  render: modal(
    'Change bank details',
    `<baps-dialog [(visible)]="ui.open" styleClass="baps-modal-panel" width="25rem" align="start" [closable]="true">
  <baps-modal-header dialog-title heading="Enter your password" description="Confirm it is you before changing the donation bank account.">
    <baps-featured-icon modalHeaderMedia icon="lock" severity="grey" theme="modern" size="md" />
  </baps-modal-header>
  <form class="baps-modal-body" (ngSubmit)="ui.open = false">
    <div class="baps-modal-field">
      <label for="prompt-user">Email or username</label>
      <input id="prompt-user" name="username" autocomplete="username" bapsInputText [(ngModel)]="ui.user" />
    </div>
    <div class="baps-modal-field">
      <label for="prompt-password">Password</label>
      <input id="prompt-password" name="password" type="password" autocomplete="current-password" bapsInputText [(ngModel)]="ui.password" />
    </div>
  </form>
  <div dialog-footer>
    <baps-button label="Cancel" severity="secondary" [outlined]="true" (click)="ui.open = false" />
    <baps-button label="Verify" (click)="ui.open = false" />
  </div>
</baps-dialog>`,
    { user: 'nilesh.patel@example.org', password: '' },
  ),
};
