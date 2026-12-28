'use client';

import {
  useEffect,
  useId,
  useReducer,
  useRef,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactElement,
  type ReactNode,
} from 'react';

/** A menu entry for the tiered menu family (TieredMenu, ContextMenu, Menubar). */
export interface BapsMenuTreeItem {
  label?: string;
  icon?: string;
  url?: string;
  target?: string;
  title?: string;
  id?: string;
  items?: BapsMenuTreeItem[];
  separator?: boolean;
  disabled?: boolean;
  visible?: boolean;
  badge?: string;
  style?: CSSProperties;
  styleClass?: string;
  command?: (event: {
    originalEvent: ReactMouseEvent<HTMLElement> | ReactKeyboardEvent<HTMLElement>;
    item: BapsMenuTreeItem;
  }) => void;
}

export interface ProcessedItem {
  item: BapsMenuTreeItem;
  index: number;
  level: number;
  key: string;
  parentKey: string;
  parent: ProcessedItem | null;
  items: ProcessedItem[];
}

interface FocusInfo {
  index: number;
  level: number;
  parentKey: string;
}

type AnyEvent = ReactMouseEvent<HTMLElement> | ReactKeyboardEvent<HTMLElement>;

const NO_FOCUS: FocusInfo = { index: -1, level: 0, parentKey: '' };

function processItems(
  items: BapsMenuTreeItem[] = [],
  level = 0,
  parent: ProcessedItem | null = null,
  parentKey = '',
): ProcessedItem[] {
  return items.map((item, index) => {
    const key = (parentKey !== '' ? parentKey + '_' : '') + index;
    const node: ProcessedItem = { item, index, level, key, parentKey, parent, items: [] };
    node.items = processItems(item.items, level + 1, node, key);
    return node;
  });
}

const isGroup = (p?: ProcessedItem): p is ProcessedItem => !!p && p.items.length > 0;
const isValid = (p?: ProcessedItem) =>
  !!p && !p.item.disabled && !p.item.separator && p.item.visible !== false;

export interface MenuTreeOptions {
  model: BapsMenuTreeItem[];
  /** Menubar: the root row runs left/right and opens its submenus downward. */
  horizontalRoot?: boolean | undefined;
  /** Called when a leaf is chosen or Escape / Tab / outside click closes the menu. */
  onHide?: ((restoreFocus: boolean) => void) | undefined;
  /** Hover does not open submenus (mobile stacked layout). */
  stacked?: boolean | undefined;
}

/**
 * PrimeNG TieredMenu's interaction model, shared by the React tiered-menu
 * family: an active item path (open submenus), one focused item tracked with
 * aria-activedescendant on the root list, arrow / Home / End / Enter / Space
 * / Escape / Tab keys and type-ahead. State lives in a ref and mutates in
 * place, as PrimeNG's handlers do, so a handler can read what the previous
 * step just wrote.
 */
