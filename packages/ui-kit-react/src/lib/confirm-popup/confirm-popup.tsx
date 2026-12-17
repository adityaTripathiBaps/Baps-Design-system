'use client';

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactElement,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { BapsButton } from '../button/button.js';
import type { BapsPortalTarget } from '../internal/overlay.js';

export type BapsConfirmPopupSeverity = 'primary' | 'secondary' | 'danger' | 'success' | 'warn' | 'info';

export interface BapsConfirmPopupProps {
  /** The element that asked. The popup is open while this is set. */
  target: HTMLElement | null;
  message?: ReactNode | undefined;
  /** Icon class, e.g. 'pi pi-exclamation-triangle'. */
  icon?: string | undefined;
  /** Replaces the icon and message, as PrimeNG's `content` template. */
  content?: ReactNode;
  acceptLabel?: string | undefined;
  rejectLabel?: string | undefined;
  acceptIcon?: string | undefined;
  rejectIcon?: string | undefined;
  acceptVisible?: boolean | undefined;
  rejectVisible?: boolean | undefined;
  acceptSeverity?: BapsConfirmPopupSeverity | undefined;
  rejectSeverity?: BapsConfirmPopupSeverity | undefined;
  acceptButtonStyleClass?: string | undefined;
  rejectButtonStyleClass?: string | undefined;
  /** Which button takes focus on open. Default 'accept'. */
  defaultFocus?: 'accept' | 'reject' | 'none' | undefined;
  /** Escape rejects. Default true. */
  closeOnEscape?: boolean | undefined;
  /** A click outside closes without accepting or rejecting. Default true. */
  dismissable?: boolean;
  onAccept?: () => void;
  onReject?: () => void;
  /** Every close: accept, reject, outside click, scroll or resize. */
  onHide?: () => void;
  ariaLabel?: string | undefined;
  appendTo?: BapsPortalTarget;
  baseZIndex?: number;
  className?: string;
  style?: CSSProperties;
  brand?: 'mybky' | 'sampark';
}

const join = (...names: Array<string | false | null | undefined>) => names.filter(Boolean).join(' ');

/** PrimeUIX absolutePosition: under the target, above it when there is no room. */
function place(popup: HTMLElement, target: HTMLElement) {
  const t = target.getBoundingClientRect();
  const { offsetWidth: w, offsetHeight: h } = popup;
  const above = t.top + target.offsetHeight + h > window.innerHeight;
  const top = above ? Math.max(t.top + window.scrollY - h, window.scrollY) : t.bottom + window.scrollY;
  const left = t.left + w > window.innerWidth ? Math.max(0, t.left + window.scrollX + target.offsetWidth - w) : t.left + window.scrollX;
  return { top, left, above, arrow: Math.max(0, t.left + window.scrollX - left) };
}

/**
 * PrimeNG ConfirmPopup's markup and behaviour: a small alertdialog with an
 * arrow, placed at the element that asked. Escape rejects, accept and reject
 * return focus to the target, a click outside / scroll / resize closes it,
 * and Tab stays inside. Buttons are BapsButton small. Styled by
 * confirm-popup.css. BapsConfirmProvider routes a confirm() with a `target`
 * here.
 */
