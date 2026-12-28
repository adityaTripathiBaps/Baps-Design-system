'use client';

import {
  createElement,
  useEffect,
  useId,
  useState,
  type CSSProperties,
  type DragEvent,
  type ReactElement,
  type ReactNode,
} from 'react';
import { BapsButton } from '../button/button.js';
import { ORDER_GLYPHS } from '../order-list/order-list.js';
import { ReorderList, matches, moveIndex, moveSelected } from '../internal/reorder-list.js';

type Where = 'up' | 'top' | 'down' | 'bottom';
type Side = 'source' | 'target';
export interface BapsPickListEvent<Item> {
  items: Item[];
}

export interface BapsPickListProps<Item> {
  /** Items still to pick. Controlled with `onSourceChange`, or seed `defaultSource`. */
  source?: readonly Item[];
  defaultSource?: readonly Item[];
  onSourceChange?: (next: Item[]) => void;
  /** Picked items. Controlled with `onTargetChange`, or seed `defaultTarget`. */
  target?: readonly NoInfer<Item>[];
  defaultTarget?: readonly NoInfer<Item>[];
  onTargetChange?: (next: NoInfer<Item>[]) => void;
  /** Field that identifies an item. Omit to compare items themselves. */
  dataKey?: string;
  /** Field read for each row's text and accessible name. Default `name`. */
  optionLabel?: string;
  renderItem?: (item: NoInfer<Item>, state: { selected: boolean; index: number }) => ReactNode;
  sourceHeader?: ReactNode;
  targetHeader?: ReactNode;
  /** Field matched by a filter box above each list. */
  filterBy?: string;
  filterMatchMode?: 'contains' | 'startsWith' | 'endsWith' | 'equals';
  sourceFilterPlaceholder?: string;
  targetFilterPlaceholder?: string;
  ariaSourceFilterLabel?: string;
  ariaTargetFilterLabel?: string;
  showSourceFilter?: boolean;
  showTargetFilter?: boolean;
  /** The reorder buttons beside each list. */
  showSourceControls?: boolean;
  showTargetControls?: boolean;
  /** Drag rows to reorder a list or across to the other one. */
  dragdrop?: boolean;
  /** Ctrl / Cmd adds to the selection; a plain click replaces it. */
  metaKeySelection?: boolean;
  /** Moved items stay selected in the list they land in. */
  keepSelection?: boolean;
  /** Stack the lists, controls in a row, below `breakpoint`. */
  responsive?: boolean;
  breakpoint?: string;
  scrollHeight?: string;
  stripedRows?: boolean;
  disabled?: boolean;
  sourceStyle?: CSSProperties;
  targetStyle?: CSSProperties;
  sourceAriaLabel?: string;
  targetAriaLabel?: string;
  sourceEmptyMessage?: ReactNode;
  targetEmptyMessage?: ReactNode;
  /** Accessible names of the buttons. */
  labels?: Partial<Record<Where | 'toTarget' | 'allToTarget' | 'toSource' | 'allToSource', string>>;
  onMoveToTarget?: (event: BapsPickListEvent<NoInfer<Item>>) => void;
  onMoveAllToTarget?: (event: BapsPickListEvent<NoInfer<Item>>) => void;
  onMoveToSource?: (event: BapsPickListEvent<NoInfer<Item>>) => void;
  onMoveAllToSource?: (event: BapsPickListEvent<NoInfer<Item>>) => void;
  onSourceReorder?: (event: BapsPickListEvent<NoInfer<Item>>) => void;
  onTargetReorder?: (event: BapsPickListEvent<NoInfer<Item>>) => void;
  onSourceSelect?: (event: BapsPickListEvent<NoInfer<Item>>) => void;
  onTargetSelect?: (event: BapsPickListEvent<NoInfer<Item>>) => void;
  onSourceFilter?: (event: { query: string; value: NoInfer<Item>[] }) => void;
  onTargetFilter?: (event: { query: string; value: NoInfer<Item>[] }) => void;
  className?: string;
  brand?: 'mybky' | 'sampark';
}

const glyph = (d: string, evenodd = false) => (
  <svg className="p-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" focusable="false">
    <path d={d} fill="currentColor" {...(evenodd ? { fillRule: 'evenodd' as const, clipRule: 'evenodd' as const } : {})} />
  </svg>
);

