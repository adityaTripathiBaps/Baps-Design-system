'use client';

import {
  useEffect,
  useState,
  type HTMLAttributes,
  type ReactElement,
  type RefObject,
} from 'react';
import { createPortal } from 'react-dom';

export type BapsBlockUIProps = HTMLAttributes<HTMLDivElement> & {
  /** Shows the mask. */
  blocked?: boolean;
  /**
   * The element to mask. Without one the whole page is masked and its scroll
   * locked, as PrimeNG does.
   */
  target?: RefObject<HTMLElement | null> | HTMLElement | null;
  /** Stack above page content. Default true. */
  autoZIndex?: boolean;
  /** Added to the modal layer (1100). Default 0. */
  baseZIndex?: number;
  brand?: 'mybky' | 'sampark';
};

/** PrimeNG's modal z-index layer. */
const MODAL_Z = 1100;

/**
 * Masks an element, or the whole page, while `blocked`. Same p-blockui mask
 * as the Angular wrapper, styled by block-ui.css; children render centred on
 * the mask (a spinner, a message). The mask is portalled into the target, so
 * it renders nothing on the server.
 */
export function BapsBlockUI({
  blocked = false,
  target,
  autoZIndex = true,
  baseZIndex = 0,
  brand = 'mybky',
  className,
  style,
  children,
  ...nativeProps
}: BapsBlockUIProps): ReactElement | null {
  const [host, setHost] = useState<HTMLElement | null>(null);
  const documentMode = target === undefined || target === null;

  // Resolve the container after mount: refs are empty during render.
  useEffect(() => {
    if (!blocked) {
      setHost(null);
      return;
    }
    const element = documentMode
      ? document.body
      : target instanceof HTMLElement
        ? target
        : target.current;
    if (!element) return;
    if (documentMode) {
      // PrimeNG's blockBodyScroll: hide the page scroll while masked.
      const previous = element.style.overflow;
      element.style.overflow = 'hidden';
      setHost(element);
      return () => {
        element.style.overflow = previous;
      };
    }
    // The mask is absolutely positioned against the target (PrimeNG sets
    // this too, and leaves it).
    if (getComputedStyle(element).position === 'static') {
      element.style.position = 'relative';
    }
    setHost(element);
    return undefined;
  }, [blocked, documentMode, target]);

  if (!blocked || !host) return null;

  return createPortal(
    <div
      {...nativeProps}
      aria-busy="true"
      className={[
        'p-overlay-mask p-overlay-mask-enter-active p-blockui p-blockui-mask',
        documentMode && 'p-blockui-mask-document',
        brand === 'sampark' && 'baps-sampark',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={{
        ...(autoZIndex ? { zIndex: MODAL_Z + baseZIndex } : null),
        ...style,
      }}
    >
      {children}
    </div>,
    host,
  );
}

BapsBlockUI.displayName = 'BapsBlockUI';
