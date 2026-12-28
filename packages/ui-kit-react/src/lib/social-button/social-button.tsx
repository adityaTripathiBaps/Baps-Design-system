import {
  createElement,
  type ButtonHTMLAttributes,
  type ReactElement,
  type Ref,
} from 'react';
import { SOCIAL_LOGOS, type BapsSocialLogo } from './social-logos.js';

export type BapsSocial = 'google' | 'facebook' | 'apple' | 'twitter' | 'figma' | 'dribbble';
/** gray is Untitled's name for color (white, grey logo) and renders the same. */
export type BapsSocialTheme = 'brand' | 'color-brand' | 'color' | 'gray';
/** lg: 44px (Figma) · md: Untitled md, 40px. */
export type BapsSocialSize = 'md' | 'lg';

const PROVIDER: Readonly<Record<BapsSocial, string>> = {
  google: 'Google',
  facebook: 'Facebook',
  apple: 'Apple',
  twitter: 'Twitter',
  figma: 'Figma',
  dribbble: 'Dribbble',
};

const LOGO: Readonly<Record<BapsSocial, Record<Exclude<BapsSocialTheme, 'gray'>, BapsSocialLogo>>> = {
  google: { brand: 'google-brand', 'color-brand': 'google-brand', color: 'google-gray' },
  facebook: { brand: 'facebook-white', 'color-brand': 'facebook-color', color: 'facebook-gray' },
  apple: { brand: 'apple-white', 'color-brand': 'apple-black', color: 'apple-gray' },
  twitter: { brand: 'twitter-white', 'color-brand': 'x-brand', color: 'x-gray' },
  figma: { brand: 'figma-brand', 'color-brand': 'figma-brand', color: 'figma-gray' },
  dribbble: { brand: 'dribbble-white', 'color-brand': 'dribbble-brand', color: 'dribbble-gray' },
};

export type BapsSocialButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'type'
> & {
  social: BapsSocial;
  theme?: BapsSocialTheme;
  /** Logo only: 44px square (md: 40px). The label stays as the accessible name. */
  iconOnly?: boolean;
  /** lg (default) 44px or md 40px. */
  size?: BapsSocialSize;
  /** Renders an <a href> instead of a <button>. `ref` then stays unset: it types the button. */
  href?: string;
  /** Defaults to "Sign in with" plus the provider name, e.g. "Sign in with Google". */
  label?: string;
  /** Class on the <baps-social-button> host; className goes on the button. */
  rootClassName?: string;
  ref?: Ref<HTMLButtonElement>;
};

/** "Sign in with …" button; same markup and CSS as the Angular component. */
export function BapsSocialButton({
  social,
  theme = 'brand',
  iconOnly = false,
  size = 'lg',
  href,
  label,
  rootClassName,
  className,
  ref,
  ...nativeProps
}: BapsSocialButtonProps): ReactElement {
  const text = label || `Sign in with ${PROVIDER[social]}`;
  const buttonClassName = ['baps-social-button__button', className].filter(Boolean).join(' ');
  // An array, not a fragment, so either element's children stay [logo, label].
  const content = [
    <span
      key="logo"
      className="baps-social-button__logo"
      aria-hidden="true"
      // Constant, build-time SVG from social-logos.ts; never user input.
      dangerouslySetInnerHTML={{ __html: SOCIAL_LOGOS[LOGO[social][theme === 'gray' ? 'color' : theme]] }}
    />,
    !iconOnly && (
      <span key="label" className="baps-social-button__label">
        {text}
      </span>
    ),
  ];
  const { disabled, ...linkProps } = nativeProps;

  return createElement(
    'baps-social-button',
    {
      className: [
        `baps-social-button--${social}`,
        `baps-social-button--${theme}`,
        iconOnly && 'baps-social-button--icon-only',
        size === 'md' && 'baps-social-button--md',
        rootClassName,
      ]
        .filter(Boolean)
        .join(' '),
    },
    href ? (
      // A disabled link drops its href, so it is not focusable or followable.
      // Built with createElement, not JSX: the native props are typed for the button, and
      // their handlers stay valid on an anchor at runtime.
      createElement(
        'a',
        {
          ...linkProps,
          href: disabled ? undefined : href,
          'aria-disabled': disabled || undefined,
          'aria-label': iconOnly ? text : undefined,
          className: buttonClassName,
        },
        content,
      )
    ) : (
      <button
        {...nativeProps}
        ref={ref}
        type="button"
        aria-label={iconOnly ? text : undefined}
        className={buttonClassName}
      >
        {content}
      </button>
    ),
  );
}

BapsSocialButton.displayName = 'BapsSocialButton';