/** PrimeNG's AngleRight, AngleDoubleRight, AngleLeft and AngleDoubleLeft icons. */
const RIGHT = glyph(
  'M5.25 11.1728C5.14929 11.1694 5.05033 11.1455 4.9592 11.1025C4.86806 11.0595 4.78666 10.9984 4.72 10.9228C4.57955 10.7822 4.50066 10.5916 4.50066 10.3928C4.50066 10.1941 4.57955 10.0035 4.72 9.86283L7.72 6.86283L4.72 3.86283C4.66067 3.71882 4.64765 3.55991 4.68275 3.40816C4.71785 3.25642 4.79932 3.11936 4.91585 3.01602C5.03238 2.91268 5.17819 2.84819 5.33305 2.83149C5.4879 2.81479 5.64411 2.84671 5.78 2.92283L9.28 6.42283C9.42045 6.56346 9.49934 6.75408 9.49934 6.95283C9.49934 7.15158 9.42045 7.34221 9.28 7.48283L5.78 10.9228C5.71333 10.9984 5.63193 11.0595 5.5408 11.1025C5.44966 11.1455 5.35071 11.1694 5.25 11.1728Z',
);
const ALL_RIGHT = glyph(
  'M7.68757 11.1451C7.7791 11.1831 7.8773 11.2024 7.9764 11.2019C8.07769 11.1985 8.17721 11.1745 8.26886 11.1312C8.36052 11.088 8.44238 11.0265 8.50943 10.9505L12.0294 7.49085C12.1707 7.34942 12.25 7.15771 12.25 6.95782C12.25 6.75794 12.1707 6.56622 12.0294 6.42479L8.50943 2.90479C8.37014 2.82159 8.20774 2.78551 8.04633 2.80192C7.88491 2.81833 7.73309 2.88635 7.6134 2.99588C7.4937 3.10541 7.41252 3.25061 7.38189 3.40994C7.35126 3.56927 7.37282 3.73423 7.44337 3.88033L10.4605 6.89748L7.44337 9.91463C7.30212 10.0561 7.22278 10.2478 7.22278 10.4477C7.22278 10.6475 7.30212 10.8393 7.44337 10.9807C7.51301 11.0512 7.59603 11.1071 7.68757 11.1451ZM1.94207 10.9505C2.07037 11.0968 2.25089 11.1871 2.44493 11.2019C2.63898 11.1871 2.81949 11.0968 2.94779 10.9505L6.46779 7.49085C6.60905 7.34942 6.68839 7.15771 6.68839 6.95782C6.68839 6.75793 6.60905 6.56622 6.46779 6.42479L2.94779 2.90479C2.80704 2.83757 2.6489 2.81563 2.49517 2.84201C2.34143 2.86839 2.19965 2.94178 2.08936 3.05207C1.97906 3.16237 1.90567 3.30415 1.8793 3.45788C1.85292 3.61162 1.87485 3.76975 1.94207 3.9105L4.95922 6.92765L1.94207 9.9448C1.81838 10.0831 1.75 10.2621 1.75 10.4477C1.75 10.6332 1.81838 10.8122 1.94207 10.9505Z',
  true,
);
const LEFT = glyph(
  'M8.75 11.185C8.65146 11.1854 8.55381 11.1662 8.4628 11.1284C8.37179 11.0906 8.28924 11.0351 8.22 10.965L4.72 7.46496C4.57955 7.32433 4.50066 7.13371 4.50066 6.93496C4.50066 6.73621 4.57955 6.54558 4.72 6.40496L8.22 2.93496C8.36095 2.84357 8.52851 2.80215 8.69582 2.81733C8.86312 2.83252 9.02048 2.90344 9.14268 3.01872C9.26487 3.134 9.34483 3.28696 9.36973 3.4531C9.39463 3.61924 9.36303 3.78892 9.28 3.93496L6.28 6.93496L9.28 9.93496C9.42045 10.0756 9.49934 10.2662 9.49934 10.465C9.49934 10.6637 9.42045 10.8543 9.28 10.995C9.13526 11.1257 8.9448 11.1939 8.75 11.185Z',
);
const ALL_LEFT = glyph(
  'M5.71602 11.164C5.80782 11.2021 5.9063 11.2215 6.00569 11.221C6.20216 11.2301 6.39427 11.1612 6.54025 11.0294C6.68191 10.8875 6.76148 10.6953 6.76148 10.4948C6.76148 10.2943 6.68191 10.1021 6.54025 9.96024L3.51441 6.9344L6.54025 3.90855C6.624 3.76126 6.65587 3.59011 6.63076 3.42254C6.60564 3.25498 6.525 3.10069 6.40175 2.98442C6.2785 2.86815 6.11978 2.79662 5.95104 2.7813C5.78229 2.76598 5.61329 2.80776 5.47112 2.89994L1.97123 6.39983C1.82957 6.54167 1.75 6.73393 1.75 6.9344C1.75 7.13486 1.82957 7.32712 1.97123 7.46896L5.47112 10.9991C5.54096 11.0698 5.62422 11.1259 5.71602 11.164ZM11.0488 10.9689C11.1775 11.1156 11.3585 11.2061 11.5531 11.221C11.7477 11.2061 11.9288 11.1156 12.0574 10.9689C12.1815 10.8302 12.25 10.6506 12.25 10.4645C12.25 10.2785 12.1815 10.0989 12.0574 9.96024L9.03158 6.93439L12.0574 3.90855C12.1248 3.76739 12.1468 3.60881 12.1204 3.45463C12.0939 3.30045 12.0203 3.15826 11.9097 3.04765C11.7991 2.93703 11.6569 2.86343 11.5027 2.83698C11.3486 2.81053 11.19 2.83252 11.0488 2.89994L7.51865 6.36957C7.37699 6.51141 7.29742 6.70367 7.29742 6.90414C7.29742 7.1046 7.37699 7.29686 7.51865 7.4387L11.0488 10.9689Z',
  true,
);

