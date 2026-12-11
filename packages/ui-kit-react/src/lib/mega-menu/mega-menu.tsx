'use client';

import {
  useEffect,
  useId,
  useReducer,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent as ReactFocusEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactElement,
  type ReactNode,
} from 'react';
import { ANGLE_DOWN, ANGLE_RIGHT, SubmenuIcon } from '../internal/menu-tree.js';
import { useBreakpoint } from '../tiered-menu/tiered-menu.js';

const BARS =
  'M13.3226 3.6129H0.677419C0.497757 3.6129 0.325452 3.54152 0.198411 3.41448C0.0713707 3.28744 0 3.11514 0 2.93548C0 2.75581 0.0713707 2.58351 0.198411 2.45647C0.325452 2.32943 0.497757 2.25806 0.677419 2.25806H13.3226C13.5022 2.25806 13.6745 2.32943 13.8016 2.45647C13.9286 2.58351 14 2.75581 14 2.93548C14 3.11514 13.9286 3.28744 13.8016 3.41448C13.6745 3.54152 13.5022 3.6129 13.3226 3.6129ZM13.3226 7.67741H0.677419C0.497757 7.67741 0.325452 7.60604 0.198411 7.479C0.0713707 7.35196 0 7.17965 0 6.99999C0 6.82033 0.0713707 6.64802 0.198411 6.52098C0.325452 6.39394 0.497757 6.32257 0.677419 6.32257H13.3226C13.5022 6.32257 13.6745 6.39394 13.8016 6.52098C13.9286 6.64802 14 6.82033 14 6.99999C14 7.17965 13.9286 7.35196 13.8016 7.479C13.6745 7.60604 13.5022 7.67741 13.3226 7.67741ZM0.677419 11.7419H13.3226C13.5022 11.7419 13.6745 11.6706 13.8016 11.5435C13.9286 11.4165 14 11.2442 14 11.0645C14 10.8848 13.9286 10.7125 13.8016 10.5855C13.6745 10.4585 13.5022 10.3871 13.3226 10.3871H0.677419C0.497757 10.3871 0.325452 10.4585 0.198411 10.5855C0.0713707 10.7125 0 10.8848 0 11.0645C0 11.2442 0.0713707 11.4165 0.198411 11.5435C0.325452 11.6706 0.497757 11.7419 0.677419 11.7419Z';

/** A link row: a top-level item or a row inside a group. */
export interface BapsMegaMenuLink {
  label?: string;
  icon?: string;
  url?: string;
  target?: string;
  title?: string;
  id?: string;
  disabled?: boolean;
  visible?: boolean;
  separator?: boolean;
  badge?: string;
  style?: CSSProperties;
  styleClass?: string;
  command?: (event: { originalEvent: ReactMouseEvent<HTMLElement>; item: BapsMegaMenuLink }) => void;
}

/** A labelled group of rows inside a panel column. */
export interface BapsMegaMenuGroup extends BapsMegaMenuLink {
  items?: BapsMegaMenuLink[];
}

/** A top-level item; its `items` is columns, each a list of groups. */
export interface BapsMegaMenuItem extends BapsMegaMenuLink {
  items?: BapsMegaMenuGroup[][];
}

interface Row {
  item: BapsMegaMenuLink;
  index: number;
  key: string;
  parentKey: string;
  columnIndex: number;
  /** Top-level rows only: columns of groups. */
  cols: { item: BapsMegaMenuGroup; key: string; rows: Row[] }[][];
}

interface Focus {
  index: number;
  key: string;
  parentKey: string;
  item: BapsMegaMenuLink | null;
}

const NO_FOCUS: Focus = { index: -1, key: '', parentKey: '', item: null };

function processModel(model: BapsMegaMenuItem[]): Row[] {
  return model.map((item, index) => {
    const key = String(index);
    return {
      item,
      index,
      key,
      parentKey: '',
      columnIndex: index,
      cols: (item.items ?? []).map((col, c) =>
        col.map((group, g) => {
          const gKey = `${key}_${c}_${g}`;
          return {
            item: group,
            key: gKey,
            rows: (group.items ?? []).map((row, r) => ({
              item: row,
              index: r,
              key: `${gKey}_${r}`,
              parentKey: gKey,
              columnIndex: c,
              cols: [],
            })),
          };
        }),
      ),
    };
  });
}