export function useMenuTree({ model, horizontalRoot = false, onHide, stacked = false }: MenuTreeOptions) {
  const menuId = 'baps_' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const [, render] = useReducer((n: number) => n + 1, 0);
  const s = useRef({
    path: [] as ProcessedItem[],
    focus: NO_FOCUS,
    dirty: false,
    search: '',
    searchTimer: 0 as ReturnType<typeof setTimeout> | 0,
    processed: [] as ProcessedItem[],
    model: null as BapsMenuTreeItem[] | null,
  }).current;
  if (s.model !== model) {
    s.model = model;
    s.processed = processItems(model);
    s.path = [];
  }
  const rootListRef = useRef<HTMLUListElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const visibleItems = () =>
    s.path.find((p) => p.key === s.focus.parentKey)?.items ?? s.processed;
  const itemId = (p: ProcessedItem) => p.item.id ?? `${menuId}_${p.key}`;
  const focusedId = () => {
    if (s.focus.index === -1) return undefined;
    const p = visibleItems()[s.focus.index];
    return p ? itemId(p) : undefined;
  };
  const isActive = (p: ProcessedItem) => s.path.some((a) => a.key === p.key);
  const isFocused = (p: ProcessedItem) => focusedId() === itemId(p);

  const firstIndex = () => visibleItems().findIndex(isValid);
  const lastIndex = () => {
    const items = visibleItems();
    for (let i = items.length - 1; i >= 0; i--) if (isValid(items[i])) return i;
    return -1;
  };
  const nextIndex = (i: number) => {
    const items = visibleItems();
    const n = items.slice(i + 1).findIndex(isValid);
    return n > -1 ? n + i + 1 : i;
  };
  const prevIndex = (i: number) => {
    const items = visibleItems();
    for (let j = i - 1; j >= 0; j--) if (isValid(items[j])) return j;
    return i;
  };
  const selectedIndex = () => visibleItems().findIndex((p) => isValid(p) && isActive(p));
  const firstFocusedIndex = () => (selectedIndex() < 0 ? firstIndex() : selectedIndex());
  const lastFocusedIndex = () => (selectedIndex() < 0 ? lastIndex() : selectedIndex());

  const setFocusIndex = (index: number) => {
    if (s.focus.index !== index) {
      s.focus = { ...s.focus, index };
      const id = focusedId();
      if (id) document.getElementById(id)?.scrollIntoView?.({ block: 'nearest', inline: 'start' });
    }
  };

  const focusRoot = () => rootListRef.current?.focus();

  const hide = (restoreFocus = false) => {
    s.path = [];
    s.focus = NO_FOCUS;
    s.dirty = false;
    onHide?.(restoreFocus);
    render();
  };

  const change = (p: ProcessedItem, type?: 'hover') => {
    const grouped = isGroup(p);
    const path = s.path.filter((a) => a.parentKey !== p.parentKey && a.parentKey !== p.key);
    if (grouped) path.push(p);
    s.focus = { index: p.index, level: p.level, parentKey: p.parentKey };
    if (grouped) s.dirty = true;
    if (type === 'hover' && stacked) return;
    s.path = path;
  };

  const onItemClick = (event: AnyEvent, p: ProcessedItem) => {
    if (p.item.disabled) return;
    p.item.command?.({ originalEvent: event, item: p.item });
    if (isActive(p)) {
      s.path = s.path.filter((a) => p.key !== a.key && p.key.startsWith(a.key));
      s.focus = { index: p.index, level: p.level, parentKey: p.parentKey };
      s.dirty = horizontalRoot ? !!p.parent : true;
      focusRoot();
    } else if (p.items.length > 0) {
      change(p);
      focusRoot();
    } else {
      const root = p.parent ? s.path.find((a) => a.parentKey === '') : p;
      hide(false);
      s.focus = { ...NO_FOCUS, index: root?.index ?? -1 };
      focusRoot();
    }
    render();
  };

  const onItemMouseEnter = (p: ProcessedItem) => {
    if (s.dirty) {
      change(p, 'hover');
      render();
    }
  };

  // Menubar: ArrowDown on a root item opens it, Left/Right walk the row.
  const inRoot = () => s.focus.parentKey === '';

  const openGroup = (p: ProcessedItem) => {
    change(p);
    s.focus = { index: -1, level: p.level + 1, parentKey: p.key };
    s.search = '';
    setFocusIndex(firstFocusedIndex());
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    const current = visibleItems()[s.focus.index];
    const horizontal = horizontalRoot && inRoot();
    let handled = true;
    const down = () =>
      setFocusIndex(s.focus.index !== -1 ? nextIndex(s.focus.index) : firstFocusedIndex());
    const up = () =>
      setFocusIndex(s.focus.index !== -1 ? prevIndex(s.focus.index) : lastFocusedIndex());
    const back = () => {
      if (!current) return;
      if (current.parent) {
        const parent = s.path.find((a) => a.key === current.parentKey);
        s.focus = { index: -1, level: 0, parentKey: parent ? parent.parentKey : '' };
        s.search = '';
        s.path = s.path.filter((a) => a.parentKey !== s.focus.parentKey);
        if (parent) setFocusIndex(visibleItems().indexOf(parent));
        else down();
      }
    };
    // Menubar: Left/Right from inside a submenu move to the neighbouring root.
    const rootStep = (dir: 1 | -1) => {
      const root = s.path.find((a) => a.parentKey === '');
      if (!root) return false;
      s.path = [];
      s.focus = { index: root.index, level: 0, parentKey: '' };
      const i = dir === 1 ? nextIndex(root.index) : prevIndex(root.index);
      setFocusIndex(i);
      const target = s.processed[i];
      if (isGroup(target)) openGroup(target);
      return true;
    };

    switch (event.code) {
      case 'ArrowDown':
        if (horizontal) {
          if (isGroup(current)) openGroup(current);
        } else down();
        break;
      case 'ArrowUp':
        if (horizontal) {
          if (isGroup(current)) {
            change(current);
            s.focus = { index: -1, level: 1, parentKey: current.key };
            setFocusIndex(lastFocusedIndex());
          }
        } else if (event.altKey) {
          if (current && !isGroup(current)) change(current);
          hide(true);
        } else up();
        break;
      case 'ArrowRight':
        if (horizontal) setFocusIndex(s.focus.index !== -1 ? nextIndex(s.focus.index) : firstIndex());
        else if (isGroup(current)) openGroup(current);
        else if (horizontalRoot) rootStep(1);
        break;
      case 'ArrowLeft':
        if (horizontal) setFocusIndex(s.focus.index !== -1 ? prevIndex(s.focus.index) : lastIndex());
        else if (horizontalRoot && current?.level === 1) rootStep(-1);
        else back();
        break;
      case 'Home':
        setFocusIndex(firstIndex());
        break;
      case 'End':
        setFocusIndex(lastIndex());
        break;
      case 'Enter':
      case 'NumpadEnter':
      case 'Space': {
        const id = focusedId();
        const li = id ? document.getElementById(id) : null;
        (li?.querySelector<HTMLElement>('a,button') ?? li)?.click();
        break;
      }
      case 'Escape':
        hide(true);
        s.focus = { ...NO_FOCUS, index: firstFocusedIndex() };
        break;
      case 'Tab':
        if (current && !isGroup(current)) change(current);
        hide(false);
        handled = false;
        break;
      default:
        handled = false;
        if (!event.metaKey && !event.ctrlKey && event.key.length === 1 && event.key !== ' ') {
          search(event.key);
          handled = true;
        }
    }
    if (handled) event.preventDefault();
    render();
  };

  const search = (char: string) => {
    s.search = (s.search || '') + char;
    const items = visibleItems();
    const matches = (p: ProcessedItem) =>
      isValid(p) && (p.item.label ?? '').toLocaleLowerCase().startsWith(s.search.toLocaleLowerCase());
    const from = s.focus.index;
    let i = items.slice(from + 1).findIndex(matches);
    i = i > -1 ? i + from + 1 : items.slice(0, Math.max(from, 0)).findIndex(matches);
    if (i < 0 && from === -1) i = firstFocusedIndex();
    if (i > -1) setFocusIndex(i);
    if (s.searchTimer) clearTimeout(s.searchTimer);
    s.searchTimer = setTimeout(() => {
      s.search = '';
      s.searchTimer = 0;
    }, 500);
  };

  const onFocus = () => undefined;
  const onBlur = () => {
    s.focus = NO_FOCUS;
    s.search = '';
    render();
  };

  // Outside click closes any open submenu (PrimeNG bindOutsideClickListener).
  useEffect(() => {
    const onDocClick = (event: MouseEvent) => {
      if (!s.path.length) return;
      const el = containerRef.current;
      if (el && event.target instanceof Node && !el.contains(event.target)) hide(false);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  });

  return {
    menuId,
    processed: s.processed,
    rootListRef,
    containerRef,
    focusedId,
    isActive,
    isFocused,
    itemId,
    onItemClick,
    onItemMouseEnter,
    onKeyDown,
    onFocus,
    onBlur,
    hide,
    reset: () => {
      s.path = [];
      s.focus = NO_FOCUS;
      s.dirty = false;
    },
    render,
  };
}

export type MenuTree = ReturnType<typeof useMenuTree>;

/** PrimeNG's angle-right / angle-down submenu icons (14x14). */
export const ANGLE_RIGHT =
  'M5.25 11.1728C5.14929 11.1694 5.05033 11.1455 4.9592 11.1025C4.86806 11.0595 4.78666 10.9984 4.72 10.9228C4.57955 10.7822 4.50066 10.5916 4.50066 10.3928C4.50066 10.1941 4.57955 10.0035 4.72 9.86283L7.72 6.86283L4.72 3.86283C4.66067 3.71882 4.64765 3.55991 4.68275 3.40816C4.71785 3.25642 4.79932 3.11936 4.91585 3.01602C5.03238 2.91268 5.17819 2.84819 5.33305 2.83149C5.4879 2.81479 5.64411 2.84671 5.78 2.92283L9.28 6.42283C9.42045 6.56346 9.49934 6.75408 9.49934 6.95283C9.49934 7.15158 9.42045 7.34221 9.28 7.48283L5.78 10.9228C5.71333 10.9984 5.63193 11.0595 5.5408 11.1025C5.44966 11.1455 5.35071 11.1694 5.25 11.1728Z';

export const ANGLE_DOWN =
  'M3.58659 4.5007C3.68513 4.50023 3.78277 4.51945 3.87379 4.55723C3.9648 4.59501 4.04735 4.65058 4.11659 4.7207L7.11659 7.7207L10.1166 4.7207C10.2619 4.65055 10.4259 4.62911 10.5843 4.65956C10.7427 4.69002 10.8871 4.77074 10.996 4.88976C11.1049 5.00877 11.1726 5.15973 11.1889 5.32022C11.2052 5.48072 11.1693 5.6422 11.0866 5.7807L7.58659 9.2807C7.44597 9.42115 7.25534 9.50004 7.05659 9.50004C6.85784 9.50004 6.66722 9.42115 6.52659 9.2807L3.02659 5.7807C2.88614 5.64007 2.80725 5.44945 2.80725 5.2507C2.80725 5.05195 2.88614 4.86132 3.02659 4.7207C3.09932 4.64685 3.18675 4.58911 3.28322 4.55121C3.37969 4.51331 3.48305 4.4961 3.58659 4.5007Z';

export function SubmenuIcon({ className, d = ANGLE_RIGHT }: { className: string; d?: string | undefined }): ReactElement {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} p-icon`} aria-hidden="true">
      <path d={d} fill="currentColor" />
    </svg>
  );
}

export interface MenuSubProps {
  tree: MenuTree;
  /** Class prefix: 'tieredmenu' | 'contextmenu' | 'menubar'. */
  prefix: string;
  items: ProcessedItem[];
  level?: number | undefined;
  /** Root list only. */
  root?: boolean | undefined;
  tabIndex?: number | undefined;
  ariaLabel?: string | undefined;
  ariaLabelledBy?: string | undefined;
  orientation?: 'vertical' | 'horizontal' | undefined;
  /** Submenu only: id of the parent item's label, for aria-labelledby. */
  parentLabelId?: string | undefined;
  /** Root list role: 'menu', or 'menubar' for Menubar. */
  rootRole?: 'menu' | 'menubar' | undefined;
  /** Submenu icon path for root items (Menubar draws angle-down there). */
  rootSubmenuIcon?: string | undefined;
  renderItem?: ((item: BapsMenuTreeItem, ctx: { hasSubmenu: boolean }) => ReactNode) | undefined;
  submenuIcon?: ReactNode | undefined;
  /**
   * Per-item attribute overrides for the li, applied last (ContextMenu's
   * checkable roles and heading rows). An undefined value removes one.
   */
  itemAttrs?: ((item: BapsMenuTreeItem) => MenuItemAttrs) | undefined;
}

export type MenuItemAttrs = {
  role?: string | undefined;
  'aria-checked'?: 'true' | 'false' | undefined;
  'aria-label'?: string | undefined;
  'aria-disabled'?: boolean | undefined;
};

/** One list level, with PrimeNG's markup: ul[role=menu] > li[role=menuitem] > div.item-content > a.item-link. */
export function MenuSub({
  tree,
  prefix,
  items,
  level = 0,
  root = false,
  tabIndex = 0,
  ariaLabel,
  ariaLabelledBy,
  orientation = 'vertical',
  rootRole = 'menu',
  parentLabelId,
  rootSubmenuIcon,
  renderItem,
  submenuIcon,
  itemAttrs,
}: MenuSubProps): ReactElement {
  const subRef = useRef<HTMLUListElement>(null);
  // nestedPosition: open to the side, flip to the other side when it would
  // leave the viewport.
  useEffect(() => {
    const el = subRef.current;
    if (!el || root || (prefix === 'menubar' && level === 1)) return;
    const rect = el.getBoundingClientRect();
    if (rect.right > document.documentElement.clientWidth && rect.width) {
      el.style.insetInlineStart = 'auto';
      el.style.insetInlineEnd = '100%';
    }
  });
  const setSize = items.filter((p) => p.item.visible !== false && !p.item.separator).length;
  const c = (part: string) => `p-${prefix}-${part}`;
  return (
    <ul
      ref={root ? tree.rootListRef : subRef}
      role={root ? rootRole : 'menu'}
      className={root ? c('root-list') : c('submenu')}
      id={root ? `${tree.menuId}_list` : undefined}
      tabIndex={root ? tabIndex : undefined}
      aria-label={root ? ariaLabel : undefined}
      aria-labelledby={root ? ariaLabelledBy : parentLabelId}
      aria-activedescendant={root ? tree.focusedId() : undefined}
      aria-orientation={root ? orientation : 'vertical'}
      onKeyDown={root ? tree.onKeyDown : undefined}
      onFocus={root ? tree.onFocus : undefined}
      onBlur={root ? tree.onBlur : undefined}
      style={root ? undefined : prefix === 'menubar' ? { display: 'flex' } : { top: 0, insetInlineStart: '100%' }}
    >
      {items.map((p, index) => {
        if (p.item.visible === false) return null;
        if (p.item.separator) {
          return (
            <li
              key={p.key}
              id={tree.itemId(p)}
              role="separator"
              style={p.item.style}
              className={[c('separator'), p.item.styleClass].filter(Boolean).join(' ')}
            />
          );
        }
        const group = p.items.length > 0;
        const active = tree.isActive(p);
        const icon = root && rootSubmenuIcon ? rootSubmenuIcon : undefined;
        return (
          <li
            key={p.key}
            id={tree.itemId(p)}
            role="menuitem"
            data-p-highlight={active}
            data-p-focused={tree.isFocused(p)}
            data-p-disabled={!!p.item.disabled}
            aria-label={p.item.label}
            aria-disabled={p.item.disabled || undefined}
            aria-haspopup={group ? 'menu' : undefined}
            aria-expanded={group ? active : undefined}
            aria-setsize={setSize}
            aria-posinset={index + 1 - items.slice(0, index).filter((q) => q.item.visible !== false && q.item.separator).length}
            style={p.item.style}
            {...itemAttrs?.(p.item)}
            className={[
              c('item'),
              active && c('item-active'),
              tree.isFocused(p) && 'p-focus',
              p.item.disabled && 'p-disabled',
              p.item.styleClass,
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <div
              className={c('item-content')}
              onClick={(e) => tree.onItemClick(e, p)}
              onMouseEnter={() => tree.onItemMouseEnter(p)}
            >
              {renderItem ? (
                renderItem(p.item, { hasSubmenu: group })
              ) : (
                <a
                  href={p.item.url}
                  target={p.item.target}
                  title={p.item.title}
                  className={c('item-link')}
                  tabIndex={-1}
                >
                  {p.item.icon && <span className={`${c('item-icon')} ${p.item.icon}`} aria-hidden="true" />}
                  <span className={c('item-label')} id={prefix === 'menubar' ? `${tree.itemId(p)}_label` : undefined}>{p.item.label}</span>
                  {p.item.badge && <span className="p-menuitem-badge">{p.item.badge}</span>}
                  {group && (submenuIcon ?? <SubmenuIcon className={c('submenu-icon')} d={icon} />)}
                </a>
              )}
            </div>
            {group && active && (
              <MenuSub
                tree={tree}
                prefix={prefix}
                items={p.items}
                level={level + 1}
                parentLabelId={prefix === 'menubar' ? `${tree.itemId(p)}_label` : undefined}
                renderItem={renderItem}
                submenuIcon={submenuIcon}
                itemAttrs={itemAttrs}
              />
            )}
          </li>
        );
      })}
    </ul>
  );
}

export type MenuPopupEvent = ReactMouseEvent<HTMLElement> | MouseEvent | Event;

/**
 * Popup lifecycle for the tiered-menu family: open against a trigger (below
 * it, flipped up / left when it would leave the viewport) or at a pointer
 * position (ContextMenu); close on outside click, resize and scroll, as
 * PrimeNG does.
 */
export function useMenuPopup({
  enabled,
  onShow,
  onHide,
  containerRef,
}: {
  enabled: boolean;
  onShow?: (() => void) | undefined;
  onHide?: (() => void) | undefined;
  containerRef: { current: HTMLElement | null };
}) {
  const [, render] = useReducer((n: number) => n + 1, 0);
  const st = useRef({ visible: false, target: null as HTMLElement | null, at: null as { x: number; y: number } | null }).current;

  const close = (restoreFocus = false) => {
    if (!st.visible) return;
    st.visible = false;
    if (restoreFocus) st.target?.focus();
    st.target = null;
    onHide?.();
    render();
  };

  const open = (event: MenuPopupEvent, at?: { x: number; y: number }) => {
    const t = (event as Event).currentTarget ?? (event as Event).target;
    st.target = t instanceof HTMLElement ? t : null;
    st.at = at ?? null;
    st.visible = true;
    onShow?.();
    render();
  };

  // Position after render, once the panel has a size.
  useEffect(() => {
    const el = containerRef.current;
    if (!enabled || !st.visible || !el) return;
    const vw = document.documentElement.clientWidth;
    const vh = document.documentElement.clientHeight;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    let left: number;
    let top: number;
    if (st.at) {
      left = st.at.x + 1;
      top = st.at.y + 1;
      if (left + w - window.scrollX > vw) left -= w;
      if (top + h - window.scrollY > vh) top -= h;
    } else if (st.target) {
      const r = st.target.getBoundingClientRect();
      left = r.left;
      top = r.bottom;
      if (left + w > vw) left = Math.max(0, r.right - w);
      if (top + h > vh && r.top - h >= 0) top = r.top - h;
      left += window.scrollX;
      top += window.scrollY;
    } else return;
    el.style.left = `${Math.max(left, window.scrollX)}px`;
    el.style.top = `${Math.max(top, window.scrollY)}px`;
  });

  useEffect(() => {
    if (!enabled || !st.visible) return;
    const onDocClick = (e: MouseEvent) => {
      const n = e.target instanceof Node ? e.target : null;
      if (!n || containerRef.current?.contains(n) || st.target?.contains(n)) return;
      close();
    };
    const onResize = () => close();
    const onScroll = (e: Event) => {
      if (e.target instanceof Node && containerRef.current?.contains(e.target)) return;
      if (!st.at) close();
    };
    document.addEventListener('click', onDocClick);
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, true);
    return () => {
      document.removeEventListener('click', onDocClick);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll, true);
    };
  });

  return {
    get visible() {
      return st.visible;
    },
    open,
    close,
    toggle: (event: MenuPopupEvent) => (st.visible ? close(true) : open(event)),
  };
}