const field = (item: unknown, key: string | undefined): unknown =>
  key && item !== null && typeof item === 'object' ? (item as Record<string, unknown>)[key] : item;

/** The row being dragged, shared by every pick list on the page (one drag at a time). */
let drag: { list: string; index: number } | null = null;

const useNarrow = (on: boolean, breakpoint: string) => {
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    if (!on || typeof matchMedia !== 'function') return setNarrow(false);
    const media = matchMedia(`(max-width: ${breakpoint})`);
    const sync = () => setNarrow(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, [on, breakpoint]);
  return narrow;
};

/**
 * PrimeNG PickList's markup and behaviour, styled by pick-list.css and the
 * kit listbox skin: a source and a target list with transfer buttons between
 * them and reorder buttons beside each. Select rows and move them across,
 * double-click a row to send it over, or drag it with `dragdrop`.
 */
export function BapsPickList<Item>({
  source: controlledSource,
  defaultSource = [],
  onSourceChange,
  target: controlledTarget,
  defaultTarget = [],
  onTargetChange,
  dataKey,
  optionLabel = 'name',
  renderItem,
  sourceHeader,
  targetHeader,
  filterBy,
  filterMatchMode = 'contains',
  sourceFilterPlaceholder,
  targetFilterPlaceholder,
  ariaSourceFilterLabel,
  ariaTargetFilterLabel,
  showSourceFilter = true,
  showTargetFilter = true,
  showSourceControls = true,
  showTargetControls = true,
  dragdrop = false,
  metaKeySelection = false,
  keepSelection = false,
  responsive = false,
  breakpoint = '960px',
  scrollHeight = '14rem',
  stripedRows = false,
  disabled = false,
  sourceStyle,
  targetStyle,
  sourceAriaLabel,
  targetAriaLabel,
  sourceEmptyMessage,
  targetEmptyMessage,
  labels = {},
  onMoveToTarget,
  onMoveAllToTarget,
  onMoveToSource,
  onMoveAllToSource,
  onSourceReorder,
  onTargetReorder,
  onSourceSelect,
  onTargetSelect,
  onSourceFilter,
  onTargetFilter,
  className,
  brand = 'mybky',
}: BapsPickListProps<Item>): ReactElement {
  const id = useId().replace(/[^\w-]/g, '');
  const [ownSource, setOwnSource] = useState<readonly Item[]>(defaultSource);
  const [ownTarget, setOwnTarget] = useState<readonly Item[]>(defaultTarget);
  const lists = { source: controlledSource ?? ownSource, target: controlledTarget ?? ownTarget };
  const [selection, setSelection] = useState<Record<Side, readonly Item[]>>({ source: [], target: [] });
  const [query, setQuery] = useState<Record<Side, string>>({ source: '', target: '' });
  const narrow = useNarrow(responsive, breakpoint);

  const keyOf = (item: Item) => (dataKey ? field(item, dataKey) : item);
  const has = (list: readonly Item[], item: Item) => list.some((x) => keyOf(x) === keyOf(item));
  const visible = (side: Side, item: Item) => {
    const q = query[side].trim();
    return !filterBy || !q || matches(String(field(item, filterBy) ?? ''), q, filterMatchMode);
  };

  const setList = (side: Side, next: Item[]) => {
    if (side === 'source') {
      if (controlledSource === undefined) setOwnSource(next);
      onSourceChange?.(next);
    } else {
      if (controlledTarget === undefined) setOwnTarget(next);
      onTargetChange?.(next);
    }
  };
  const select = (side: Side, next: Item[]) => {
    setSelection((s) => ({ ...s, [side]: next }));
    (side === 'source' ? onSourceSelect : onTargetSelect)?.({ items: next });
  };

  /** Move `items` from one list to the other, inserted at `at` (default the end). */
  const transfer = (from: Side, items: Item[], at?: number, all = false) => {
    if (!items.length) return;
    const to: Side = from === 'source' ? 'target' : 'source';
    const moving = items.filter((item) => !has(lists[to], item));
    const dest = [...lists[to]];
    dest.splice(at ?? dest.length, 0, ...moving);
    setList(from, lists[from].filter((item) => !has(moving, item)));
    setList(to, dest);
    const carried = all ? selection[from] : items;
    setSelection((s) => ({ [from]: [], [to]: keepSelection ? [...s[to], ...carried] : s[to] }) as Record<Side, Item[]>);
    const emit = from === 'source' ? (all ? onMoveAllToTarget : onMoveToTarget) : all ? onMoveAllToSource : onMoveToSource;
    emit?.({ items });
  };
  const moveSelection = (from: Side) =>
    transfer(
      from,
      lists[from].filter((item) => has(selection[from], item)),
    );
  const moveAll = (from: Side) =>
    transfer(
      from,
      lists[from].filter((item) => visible(from, item)),
      undefined,
      true,
    );
  const reorder = (side: Side, where: Where) => {
    const picked = selection[side];
    if (!picked.length) return;
    setList(side, moveSelected(lists[side], (item) => has(picked, item), where));
    (side === 'source' ? onSourceReorder : onTargetReorder)?.({ items: [...picked] });
  };

  /** A drop from the other list: PrimeNG carries the whole selection when the dragged row is in it. */
  const dropAcross = (side: Side, event: DragEvent) => {
    const from: Side = side === 'source' ? 'target' : 'source';
    if (!drag || drag.list !== `${id}_${from}`) return;
    event.preventDefault();
    const dragged = lists[from][drag.index];
    drag = null;
    if (dragged === undefined || disabled) return;
    const items = has(selection[from], dragged) ? lists[from].filter((item) => has(selection[from], item)) : [dragged];
    const shown = lists[side].filter((item) => visible(side, item));
    const row = Number((event.target as Element).closest?.('li[id]')?.id.split('_').pop());
    const before = Number.isInteger(row) ? shown[row] : undefined;
    transfer(from, items, before === undefined ? undefined : lists[side].indexOf(before));
  };

  const button = (where: string, label: string, icon: ReactElement, off: boolean, onClick: () => void) => {
    const props = { severity: 'secondary' as const, icon, 'aria-label': label, disabled: off, onClick };
    // BapsButton's brand is a discriminated union: name the literal.
    return brand === 'sampark' ? <BapsButton key={where} {...props} brand="sampark" /> : <BapsButton key={where} {...props} />;
  };
  const reorderControls = (side: Side) => {
    const off = disabled || !selection[side].length;
    return (
      <div className={`p-picklist-controls p-picklist-${side}-controls`}>
        {button('up', labels.up ?? 'Move Up', ORDER_GLYPHS.up, off, () => reorder(side, 'up'))}
        {button('top', labels.top ?? 'Move Top', ORDER_GLYPHS.top, off, () => reorder(side, 'top'))}
        {button('down', labels.down ?? 'Move Down', ORDER_GLYPHS.down, off, () => reorder(side, 'down'))}
        {button('bottom', labels.bottom ?? 'Move Bottom', ORDER_GLYPHS.bottom, off, () => reorder(side, 'bottom'))}
      </div>
    );
  };
  const list = (side: Side) => {
    const header = side === 'source' ? sourceHeader : targetHeader;
    const showFilter = side === 'source' ? showSourceFilter : showTargetFilter;
    return (
      <div
        className={`p-picklist-list-container p-picklist-${side}-list-container`}
        style={side === 'source' ? sourceStyle : targetStyle}
        onDragStartCapture={(event) => {
          const row = Number((event.target as Element).closest?.('li[id]')?.id.split('_').pop());
          drag = Number.isInteger(row) ? { list: `${id}_${side}`, index: row } : null;
        }}
        onDragOver={(event) => drag && drag.list !== `${id}_${side}` && drag.list.startsWith(id) && event.preventDefault()}
        onDrop={(event) => dropAcross(side, event)}
        onDragEnd={() => (drag = null)}
      >
        <ReorderList
          id={`${id}_${side}_list`}
          items={lists[side]}
          keyOf={keyOf}
          labelOf={(item) => String(field(item, optionLabel) ?? '')}
          selection={selection[side]}
          onSelectionChange={(next) => select(side, next)}
          renderItem={renderItem}
          header={header === undefined || header === null ? undefined : <div>{header}</div>}
          filterBy={showFilter ? filterBy : undefined}
          filterPlaceholder={side === 'source' ? sourceFilterPlaceholder : targetFilterPlaceholder}
          ariaFilterLabel={side === 'source' ? ariaSourceFilterLabel : ariaTargetFilterLabel}
          filterMatchMode={filterMatchMode}
          onFilter={(q) => {
            setQuery((s) => ({ ...s, [side]: q }));
            const value = lists[side].filter((item) => !filterBy || !q.trim() || matches(String(field(item, filterBy) ?? ''), q.trim(), filterMatchMode));
            (side === 'source' ? onSourceFilter : onTargetFilter)?.({ query: q.trim().toLocaleLowerCase(), value });
          }}
          scrollHeight={scrollHeight}
          striped={stripedRows}
          disabled={disabled}
          metaKeySelection={metaKeySelection}
          dragdrop={dragdrop}
          onMove={(from, to) => {
            const item = lists[side][from];
            setList(side, moveIndex(lists[side], from, to));
            if (item !== undefined) (side === 'source' ? onSourceReorder : onTargetReorder)?.({ items: [item] });
          }}
          onItemDoubleClick={(item) => !disabled && transfer(side, [item])}
          ariaLabel={(side === 'source' ? sourceAriaLabel : targetAriaLabel) ?? (typeof header === 'string' ? header : undefined)}
          emptyMessage={side === 'source' ? sourceEmptyMessage : targetEmptyMessage}
        />
      </div>
    );
  };

  return createElement(
    'baps-picklist',
    { className: className || undefined },
    responsive && (
      <style>{`@media screen and (max-width: ${breakpoint}) {
  .p-picklist[data-baps-picklist="${id}"] { flex-direction: column; }
  .p-picklist[data-baps-picklist="${id}"] .p-picklist-controls { flex-direction: row; }
}`}</style>
    ),
    <div className={['p-picklist p-component', brand === 'sampark' && 'baps-sampark'].filter(Boolean).join(' ')} data-baps-picklist={id}>
      {showSourceControls && reorderControls('source')}
      {list('source')}
      <div className="p-picklist-controls p-picklist-transfer-controls">
        {button('toTarget', labels.toTarget ?? 'Move to Target', narrow ? ORDER_GLYPHS.down : RIGHT, disabled || !selection.source.length, () => moveSelection('source'))}
        {button('allToTarget', labels.allToTarget ?? 'Move All to Target', narrow ? ORDER_GLYPHS.bottom : ALL_RIGHT, disabled || !lists.source.length, () => moveAll('source'))}
        {button('toSource', labels.toSource ?? 'Move to Source', narrow ? ORDER_GLYPHS.up : LEFT, disabled || !selection.target.length, () => moveSelection('target'))}
        {button('allToSource', labels.allToSource ?? 'Move All to Source', narrow ? ORDER_GLYPHS.top : ALL_LEFT, disabled || !lists.target.length, () => moveAll('target'))}
      </div>
      {list('target')}
      {showTargetControls && reorderControls('target')}
    </div>,
  );
}

BapsPickList.displayName = 'BapsPickList';
