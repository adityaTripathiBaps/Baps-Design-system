'use client';

import {
  createElement,
  useState,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
  type SyntheticEvent,
} from 'react';
import { BapsButton } from '../button/button.js';

export interface BapsInplaceProps {
  /** What shows before activation; a click or Enter swaps it for `content`. */
  display?: ReactNode;
  /** What shows once active. A function receives `close`, for a custom close control. */
  content?: ReactNode | ((close: (event: SyntheticEvent) => void) => ReactNode);
  /** Controlled state. Omit to let the component keep its own. */
  active?: boolean;
  defaultActive?: boolean;
  onActiveChange?: (active: boolean) => void;
  onActivate?: (event: SyntheticEvent) => void;
  onDeactivate?: (event: SyntheticEvent) => void;
  /** Adds a close button after the content. */
  closable?: boolean;
  disabled?: boolean;
  /** Ignore clicks; state changes only through `active`. */
  preventClick?: boolean;
  /** Icon class (e.g. `pi pi-check`) or element for the close button. Default: PrimeNG's times. */
  closeIcon?: string | ReactElement;
  /** Accessible name of the close button. Default "Close". */
  closeAriaLabel?: string;
  className?: string;
  brand?: 'mybky' | 'sampark';
}

/** PrimeNG's TimesIcon, the close button's default glyph. */
const TIMES = (
  <svg
    className="baps-inplace__close-icon"
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
  >
    <path
      fill="currentColor"
      d="M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z"
    />
  </svg>
);

/**
 * Shows `display` until activated, then `content`: PrimeNG Inplace's markup
 * and behaviour (click or Enter activates; disabled and preventClick block
 * it), styled by inplace.css.
 */
export function BapsInplace({
  display,
  content,
  active: controlled,
  defaultActive = false,
  onActiveChange,
  onActivate,
  onDeactivate,
  closable = false,
  disabled = false,
  preventClick = false,
  closeIcon,
  closeAriaLabel = 'Close',
  className,
  brand = 'mybky',
}: BapsInplaceProps): ReactElement {
  const [own, setOwn] = useState(defaultActive);
  const active = controlled ?? own;

  const set = (next: boolean, event: SyntheticEvent) => {
    if (disabled) return;
    setOwn(next);
    onActiveChange?.(next);
    (next ? onActivate : onDeactivate)?.(event);
  };
  const close = (event: SyntheticEvent) => {
    if (!preventClick) set(false, event);
  };

  const glyph: ReactElement =
    closeIcon === undefined ? (
      TIMES
    ) : typeof closeIcon === 'string' ? (
      <span className={`baps-inplace__close-icon ${closeIcon}`} aria-hidden="true" />
    ) : (
      closeIcon
    );
  const closeProps = { icon: glyph, 'aria-label': closeAriaLabel, onClick: close };

  return createElement(
    'baps-inplace',
    {
      className:
        [brand === 'sampark' && 'baps-sampark', className].filter(Boolean).join(' ') ||
        undefined,
    },
    <div aria-live="polite" className="p-inplace p-component">
      {active ? (
        <div className="p-inplace-content">
          {typeof content === 'function' ? content(close) : content}
          {closable &&
            // BapsButtonProps is a union keyed on brand, so the literal is passed.
            (brand === 'sampark' ? (
              <BapsButton brand="sampark" {...closeProps} />
            ) : (
              <BapsButton {...closeProps} />
            ))}
        </div>
      ) : (
        <div
          className={disabled ? 'p-inplace-display p-disabled' : 'p-inplace-display'}
          tabIndex={0}
          role="button"
          data-p-disabled={disabled}
          onClick={(event) => {
            if (!preventClick) set(true, event);
          }}
          onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
            if (event.code === 'Enter') {
              set(true, event);
              event.preventDefault();
            }
          }}
        >
          {display}
        </div>
      )}
    </div>,
  );
}

BapsInplace.displayName = 'BapsInplace';
