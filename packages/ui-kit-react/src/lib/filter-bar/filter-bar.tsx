import { createElement, useEffect, useId, useRef, useState, type ReactElement, type ReactNode, type Ref } from 'react';

import { BapsIcon } from '../icon/icon.js';

export type BapsFilterBarBrand = 'mybky' | 'sampark';

export interface BapsFilterOption {
  label: string;
  value: string;
}

/** A field a row can filter on. With `options` the value is a select; otherwise a text, date or number input. */
export interface BapsFilterField extends BapsFilterOption {
  options?: BapsFilterOption[];
  type?: 'text' | 'date' | 'number';
  operators?: BapsFilterOption[];
}

export interface BapsFilterRow {
  field: string;
  operator: string;
  value: string;
}

export const BAPS_FILTER_OPERATORS: BapsFilterOption[] = [
  { label: 'is', value: 'is' },
  { label: 'is not', value: 'is-not' },
  { label: 'contains', value: 'contains' },
];

/** A new row on `fields[0]` with its first operator and an empty value. */
export function bapsNewFilterRow(fields: readonly BapsFilterField[], operators = BAPS_FILTER_OPERATORS): BapsFilterRow {
  const field = fields[0];
  return { field: field?.value ?? '', operator: (field?.operators ?? operators)[0]?.value ?? '', value: '' };
}

const cx = (...names: Array<string | false | null | undefined>) => names.filter(Boolean).join(' ') || undefined;

export interface BapsFilterBarProps {
  /** Leading controls: tabs (button group), search, selects. */
  start?: ReactNode;
  /** Trailing controls before the Filters button. */
  end?: ReactNode;
  /** The Filters dropdown body, e.g. BapsFilterRows. */
  panel?: ReactNode;
  /** Applied-filter tags under the bar. */
  applied?: ReactNode;
  filtersButton?: boolean;
  filtersLabel?: string;
  filtersOpen?: boolean;
  defaultFiltersOpen?: boolean;
  onFiltersOpenChange?: (open: boolean) => void;
  appliedCount?: number;
  clearable?: boolean;
  clearLabel?: string;
  onClearAll?: () => void;
  ariaLabel?: string;
  disabled?: boolean;
  className?: string;
  brand?: BapsFilterBarBrand;
  ref?: Ref<HTMLElement>;
}

/** Filter bar; same markup and CSS as Angular's baps-filter-bar. */
export function BapsFilterBar({
  start,
  end,
  panel,
  applied,
  filtersButton = true,
  filtersLabel = 'Filters',
  filtersOpen,
  defaultFiltersOpen = false,
  onFiltersOpenChange,
  appliedCount = 0,
  clearable = true,
  clearLabel = 'Clear all',
  onClearAll,
  ariaLabel = 'Filters',
  disabled = false,
  className,
  brand = 'mybky',
  ref,
}: BapsFilterBarProps): ReactElement {
  const panelId = `${useId()}-filters`;
  const [ownOpen, setOwnOpen] = useState(defaultFiltersOpen);
  const open = filtersOpen ?? ownOpen;
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const setOpen = (next: boolean) => {
    if (next === open) return;
    setOwnOpen(next);
    onFiltersOpenChange?.(next);
  };

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      const dropdown = dropdownRef.current;
      if (dropdown && !e.composedPath().includes(dropdown)) setOpen(false);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  });

  return createElement(
    'baps-filter-bar',
    { ref, className: cx(brand === 'sampark' && 'baps-sampark', open && 'baps-filter-bar--open', className) },
    <>
      <div
        className="baps-filter-bar__bar"
        role="group"
        aria-label={ariaLabel}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && open) {
            setOpen(false);
            triggerRef.current?.focus();
          }
        }}
      >
        <div className="baps-filter-bar__start">{start}</div>
        <div className="baps-filter-bar__end">
          {end}
          {filtersButton && (
            <div className="baps-filter-bar__dropdown" ref={dropdownRef}>
              <button
                ref={triggerRef}
                type="button"
                className={cx('baps-filter-bar__trigger', appliedCount > 0 && 'baps-filter-bar__trigger--applied')}
                aria-expanded={open}
                aria-controls={panelId}
                disabled={disabled}
                onClick={() => setOpen(!open)}
              >
                <BapsIcon name="filter" size={20} />
                <span>{filtersLabel}</span>
                {appliedCount > 0 && (
                  <>
                    <span className="baps-filter-bar__count" aria-hidden="true">
                      {appliedCount}
                    </span>
                    <span className="baps-filter-bar__sr">, {appliedCount} applied</span>
                  </>
                )}
              </button>
              <div className="baps-filter-bar__panel" role="group" id={panelId} aria-label={filtersLabel} hidden={!open}>
                {panel}
              </div>
            </div>
          )}
          {clearable && appliedCount > 0 && (
            <button type="button" className="baps-filter-bar__clear" disabled={disabled} onClick={onClearAll}>
              {clearLabel}
            </button>
          )}
        </div>
      </div>
      <div className="baps-filter-bar__applied">{applied}</div>
    </>,
  );
}

