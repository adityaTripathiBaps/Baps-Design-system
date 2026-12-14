'use client';

import { createElement, useId, useState, type ReactElement, type ReactNode } from 'react';
import { BapsButton } from '../button/button.js';
import { ReorderList, moveIndex, moveSelected } from '../internal/reorder-list.js';

type AccessibleName =
  | { ariaLabel: string; ariaLabelledBy?: string }
  | { ariaLabel?: undefined; ariaLabelledBy: string };

export type BapsOrderListProps<Item> = AccessibleName & {
  /** The items, in order. Controlled with `onReorder`, or seed `defaultValue`. */
  value?: readonly Item[];
  defaultValue?: readonly Item[];
  onReorder?: (next: Item[]) => void;
  selection?: readonly NoInfer<Item>[];
  defaultSelection?: readonly NoInfer<Item>[];
  onSelectionChange?: (next: NoInfer<Item>[]) => void;
  /** Field that identifies an item. Omit to compare items themselves. */
  dataKey?: string;
  /** Field read for each row's text and accessible name. Default `name`. */
  optionLabel?: string;
  renderItem?: (item: NoInfer<Item>, state: { selected: boolean; index: number }) => ReactNode;
  /** A title above the list, inside its frame. */
  header?: ReactNode;
  /** Field matched by a filter box above the list. */
  filterBy?: string;
  filterPlaceholder?: string;
  ariaFilterLabel?: string;
  filterMatchMode?: 'contains' | 'startsWith' | 'endsWith' | 'equals';
  /** Which side of the list the move buttons sit on. Default left. */
  controlsPosition?: 'left' | 'right';
  /** Drag rows to reorder, as well as the buttons. */
  dragdrop?: boolean;
  /** Ctrl / Cmd adds to the selection; a plain click replaces it. */
  metaKeySelection?: boolean;
  stripedRows?: boolean;
  disabled?: boolean;
  scrollHeight?: string;
  emptyMessage?: ReactNode;
  /** Accessible names of the move buttons. */
  moveLabels?: { up?: string; top?: string; down?: string; bottom?: string };
  className?: string;
  brand?: 'mybky' | 'sampark';
};

const glyph = (d: string, evenodd = false) => (
  <svg className="p-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" focusable="false">
    <path d={d} fill="currentColor" {...(evenodd ? { fillRule: 'evenodd' as const, clipRule: 'evenodd' as const } : {})} />
  </svg>
);

/** PrimeNG's AngleUp, AngleDoubleUp, AngleDown and AngleDoubleDown icons. */
const UP =
  'M10.4134 9.49931C10.3148 9.49977 10.2172 9.48055 10.1262 9.44278C10.0352 9.405 9.95263 9.34942 9.88338 9.27931L6.88338 6.27931L3.88338 9.27931C3.73811 9.34946 3.57409 9.3709 3.41567 9.34044C3.25724 9.30999 3.11286 9.22926 3.00395 9.11025C2.89504 8.99124 2.82741 8.84028 2.8111 8.67978C2.79478 8.51928 2.83065 8.35781 2.91338 8.21931L6.41338 4.71931C6.55401 4.57886 6.74463 4.49997 6.94338 4.49997C7.14213 4.49997 7.33276 4.57886 7.47338 4.71931L10.9734 8.21931C11.1138 8.35994 11.1927 8.55056 11.1927 8.74931C11.1927 8.94806 11.1138 9.13868 10.9734 9.27931C10.9007 9.35315 10.8132 9.41089 10.7168 9.44879C10.6203 9.48669 10.5169 9.5039 10.4134 9.49931Z';