const COL_CLASS: Record<number, string> = { 2: 'p-megamenu-col-6', 3: 'p-megamenu-col-4', 4: 'p-megamenu-col-3', 6: 'p-megamenu-col-2' };

const isGroup = (r?: Row | null) => !!r && r.cols.length > 0;
// es2022 lib: no Array#findLastIndex.
const findLast = (list: Row[], fn: (r: Row) => boolean) => {
  for (let i = list.length - 1; i >= 0; i--) if (fn(list[i] as Row)) return i;
  return -1;
};
const isValid = (r?: Row | null) => !!r && !r.item.disabled && !r.item.separator && r.item.visible !== false;

export interface BapsMegaMenuProps {
  model?: BapsMegaMenuItem[];
  orientation?: 'horizontal' | 'vertical';
  /** Below this width the bar collapses into a menu button. */
  breakpoint?: string;
  /** Maximum height of the item list in the collapsed (mobile) view. */
  scrollHeight?: string;
  disabled?: boolean;
  tabIndex?: number;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  /** Accessible name of the collapsed-bar menu button. */
  menuButtonLabel?: string;
  className?: string;
  style?: CSSProperties;
  brand?: 'mybky' | 'sampark';
  /** Rendered before the items (a logo, say). */
  start?: ReactNode;
  /** Rendered after the items, pushed to the far end. */
  end?: ReactNode;
  item?: (item: BapsMegaMenuLink) => ReactNode;
  /** Replaces the collapsed-bar hamburger icon. */
  menuIcon?: ReactNode;
  submenuIcon?: ReactNode;
}

/**
 * A bar whose items open panels of grouped links laid out in columns.
 * Same markup and keyboard model as PrimeNG MegaMenu inside baps-mega-menu,
 * styled by mega-menu.css.
 */