export function BapsConfirmPopup({
  target,
  message,
  icon,
  content,
  acceptLabel = 'Yes',
  rejectLabel = 'No',
  acceptIcon,
  rejectIcon,
  acceptVisible = true,
  rejectVisible = true,
  acceptSeverity = 'primary',
  rejectSeverity = 'primary',
  acceptButtonStyleClass,
  rejectButtonStyleClass,
  defaultFocus = 'accept',
  closeOnEscape = true,
  dismissable = true,
  onAccept,
  onReject,
  onHide,
  ariaLabel,
  appendTo = 'body',
  baseZIndex = 0,
  className,
  style,
  brand = 'mybky',
}: BapsConfirmPopupProps): ReactElement | null {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<ReturnType<typeof place> | null>(null);
  const latest = useRef({ target, onAccept, onReject, onHide, closeOnEscape, dismissable });
  latest.current = { target, onAccept, onReject, onHide, closeOnEscape, dismissable };

  // Reads the latest props through a ref, so the listeners below bind once per open.
  const close = useCallback((how: 'accept' | 'reject' | 'dismiss') => {
    const l = latest.current;
    if (how === 'accept') l.onAccept?.();
    if (how === 'reject') l.onReject?.();
    l.onHide?.();
    if (how !== 'dismiss') l.target?.focus();
  }, []);

  useLayoutEffect(() => {
    if (!target || !ref.current) {
      setPos(null);
      return;
    }
    setPos(place(ref.current, target));
  }, [target]);

  const placed = pos !== null;
  useEffect(() => {
    if (!target || !placed) return;
    const sel = defaultFocus === 'accept' ? '.p-confirmpopup-accept-button' : defaultFocus === 'reject' ? '.p-confirmpopup-reject-button' : null;
    if (sel) ref.current?.querySelector<HTMLElement>(sel)?.focus();
  }, [target, placed, defaultFocus]);

  useEffect(() => {
    if (!target) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && latest.current.closeOnEscape) close('reject');
    };
    const onClick = (e: MouseEvent) => {
      const el = e.target as Node;
      if (latest.current.dismissable && !ref.current?.contains(el) && !target.contains(el)) close('dismiss');
    };
    const onMove = () => close('dismiss');
    // PrimeNG binds the outside-click listener a tick late, so the click that
    // opened the popup does not close it.
    const id = setTimeout(() => {
      document.addEventListener('click', onClick);
      window.addEventListener('resize', onMove);
      window.addEventListener('scroll', onMove, true);
    });
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(id);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
      window.removeEventListener('resize', onMove);
      window.removeEventListener('scroll', onMove, true);
    };
  }, [target, close]);

  const trap = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Tab' || !ref.current) return;
    const items = [...ref.current.querySelectorAll<HTMLElement>('button:not([disabled]), [href], input, [tabindex]:not([tabindex="-1"])')];
    const first = items[0];
    const last = items[items.length - 1];
    if (!first || !last) return;
    if (e.shiftKey && document.activeElement === first) {
      last.focus();
      e.preventDefault();
    } else if (!e.shiftKey && document.activeElement === last) {
      first.focus();
      e.preventDefault();
    }
  };

  if (!target || typeof document === 'undefined') return null;
  const host = appendTo === 'body' || appendTo === null ? document.body : appendTo;

  const button = (kind: 'accept' | 'reject') => {
    const accept = kind === 'accept';
    const severity = accept ? acceptSeverity : rejectSeverity;
    const iconClass = accept ? acceptIcon : rejectIcon;
    const props = {
      label: accept ? acceptLabel : rejectLabel,
      size: 'small' as const,
      className: join(accept ? 'p-confirmpopup-accept-button' : 'p-confirmpopup-reject-button', accept ? acceptButtonStyleClass : rejectButtonStyleClass),
      onClick: () => close(kind),
      ...(iconClass ? { icon: <i className={iconClass} aria-hidden="true" /> } : {}),
    };
    // Sampark has primary and secondary only; its danger is the primary maroon, as Angular draws it.
    return brand === 'sampark' ? (
      <BapsButton {...props} brand="sampark" severity={severity === 'secondary' ? 'secondary' : 'primary'} />
    ) : (
      <BapsButton {...props} severity={severity === 'success' || severity === 'info' ? 'primary' : severity} />
    );
  };

  return createPortal(
    <div
      ref={ref}
      role="alertdialog"
      aria-label={ariaLabel}
      className={join('p-confirmpopup p-component', brand === 'sampark' && 'baps-ds-sampark', pos?.above && 'p-confirmpopup-flipped', className)}
      style={{
        ...style,
        insetInlineStart: pos?.left ?? 0,
        top: pos?.top ?? 0,
        transformOrigin: pos?.above ? 'bottom' : 'top',
        zIndex: 1001 + baseZIndex,
        visibility: pos ? undefined : 'hidden',
        ['--p-confirmpopup-arrow-left' as string]: `${pos?.arrow ?? 0}px`,
      }}
      onKeyDown={trap}
    >
      <div className="p-confirmpopup-content">
        {content ?? (
          <>
            {icon && <i className={join('p-confirmpopup-icon', icon)} aria-hidden="true" />}
            <span className="p-confirmpopup-message">{message}</span>
          </>
        )}
      </div>
      <div className="p-confirmpopup-footer">
        {rejectVisible && button('reject')}
        {acceptVisible && button('accept')}
      </div>
    </div>,
    host,
  );
}