const TOP =
  'M10.1504 6.67719C10.2417 6.71508 10.3396 6.73436 10.4385 6.73389C10.6338 6.74289 10.8249 6.67441 10.97 6.54334C11.1109 6.4023 11.19 6.21112 11.19 6.01178C11.19 5.81245 11.1109 5.62127 10.97 5.48023L7.45977 1.96998C7.31873 1.82912 7.12755 1.75 6.92821 1.75C6.72888 1.75 6.5377 1.82912 6.39666 1.96998L2.9165 5.45014C2.83353 5.58905 2.79755 5.751 2.81392 5.91196C2.83028 6.07293 2.89811 6.22433 3.00734 6.34369C3.11656 6.46306 3.26137 6.54402 3.42025 6.57456C3.57914 6.60511 3.74364 6.5836 3.88934 6.51325L6.89813 3.50446L9.90691 6.51325C9.97636 6.58357 10.0592 6.6393 10.1504 6.67719ZM9.93702 11.9993C10.065 12.1452 10.245 12.2352 10.4385 12.25C10.632 12.2352 10.812 12.1452 10.9399 11.9993C11.0633 11.8614 11.1315 11.6828 11.1315 11.4978C11.1315 11.3128 11.0633 11.1342 10.9399 10.9963L7.48987 7.48609C7.34883 7.34523 7.15765 7.26611 6.95832 7.26611C6.75899 7.26611 6.5678 7.34523 6.42677 7.48609L2.91652 10.9963C2.84948 11.1367 2.82761 11.2944 2.85391 11.4477C2.88022 11.601 2.9534 11.7424 3.06339 11.8524C3.17338 11.9624 3.31477 12.0356 3.46808 12.0619C3.62139 12.0882 3.77908 12.0663 3.91945 11.9993L6.92823 8.99048L9.93702 11.9993Z';
const DOWN =
  'M3.58659 4.5007C3.68513 4.50023 3.78277 4.51945 3.87379 4.55723C3.9648 4.59501 4.04735 4.65058 4.11659 4.7207L7.11659 7.7207L10.1166 4.7207C10.2619 4.65055 10.4259 4.62911 10.5843 4.65956C10.7427 4.69002 10.8871 4.77074 10.996 4.88976C11.1049 5.00877 11.1726 5.15973 11.1889 5.32022C11.2052 5.48072 11.1693 5.6422 11.0866 5.7807L7.58659 9.2807C7.44597 9.42115 7.25534 9.50004 7.05659 9.50004C6.85784 9.50004 6.66722 9.42115 6.52659 9.2807L3.02659 5.7807C2.88614 5.64007 2.80725 5.44945 2.80725 5.2507C2.80725 5.05195 2.88614 4.86132 3.02659 4.7207C3.09932 4.64685 3.18675 4.58911 3.28322 4.55121C3.37969 4.51331 3.48305 4.4961 3.58659 4.5007Z';
const BOTTOM =
  'M6.70786 6.59831C6.80043 6.63674 6.89974 6.65629 6.99997 6.65581C7.19621 6.64081 7.37877 6.54953 7.50853 6.40153L11.0685 2.8416C11.1364 2.69925 11.1586 2.53932 11.132 2.38384C11.1053 2.22837 11.0311 2.08498 10.9195 1.97343C10.808 1.86188 10.6646 1.78766 10.5091 1.76099C10.3536 1.73431 10.1937 1.75649 10.0513 1.82448L6.99997 4.87585L3.9486 1.82448C3.80625 1.75649 3.64632 1.73431 3.49084 1.76099C3.33536 1.78766 3.19197 1.86188 3.08043 1.97343C2.96888 2.08498 2.89466 2.22837 2.86798 2.38384C2.84131 2.53932 2.86349 2.69925 2.93147 2.8416L6.46089 6.43205C6.53132 6.50336 6.61528 6.55989 6.70786 6.59831ZM6.70786 12.1925C6.80043 12.2309 6.89974 12.2505 6.99997 12.25C7.10241 12.2465 7.20306 12.2222 7.29575 12.1785C7.38845 12.1348 7.47124 12.0726 7.53905 11.9957L11.0685 8.46629C11.1614 8.32292 11.2036 8.15249 11.1881 7.98233C11.1727 7.81216 11.1005 7.6521 10.9833 7.52781C10.866 7.40353 10.7104 7.3222 10.5415 7.29688C10.3725 7.27155 10.1999 7.30369 10.0513 7.38814L6.99997 10.4395L3.9486 7.38814C3.80006 7.30369 3.62747 7.27155 3.45849 7.29688C3.28951 7.3222 3.13393 7.40353 3.01667 7.52781C2.89942 7.6521 2.82729 7.81216 2.81184 7.98233C2.79639 8.15249 2.83852 8.32292 2.93148 8.46629L6.4609 12.0262C6.53133 12.0975 6.61529 12.1541 6.70786 12.1925Z';

