'use client';

import {
  createElement,
  useState,
  type HTMLAttributes,
  type ReactElement,
  type Ref,
} from 'react';

export type BapsPaginationDotsBrand = 'mybky' | 'sampark';

type NativeProps = Omit<HTMLAttributes<HTMLElement>, 'children' | 'onChange'>;

export type BapsPaginationDotsProps = NativeProps & {
  type?: 'dot' | 'line';
  size?: 'md' | 'lg';
  /** A brand-filled pill behind the marks, for use over images. */
  framed?: boolean;
  /** Current mark, 1-based. With onPageChange, controls it. */
  page?: number;
  defaultPage?: number;
  total?: number;
  /** Name of each mark; {page} is its number, {total} the count. */
  itemLabel?: string;
  ariaLabel?: string;
  brand?: BapsPaginationDotsBrand;
  onPageChange?: (page: number) => void;
  ref?: Ref<HTMLElement>;
};

/** Untitled UI dot / line indicators; same host contract as Angular's baps-pagination-dots. */
export function BapsPaginationDots({
  type = 'dot',
  size = 'md',
  framed = false,
  page: pageProp,
  defaultPage = 1,
  total = 1,
  itemLabel = 'Go to slide {page} of {total}',
  ariaLabel = 'Slides',
  brand = 'mybky',
  onPageChange,
  className,
  ref,
  ...nativeProps
}: BapsPaginationDotsProps): ReactElement {
  const [inner, setInner] = useState(defaultPage);
  const count = Math.max(1, Math.floor(total));
  const current = Math.min(count, Math.max(1, Math.floor(pageProp ?? inner)));

  const goTo = (p: number) => {
    if (p === current) return;
    if (pageProp === undefined) setInner(p);
    onPageChange?.(p);
  };

  return createElement(
    'baps-pagination-dots',
    {
      ...nativeProps,
      ref,
      className: [
        `baps-pagination-dots--${type}`,
        `baps-pagination-dots--${size}`,
        framed && 'baps-pagination-dots--framed',
        brand === 'sampark' && 'baps-sampark',
        className,
      ]
        .filter(Boolean)
        .join(' '),
    },
    <div className="baps-pagination-dots__track" role="group" aria-label={ariaLabel}>
      {Array.from({ length: count }, (_, i) => i + 1).map((p) => (
        <button
          key={p}
          type="button"
          className={p === current ? 'baps-pagination-dots__mark baps-pagination-dots__mark--current' : 'baps-pagination-dots__mark'}
          aria-current={p === current ? 'true' : undefined}
          aria-label={itemLabel.replace('{page}', String(p)).replace('{total}', String(count))}
          onClick={() => goTo(p)}
        />
      ))}
    </div>,
  );
}

BapsPaginationDots.displayName = 'BapsPaginationDots';
