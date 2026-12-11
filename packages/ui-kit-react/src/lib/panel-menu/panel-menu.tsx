'use client';

import {
  useId,
  useReducer,
  useRef,
  type CSSProperties,
  type FocusEvent as ReactFocusEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactElement,
  type ReactNode,
} from 'react';

const CHEVRON_DOWN = 'M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z';
const CHEVRON_RIGHT = 'M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z';

export interface BapsPanelMenuItem {
  label?: string;
  icon?: string;
  url?: string;
  target?: string;
  title?: string;
  id?: string;
  /** Open on first render. Later opening and closing is the menu's own state. */
  expanded?: boolean;
  disabled?: boolean;
  visible?: boolean;
  separator?: boolean;
  badge?: string;
  style?: CSSProperties;
  styleClass?: string;
  items?: BapsPanelMenuItem[];
  command?: (event: { originalEvent: ReactMouseEvent<HTMLElement>; item: BapsPanelMenuItem }) => void;
}

interface Row {
  item: BapsPanelMenuItem;
  key: string;
  level: number;
  parent: Row | null;
  items: Row[];
}

function processItems(items: BapsPanelMenuItem[] = [], level = 0, parent: Row | null = null): Row[] {
  return items.map((item, i) => {
    const row: Row = { item, key: parent ? `${parent.key}_${i}` : String(i), level, parent, items: [] };
    row.items = processItems(item.items, level + 1, row);
    return row;
  });
}

const isValid = (r?: Row) => !!r && !r.item.disabled && !r.item.separator;

function Chevron({ open }: { open: boolean }): ReactElement {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="p-panelmenu-submenu-icon p-icon" aria-hidden="true">
      <path d={open ? CHEVRON_DOWN : CHEVRON_RIGHT} fill="currentColor" />
    </svg>
  );
}

export interface BapsPanelMenuProps {
  /** Top-level items are panel headers; their `items` are the rows. */
  model?: BapsPanelMenuItem[];
  /** Let several panels be open at once. */
  multiple?: boolean;
  className?: string;
  style?: CSSProperties;
  brand?: 'mybky' | 'sampark';
  /** Replaces the default content of headers and rows. */
  item?: (item: BapsPanelMenuItem) => ReactNode;
  /** Replaces the chevron on headers. */
  headerIcon?: ReactNode;
  /** Replaces the chevron on rows that open. */
  submenuIcon?: ReactNode;
}

/**
 * A vertical menu of collapsible panels: each top-level item is a header
 * that expands to show its rows, which can nest further. Same markup and
 * keyboard model as PrimeNG PanelMenu inside baps-panel-menu, styled by
 * panel-menu.css.
 */