BapsFilterBar.displayName = 'BapsFilterBar';

export interface BapsFilterRowsProps {
  fields: BapsFilterField[];
  rows?: BapsFilterRow[];
  defaultRows?: BapsFilterRow[];
  onRowsChange?: (rows: BapsFilterRow[]) => void;
  operators?: BapsFilterOption[];
  whereLabel?: string;
  joinLabel?: string;
  addLabel?: string;
  valuePlaceholder?: string;
  maxRows?: number;
  ariaLabel?: string;
  disabled?: boolean;
  className?: string;
  brand?: BapsFilterBarBrand;
}

/** Advanced filter rows; same markup and CSS as Angular's baps-filter-rows. */
export function BapsFilterRows({
  fields,
  rows,
  defaultRows = [],
  onRowsChange,
  operators = BAPS_FILTER_OPERATORS,
  whereLabel = 'Where',
  joinLabel = 'and',
  addLabel = 'Add filter',
  valuePlaceholder = 'Any',
  maxRows,
  ariaLabel = 'Filter conditions',
  disabled = false,
  className,
  brand = 'mybky',
}: BapsFilterRowsProps): ReactElement {
  const [own, setOwn] = useState(defaultRows);
  const list = rows ?? own;
  const emit = (next: BapsFilterRow[]) => {
    setOwn(next);
    onRowsChange?.(next);
  };
  const patch = (i: number, change: Partial<BapsFilterRow>) => emit(list.map((r, j) => (j === i ? { ...r, ...change } : r)));

  return createElement(
    'baps-filter-rows',
    { className: cx(brand === 'sampark' && 'baps-sampark', className) },
    <>
      <div className="baps-filter-rows__list" role="group" aria-label={ariaLabel}>
        {list.map((row, i) => {
          const field = fields.find((f) => f.value === row.field);
          const n = i + 1;
          return (
            <div className="baps-filter-rows__row" key={i}>
              <span className="baps-filter-rows__join">{i === 0 ? whereLabel : joinLabel}</span>
              <select
                className="baps-filter-rows__control"
                aria-label={`Field, filter ${n}`}
                disabled={disabled}
                value={row.field}
                onChange={(e) => {
                  const def = fields.find((f) => f.value === e.currentTarget.value);
                  patch(i, { field: e.currentTarget.value, operator: (def?.operators ?? operators)[0]?.value ?? '', value: '' });
                }}
              >
                {fields.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <select
                className="baps-filter-rows__control"
                aria-label={`Operator, filter ${n}`}
                disabled={disabled}
                value={row.operator}
                onChange={(e) => patch(i, { operator: e.currentTarget.value })}
              >
                {(field?.operators ?? operators).map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {field?.options ? (
                <select
                  className="baps-filter-rows__control baps-filter-rows__value"
                  aria-label={`Value, filter ${n}`}
                  disabled={disabled}
                  value={row.value}
                  onChange={(e) => patch(i, { value: e.currentTarget.value })}
                >
                  <option value="">{valuePlaceholder}</option>
                  {field.options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  className="baps-filter-rows__control baps-filter-rows__value"
                  type={field?.type ?? 'text'}
                  aria-label={`Value, filter ${n}`}
                  placeholder={valuePlaceholder}
                  disabled={disabled}
                  value={row.value}
                  onChange={(e) => patch(i, { value: e.currentTarget.value })}
                />
              )}
              <button
                type="button"
                className="baps-filter-rows__remove"
                aria-label={`Remove filter ${n}`}
                disabled={disabled}
                onClick={() => emit(list.filter((_, j) => j !== i))}
              >
                <BapsIcon name="x" size={16} />
              </button>
            </div>
          );
        })}
      </div>
      <button
        type="button"
        className="baps-filter-rows__add"
        disabled={disabled || !fields.length || (maxRows !== undefined && list.length >= maxRows)}
        onClick={() => emit([...list, bapsNewFilterRow(fields, operators)])}
      >
        <BapsIcon name="plus" size={16} />
        {addLabel}
      </button>
    </>,
  );
}

BapsFilterRows.displayName = 'BapsFilterRows';
