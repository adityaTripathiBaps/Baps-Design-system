import {
  createElement,
  type DialogHTMLAttributes,
  type ReactNode,
  forwardRef,
  useRef,
  useEffect,
  useImperativeHandle,
  useId,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { createPortal } from 'react-dom';
import { BapsIcon } from '../icon/icon.js';

export type BapsDialogAlign = 'center' | 'start';

export type BapsDialogPosition =
  | 'center'
  | 'top'
  | 'bottom'
  | 'left'
  | 'right'
  | 'topleft'
  | 'topright'
  | 'bottomleft'
  | 'bottomright';

export interface BapsDialogProps extends Omit<DialogHTMLAttributes<HTMLDialogElement>, 'title' | 'align'> {
  visible: boolean;
  onVisibleChange?: (visible: boolean) => void;
  header?: ReactNode;
  brand?: 'mybky' | 'sampark';
  width?: string;
  align?: BapsDialogAlign;
  closable?: boolean;
  closeOnEscape?: boolean;
  dismissableMask?: boolean;
  blockScroll?: boolean;
  appendTo?: HTMLElement | 'body' | null;
  closeAriaLabel?: string;
  /** Footer layout, as the Angular input: centred full-width pair (default),
   *  end-aligned, or centred at intrinsic widths. */
  actionsAlign?: 'center' | 'end' | 'center-auto';
  /** False drops the header row. Give the dialog an aria-label then. */
  showHeader?: boolean;
  /** False opens it with show() instead of showModal(): no backdrop, the
   *  page stays usable, and it is not aria-modal. */
  modal?: boolean;
  /** Where the panel docks: center (default) or an edge / corner. */
  position?: BapsDialogPosition;
  /** A maximize / restore button in the header. */
  maximizable?: boolean;
  maximizeAriaLabel?: string;
  restoreAriaLabel?: string;
  onMaximize?: (maximized: boolean) => void;
  /** Panel width per max-width breakpoint, e.g. { '1199px': '75vw', '575px': '90vw' }. */
  breakpoints?: Record<string, string>;
  /** Move the panel by dragging its header. */
  draggable?: boolean;
  /** Keep a dragged panel inside the viewport. */
  keepInViewport?: boolean;
  
  // Slots
  media?: ReactNode;
  title?: ReactNode; // Extra title content alongside header
  footer?: ReactNode;
  children?: ReactNode;
}

const joinClassNames = (...names: Array<string | false | null | undefined>): string =>
  names.filter(Boolean).join(' ');

export const BapsDialog = forwardRef<HTMLDialogElement, BapsDialogProps>(
  (
    {
      visible,
      onVisibleChange,
      header,
      brand = 'mybky',
      width = '31.25rem', // 500px
      align = 'center',
      closable = false,
      closeOnEscape = true,
      dismissableMask = false,
      blockScroll = true,
      appendTo = 'body',
      closeAriaLabel = 'Close',
      actionsAlign = 'center',
      showHeader = true,
      modal = true,
      position = 'center',
      maximizable = false,
      maximizeAriaLabel = 'Maximize',
      restoreAriaLabel = 'Restore',
      onMaximize,
      breakpoints,
      draggable = false,
      keepInViewport = true,
      media,
      title,
      footer,
      children,
      className,
      style,
      ...nativeProps
    },
    ref
  ) => {
    const titleId = useId();
    const dialogRef = useRef<HTMLDialogElement>(null);
    const activeElementRef = useRef<HTMLElement | null>(null);
    const [maximized, setMaximized] = useState(false);
    // Drag offset from the docked position, applied as a translate. PrimeNG
    // writes left/top inline while dragging; this is the same runtime value.
    const [offset, setOffset] = useState<{ x: number; y: number } | null>(null);
    const dragRef = useRef<{ startX: number; startY: number; baseX: number; baseY: number } | null>(null);
    // useId gives ':r1:'-style ids, which are not valid in a CSS selector.
    const breakpointId = 'baps-dialog-' + titleId.replace(/[^a-zA-Z0-9_-]/g, '');

    useImperativeHandle(ref, () => dialogRef.current as HTMLDialogElement);

    useEffect(() => {
      const dialog = dialogRef.current;
      if (!dialog) return;

      if (visible) {
        if (!dialog.open) {
          activeElementRef.current = document.activeElement as HTMLElement;
          if (modal) {
            dialog.showModal();
          } else {
            dialog.show();
          }
          if (blockScroll && modal) {
            document.body.style.overflow = 'hidden';
          }
        }
      } else {
        if (dialog.open) {
          dialog.close();
          if (blockScroll) {
            document.body.style.overflow = '';
          }
          if (activeElementRef.current) {
            activeElementRef.current.focus();
            activeElementRef.current = null;
          }
        }
      }

      return () => {
        if (blockScroll) {
          document.body.style.overflow = '';
        }
      };
    }, [visible, blockScroll, modal]);

    // A reopened dialog starts docked and restored, as PrimeNG's does.
    useEffect(() => {
      if (!visible) {
        setMaximized(false);
        setOffset(null);
      }
    }, [visible]);

    const toggleMaximize = () => {
      const next = !maximized;
      setMaximized(next);
      onMaximize?.(next);
    };

    const handleDragStart = (e: ReactPointerEvent<HTMLDivElement>) => {
      if (!draggable || maximized || e.button !== 0) return;
      // Not from the header's own buttons.
      if ((e.target as HTMLElement).closest('button')) return;
      dragRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        baseX: offset?.x ?? 0,
        baseY: offset?.y ?? 0,
      };
      e.currentTarget.setPointerCapture(e.pointerId);
    };

    const handleDragMove = (e: ReactPointerEvent<HTMLDivElement>) => {
      const drag = dragRef.current;
      const dialog = dialogRef.current;
      if (!drag || !dialog) return;
      let x = drag.baseX + e.clientX - drag.startX;
      let y = drag.baseY + e.clientY - drag.startY;
      if (keepInViewport) {
        // Clamp against where the panel would sit with no offset at all.
        const rect = dialog.getBoundingClientRect();
        const left0 = rect.left - (offset?.x ?? 0);
        const top0 = rect.top - (offset?.y ?? 0);
        x = Math.min(Math.max(x, -left0), window.innerWidth - rect.width - left0);
        y = Math.min(Math.max(y, -top0), window.innerHeight - rect.height - top0);
      }
      setOffset({ x, y });
    };

    const handleDragEnd = () => {
      dragRef.current = null;
    };

    const handleClose = () => {
      onVisibleChange?.(false);
    };

    const handleCancel = (e: React.SyntheticEvent) => {
      e.preventDefault();
      if (closeOnEscape) {
        handleClose();
      }
    };

    const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
      if (dismissableMask) {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isInDialog =
          rect.top <= e.clientY &&
          e.clientY <= rect.top + rect.height &&
          rect.left <= e.clientX &&
          e.clientX <= rect.left + rect.width;

        if (!isInDialog) {
          handleClose();
        }
      }
    };

    if (!visible && !dialogRef.current?.open) {
      return null;
    }

    const content = (
      <dialog
        ref={dialogRef}
        className={joinClassNames(
          'p-dialog p-component baps-dialog-panel',
          brand === 'sampark' && 'baps-ds-sampark baps-sampark',
          align === 'start' && 'baps-dialog-align-start',
          actionsAlign === 'end' && 'baps-dialog-actions-end',
          actionsAlign === 'center-auto' && 'baps-dialog-actions-auto',
          draggable && 'baps-dialog-draggable',
          !modal && 'baps-dialog-modeless',
          maximized && 'p-dialog-maximized',
          // One class per docked edge; the partial turns each into a margin.
          !maximized && position.startsWith('top') && 'baps-dialog-dock-top',
          !maximized && position.startsWith('bottom') && 'baps-dialog-dock-bottom',
          !maximized && position.endsWith('left') && 'baps-dialog-dock-left',
          !maximized && position.endsWith('right') && 'baps-dialog-dock-right',
          className
        )}
        data-baps-dialog={breakpoints ? breakpointId : undefined}
        // The surface, padding and border come from _dialog.scss's native
        // <dialog> frame. An inline background: transparent here used to
        // beat it, and the dialog rendered as bare text over the scrim.
        style={{
          // Maximized takes the viewport, so the fixed width must not apply.
          width: maximized ? undefined : width,
          translate: offset && !maximized ? `${offset.x}px ${offset.y}px` : undefined,
          ...style,
        }}
        // A dialog needs an accessible name or it is announced as nothing —
        // the aria-dialog-name finding. The title is already on screen, so
        // this points at it instead of duplicating the string into a label.
        // A caller's own aria-label or aria-labelledby wins, because
        // nativeProps spread after this.
        aria-labelledby={showHeader && (header || title) ? titleId : undefined}
        onCancel={handleCancel}
        onClick={handleBackdropClick}
        aria-modal={modal ? 'true' : undefined}
        {...nativeProps}
      >
        {breakpoints && (
          // Media queries cannot be inline, so, like PrimeNG, the per-breakpoint
          // widths go in a style element scoped to this panel.
          <style>
            {Object.entries(breakpoints)
              .map(
                ([bp, w]) =>
                  `@media screen and (max-width: ${bp}) { dialog[data-baps-dialog="${breakpointId}"]:not(.p-dialog-maximized) { width: ${w} !important; } }`,
              )
              .join('\n')}
          </style>
        )}
        {showHeader && (
        <div
          className="p-dialog-header"
          onPointerDown={draggable ? handleDragStart : undefined}
          onPointerMove={draggable ? handleDragMove : undefined}
          onPointerUp={draggable ? handleDragEnd : undefined}
          onPointerCancel={draggable ? handleDragEnd : undefined}
        >
          <div className="baps-dialog__heading">
            {media}
            <div className="baps-dialog__title" id={titleId}>
              {header}
              {title}
            </div>
          </div>
          {(closable || maximizable) && (
            <div className="p-dialog-header-actions">
              {maximizable && (
                <button
                  type="button"
                  className="p-dialog-header-icon p-dialog-maximize-button p-link"
                  aria-label={maximized ? restoreAriaLabel : maximizeAriaLabel}
                  onClick={toggleMaximize}
                >
                  <BapsIcon name={maximized ? 'minimize' : 'maximize'} size={16} />
                </button>
              )}
              {closable && (
              <button
                type="button"
                className="p-dialog-header-icon p-dialog-header-close p-link"
                aria-label={closeAriaLabel}
                onClick={handleClose}
              >
                <BapsIcon name="x" size={16} />
              </button>
              )}
            </div>
          )}
        </div>
        )}
        
        <div className="p-dialog-content">
          {children}
        </div>

        <div className="p-dialog-footer">
          {footer}
        </div>
      </dialog>
    );

    const targetElement = appendTo === 'body' ? document.body : (appendTo || document.body);

    return createPortal(
      createElement(
        'baps-dialog',
        {
          className: joinClassNames(brand === 'sampark' && 'baps-ds-sampark'),
          style: { display: 'contents' }
        },
        content
      ),
      targetElement
    );
  }
);
BapsDialog.displayName = 'BapsDialog';
