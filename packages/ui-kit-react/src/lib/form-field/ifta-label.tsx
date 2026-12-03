import { createElement, type HTMLAttributes, type ReactElement, type ReactNode, type Ref } from 'react';
import type { BapsFormFieldBrand } from './float-label.js';

export interface BapsIftaLabelProps extends HTMLAttributes<HTMLElement> {
  /** The field, then its `<label htmlFor>`. */
  children: ReactNode;
  fieldClassName?: string;
  brand?: BapsFormFieldBrand;
  ref?: Ref<HTMLElement>;
}

/**
 * "Infield top aligned" label: the label sits inside the field, above the
 * value. Same p-iftalabel markup and _ifta-label.scss skin as baps-iftalabel.
 */
export function BapsIftaLabel({
  children,
  fieldClassName,
  brand = 'mybky',
  className,
  ref,
  ...nativeProps
}: BapsIftaLabelProps): ReactElement {
  return createElement(
    'baps-iftalabel',
    {
      ...nativeProps,
      ref,
      className: [brand === 'sampark' && 'baps-sampark', className].filter(Boolean).join(' ') || undefined,
    },
    createElement('span', { className: ['p-iftalabel', fieldClassName].filter(Boolean).join(' ') }, children),
  );
}

BapsIftaLabel.displayName = 'BapsIftaLabel';
