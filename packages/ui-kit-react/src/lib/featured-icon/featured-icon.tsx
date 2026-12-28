import {
  createElement,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { BapsIcon, type BapsIconName } from '../icon/icon.js';

export type BapsFeaturedIconSeverity =
  'primary' | 'grey' | 'info' | 'success' | 'warning' | 'error';
export type BapsFeaturedIconTheme =
  | 'light'
  | 'gradient'
  | 'dark'
  | 'dark-square'
  | 'outline'
  | 'modern'
  | 'modern-neue';
export type BapsFeaturedIconSize = 'sm' | 'md' | 'lg' | 'xl';
export type BapsFeaturedIconBrand = 'mybky' | 'sampark';

const GLYPH_PX: Readonly<Record<BapsFeaturedIconSize, number>> = {
  sm: 16,
  md: 20,
  lg: 24,
  xl: 28,
};

/** gradient sizes its glyph to the solid disc, not half the box. */
const GRADIENT_GLYPH_PX: Readonly<Record<BapsFeaturedIconSize, number>> = {
  sm: 16,
  md: 16,
  lg: 20,
  xl: 20,
};

type NativeFeaturedIconProps = Omit<
  HTMLAttributes<HTMLElement>,
  'aria-label' | 'children' | 'role'
>;

export type BapsFeaturedIconProps = NativeFeaturedIconProps & {
  /** Glyph from the BAPS icon set. Omit it to pass your own SVG as children. */
  icon?: BapsIconName;
  children?: ReactNode;
  severity?: BapsFeaturedIconSeverity;
  theme?: BapsFeaturedIconTheme;
  size?: BapsFeaturedIconSize;
  brand?: BapsFeaturedIconBrand;
  /** Set only when no nearby text says what the icon means. */
  'aria-label'?: string;
  ref?: Ref<HTMLElement>;
};

/** Icon in a tinted, solid, ringed or framed shape; same host contract as Angular. */
export function BapsFeaturedIcon({
  icon,
  children,
  severity = 'primary',
  theme = 'light',
  size = 'md',
  brand = 'mybky',
  className,
  ref,
  'aria-label': ariaLabel,
  ...nativeProps
}: BapsFeaturedIconProps): ReactElement {
  const hostClassName = [
    `baps-featured-icon--${theme}`,
    `baps-featured-icon--${severity}`,
    `baps-featured-icon--${size}`,
    brand === 'sampark' && 'baps-sampark',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return createElement(
    'baps-featured-icon',
    {
      ...nativeProps,
      ref,
      className: hostClassName,
      role: ariaLabel ? 'img' : undefined,
      'aria-label': ariaLabel,
    },
    <span
      className="baps-featured-icon__glyph"
      aria-hidden={!ariaLabel || undefined}
    >
      {icon && <BapsIcon name={icon} size={(theme === 'gradient' ? GRADIENT_GLYPH_PX : GLYPH_PX)[size]} />}
      {children}
    </span>,
  );
}

BapsFeaturedIcon.displayName = 'BapsFeaturedIcon';
