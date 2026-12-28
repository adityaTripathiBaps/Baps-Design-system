/**
 * Framework snippets for the Social Button docs page.
 *
 *   social="google"       -> baps-social-button--google   google | facebook | apple | twitter | figma | dribbble
 *   theme="brand"         -> baps-social-button--brand    brand | color-brand | color | gray (= color)
 *   size="md"             -> baps-social-button--md       (lg, the default, adds no class)
 *   href="…"              -> <a class="baps-social-button__button" href="…"> instead of <button>
 *   [iconOnly]="true"     -> baps-social-button--icon-only (aria-label = the label)
 *
 * No `.p-*` selector: the Custom markup is what the component renders. The
 * logo SVG is long, so the Custom tab shows one button with the logo
 * exported as SOCIAL_LOGOS from either package.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';
import { SOCIAL_LOGOS } from './social-logos';

export type { SnippetSet };

const SETUP = `${setupFor('social-button', false, '@org/ui-kit-react/styles')}

import { BapsSocialButton } from '@org/ui-kit-react';`;

const examples = (name: string, jsx: string): Pick<SnippetSet, 'react' | 'next'> => ({
  react: `${SETUP}

export function ${name}() {
  return (
${jsx}
  );
}`,
  next: `'use client'; /* onClick handlers need a client component. */

${SETUP}

export default function ${name}() {
  return (
${jsx}
  );
}`,
});

const raw = (classes: string, logo: keyof typeof SOCIAL_LOGOS, label: string) =>
  `<baps-social-button class="${classes}">
  <button type="button" class="baps-social-button__button">
    <span class="baps-social-button__logo" aria-hidden="true">${SOCIAL_LOGOS[logo]}</span>
    <span class="baps-social-button__label">${label}</span>
  </button>
</baps-social-button>`;

const grid = (theme: string) => ({
  primeng: `@for (s of ['google', 'facebook', 'apple', 'twitter', 'figma', 'dribbble']; track s) {
  <baps-social-button [social]="s" theme="${theme}" />
  <baps-social-button [social]="s" theme="${theme}" [iconOnly]="true" />
}`,
  ...examples(
    'SocialButtons',
    `    <div style={{ display: 'grid', gridTemplateColumns: 'max-content max-content', gap: '1rem 1.5rem' }}>
      {['google', 'facebook', 'apple', 'twitter', 'figma', 'dribbble'].flatMap((s) => [
        <BapsSocialButton key={s} social={s} theme="${theme}" />,
        <BapsSocialButton key={s + '-icon'} social={s} theme="${theme}" iconOnly />,
      ])}
    </div>`,
  ),
});

export const socialButtonSnippets: Record<string, SnippetSet> = {
  Playground: {
    primeng: `<baps-social-button social="google" (click)="signIn('google')" />`,
    custom: raw('baps-social-button--google baps-social-button--brand', 'google-brand', 'Sign in with Google'),
    ...examples('GoogleSignIn', `    <BapsSocialButton social="google" onClick={() => signIn('google')} />`),
    interactive: true,
  },
  Example: {
    primeng: `<div style="display:grid; gap:0.75rem; max-width:22.5rem">
  <baps-social-button social="google" (click)="signIn('google')" />
  <baps-social-button social="facebook" (click)="signIn('facebook')" />
  <baps-social-button social="apple" (click)="signIn('apple')" />
</div>`,
    ...examples(
      'SignInOptions',
      `    <div style={{ display: 'grid', gap: '0.75rem', maxWidth: '22.5rem' }}>
      <BapsSocialButton social="google" onClick={() => signIn('google')} />
      <BapsSocialButton social="facebook" onClick={() => signIn('facebook')} />
      <BapsSocialButton social="apple" onClick={() => signIn('apple')} />
    </div>`,
    ),
    interactive: true,
  },
  Brand: {
    ...grid('brand'),
    custom: raw('baps-social-button--facebook baps-social-button--brand', 'facebook-white', 'Sign in with Facebook'),
  },
  ColorBrand: {
    ...grid('color-brand'),
    custom: raw('baps-social-button--apple baps-social-button--color-brand', 'apple-black', 'Sign in with Apple'),
  },
  Color: {
    ...grid('color'),
    custom: raw('baps-social-button--dribbble baps-social-button--color', 'dribbble-gray', 'Sign in with Dribbble'),
  },
  IconOnly: {
    primeng: `<baps-social-button social="google" theme="color-brand" [iconOnly]="true" />
<baps-social-button social="facebook" theme="color-brand" [iconOnly]="true" />
<baps-social-button social="apple" theme="color-brand" [iconOnly]="true" />`,
    ...examples(
      'SocialIconRow',
      `    <div style={{ display: 'flex', gap: '0.75rem' }}>
      <BapsSocialButton social="google" theme="color-brand" iconOnly />
      <BapsSocialButton social="facebook" theme="color-brand" iconOnly />
      <BapsSocialButton social="apple" theme="color-brand" iconOnly />
    </div>`,
    ),
  },
  Gray: {
    ...grid('gray'),
    custom: raw('baps-social-button--google baps-social-button--gray', 'google-gray', 'Sign in with Google'),
  },
  Sizes: {
    primeng: `<baps-social-button social="google" theme="color-brand" size="lg" />
