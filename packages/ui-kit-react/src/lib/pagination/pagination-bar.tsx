'use client';

import {
  createElement,
  useState,
  type FocusEvent,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { BapsIcon } from '../icon/icon.js';

export type BapsPaginationBarType =
  | 'page'
  | 'page-minimal'
  | 'card'
  | 'card-minimal'
  | 'button-group'
  | 'card-advanced';
export type BapsPaginationBarAlign = 'left' | 'center' | 'right';
export type BapsPaginationBarBrand = 'mybky' | 'sampark';

type NativeProps = Omit<HTMLAttributes<HTMLElement>, 'children' | 'onChange'>;

export type BapsPaginationBarProps = NativeProps & {
  type?: BapsPaginationBarType;
  align?: BapsPaginationBarAlign;
  shape?: 'square' | 'circle';
  /** Current page, 1-based. With onPageChange, controls it. */
  page?: number;
  defaultPage?: number;
  /** Number of pages. */
  total?: number;
  /** card-advanced: rows per page. With onRowsChange, controls it. */
  rows?: number;
  defaultRows?: number;
  rowsPerPageOptions?: readonly number[];
  prevLabel?: string;
  nextLabel?: string;
  ariaLabel?: string;
  brand?: BapsPaginationBarBrand;
  onPageChange?: (page: number) => void;
  onRowsChange?: (rows: number) => void;
  ref?: Ref<HTMLElement>;
};

/** Same page window as Angular's paginationBarPages: three at each end, current ± 1. */
export function getPaginationBarPages(current: number, total: number): readonly (number | null)[] {
  const last = Math.max(1, Math.floor(total));
  const page = Math.min(last, Math.max(1, Math.floor(current)));
  const keep = new Set([1, 2, 3, last - 2, last - 1, last, page - 1, page, page + 1]);
  const sorted = [...keep].filter((n) => n >= 1 && n <= last).sort((a, b) => a - b);
  const out: Array<number | null> = [];
  let prev = 0;
  for (const n of sorted) {
    if (prev && n - prev === 2) out.push(prev + 1);
    else if (prev && n - prev > 2) out.push(null);
    out.push(n);
    prev = n;
  }
  return out;
}

const cx = (...names: Array<string | false | null | undefined>) => names.filter(Boolean).join(' ');

/** Untitled UI page and card pagination; same host contract as Angular's baps-pagination-bar. */
export function BapsPaginationBar({
  type = 'page',
  align = 'right',
  shape = 'square',
  page: pageProp,
  defaultPage = 1,
  total = 1,
  rows: rowsProp,
  defaultRows = 10,
  rowsPerPageOptions = [10, 25, 50, 100],
  prevLabel = 'Previous',
  nextLabel = 'Next',
  ariaLabel = 'Pagination',
  brand = 'mybky',
  onPageChange,
  onRowsChange,
  className,
  ref,
  ...nativeProps
}: BapsPaginationBarProps): ReactElement {
  const [innerPage, setInnerPage] = useState(defaultPage);
  const [innerRows, setInnerRows] = useState(defaultRows);
  const pageCount = Math.max(1, Math.floor(total));
  const current = Math.min(pageCount, Math.max(1, Math.floor(pageProp ?? innerPage)));
  const rows = rowsProp ?? innerRows;
  const report = `Page ${current} of ${pageCount}`;

  const goTo = (next: number) => {
    const target = Math.min(pageCount, Math.max(1, next));
    if (target === current) return;
    if (pageProp === undefined) setInnerPage(target);
    onPageChange?.(target);
  };

  const commit = (input: HTMLInputElement) => {
    const n = Number.parseInt(input.value, 10);
    if (Number.isFinite(n)) goTo(n);
    input.value = String(Math.min(pageCount, Math.max(1, Number.isFinite(n) ? n : current)));
  };

  const arrow = (dir: 'left' | 'right') => <BapsIcon name={`arrow-${dir}`} size={20} aria-hidden />;

  const numbers = (segment: boolean) =>
    getPaginationBarPages(current, pageCount).map((p, i) =>
      p === null ? (
        <span
          key={`gap-${i}`}
          className={cx(segment ? 'baps-pagination-bar__segment' : 'baps-pagination-bar__page', 'baps-pagination-bar__gap')}
          aria-hidden
        >
          ...
        </span>
      ) : (
        <button
          key={p}
          type="button"
          className={cx(
            segment && 'baps-pagination-bar__segment',
            'baps-pagination-bar__page',
            p === current && 'baps-pagination-bar__page--current',
          )}
          aria-current={p === current ? 'page' : undefined}
          aria-label={`Page ${p}`}
          onClick={() => goTo(p)}
        >
          {p}
        </button>
      ),
    );

  let body: ReactNode;
  if (type === 'card-minimal') {
    body = (
      <>
        <span className="baps-pagination-bar__report">{report}</span>
        <span className="baps-pagination-bar__actions">
          <button type="button" className="baps-pagination-bar__button baps-pagination-bar__prev" disabled={current <= 1} onClick={() => goTo(current - 1)}>
            {prevLabel}
          </button>
          <button type="button" className="baps-pagination-bar__button baps-pagination-bar__next" disabled={current >= pageCount} onClick={() => goTo(current + 1)}>
            {nextLabel}
          </button>
        </span>
      </>
    );
  } else if (type === 'button-group') {
    body = (
      <span className="baps-pagination-bar__group">
        <button type="button" className="baps-pagination-bar__segment baps-pagination-bar__prev" disabled={current <= 1} onClick={() => goTo(current - 1)}>
          {arrow('left')}
          <span className="baps-pagination-bar__label">{prevLabel}</span>
        </button>
        {numbers(true)}
        <button type="button" className="baps-pagination-bar__segment baps-pagination-bar__next" disabled={current >= pageCount} onClick={() => goTo(current + 1)}>
          <span className="baps-pagination-bar__label">{nextLabel}</span>
          {arrow('right')}
        </button>
      </span>
    );
  } else if (type === 'card-advanced') {
    const iconButton = (label: string, icon: ReactNode, target: number, disabled: boolean) => (
      <button type="button" className="baps-pagination-bar__button baps-pagination-bar__icon-button" aria-label={label} disabled={disabled} onClick={() => goTo(target)}>
        {icon}
      </button>
    );
    body = (
      <>
        <label className="baps-pagination-bar__rows">
          <span>Rows per page</span>
          <select
            className="baps-pagination-bar__select"
            value={rows}
            onChange={(e) => {
              const next = Number(e.currentTarget.value);
              if (rowsProp === undefined) setInnerRows(next);
              onRowsChange?.(next);
            }}
          >
            {rowsPerPageOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </label>
        <span className="baps-pagination-bar__controls">
          {iconButton('First page', <BapsIcon name="double-alt-arrow-left" size={20} aria-hidden />, 1, current <= 1)}
          {iconButton('Previous page', arrow('left'), current - 1, current <= 1)}
          <span className="baps-pagination-bar__jump">
            Page
            <input
              key={current}
              className="baps-pagination-bar__input"
              type="text"
              inputMode="numeric"
              aria-label="Current page"
              defaultValue={current}
              onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
                if (e.key !== 'Enter') return;
                e.preventDefault();
                commit(e.currentTarget);
                e.currentTarget.select();
              }}
              onBlur={(e: FocusEvent<HTMLInputElement>) => commit(e.currentTarget)}
            />
            of {pageCount}
          </span>
          {iconButton('Next page', arrow('right'), current + 1, current >= pageCount)}
          {iconButton('Last page', <BapsIcon name="double-alt-arrow-right" size={20} aria-hidden />, pageCount, current >= pageCount)}
        </span>
      </>
    );
  } else {
    body = (
      <>
        <span className="baps-pagination-bar__side">
          <button type="button" className="baps-pagination-bar__button baps-pagination-bar__prev" aria-label={prevLabel} disabled={current <= 1} onClick={() => goTo(current - 1)}>
            {arrow('left')}
            <span className="baps-pagination-bar__label">{prevLabel}</span>
          </button>
        </span>
        <span className="baps-pagination-bar__report baps-pagination-bar__report--mobile">{report}</span>
        <span className="baps-pagination-bar__pages">{numbers(false)}</span>
        <span className="baps-pagination-bar__side baps-pagination-bar__side--end">
          <button type="button" className="baps-pagination-bar__button baps-pagination-bar__next" aria-label={nextLabel} disabled={current >= pageCount} onClick={() => goTo(current + 1)}>
            <span className="baps-pagination-bar__label">{nextLabel}</span>
            {arrow('right')}
          </button>
        </span>
      </>
    );
  }

  return createElement(
    'baps-pagination-bar',
    {
      ...nativeProps,
      ref,
      className: cx(
        `baps-pagination-bar--${type}`,
        `baps-pagination-bar--align-${align}`,
        shape === 'circle' && 'baps-pagination-bar--circle',
        brand === 'sampark' && 'baps-sampark',
        className,
      ),
    },
    <nav className="baps-pagination-bar__nav" aria-label={ariaLabel}>
      {body}
    </nav>,
  );
}

BapsPaginationBar.displayName = 'BapsPaginationBar';