export function BapsMegaMenu({
  model = [],
  orientation = 'horizontal',
  breakpoint = '960px',
  scrollHeight = '20rem',
  disabled = false,
  tabIndex = 0,
  ariaLabel,
  ariaLabelledBy,
  menuButtonLabel = 'Navigation',
  className,
  style,
  brand = 'mybky',
  start,
  end,
  item: renderItem,
  menuIcon,
  submenuIcon,
}: BapsMegaMenuProps): ReactElement {
  const menuId = 'baps_' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const mobile = useBreakpoint(breakpoint);
  const [, render] = useReducer((n: number) => n + 1, 0);
  const hostRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const [mobileActive, setMobileActive] = useState(false);
  // Mutable state, as PrimeNG keeps it: handlers read the latest values.
  const s = useRef({
    active: null as Row | null,
    focus: NO_FOCUS,
    focused: false,
    dirty: false,
    search: '',
    searchTimer: undefined as ReturnType<typeof setTimeout> | undefined,
    mobileActive: false,
  }).current;
  s.mobileActive = mobileActive;
  const rows = processModel(model);
  const active = s.active ? (rows.find((r) => r.key === s.active?.key) ?? null) : null;

  // Live list: the open panel's rows, else the top-level rows (PrimeNG visibleItems).
  const vis = (): Row[] => {
    const a = s.active && (rows.find((r) => r.key === s.active?.key) ?? s.active);
    return a ? a.cols.flatMap((col) => col.flatMap((g) => g.rows)) : rows;
  };
  const itemId = (r: { item: BapsMegaMenuLink; key: string }) => r.item.id ?? `${menuId}_${r.key}`;
  const focusedId = () =>
    s.focus.item?.id ? s.focus.item.id : s.focus.key ? `${menuId}_${s.focus.key}` : undefined;
  const firstIndex = () => vis().findIndex(isValid);
  const lastIndex = () => findLast(vis(), isValid);
  const selectedIndex = () => vis().findIndex((r) => isValid(r) && r.key === s.active?.key);
  const firstFocused = () => (selectedIndex() < 0 ? firstIndex() : selectedIndex());
  const lastFocused = () => (selectedIndex() < 0 ? lastIndex() : selectedIndex());
  const nextIndex = (i: number) => {
    const m = vis().slice(i + 1).findIndex(isValid);
    return m > -1 ? m + i + 1 : i;
  };
  const prevIndex = (i: number) => {
    const m = i > 0 ? findLast(vis().slice(0, i), isValid) : -1;
    return m > -1 ? m : i;
  };

  const scrollInView = () => {
    const id = focusedId();
    const el = id ? listRef.current?.querySelector(`li[id="${id}"]`) : null;
    el?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
  };
  const setActive = (r: Row | null) => {
    s.active = r;
  };
  const changeFocus = (index: number) => {
    const r = vis()[index];
    if (r) s.focus = { index, key: r.key, parentKey: r.parentKey, item: r.item };
    render();
    setTimeout(scrollInView, 0);
  };

  const focusList = () => listRef.current?.focus({ preventScroll: true });

  const hide = (isFocus = false) => {
    if (s.mobileActive) {
      setMobileActive(false);
      setTimeout(() => buttonRef.current?.focus(), 100);
    }
    setActive(null);
    s.focus = NO_FOCUS;
    if (isFocus) focusList();
    s.dirty = false;
    render();
  };

  const itemChange = (r: Row, isFocus = false) => {
    if (isGroup(r)) setActive(r);
    s.focus = { index: r.index, key: r.key, parentKey: r.parentKey, item: r.item };
    if (isGroup(r)) s.dirty = true;
    if (isFocus) focusList();
    render();
  };

  const onItemClick = (e: ReactMouseEvent<HTMLElement>, r: Row) => {
    r.item.command?.({ originalEvent: e, item: r.item });
    s.dirty = true;
    const root = r.parentKey === '';
    if (s.active?.key === r.key) {
      setActive(null);
      s.focus = { index: r.index, key: r.key, parentKey: r.parentKey, item: r.item };
      s.dirty = !root;
      if (!s.mobileActive) focusList();
      render();
    } else if (isGroup(r)) {
      itemChange(r, true);
    } else {
      hide();
    }
  };

  const onItemMouseEnter = (r: Row) => {
    if (!s.mobileActive && s.dirty) itemChange(r);
  };

  // Outside click and resize close an open panel, as PrimeNG binds them.
  useEffect(() => {
    if (!active && !mobileActive) return;
    const onDoc = (e: MouseEvent) => {
      const n = e.target instanceof Node ? e.target : null;
      if (n && !hostRef.current?.contains(n)) hide();
    };
    const onResize = () => {
      hide(true);
      setMobileActive(false);
    };
    document.addEventListener('click', onDoc);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('click', onDoc);
      window.removeEventListener('resize', onResize);
    };
  });

  // A breakpoint change closes the collapsed menu, as PrimeNG's media listener.
  useEffect(() => setMobileActive(false), [mobile]);

  const toggle = (e: { preventDefault: () => void }) => {
    e.preventDefault();
    if (s.mobileActive) {
      setMobileActive(false);
      hide();
    } else {
      setMobileActive(true);
      setTimeout(() => {
        changeFocus(firstFocused());
        focusList();
      }, 0);
    }
  };

  const onKeyDown = (e: ReactKeyboardEvent<HTMLUListElement>) => {
    const f = s.focus;
    const cur = vis()[f.index];
    switch (e.code) {
      case 'ArrowDown': {
        if (orientation === 'horizontal') {
          if (s.active && s.active.key === f.key) {
            s.focus = { index: -1, key: '', parentKey: s.active.key, item: s.active.item };
          } else if (isGroup(cur) && cur) {
            itemChange(cur);
            s.focus = { index: -1, key: cur.key, parentKey: cur.parentKey, item: cur.item };
            s.search = '';
          }
        }
        changeFocus(s.focus.index !== -1 ? nextIndex(s.focus.index) : firstFocused());
        e.preventDefault();
        break;
      }
      case 'ArrowUp': {
        if (e.altKey && orientation === 'horizontal') {
          if (f.index !== -1 && !isGroup(cur) && s.active) {
            if (f.index === 0) {
              const a = s.active;
              s.focus = { index: a.index, key: a.key, parentKey: a.parentKey, item: cur?.item ?? null };
              setActive(null);
              render();
            } else changeFocus(firstIndex());
          }
        } else {
          changeFocus(f.index !== -1 ? prevIndex(f.index) : lastFocused());
        }
        e.preventDefault();
        break;
      }
      case 'ArrowRight': {
        if (isGroup(cur) && cur) {
          if (orientation === 'vertical') {
            if (s.active && s.active.key === cur.key) {
              s.focus = { index: -1, key: '', parentKey: s.active.key, item: cur.item };
            } else {
              itemChange(cur);
              s.focus = { index: -1, key: cur.key, parentKey: cur.parentKey, item: cur.item };
              s.search = '';
            }
          }
          changeFocus(s.focus.index !== -1 ? nextIndex(s.focus.index) : firstFocused());
        } else if (cur) {
          const i = vis().findIndex((r) => r.columnIndex === cur.columnIndex + 1);
          if (i !== -1) changeFocus(i);
        }
        e.preventDefault();
        break;
      }
      case 'ArrowLeft': {
        if (isGroup(cur)) {
          if (orientation === 'horizontal') changeFocus(f.index !== -1 ? prevIndex(f.index) : lastFocused());
        } else if (cur) {
          if (orientation === 'vertical' && s.active && cur.columnIndex === 0) {
            const a = s.active;
            s.focus = { index: a.index, key: a.key, parentKey: a.parentKey, item: cur.item };
            setActive(null);
            render();
          }
          const i = vis().findIndex((r) => r.columnIndex === cur.columnIndex - 1);
          if (i !== -1) changeFocus(i);
        }
        e.preventDefault();
        break;
      }
      case 'Home':
        changeFocus(firstIndex());
        e.preventDefault();
        break;
      case 'End':
        changeFocus(lastIndex());
        e.preventDefault();
        break;
      case 'Space':
      case 'Enter':
      case 'NumpadEnter': {
        if (f.index !== -1) {
          const li = listRef.current?.querySelector<HTMLElement>(`li[id="${focusedId()}"]`);
          const link = li?.querySelector<HTMLElement>('a,button');
          (link ?? li)?.click();
          if (!isGroup(cur)) changeFocus(firstFocused());
        }
        e.preventDefault();
        break;
      }
      case 'Escape':
        if (s.active) {
          const a = s.active;
          s.focus = { index: a.index, key: a.key, parentKey: '', item: a.item };
          setActive(null);
          render();
        }
        e.preventDefault();
        break;
      case 'Tab':
        if (f.index !== -1 && cur && !isGroup(cur)) itemChange(cur);
        hide();
        break;
      default:
        if (!e.metaKey && !e.ctrlKey && e.key.length === 1 && e.key !== ' ') searchItems(e.key);
    }
  };

  const searchItems = (char: string) => {
    s.search += char;
    const list = vis();
    const matches = (r: Row) => isValid(r) && (r.item.label ?? '').toLocaleLowerCase().startsWith(s.search.toLocaleLowerCase());
    const at = s.focus.index;
    let i: number;
    if (at !== -1) {
      i = list.slice(at).findIndex(matches);
      i = i === -1 ? list.slice(0, at).findIndex(matches) : i + at;
    } else i = list.findIndex(matches);
    if (i === -1 && at === -1) i = firstFocused();
    if (i !== -1) changeFocus(i);
    clearTimeout(s.searchTimer);
    s.searchTimer = setTimeout(() => (s.search = ''), 500);
  };

  const onFocus = (e: ReactFocusEvent<HTMLUListElement>) => {
    s.focused = true;
    const from = e.relatedTarget as Node | null;
    const outside = !from || !hostRef.current?.contains(from);
    if (outside && s.focus.index === -1 && !s.active && !s.dirty) {
      changeFocus(firstFocused());
    } else render();
  };

  const onBlur = (e: ReactFocusEvent<HTMLUListElement>) => {
    const to = e.relatedTarget as Node | null;
    if (to && hostRef.current?.contains(to)) return;
    setTimeout(() => {
      const ae = document.activeElement;
      if (ae && hostRef.current?.contains(ae)) return;
      s.focused = false;
      s.focus = NO_FOCUS;
      s.search = '';
      s.dirty = false;
      render();
    });
  };

  const fid = s.focused ? focusedId() : undefined;

  const renderRow = (r: Row, rowsOfList: Row[], i: number) => {
    const it = r.item;
    if (it.visible === false) return null;
    const id = itemId(r);
    if (it.separator) {
      return <li key={r.key} id={id} style={it.style} className={['p-megamenu-separator', it.styleClass].filter(Boolean).join(' ')} role="separator" />;
    }
    const group = isGroup(r);
    const isActive = active?.key === r.key;
    const setSize = rowsOfList.filter((x) => x.item.visible !== false && !x.item.separator).length;
    const posInset = i - rowsOfList.slice(0, i).filter((x) => x.item.visible !== false && x.item.separator).length + 1;
    const nCols = r.cols.length;
    return (
      <li
        key={r.key}
        id={id}
        role="menuitem"
        data-p-active={isActive}
        data-p-focused={fid === id}
        data-p-disabled={!!it.disabled}
        aria-label={it.label}
        aria-disabled={it.disabled || undefined}
        aria-haspopup={group ? 'menu' : undefined}
        aria-expanded={group ? isActive : undefined}
        aria-setsize={setSize}
        aria-posinset={posInset}
        style={it.style}
        className={[
          'p-megamenu-item',
          it.styleClass,
          isActive && 'p-megamenu-item-active',
          fid === id && 'p-focus',
          it.disabled && 'p-disabled',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <div className="p-megamenu-item-content" onClick={(e) => onItemClick(e, r)} onMouseEnter={() => onItemMouseEnter(r)}>
          {renderItem ? (
            renderItem(it)
          ) : (
            <a href={it.url} title={it.title} target={it.target} className="p-megamenu-item-link" tabIndex={-1}>
              {it.icon && <span className={`p-megamenu-item-icon ${it.icon}`} />}
              <span className="p-megamenu-item-label">{it.label}</span>
              {it.badge && <span className="p-badge p-component">{it.badge}</span>}
              {group &&
                (submenuIcon ?? (
                  <SubmenuIcon
                    className="p-megamenu-submenu-icon"
                    d={orientation === 'horizontal' || mobileActive ? ANGLE_DOWN : ANGLE_RIGHT}
                  />
                ))}
            </a>
          )}
        </div>
        {group && (
          <div className="p-megamenu-overlay">
            <div className="p-megamenu-grid">
              {r.cols.map((col, c) => (
                <div key={c} className={mobile ? 'p-megamenu-col-12' : (COL_CLASS[nCols] ?? 'p-megamenu-col-12')}>
                  {col.map((g) => (
                    <ul
                      key={g.key}
                      className="p-megamenu-submenu"
                      role="menu"
                      id={`${itemId(g)}_list`}
                      style={g.item.visible === false ? { display: 'none' } : undefined}
                    >
                      <li
                        className={['p-megamenu-submenu-label', g.item.disabled && 'p-disabled', g.item.styleClass].filter(Boolean).join(' ')}
                        style={g.item.style}
                        role="presentation"
                      >
                        {g.item.label}
                      </li>
                      {g.rows.map((x, xi) => renderRow(x, g.rows, xi))}
                    </ul>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </li>
    );
  };

  return (
    <div
      ref={hostRef}
      id={menuId}
      style={style}
      className={[
        'p-megamenu p-component',
        mobile && 'p-megamenu-mobile',
        mobileActive && 'p-megamenu-mobile-active',
        orientation === 'horizontal' ? 'p-megamenu-horizontal' : 'p-megamenu-vertical',
        brand === 'sampark' && 'baps-sampark',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {start != null && <div className="p-megamenu-start">{start}</div>}
      {model.length > 0 && (
        <a
          ref={buttonRef}
          role="button"
          tabIndex={0}
          className="p-megamenu-button"
          aria-haspopup="true"
          aria-expanded={mobileActive}
          aria-controls={menuId}
          aria-label={menuButtonLabel}
          onClick={toggle}
          onKeyDown={(e) => (e.code === 'Enter' || e.code === 'NumpadEnter' || e.code === 'Space') && toggle(e)}
        >
          {menuIcon ?? (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="p-icon" aria-hidden="true">
              <path fillRule="evenodd" clipRule="evenodd" d={BARS} fill="currentColor" />
            </svg>
          )}
        </a>
      )}
      <ul
        ref={listRef}
        id={`${menuId}_list`}
        className="p-megamenu-root-list"
        role="menubar"
        aria-orientation={orientation}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-activedescendant={fid}
        tabIndex={disabled ? -1 : tabIndex}
        style={{ maxHeight: scrollHeight, overflow: 'auto' }}
        onKeyDown={onKeyDown}
        onFocus={onFocus}
        onBlur={onBlur}
        onMouseDown={() => (s.dirty = true)}
      >
        {rows.map((r, i) => renderRow(r, rows, i))}
      </ul>
      {end != null && <div className="p-megamenu-end">{end}</div>}
    </div>
  );
}
