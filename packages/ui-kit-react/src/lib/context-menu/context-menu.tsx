'use client';

import {
  createElement,
  useEffect,
  useImperativeHandle,
  useMemo,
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
  type MenuItemAttrs,
} from '../internal/menu-tree.js';
import { hasRichMenuRows, menuRowClass, MenuRowParts, type BapsMenuRowFields } from '../menu/menu-row.js';
import { useBreakpoint } from '../tiered-menu/tiered-menu.js';

/**
 * A context-menu item: the tiered-menu item plus the Untitled fields.
 * `checked` (true or false) makes the row selectable; it is then announced
 * as menuitemcheckbox, or menuitemradio with `selectionIndicator: 'radio'`.
 * Toggle `checked` in `command`. `sectionHeader` is a heading row that focus
 * skips.
 */
export interface BapsContextMenuItem extends Omit<BapsMenuTreeItem, 'items'>, BapsMenuRowFields {
  items?: BapsContextMenuItem[];
}

/** Header rows become disabled so the keyboard model skips them, as in Angular. */
export function markHeaders(items: BapsContextMenuItem[]): BapsContextMenuItem[] {
  let changed = false;
  const out = items.map((item) => {
    if (item.sectionHeader && !item.disabled) {
      changed = true;
      return { ...item, disabled: true };
    }
    if (item.items) {
      const kids = markHeaders(item.items);
      if (kids !== item.items) {
        changed = true;
        return { ...item, items: kids };
      }
    }
    return item;
  });
  return changed ? out : items;
}

/** The checkable roles and the presentational heading Angular sets through pt. */
export function contextMenuItemAttrs(item: BapsContextMenuItem): MenuItemAttrs {
  if (item.sectionHeader) {
    return { role: 'presentation', 'aria-label': undefined, 'aria-disabled': undefined };
  }
  if (item.checked === undefined) return {};
  return {
    role: item.selectionIndicator === 'radio' ? 'menuitemradio' : 'menuitemcheckbox',
    'aria-checked': item.checked ? 'true' : 'false',
  };
}

type PointerLike = {
  pageX: number;
  pageY: number;
  preventDefault?: () => void;
  stopPropagation?: () => void;
  /** Where focus returns on Escape (the keyboard-opened target). */
  currentTarget?: EventTarget | null;
};

export interface BapsContextMenuRef {
  /** Open at the pointer of `event` (for example a table row's contextmenu). */
  show: (event: PointerLike) => void;
  hide: () => void;
  toggle: (event: PointerLike) => void;
}

export interface BapsContextMenuProps {
  /**
   * Menu items; an item with `items` opens a submenu. Items with `shortcut`,
   * `checked` + `selectionIndicator`, `description`, `avatarUrl` / `imageUrl`
   * or `sectionHeader` are drawn with the kit's rich row (Untitled "Advanced").
   */
  model?: BapsContextMenuItem[];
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
  const rich = hasRichMenuRows(model);
  // Memoised: useMenuTree resets its state whenever the model identity changes.
  const items = useMemo(() => markHeaders(model), [model]);
  let pop: ReturnType<typeof useMenuPopup> | null = null;
  const tree = useMenuTree({
    model: items,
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
    // Untitled keyboard open, as baps-context-menu: Shift+F10 or Ctrl+Enter
    // on a focusable target opens the menu at its bottom-left corner.
    const onKeyDown = (e: Event) => {
      const k = e as KeyboardEvent;
      if (global || !(el instanceof HTMLElement)) return;
      if (!((k.shiftKey && k.key === 'F10') || (k.ctrlKey && k.key === 'Enter'))) return;
      const rect = el.getBoundingClientRect();
      openRef.current({ pageX: rect.left + window.scrollX, pageY: rect.bottom + window.scrollY, preventDefault: () => k.preventDefault(), currentTarget: el });
    };
    el.addEventListener('keydown', onKeyDown);
    el.addEventListener(triggerEvent, onTrigger);
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchend', cancel);
    el.addEventListener('touchmove', cancel);
    return () => {
      cancel();
      el.removeEventListener('keydown', onKeyDown);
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
        renderItem={item ?? (rich ? renderRichRow : undefined)}
        submenuIcon={submenuIcon}
        itemAttrs={rich ? contextMenuItemAttrs : undefined}
      />
    </div>
  ) : null;

  return createElement('baps-context-menu', null, menu && portal ? createPortal(menu, portal) : null);
}

/** The rich row, the same link markup as Angular's a[bapsMenuRow]. */
function renderRichRow(item: BapsContextMenuItem, { hasSubmenu }: { hasSubmenu: boolean }): ReactNode {
  return (
    <a href={item.url} target={item.target} className={menuRowClass(item, 'p-contextmenu')} tabIndex={-1}>
      <MenuRowParts item={item} prefix="p-contextmenu" hasSubmenu={hasSubmenu} />
    </a>
  );
}