<baps-social-button social="google" theme="color-brand" size="md" />
<baps-social-button social="google" theme="color-brand" size="md" [iconOnly]="true" />`,
    ...examples(
      'SocialSizes',
      `    <>
      <BapsSocialButton social="google" theme="color-brand" size="lg" />
      <BapsSocialButton social="google" theme="color-brand" size="md" />
      <BapsSocialButton social="google" theme="color-brand" size="md" iconOnly />
    </>`,
    ),
  },
  Link: {
    primeng: `<baps-social-button social="google" theme="color-brand" href="/auth/google" />`,
    ...examples('GoogleSignInLink', `    <BapsSocialButton social="google" theme="color-brand" href="/auth/google" />`),
  },
  BrandGroup: {
    primeng: `<div style="display:grid; gap:0.75rem; max-width:22.5rem">
  <baps-social-button social="google" theme="brand" />
  <baps-social-button social="facebook" theme="brand" />
  <baps-social-button social="apple" theme="brand" />
  <baps-social-button social="twitter" theme="brand" />
</div>`,
    ...examples('BrandGroup', `    <div style={{ display: 'grid', gap: '0.75rem', maxWidth: '22.5rem' }}>
      <BapsSocialButton social="google" theme="brand" />
      <BapsSocialButton social="facebook" theme="brand" />
      <BapsSocialButton social="apple" theme="brand" />
      <BapsSocialButton social="twitter" theme="brand" />
    </div>`),
  },
  IconBrandGroup: {
    primeng: `<div style="display:flex; gap:0.75rem">
  <baps-social-button social="google" theme="brand" [iconOnly]="true" />
  <baps-social-button social="facebook" theme="brand" [iconOnly]="true" />
  <baps-social-button social="apple" theme="brand" [iconOnly]="true" />
  <baps-social-button social="twitter" theme="brand" [iconOnly]="true" />
  <baps-social-button social="figma" theme="brand" [iconOnly]="true" />
  <baps-social-button social="dribbble" theme="brand" [iconOnly]="true" />
</div>`,
    ...examples('IconBrandGroup', `    <div style={{ display: 'flex', gap: '0.75rem' }}>
      <BapsSocialButton social="google" theme="brand" iconOnly />
      <BapsSocialButton social="facebook" theme="brand" iconOnly />
      <BapsSocialButton social="apple" theme="brand" iconOnly />
      <BapsSocialButton social="twitter" theme="brand" iconOnly />
      <BapsSocialButton social="figma" theme="brand" iconOnly />
      <BapsSocialButton social="dribbble" theme="brand" iconOnly />
    </div>`),
  },
  ColorGroup: {
    primeng: `<div style="display:grid; gap:0.75rem; max-width:22.5rem">
  <baps-social-button social="google" theme="color-brand" />
  <baps-social-button social="facebook" theme="color-brand" />
  <baps-social-button social="apple" theme="color-brand" />
  <baps-social-button social="twitter" theme="color-brand" />
</div>`,
    ...examples('ColorGroup', `    <div style={{ display: 'grid', gap: '0.75rem', maxWidth: '22.5rem' }}>
      <BapsSocialButton social="google" theme="color-brand" />
      <BapsSocialButton social="facebook" theme="color-brand" />
      <BapsSocialButton social="apple" theme="color-brand" />
      <BapsSocialButton social="twitter" theme="color-brand" />
    </div>`),
  },
  IconColorGroup: {
    primeng: `<div style="display:flex; gap:0.75rem">
  <baps-social-button social="google" theme="color-brand" [iconOnly]="true" />
  <baps-social-button social="facebook" theme="color-brand" [iconOnly]="true" />
  <baps-social-button social="apple" theme="color-brand" [iconOnly]="true" />
  <baps-social-button social="twitter" theme="color-brand" [iconOnly]="true" />
  <baps-social-button social="figma" theme="color-brand" [iconOnly]="true" />
  <baps-social-button social="dribbble" theme="color-brand" [iconOnly]="true" />
</div>`,
    ...examples('IconColorGroup', `    <div style={{ display: 'flex', gap: '0.75rem' }}>
      <BapsSocialButton social="google" theme="color-brand" iconOnly />
      <BapsSocialButton social="facebook" theme="color-brand" iconOnly />
      <BapsSocialButton social="apple" theme="color-brand" iconOnly />
      <BapsSocialButton social="twitter" theme="color-brand" iconOnly />
      <BapsSocialButton social="figma" theme="color-brand" iconOnly />
      <BapsSocialButton social="dribbble" theme="color-brand" iconOnly />
    </div>`),
  },
  GrayGroup: {
    primeng: `<div style="display:grid; gap:0.75rem; max-width:22.5rem">
  <baps-social-button social="google" theme="gray" />
  <baps-social-button social="facebook" theme="gray" />
  <baps-social-button social="apple" theme="gray" />
  <baps-social-button social="twitter" theme="gray" />
</div>`,
    ...examples('GrayGroup', `    <div style={{ display: 'grid', gap: '0.75rem', maxWidth: '22.5rem' }}>
      <BapsSocialButton social="google" theme="gray" />
      <BapsSocialButton social="facebook" theme="gray" />
      <BapsSocialButton social="apple" theme="gray" />
      <BapsSocialButton social="twitter" theme="gray" />
    </div>`),
  },
};
