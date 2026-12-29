import {
  createElement,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';

export type BapsModalHeaderBrand = 'mybky' | 'sampark';
export type BapsModalHeaderLayout = 'stacked' | 'horizontal';
export type BapsModalHeaderAlign = 'start' | 'center';

export type BapsModalHeaderProps = Omit<HTMLAttributes<HTMLElement>, 'title'> & {
  heading?: ReactNode;
  description?: ReactNode;
  /** Featured icon, avatar group or photo, before the text. */
  media?: ReactNode;
  layout?: BapsModalHeaderLayout;
  /** Stacked only; a horizontal header always reads from the start. */
  align?: BapsModalHeaderAlign;
  brand?: BapsModalHeaderBrand;
  ref?: Ref<HTMLElement>;
};

/**
 * Head of an Untitled-style modal; same host contract as Angular's
 * baps-modal-header. Pass it as BapsDialog's `title` so the dialog's
 * aria-labelledby points at it, and give the dialog className="baps-modal-panel".
 */
export function BapsModalHeader({
  heading,
  description,
  media,
  layout = 'stacked',
  align = 'start',
  brand = 'mybky',
  className,
  children,
  ref,
  ...nativeProps
}: BapsModalHeaderProps): ReactElement {
  return createElement(
    'baps-modal-header',
    {
      ...nativeProps,
      ref,
      className:
        [
          layout === 'horizontal' && 'baps-modal-header--horizontal',
          align === 'center' && layout !== 'horizontal' && 'baps-modal-header--center',
          brand === 'sampark' && 'baps-sampark',
          className,
        ]
          .filter(Boolean)
          .join(' ') || undefined,
    },
    <div className="baps-modal-header__media">{media}</div>,
    <div className="baps-modal-header__text">
      {heading && <span className="baps-modal-header__title">{heading}</span>}
      {description && <p className="baps-modal-header__description">{description}</p>}
      {children}
    </div>,
  );
}

BapsModalHeader.displayName = 'BapsModalHeader';