export function BapsPanelMenu({
  model = [],
  multiple = false,
  className,
  style,
  brand = 'mybky',
  item: renderItem,
  headerIcon,
  submenuIcon,
}: BapsPanelMenuProps): ReactElement {
  const menuId = 'baps_' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const [, render] = useReducer((n: number) => n + 1, 0);
  const hostRef = useRef<HTMLDivElement>(null);
  // Open keys: "<panel>" for headers, "<panel>/<row key>" for rows.
  const open = useRef<Set<string> | null>(null);
  if (!open.current) {
    open.current = new Set();
    const set = open.current;
    const seed = (items: BapsPanelMenuItem[] | undefined, p: number, prefix: string): void =>
      items?.forEach((it, i) => {
        const k = prefix ? `${prefix}_${i}` : String(i);
        if (it.expanded) set.add(`${p}/${k}`);
        seed(it.items, p, k);
      });
    model.forEach((it, p) => {
      if (it.expanded) set.add(String(p));
      seed(it.items, p, '');
    });
  }
  const opened = open.current;
  // The focused row, kept as PrimeNG keeps it: per list, cleared on blur.
  const focus = useRef<{ panel: number; row: Row | null; focused: boolean }>({ panel: -1, row: null, focused: false }).current;
  const search = useRef({ value: '', timer: undefined as ReturnType<typeof setTimeout> | undefined }).current;

  const panelId = (p: number) => model[p]?.id ?? `${menuId}_${p}`;
  const rowId = (p: number, r: Row) => r.item.id ?? `${panelId(p)}_${r.key}`;
  const isOpen = (p: number, r: Row) => opened.has(`${p}/${r.key}`);
  const rowsOf = (p: number) => processItems(model[p]?.items);
  // Rows the keyboard can reach: top level, plus children of open rows.
  const visibleRows = (p: number) => {
    const out: Row[] = [];
    const walk = (rows: Row[]) =>
      rows.forEach((r) => {
        if (r.item.visible === false) return;
        out.push(r);
        if (isOpen(p, r)) walk(r.items);
      });
    walk(rowsOf(p));
    return out;
  };

  const headers = () => [...(hostRef.current?.querySelectorAll<HTMLElement>('.p-panelmenu-header') ?? [])];
  const enabledHeaders = () => headers().filter((h) => !h.classList.contains('p-disabled'));
  const listOf = (h: HTMLElement) => h.nextElementSibling?.querySelector<HTMLElement>('.p-panelmenu-root-list');
  const focusHeader = (h?: HTMLElement | null) => h?.focus();
  const neighbourHeader = (from: HTMLElement, step: 1 | -1) => {
    const all = headers();
    for (let i = all.indexOf(from) + step; i >= 0 && i < all.length; i += step) {
      const h = all[i];
      if (h && !h.classList.contains('p-disabled')) return h;
    }
    return null;
  };
  const isHeaderOpen = (h: HTMLElement) => h.classList.contains('p-panelmenu-header-active');

  // Leaving the rows through the top or bottom moves to a header, as PrimeNG.
  const toHeader = (list: HTMLElement, mode: 'next' | 'prev' | 'self') => {
    const own = list.closest('.p-panelmenu-panel')?.querySelector<HTMLElement>('.p-panelmenu-header');
    if (!own) return;
    const target = mode === 'self' ? own : neighbourHeader(own, mode === 'next' ? 1 : -1);
    focusHeader(target ?? (mode === 'next' ? enabledHeaders()[0] : enabledHeaders().at(-1)));
  };

  const setFocus = (p: number, r: Row | null) => {
    focus.panel = p;
    focus.row = r;
    render();
    setTimeout(() => {
      const id = r && rowId(p, r);
      hostRef.current?.querySelector(`li[id="${id}"]`)?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
    }, 0);
  };

  const changeFocused = (list: HTMLElement, p: number, r: Row | undefined, mode: 'next' | 'prev' | 'self' | null) => {
    if (focus.row && r && focus.row.key !== r.key) setFocus(p, r);
    else if (mode) toHeader(list, mode);
  };

  const toggleHeader = (p: number) => {
    const it = model[p];
    if (!it || it.disabled) return;
    const key = String(p);
    const willOpen = !opened.has(key);
    if (!multiple) model.forEach((_, i) => i !== p && opened.delete(String(i)));
    if (willOpen) opened.add(key);
    else opened.delete(key);
    render();
  };

  const onHeaderClick = (e: ReactMouseEvent<HTMLElement>, p: number) => {
    const it = model[p];
    if (!it) return;
    if (it.disabled) {
      e.preventDefault();
      return;
    }
    it.command?.({ originalEvent: e, item: it });
    toggleHeader(p);
    e.currentTarget.focus();
  };

  const onHeaderKeyDown = (e: ReactKeyboardEvent<HTMLElement>) => {
    const h = e.currentTarget;
    switch (e.code) {
      case 'ArrowDown': {
        const list = isHeaderOpen(h) ? listOf(h) : null;
        if (list) list.focus();
        else focusHeader(neighbourHeader(h, 1) ?? enabledHeaders()[0]);
        e.preventDefault();
        break;
      }
      case 'ArrowUp': {
        const prev = neighbourHeader(h, -1) ?? enabledHeaders().at(-1);
        const list = prev && isHeaderOpen(prev) ? listOf(prev) : null;
        if (list) list.focus();
        else focusHeader(neighbourHeader(h, -1) ?? enabledHeaders().at(-1));
        e.preventDefault();
        break;
      }
      case 'Home':
        focusHeader(enabledHeaders()[0]);
        e.preventDefault();
        break;
      case 'End':
        focusHeader(enabledHeaders().at(-1));
        e.preventDefault();
        break;
      case 'Enter':
      case 'NumpadEnter':
      case 'Space':
        h.querySelector<HTMLElement>('.p-panelmenu-header-link')?.click();
        e.preventDefault();
        break;
    }
  };

  const onRowClick = (e: ReactMouseEvent<HTMLElement>, p: number, r: Row) => {
    if (r.item.disabled) return;
    r.item.command?.({ originalEvent: e, item: r.item });
    const k = `${p}/${r.key}`;
    if (opened.has(k)) opened.delete(k);
    else opened.add(k);
    setFocus(p, r);
  };

  const onListFocus = (e: ReactFocusEvent<HTMLUListElement>, p: number) => {
    if (focus.focused && focus.panel === p) return;
    focus.focused = true;
    const rows = visibleRows(p);
    const from = e.relatedTarget as Node | null;
    let r: Row | undefined = focus.panel === p && focus.row ? focus.row : undefined;
    if (!r) {
      if (from && hostRef.current?.contains(from)) {
        const li = (e.target as HTMLElement).closest('li');
        r = (li && rows.find((x) => isValid(x) && rowId(p, x) === li.id)) || rows.find(isValid);
      } else {
        r = [...rows].reverse().find(isValid);
      }
    }
    if (from !== null) setFocus(p, r ?? null);
    else {
      focus.panel = p;
      render();
    }
  };

  const onListBlur = (e: ReactFocusEvent<HTMLUListElement>) => {
    const to = e.relatedTarget as Node | null;
    if (focus.focused && !e.currentTarget.contains(to)) {
      focus.focused = false;
      focus.row = null;
      search.value = '';
      render();
    }
  };

  const onListKeyDown = (e: ReactKeyboardEvent<HTMLUListElement>, p: number) => {
    const list = e.currentTarget;
    const rows = visibleRows(p);
    const cur = focus.panel === p ? focus.row : null;
    const at = cur ? rows.findIndex((r) => r.key === cur.key) : -1;
    const first = () => rows.find(isValid);
    const last = () => [...rows].reverse().find(isValid);
    const next = () => (cur ? (rows.slice(at + 1).find(isValid) ?? cur) : first());
    const prev = () => (cur ? ([...rows.slice(0, Math.max(at, 0))].reverse().find(isValid) ?? cur) : last());
    switch (e.code) {
      case 'ArrowDown':
        changeFocused(list, p, next(), 'next');
        e.preventDefault();
        break;
      case 'ArrowUp':
        changeFocused(list, p, prev(), 'self');
        e.preventDefault();
        break;
      case 'ArrowLeft':
        if (cur) {
          const k = `${p}/${cur.key}`;
          if (opened.has(k)) {
            opened.delete(k);
            render();
          } else if (cur.parent) setFocus(p, cur.parent);
          e.preventDefault();
        }
        break;
      case 'ArrowRight':
        if (cur) {
          if (cur.items.length > 0) {
            const k = `${p}/${cur.key}`;
            if (opened.has(k)) {
              const r = visibleRows(p);
              const i = r.findIndex((x) => x.key === cur.key);
              changeFocused(list, p, r.slice(i + 1).find(isValid) ?? cur, 'next');
            } else {
              opened.add(k);
              render();
            }
          }
          e.preventDefault();
        }
        break;
      case 'Home':
        changeFocused(list, p, first(), null);
        e.preventDefault();
        break;
      case 'End':
        changeFocused(list, p, last(), null);
        e.preventDefault();
        break;
      case 'Enter':
      case 'NumpadEnter':
      case 'Space':
        if (cur) {
          const li = list.querySelector<HTMLElement>(`li[id="${rowId(p, cur)}"]`);
          (li?.querySelector<HTMLElement>('a,button') ?? li)?.click();
        }
        e.preventDefault();
        break;
      default:
        if (!e.metaKey && !e.ctrlKey && e.key.length === 1 && e.key !== ' ') {
          search.value += e.key;
          const q = search.value.toLocaleLowerCase();
          const hit = (r: Row) => isValid(r) && (r.item.label ?? '').toLocaleLowerCase().startsWith(q);
          let m = cur ? (rows.slice(Math.max(at, 0)).find(hit) ?? rows.slice(0, Math.max(at, 0)).find(hit)) : rows.find(hit);
          if (!m && !cur) m = first();
          if (m) changeFocused(list, p, m, null);
          clearTimeout(search.timer);
          search.timer = setTimeout(() => (search.value = ''), 500);
        }
    }
  };

  const content = (it: BapsPanelMenuItem, icon: string, label: string, chevron: ReactNode) => (
    <>
      {chevron}
      {it.icon && <span className={`${icon} ${it.icon}`} />}
      <span className={label}>{it.label}</span>
      {it.badge && <span className="p-menuitem-badge">{it.badge}</span>}
    </>
  );

  const renderList = (p: number, rows: Row[], level: number, parentExpanded: boolean, root: boolean, id: string): ReactElement => {
    const focusedId = root && focus.focused && focus.panel === p && focus.row ? rowId(p, focus.row) : undefined;
    return (
      <ul
        role="tree"
        id={id}
        tabIndex={-1}
        aria-activedescendant={focusedId}
        aria-hidden={!parentExpanded}
        className={root ? 'p-panelmenu-root-list p-panelmenu-submenu' : 'p-panelmenu-submenu'}
        {...(root && {
          onFocus: (e: ReactFocusEvent<HTMLUListElement>) => onListFocus(e, p),
          onBlur: onListBlur,
          onKeyDown: (e: ReactKeyboardEvent<HTMLUListElement>) => onListKeyDown(e, p),
        })}
      >
        {rows.map((r, i) => {
          const it = r.item;
          if (it.separator) return <li key={r.key} className={['p-menuitem-separator', it.styleClass].filter(Boolean).join(' ')} role="separator" />;
          if (it.visible === false) return null;
          const group = r.items.length > 0;
          const expanded = isOpen(p, r);
          const rid = rowId(p, r);
          const focused = focus.focused && focus.panel === p && focus.row?.key === r.key;
          return (
            <li
              key={r.key}
              role="treeitem"
              id={rid}
              aria-label={it.label}
              aria-expanded={group ? expanded : undefined}
              aria-level={level + 1}
              aria-setsize={rows.filter((x) => x.item.visible !== false && !x.item.separator).length}
              aria-posinset={i - rows.slice(0, i).filter((x) => x.item.visible !== false && x.item.separator).length + 1}
              className={['p-panelmenu-item', focused && !it.disabled && 'p-focus', it.disabled && 'p-disabled', it.styleClass].filter(Boolean).join(' ')}
              style={it.style}
            >
              <div className="p-panelmenu-item-content" onClick={(e) => onRowClick(e, p, r)}>
                {renderItem ? (
                  renderItem(it)
                ) : (
                  <a href={it.url} title={it.title} target={it.target} className="p-panelmenu-item-link" tabIndex={parentExpanded ? 0 : -1}>
                    {content(it, 'p-panelmenu-item-icon', 'p-panelmenu-item-label', group && (submenuIcon ?? <Chevron open={expanded} />))}
                  </a>
                )}
              </div>
              {group && (
                <div className={['p-panelmenu-content-container', expanded && 'p-panelmenu-expanded'].filter(Boolean).join(' ')} style={expanded ? undefined : { display: 'none' }}>
                  <div className="p-panelmenu-content-wrapper">
                    {renderList(p, r.items, level + 1, parentExpanded && expanded, false, `${rid}_list`)}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    );
  };

  return (
    <div
      ref={hostRef}
      style={style}
      className={['p-panelmenu p-component', brand === 'sampark' && 'baps-sampark', className].filter(Boolean).join(' ')}
    >
      {model.map((it, p) => {
        if (it.visible === false) return null;
        const group = !!it.items?.length;
        const expanded = opened.has(String(p));
        const pid = panelId(p);
        return (
          <div key={p} className="p-panelmenu-panel">
            <div
              role="button"
              tabIndex={0}
              id={`${pid}_header`}
              aria-expanded={group ? expanded : undefined}
              aria-label={it.label}
              aria-controls={`${pid}_content`}
              aria-disabled={it.disabled || undefined}
              className={['p-panelmenu-header', expanded && group && 'p-panelmenu-header-active', it.disabled && 'p-disabled', it.styleClass].filter(Boolean).join(' ')}
              style={it.style}
              onClick={(e) => onHeaderClick(e, p)}
              onKeyDown={onHeaderKeyDown}
            >
              <div className="p-panelmenu-header-content">
                {renderItem ? (
                  renderItem(it)
                ) : (
                  <a href={it.url} title={it.title} target={it.target} className="p-panelmenu-header-link" tabIndex={-1}>
                    {content(it, 'p-panelmenu-header-icon', 'p-panelmenu-header-label', group && (headerIcon ?? <Chevron open={expanded} />))}
                  </a>
                )}
              </div>
            </div>
            <div
              role="region"
              id={`${pid}_content`}
              aria-labelledby={`${pid}_header`}
              className={['p-panelmenu-content-container', expanded && 'p-panelmenu-expanded'].filter(Boolean).join(' ')}
              style={expanded ? undefined : { display: 'none' }}
            >
              <div className="p-panelmenu-content-wrapper">
                <div className="p-panelmenu-content">{renderList(p, rowsOf(p), 0, expanded, true, `${pid}_list`)}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
