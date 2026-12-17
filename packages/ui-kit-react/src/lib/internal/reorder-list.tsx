'use client';

import {
  createElement,
  useMemo,
  useState,
  type DragEvent,
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from 'react';

/**
 * PrimeNG's p-listbox as OrderList and PickList use it: a multi-select
 * listbox of arbitrary items with an optional header, filter and native
 * drag reordering. Shared by BapsOrderList and BapsPickList; styled by the
 * kit's listbox skin (listbox.css), which already targets .p-orderlist and
 * .p-picklist.
 */

export interface ReorderListProps<Item> {
  id: string;
  items: readonly Item[];
  /** Stable identity of an item; defaults to the item itself. */
  keyOf: (item: Item) => unknown;
  labelOf: (item: Item) => string;
  selection: readonly Item[];
  onSelectionChange: (next: Item[]) => void;
  renderItem?: ((item: Item, state: { selected: boolean; index: number }) => ReactNode) | undefined;
  header?: ReactNode;
  /** Field matched by the filter box; no box when omitted. */
  filterBy?: string | undefined;
  filterPlaceholder?: string | undefined;
  ariaFilterLabel?: string | undefined;
  filterMatchMode?: 'contains' | 'startsWith' | 'endsWith' | 'equals' | undefined;
  scrollHeight?: string | undefined;
  striped?: boolean | undefined;
  disabled?: boolean | undefined;
  metaKeySelection?: boolean | undefined;
  /** Drag rows to reorder; the list calls `onMove(from, to)` with indexes into `items`. */
  dragdrop?: boolean | undefined;
  onMove?: ((from: number, to: number) => void) | undefined;
  /** PickList moves an item across on double click. */
  onItemDoubleClick?: ((item: Item) => void) | undefined;
  /** The filter box changed; PickList's move-all reads it to move only visible rows. */
  onFilter?: ((query: string) => void) | undefined;
  ariaLabel?: string | undefined;
  ariaLabelledBy?: string | undefined;
  emptyMessage?: ReactNode;
  emptyFilterMessage?: ReactNode;
  tabIndex?: number | undefined;
}

const join = (...names: Array<string | false | null | undefined>) => names.filter(Boolean).join(' ');

/** PrimeNG's SearchIcon, the filter box glyph. */
const SEARCH_D =
  'M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z';

export const matches = (text: string, query: string, mode: ReorderListProps<unknown>['filterMatchMode']) => {
  const t = text.toLocaleLowerCase();
  const q = query.toLocaleLowerCase();
  if (mode === 'startsWith') return t.startsWith(q);
  if (mode === 'endsWith') return t.endsWith(q);
  if (mode === 'equals') return t === q;
  return t.includes(q);
};

export function ReorderList<Item>({
  id,
  items,
  keyOf,
  labelOf,
  selection,
  onSelectionChange,
  renderItem,
  header,
  filterBy,
  filterPlaceholder,
  ariaFilterLabel,
  filterMatchMode = 'contains',
  scrollHeight = '14rem',
  striped = false,
  disabled = false,
  metaKeySelection = false,
  dragdrop = false,
  onMove,
  onItemDoubleClick,
  onFilter,
  ariaLabel,
  ariaLabelledBy,
  emptyMessage = 'No available options',
  emptyFilterMessage = 'No results found',
  tabIndex = 0,
}: ReorderListProps<Item>): ReactElement {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(-1);
  const [hasFocus, setHasFocus] = useState(false);
  const [dragFrom, setDragFrom] = useState<number | null>(null);

  /** Visible rows with their index in `items`. */
  const rows = useMemo(
    () =>
      items
        .map((item, index) => ({ item, index }))
        .filter(({ item }) => !filterBy || !query || matches(String((item as Record<string, unknown>)[filterBy] ?? ''), query, filterMatchMode)),
    [items, filterBy, query, filterMatchMode],
  );
  const selectedKeys = new Set(selection.map(keyOf));
  const isSelected = (item: Item) => selectedKeys.has(keyOf(item));

  const toggle = (item: Item, event: MouseEvent | KeyboardEvent) => {
    if (disabled) return;
    const selected = isSelected(item);
    if (metaKeySelection && !(event.metaKey || event.ctrlKey)) {
      onSelectionChange(selected && selection.length === 1 ? [] : [item]);
      return;
    }
    onSelectionChange(selected ? selection.filter((s) => keyOf(s) !== keyOf(item)) : [...selection, item]);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    if (disabled || !rows.length) return;
    const last = rows.length - 1;
    const go = (next: number) => {
      event.preventDefault();
      setFocused(Math.max(0, Math.min(last, next)));
    };
    switch (event.key) {
      case 'ArrowDown':
        return go(focused < 0 ? 0 : focused + 1);
      case 'ArrowUp':
        return go(focused < 0 ? last : focused - 1);
      case 'Home':
        return go(0);
      case 'End':
        return go(last);
      case 'Enter':
      case ' ': {
        event.preventDefault();
        const row = rows[focused];
        if (row) toggle(row.item, event);
        return;
      }
    }
  };

  const drop = (event: DragEvent, to: number) => {
    event.preventDefault();
    if (dragFrom !== null && dragFrom !== to) onMove?.(dragFrom, to);
    setDragFrom(null);
  };

  const activeId = hasFocus && focused >= 0 ? `${id}_${focused}` : undefined;

  return (
    <div className={join('p-listbox p-component', disabled && 'p-disabled', striped && 'p-listbox-striped')}>
      {header !== undefined && header !== null && <div className="p-listbox-header">{header}</div>}
      {filterBy && (
        <div className="p-listbox-header">
          {/* PrimeNG's p-iconfield element: the kit input skin keys its icon padding on it. */}
          {createElement(
            'p-iconfield',
            { className: 'p-iconfield p-iconfield-left' },
            <input
              type="text"
              role="searchbox"
              className="p-listbox-filter p-inputtext p-component"
              value={query}
              placeholder={filterPlaceholder}
              aria-label={ariaFilterLabel}
              aria-owns={`${id}_list`}
              disabled={disabled}
              onChange={(event) => {
                setQuery(event.currentTarget.value);
                onFilter?.(event.currentTarget.value);
                setFocused(-1);
              }}
            />,
            <span className="p-inputicon">
              <svg className="p-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" focusable="false">
                <path fillRule="evenodd" clipRule="evenodd" d={SEARCH_D} fill="currentColor" />
              </svg>
            </span>,
          )}
          <span role="status" aria-live="polite" className="p-hidden-accessible">
            {rows.length ? 'Search results are available' : emptyFilterMessage}
          </span>
        </div>
      )}
      <div className="p-listbox-list-container" style={{ maxHeight: scrollHeight }}>
        {rows.length === 0 ? (
          <div className="p-listbox-empty-message">{query ? emptyFilterMessage : emptyMessage}</div>
        ) : (
          <ul
            id={`${id}_list`}
            role="listbox"
            className="p-listbox-list"
            tabIndex={disabled ? -1 : tabIndex}
            aria-multiselectable="true"
            aria-label={ariaLabel}
            aria-labelledby={ariaLabelledBy}
            aria-disabled={disabled}
            aria-activedescendant={activeId}
            onKeyDown={onKeyDown}
            onFocus={() => {
              setHasFocus(true);
              if (focused < 0) setFocused(0);
            }}
            onBlur={() => setHasFocus(false)}
          >
            {rows.map(({ item, index }, i) => {
              const selected = isSelected(item);
              return (
                <li
                  key={String(keyOf(item) ?? index)}
                  id={`${id}_${i}`}
                  role="option"
                  className={join('p-listbox-option', hasFocus && focused === i && 'p-focus', selected && 'p-listbox-option-selected')}
                  aria-label={labelOf(item)}
                  aria-selected={selected}
                  aria-setsize={rows.length}
                  aria-posinset={i + 1}
                  draggable={dragdrop && !disabled && !query}
                  onDragStart={() => setDragFrom(index)}
                  onDragOver={(event) => dragFrom !== null && event.preventDefault()}
                  onDrop={(event) => drop(event, index)}
                  onDragEnd={() => setDragFrom(null)}
                  onMouseDown={() => setFocused(i)}
                  onClick={(event) => toggle(item, event)}
                  onDoubleClick={() => onItemDoubleClick?.(item)}
                >
                  {renderItem?.(item, { selected, index }) ?? <span>{labelOf(item)}</span>}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

/** Move the selected items one step or to an end, keeping their order. */
export function moveSelected<Item>(
  items: readonly Item[],
  isSelected: (item: Item) => boolean,
  where: 'up' | 'top' | 'down' | 'bottom',
): Item[] {
  const next = [...items];
  if (where === 'top' || where === 'bottom') {
    const picked = next.filter(isSelected);
    const rest = next.filter((item) => !isSelected(item));
    return where === 'top' ? [...picked, ...rest] : [...rest, ...picked];
  }
  const step = where === 'up' ? -1 : 1;
  const order = next.map((_, i) => i);
  if (step === 1) order.reverse();
  for (const i of order) {
    const item = next[i] as Item;
    const j = i + step;
    if (!isSelected(item) || j < 0 || j >= next.length || isSelected(next[j] as Item)) continue;
    next[i] = next[j] as Item;
    next[j] = item;
  }
  return next;
}

/** `items` with the item at `from` placed at `to`. */
export function moveIndex<Item>(items: readonly Item[], from: number, to: number): Item[] {
  const next = [...items];
  const [item] = next.splice(from, 1);
  if (item !== undefined) next.splice(to, 0, item);
  return next;
}