export const ORDER_GLYPHS = { up: glyph(UP), top: glyph(TOP, true), down: glyph(DOWN), bottom: glyph(BOTTOM, true) };

const field = (item: unknown, key: string | undefined): unknown =>
  key && item !== null && typeof item === 'object' ? (item as Record<string, unknown>)[key] : item;

/**
 * PrimeNG OrderList's markup and behaviour, styled by order-list.css and the
 * kit listbox skin: a column of move buttons beside a multi-select listbox.
 * Select rows, then move them up, down or to either end; or drag a row with
 * `dragdrop`.
 */
export function BapsOrderList<Item>({
  value: controlled,
  defaultValue = [],
  onReorder,
  selection: controlledSelection,
  defaultSelection = [],
  onSelectionChange,
  dataKey,
  optionLabel = 'name',
  renderItem,
  header,
  filterBy,
  filterPlaceholder,
  ariaFilterLabel,
  filterMatchMode,
  controlsPosition = 'left',
  dragdrop = false,
  metaKeySelection = false,
  stripedRows = false,
  disabled = false,
  scrollHeight = '14rem',
  emptyMessage,
  moveLabels = {},
  className,
  brand = 'mybky',
  ariaLabel,
  ariaLabelledBy,
}: BapsOrderListProps<Item>): ReactElement {
  const id = useId();
  const [internal, setInternal] = useState<readonly Item[]>(defaultValue);
  const value = controlled ?? internal;
  const [internalSelection, setInternalSelection] = useState<readonly Item[]>(defaultSelection);
  const selection = controlledSelection ?? internalSelection;
  const keyOf = (item: Item) => (dataKey ? field(item, dataKey) : item);
  const selectedKeys = new Set(selection.map(keyOf));

  const reorder = (next: Item[]) => {
    if (controlled === undefined) setInternal(next);
    onReorder?.(next);
  };
  const select = (next: Item[]) => {
    if (controlledSelection === undefined) setInternalSelection(next);
    onSelectionChange?.(next);
  };
  const move = (where: 'up' | 'top' | 'down' | 'bottom') =>
    reorder(moveSelected(value, (item) => selectedKeys.has(keyOf(item)), where));
  const blocked = disabled || selection.length === 0;

  const button = (where: 'up' | 'top' | 'down' | 'bottom', label: string) => {
    const props = {
      severity: 'secondary' as const,
      icon: ORDER_GLYPHS[where],
      'aria-label': moveLabels[where] ?? label,
      disabled: blocked,
      onClick: () => move(where),
    };
    // BapsButton's brand is a discriminated union: name the literal.
    return brand === 'sampark' ? <BapsButton {...props} brand="sampark" /> : <BapsButton {...props} />;
  };

  return createElement(
    'baps-orderlist',
    { className: className || undefined },
    <div
      className={['p-orderlist p-component', brand === 'sampark' && 'baps-sampark', controlsPosition === 'right' && 'baps-orderlist-controls-right']
        .filter(Boolean)
        .join(' ')}
    >
      <div className="p-orderlist-controls">
        {button('up', 'Move Up')}
        {button('top', 'Move Top')}
        {button('down', 'Move Down')}
        {button('bottom', 'Move Bottom')}
      </div>
      <ReorderList
        id={id}
        items={value}
        keyOf={keyOf}
        labelOf={(item) => String(field(item, optionLabel) ?? '')}
        selection={selection}
        onSelectionChange={select}
        renderItem={renderItem}
        header={header}
        filterBy={filterBy}
        filterPlaceholder={filterPlaceholder}
        ariaFilterLabel={ariaFilterLabel}
        filterMatchMode={filterMatchMode}
        scrollHeight={scrollHeight}
        striped={stripedRows}
        disabled={disabled}
        metaKeySelection={metaKeySelection}
        dragdrop={dragdrop}
        onMove={(from, to) => reorder(moveIndex(value, from, to))}
        ariaLabel={ariaLabel}
        ariaLabelledBy={ariaLabelledBy}
        emptyMessage={emptyMessage}
      />
    </div>,
  );
}

BapsOrderList.displayName = 'BapsOrderList';
