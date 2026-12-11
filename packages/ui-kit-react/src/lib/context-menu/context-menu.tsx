'use client';

import {
  createElement,
  useEffect,
  useImperativeHandle,
  useRef,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
  type Ref,
  type RefObject,
} from 'react';
import { createPortal } from 'react-dom';
import {
  MenuSub,
  useMenuPopup,
  useMenuTree,
  type BapsMenuTreeItem,
} from '../internal/menu-tree.js';
import { useBreakpoint } from '../tiered-menu/tiered-menu.js';

type PointerLike = { pageX: number; pageY: number; preventDefault?: () => void; stopPropagation?: () => void };

export interface BapsContextMenuRef {
  /** Open at the pointer of `event` (for example a table row's contextmenu). */
  show: (event: PointerLike) => void;
  hide: () => void;
  toggle: (event: PointerLike) => void;
}

export interface BapsContextMenuProps {
  model?: BapsMenuTreeItem[];
  /** The element whose right-click opens the menu. */
  target?: RefObject<HTMLElement | null> | HTMLElement | null;
  /** Open on right-click anywhere in the document instead of on `target`. */
  global?: boolean;
  /** The event that opens the menu on desktop. */
  triggerEvent?: string;
  appendTo?: HTMLElement | 'body';
  /** Below this width submenus open in place instead of to the side. */
  breakpoint?: string;
  /** Long-press time, in ms, that opens the menu on touch. */
  pressDelay?: number;
  baseZIndex?: number;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  className?: string;
  style?: CSSProperties;
  brand?: 'mybky' | 'sampark';
  item?: (item: BapsMenuTreeItem, context: { hasSubmenu: boolean }) => ReactNode;
  submenuIcon?: ReactNode;
  onShow?: () => void;
  onHide?: () => void;
  ref?: Ref<BapsContextMenuRef>;
}

/**
 * A menu that opens at the pointer on right-click (or long-press on touch),
 * on `target` or, with `global`, anywhere on the page. Same markup and
 * keyboard model as PrimeNG ContextMenu inside baps-context-menu, styled by
 * context-menu.css.
 */
export function BapsContextMenu({
  model = [],
  target,
  global = false,
  triggerEvent = 'contextmenu',
  appendTo = 'body',
  breakpoint = '960px',
  pressDelay = 500,
  baseZIndex = 0,
  ariaLabel,
  ariaLabelledBy,
  className,
  style,
  brand = 'mybky',
  item,
  submenuIcon,
  onShow,
  onHide,
  ref,
}: BapsContextMenuProps): ReactElement {
  const mobile = useBreakpoint(breakpoint);
  let pop: ReturnType<typeof useMenuPopup> | null = null;
  const tree = useMenuTree({
    model,
    stacked: mobile,
    onHide: (restoreFocus) => pop?.close(restoreFocus),
  });
  pop = useMenuPopup({ enabled: true, onShow, onHide, containerRef: tree.containerRef });

  const open = (e: PointerLike) => {
    e.preventDefault?.();
    e.stopPropagation?.();
    tree.reset();
    pop?.open(e as unknown as Event, { x: e.pageX, y: e.pageY });
  };
  const openRef = useRef(open);
  openRef.current = open;

  useImperativeHandle(ref, () => ({
    show: (e) => openRef.current(e),
    hide: () => pop?.close(),
    toggle: (e) => (pop?.visible ? pop.close() : openRef.current(e)),
  }));

  // Listen on the target (or the document), as PrimeNG binds triggerEvent.
  useEffect(() => {
    const el = global ? document : target && 'current' in target ? target.current : target;
    if (!el) return;
    const onTrigger = (e: Event) => openRef.current(e as MouseEvent);
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onTouchStart = (e: Event) => {
      const t = (e as TouchEvent).touches[0];
      if (!t) return;
      timer = setTimeout(() => openRef.current({ pageX: t.pageX, pageY: t.pageY }), pressDelay);
    };
    const cancel = () => clearTimeout(timer);
    el.addEventListener(triggerEvent, onTrigger);
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchend', cancel);
    el.addEventListener('touchmove', cancel);
    return () => {
      cancel();
      el.removeEventListener(triggerEvent, onTrigger);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchend', cancel);
      el.removeEventListener('touchmove', cancel);
    };
  }, [global, target, triggerEvent, pressDelay]);

  const visible = pop.visible;
  useEffect(() => {
    if (visible) tree.rootListRef.current?.focus();
  }, [visible]);

  const portal = typeof document === 'undefined' ? null : appendTo === 'body' ? document.body : appendTo;
  const menu = visible ? (
    <div
      ref={tree.containerRef}
      className={['p-contextmenu p-component', mobile && 'p-contextmenu-mobile', brand === 'sampark' && 'baps-ds-sampark', className]
        .filter(Boolean)
        .join(' ')}
      style={{ position: 'absolute', top: 0, left: 0, zIndex: 1000 + baseZIndex, ...style }}
    >
      <MenuSub
        tree={tree}
        prefix="contextmenu"
        items={tree.processed}
        root
        ariaLabel={ariaLabel}
        ariaLabelledBy={ariaLabelledBy}
        renderItem={item}
        submenuIcon={submenuIcon}
      />
    </div>
  ) : null;

  return createElement('baps-context-menu', null, menu && portal ? createPortal(menu, portal) : null);
}
