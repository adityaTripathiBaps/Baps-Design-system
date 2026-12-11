'use client';

import {
  createElement,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactElement,
} from 'react';
import { BapsButton } from '../button/button.js';

export interface BapsScrollTopProps {
  /** What to watch and scroll: the page, or the element this sits in. */
  target?: 'window' | 'parent';
  /** Scroll offset in px past which the button shows. Default 400. */
  threshold?: number;
  /** An icon class (e.g. `pi pi-arrow-up`) or any node. Default: a chevron. */
  icon?: string | ReactElement;
  behavior?: ScrollBehavior;
  /** Accessible name. Default "Scroll to top". */
  buttonAriaLabel?: string;
  className?: string;
  style?: CSSProperties;
  brand?: 'mybky' | 'sampark';
}

/** PrimeNG's ChevronUpIcon, its default glyph. */
const CHEVRON_UP = (
  <svg
    className="baps-scroll-top__icon"
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
  >
    <path
      fill="currentColor"
      d="M12.2097 10.4113C12.1057 10.4118 12.0027 10.3915 11.9067 10.3516C11.8107 10.3118 11.7237 10.2532 11.6506 10.1792L6.93602 5.46461L2.22139 10.1476C2.07272 10.244 1.89599 10.2877 1.71953 10.2717C1.54307 10.2556 1.3771 10.1808 1.24822 10.0593C1.11933 9.93766 1.035 9.77633 1.00874 9.6011C0.982477 9.42587 1.0158 9.2469 1.10338 9.09287L6.37701 3.81923C6.52533 3.6711 6.72639 3.58789 6.93602 3.58789C7.14565 3.58789 7.3467 3.6711 7.49502 3.81923L12.7687 9.09287C12.9168 9.24119 13 9.44225 13 9.65187C13 9.8615 12.9168 10.0626 12.7687 10.2109C12.616 10.3487 12.4151 10.4207 12.2097 10.4113Z"
    />
  </svg>
);

/**
 * A round button that appears once the page (or its scrolling parent) is
 * scrolled past `threshold`, and scrolls back to the top. The kit icon-only
 * primary button, placed as PrimeNG's ScrollTop: fixed bottom-right for the
 * window, sticky inside the parent. Renders nothing on the server.
 */
export function BapsScrollTop({
  target = 'window',
  threshold = 400,
  icon,
  behavior = 'smooth',
  buttonAriaLabel = 'Scroll to top',
  className,
  style,
  brand = 'mybky',
}: BapsScrollTopProps): ReactElement {
  // An always-present anchor: its parentElement is the 'parent' target.
  const anchor = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const parent = anchor.current?.parentElement;
    const source: HTMLElement | Window | null | undefined =
      target === 'parent' ? parent : window;
    if (!source) return;
    const offset = () =>
      target === 'parent' ? (parent?.scrollTop ?? 0) : window.scrollY;
    const check = () => setVisible(offset() > threshold);
    check();
    source.addEventListener('scroll', check, { passive: true });
    return () => source.removeEventListener('scroll', check);
  }, [target, threshold]);

  const scrollUp = () => {
    const element =
      target === 'parent' ? anchor.current?.parentElement : window;
    element?.scroll({ top: 0, behavior });
  };

  const glyph: ReactElement =
    icon === undefined ? (
      CHEVRON_UP
    ) : typeof icon === 'string' ? (
      <span className={`baps-scroll-top__icon ${icon}`} aria-hidden="true" />
    ) : (
      icon
    );

  const buttonProps = {
    icon: glyph,
    'aria-label': buttonAriaLabel,
    onClick: scrollUp,
    style,
    className: [
      'baps-scroll-top',
      target === 'parent' && 'baps-scroll-top--sticky',
      'baps-scroll-top--enter',
      className,
    ]
      .filter(Boolean)
      .join(' '),
  };

  return createElement(
    'baps-scroll-top',
    { ref: anchor, style: { display: 'contents' } },
    visible ? (
      // BapsButtonProps is a union keyed on brand, so the literal is passed.
      brand === 'sampark' ? (
        <BapsButton brand="sampark" {...buttonProps} />
      ) : (
        <BapsButton {...buttonProps} />
      )
    ) : null,
  );
}

BapsScrollTop.displayName = 'BapsScrollTop';
