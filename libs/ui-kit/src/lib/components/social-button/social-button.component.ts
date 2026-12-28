import { Component, Input, ViewEncapsulation, inject } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { DomSanitizer, type SafeHtml } from '@angular/platform-browser';

import { SOCIAL_LOGOS, type BapsSocialLogo } from './social-logos';

/**
 * baps-social-button — "Sign in with …" for a third-party account.
 *
 * Untitled UI "Social button" (Figma zXcpCj6tGToI8RVYKsSZll, 1256:130788),
 * matched exactly, colours included: each button wears the provider's own
 * colours, which neither BAPS brand may restyle. See
 * ../../styles/components/social-button/_social-button.scss.
 *
 * ## Usage
 *   <baps-social-button social="google" (click)="signIn('google')" />
 *   <baps-social-button social="apple" theme="color" label="Sign up with Apple" />
 *   <baps-social-button social="facebook" [iconOnly]="true" />
 *   <baps-social-button social="google" size="md" href="/auth/google" />
 *
 * Renders a real <button type="button">, or an <a> when `href` is set.
 * Icon-only keeps the label as its accessible name.
 */
export type BapsSocial = 'google' | 'facebook' | 'apple' | 'twitter' | 'figma' | 'dribbble';
/**
 * brand: the provider's colour fill (Google stays white, as its rules ask) ·
 * color-brand: white with the colour logo · color: white with a grey logo.
 * gray: Untitled's name for `color` (white, grey logo); renders the same.
 * Untitled "brand" = brand, Untitled "color" = color-brand.
 */
export type BapsSocialTheme = 'brand' | 'color-brand' | 'color' | 'gray';
/** lg: 44px, 16/24 text, 24px logo (Figma) · md: Untitled md, 40px, 14/20 text, 16px logo. */
export type BapsSocialSize = 'md' | 'lg';

type BapsSocialLogoTheme = Exclude<BapsSocialTheme, 'gray'>;

const PROVIDER: Record<BapsSocial, string> = {
  google: 'Google',
  facebook: 'Facebook',
  apple: 'Apple',
  twitter: 'Twitter',
  figma: 'Figma',
  dribbble: 'Dribbble',
};

/** Which logo each theme shows, as drawn in the Figma set. */
const LOGO: Record<BapsSocial, Record<BapsSocialLogoTheme, BapsSocialLogo>> = {
  google: { brand: 'google-brand', 'color-brand': 'google-brand', color: 'google-gray' },
  facebook: { brand: 'facebook-white', 'color-brand': 'facebook-color', color: 'facebook-gray' },
  apple: { brand: 'apple-white', 'color-brand': 'apple-black', color: 'apple-gray' },
  twitter: { brand: 'twitter-white', 'color-brand': 'x-brand', color: 'x-gray' },
  figma: { brand: 'figma-brand', 'color-brand': 'figma-brand', color: 'figma-gray' },
  dribbble: { brand: 'dribbble-white', 'color-brand': 'dribbble-brand', color: 'dribbble-gray' },
};

export function bapsSocialLabel(social: BapsSocial): string {
  return `Sign in with ${PROVIDER[social]}`;
}

export function bapsSocialLogo(social: BapsSocial, theme: BapsSocialTheme): string {
  return SOCIAL_LOGOS[LOGO[social][theme === 'gray' ? 'color' : theme]];
}

@Component({
  selector: 'baps-social-button',
  imports: [NgTemplateOutlet],
  template: `
    <ng-template #content>
      <span class="baps-social-button__logo" aria-hidden="true" [innerHTML]="logo"></span>
      @if (!iconOnly) {
        <span class="baps-social-button__label">{{ text }}</span>
      }
    </ng-template>
    @if (href) {
      <!-- A disabled link drops its href, so it is not focusable or followable. -->
      <a
        class="baps-social-button__button"
        [attr.href]="disabled ? null : href"
        [attr.aria-disabled]="disabled ? 'true' : null"
        [attr.aria-label]="iconOnly ? text : null"
      >
        <ng-container [ngTemplateOutlet]="content" />
      </a>
    } @else {
      <button
        type="button"
        class="baps-social-button__button"
        [disabled]="disabled"
        [attr.aria-label]="iconOnly ? text : null"
      >
        <ng-container [ngTemplateOutlet]="content" />
      </button>
    }
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/social-button/_social-button.scss'],
  host: {
    '[class]': 'hostClasses',
  },
})
export class BapsSocialButton {
  private readonly sanitizer = inject(DomSanitizer);

  @Input({ required: true }) social!: BapsSocial;
  @Input() theme: BapsSocialTheme = 'brand';
  /** Logo only: 44px square (md: 40px). The label stays as the accessible name. */
  @Input() iconOnly = false;
  /** Defaults to "Sign in with" plus the provider name, e.g. "Sign in with Google". */
  @Input() label?: string;
  @Input() disabled = false;
  /** lg (default): 44px, as in Figma. md: Untitled md, 40px. */
  @Input() size: BapsSocialSize = 'lg';
  /** Renders an <a href> instead of a <button>, for a server-side sign-in route. */
  @Input() href?: string;

  get text(): string {
    return this.label || bapsSocialLabel(this.social);
  }

  // Constant, build-time SVG from social-logos.ts; never user input. Angular's
  // sanitiser would otherwise strip the <svg>.
  get logo(): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(bapsSocialLogo(this.social, this.theme));
  }

  get hostClasses(): string {
    return [
      `baps-social-button--${this.social}`,
      `baps-social-button--${this.theme}`,
      this.iconOnly ? 'baps-social-button--icon-only' : '',
      this.size === 'md' ? 'baps-social-button--md' : '',
    ]
      .filter(Boolean)
      .join(' ');
  }
}
