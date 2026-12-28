import {
  createElement,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';

export type BapsSectionFooterBrand = 'mybky' | 'sampark';
export type BapsSectionFooterVariant = 'section' | 'card';
export type BapsSectionFooterAlign = 'start' | 'end';

export type BapsSectionFooterProps = HTMLAttributes<HTMLElement> & {
  variant?: BapsSectionFooterVariant;
  /** Where children sit when start is empty. */
  align?: BapsSectionFooterAlign;
  divider?: boolean;
  /** Opposite the buttons, e.g. a link or a BapsButtonGroup. */
  start?: ReactNode;
  brand?: BapsSectionFooterBrand;
  ref?: Ref<HTMLElement>;
};

/** Closing action row; same host contract as Angular's baps-section-footer. */
export function BapsSectionFooter({
  variant = 'section',
  align = 'end',
  divider = true,
  start,
  brand = 'mybky',
  className,
  children,
  ref,
  ...nativeProps
}: BapsSectionFooterProps): ReactElement {
  return createElement(
    'baps-section-footer',
    {
      ...nativeProps,
      ref,
      className:
        [
          variant === 'card' && 'baps-section-footer--card',
          align === 'start' && 'baps-section-footer--start',
          !divider && 'baps-section-footer--plain',
          brand === 'sampark' && 'baps-sampark',
          className,
        ]
          .filter(Boolean)
          .join(' ') || undefined,
    },
    start && <div className="baps-section-footer__start">{start}</div>,
    <div className="baps-section-footer__end">{children}</div>,
  );
}

BapsSectionFooter.displayName = 'BapsSectionFooter';
