'use client';

import {
  createElement,
  useEffect,
  useImperativeHandle,
  useState,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { createPortal } from 'react-dom';
import {
  MenuSub,
  useMenuPopup,
  useMenuTree,
  type BapsMenuTreeItem,
  type MenuPopupEvent,
} from '../internal/menu-tree.js';

export type { BapsMenuTreeItem } from '../internal/menu-tree.js';

export interface BapsTieredMenuRef {
  toggle: (event: MenuPopupEvent) => void;
  show: (event: MenuPopupEvent) => void;
  hide: () => void;
}

export interface BapsTieredMenuProps {
  model?: BapsMenuTreeItem[];
  /** Show as a popup opened by `ref.toggle(event)` / `ref.show(event)`. */
  popup?: boolean;
  /** Popup portal target; body by default so an overflow ancestor cannot clip it. */
  appendTo?: HTMLElement | 'body';
  /** Below this width the submenus stack instead of opening sideways. */
  breakpoint?: string;
  baseZIndex?: number;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  disabled?: boolean;
  tabIndex?: number;
  className?: string;
  style?: CSSProperties;
  brand?: 'mybky' | 'sampark';
  /** Replaces each item's link content. */
  item?: (item: BapsMenuTreeItem, context: { hasSubmenu: boolean }) => ReactNode;
  /** Replaces the angle-right submenu icon. */
  submenuIcon?: ReactNode;
  onShow?: () => void;
  onHide?: () => void;
  ref?: Ref<BapsTieredMenuRef>;
}

/** True while the viewport is at most `breakpoint` wide. */
export function useBreakpoint(breakpoint: string): boolean {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia(`screen and (max-width: ${breakpoint})`);
    setMatches(mq.matches);
    const on = (e: MediaQueryListEvent) => setMatches(e.matches);
    mq.addEventListener?.('change', on);
    return () => mq.removeEventListener?.('change', on);
  }, [breakpoint]);
  return matches;
}

/**
 * A menu whose items open nested submenus to the side, inline or as a popup.
 * Same markup and keyboard model as PrimeNG TieredMenu inside
 * baps-tiered-menu, styled by tiered-menu.css. Item rows take the kit's
 * overlay-list hover and accent bar.
 */
export function BapsTieredMenu({
  model = [],
  popup = false,
  appendTo = 'body',
  breakpoint = '960px',
  baseZIndex = 0,
  ariaLabel,
  ariaLabelledBy,
  disabled = false,
  tabIndex = 0,
  className,
  style,
  brand = 'mybky',
  item,
  submenuIcon,
  onShow,
  onHide,
  ref,
}: BapsTieredMenuProps): ReactElement {
  const mobile = useBreakpoint(breakpoint);
  let pop: ReturnType<typeof useMenuPopup> | null = null;
  const tree = useMenuTree({
    model,
    stacked: mobile,
    onHide: (restoreFocus) => popup && pop?.close(restoreFocus),
  });
  pop = useMenuPopup({ enabled: popup, onShow, onHide, containerRef: tree.containerRef });

  useImperativeHandle(ref, () => ({
    toggle: (e) => {
      tree.reset();
      pop?.toggle(e);
    },
    show: (e) => {
      tree.reset();
      pop?.open(e);
    },
    hide: () => pop?.close(),
  }));

  // Popup opens with focus on the list, as PrimeNG's onOverlayAfterEnter.
  const visible = !popup || pop.visible;
  useEffect(() => {
    if (popup && pop?.visible) tree.rootListRef.current?.focus();
  }, [popup, visible]);

  if (!visible) return createElement('baps-tiered-menu', { style: { display: 'inline-block' } });

  const menu = (
    <div
      ref={tree.containerRef}
      className={[
        'p-tieredmenu p-component',
        popup && 'p-tieredmenu-overlay',
        mobile && 'p-tieredmenu-mobile',
        brand === 'sampark' && 'baps-ds-sampark',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={popup ? { position: 'absolute', top: 0, left: 0, zIndex: 1000 + baseZIndex, ...style } : style}
    >
      <MenuSub
        tree={tree}
        prefix="tieredmenu"
        items={tree.processed}
        root
        tabIndex={disabled ? -1 : tabIndex}
        ariaLabel={ariaLabel}
        ariaLabelledBy={ariaLabelledBy}
        renderItem={item}
        submenuIcon={submenuIcon}
      />
    </div>
  );

  const target = typeof document === 'undefined' ? null : appendTo === 'body' ? document.body : appendTo;
  return createElement(
    'baps-tiered-menu',
    { style: { display: 'inline-block' } },
    popup && target ? createPortal(menu, target) : menu,
  );
}
