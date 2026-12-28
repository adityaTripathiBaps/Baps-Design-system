'use client';

import { createElement, useEffect, useState, type ReactElement } from 'react';
import { BapsButton } from '../button/button.js';
import { BapsDatepicker, type BapsDateRange, type BapsDatepickerBrand } from './datepicker.js';

/** What `onApply` receives: a Date in single mode, a range in range mode. */
export type BapsCalendarCardValue = Date | BapsDateRange | null;

export interface BapsDatePreset {
  label: string;
  range: readonly [Date, Date];
}

const day = (y: number, m: number, d: number) => new Date(y, m, d);

/** Untitled UI's nine range presets, counted from `today`; weeks start on Sunday. */
export function bapsDatePresets(today: Date): BapsDatePreset[] {
  const y = today.getFullYear();
  const m = today.getMonth();
  const d = today.getDate();
  const weekStart = d - today.getDay();
  return [
    { label: 'Today', range: [day(y, m, d), day(y, m, d)] },
    { label: 'Yesterday', range: [day(y, m, d - 1), day(y, m, d - 1)] },
    { label: 'This week', range: [day(y, m, weekStart), day(y, m, weekStart + 6)] },
    { label: 'Last week', range: [day(y, m, weekStart - 7), day(y, m, weekStart - 1)] },
    { label: 'This month', range: [day(y, m, 1), day(y, m + 1, 0)] },
    { label: 'Last month', range: [day(y, m - 1, 1), day(y, m, 0)] },
    { label: 'This year', range: [day(y, 0, 1), day(y, 11, 31)] },
    { label: 'Last year', range: [day(y - 1, 0, 1), day(y - 1, 11, 31)] },
    { label: 'All time', range: [day(2000, 0, 1), day(y, m, d)] },
  ];
}

const sameDay = (a: Date | null | undefined, b: Date | null | undefined) =>
  !!a && !!b && a.toDateString() === b.toDateString();

/** yyyy-mm-dd for a native date input, in local time. */
export function toIsoDate(date: Date | null | undefined): string {
  if (!date) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** The reverse of toIsoDate; null for an empty or unparsable field. */
export function fromIsoDate(value: string): Date | null {
  const [y, m, d] = value.split('-').map(Number);
  return y && m && d ? new Date(y, m - 1, d) : null;
}

export interface BapsCalendarCardProps {
  /** One date, or a start and end. */
  selectionMode?: 'single' | 'range';
  /** The value the card opens on; it stays a draft until Apply. */
  defaultValue?: BapsCalendarCardValue;
  /** Range only: the nine presets, a sidebar from 768px and a row above the calendar below. */
  showPresets?: boolean;
  /** Single only: a time field beside the date; Apply carries the time. */
  showTime?: boolean;
  /** The day Today and the presets count from. */
  today?: Date;
  /** Names the card and the calendar inside it. Default "Calendar". */
  ariaLabel?: string;
  onApply?: (value: BapsCalendarCardValue) => void;
  onCancel?: () => void;
  className?: string;
  brand?: BapsDatepickerBrand;
}

const useWide = (): boolean => {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    if (typeof matchMedia !== 'function') return;
    const media = matchMedia('(min-width: 48rem)');
    const sync = () => setWide(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);
  return wide;
};

const Action = ({
  brand,
  primary,
  small,
  label,
  onClick,
}: {
  brand: BapsDatepickerBrand;
  primary?: boolean;
  small: boolean;
  label: string;
  onClick: () => void;
}) => {
  const props = { label, onClick, ...(small ? { size: 'small' as const } : {}), outlined: !primary };
  const severity = primary ? ('primary' as const) : ('secondary' as const);
  return brand === 'sampark' ? (
    <BapsButton {...props} brand="sampark" severity={severity} />
  ) : (
    <BapsButton {...props} severity={severity} />
  );
};

/**
 * Untitled UI "Calendar card" / "Range calendar card": the BAPS calendar in a
 * card with a Cancel / Apply footer. Same markup and classes as Angular's
 * baps-calendar-card; styled by datepicker.css.
 */
export function BapsCalendarCard({
  selectionMode = 'single',
  defaultValue = null,
  showPresets = false,
  showTime = false,
  today = new Date(),
  ariaLabel = 'Calendar',
  onApply,
  onCancel,
  className,
  brand = 'mybky',
}: BapsCalendarCardProps): ReactElement {
  const range = selectionMode === 'range';
  const [draft, setDraft] = useState<BapsCalendarCardValue>(defaultValue);
  const [time, setTime] = useState(() =>
    defaultValue instanceof Date
      ? `${String(defaultValue.getHours()).padStart(2, '0')}:${String(defaultValue.getMinutes()).padStart(2, '0')}`
      : '09:00',
  );
  const wide = useWide();
  const single = draft instanceof Date ? draft : null;
  const pair: BapsDateRange = Array.isArray(draft) ? (draft as BapsDateRange) : [null, null];

  const apply = () => {
    if (showTime && draft instanceof Date) {
      const [h, m] = time.split(':').map(Number);
      const withTime = new Date(draft);
      withTime.setHours(h || 0, m || 0, 0, 0);
      onApply?.(withTime);
      return;
    }
    onApply?.(draft);
  };

  const calendar = range ? (
    <BapsDatepicker
      className="baps-calendar-card__calendar"
      inline
      selectionMode="range"
      numberOfMonths={wide ? 2 : 1}
      brand={brand}
      ariaLabel={ariaLabel}
      value={pair}
      onValueChange={(value) => setDraft(value)}
    />
  ) : (
    <BapsDatepicker
      className="baps-calendar-card__calendar"
      inline
      brand={brand}
      ariaLabel={ariaLabel}
      value={single}
      onValueChange={(value) => setDraft(value)}
    />
  );

  return createElement(
    'baps-calendar-card',
    {
      className: [brand === 'sampark' && 'baps-sampark', range && 'baps-calendar-card--range', className]
        .filter(Boolean)
        .join(' ') || undefined,
    },
    <div className="baps-calendar-card__panel" role="group" aria-label={ariaLabel}>
      {range && showPresets && (
        <div className="baps-calendar-card__presets" role="group" aria-label="Presets">
          {bapsDatePresets(today).map((preset) => {
            const active = sameDay(pair[0], preset.range[0]) && sameDay(pair[1], preset.range[1]);
            return (
              <button
                key={preset.label}
                type="button"
                className={active ? 'baps-calendar-card__preset baps-calendar-card__preset--active' : 'baps-calendar-card__preset'}
                aria-pressed={active}
                onClick={() => setDraft([preset.range[0], preset.range[1]])}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      )}
      <div className="baps-calendar-card__main">
        <div className="baps-calendar-card__body">
          {!range && (
            <div className="baps-calendar-card__fields">
              <input
                type="date"
                className="baps-calendar-card__input"
                aria-label="Date"
                value={toIsoDate(single)}
                onChange={(e) => setDraft(fromIsoDate(e.target.value))}
              />
              {showTime && (
                <input
                  type="time"
                  className="baps-calendar-card__input baps-calendar-card__input--time"
                  aria-label="Time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                />
              )}
              <Action
                brand={brand}
                small
                label="Today"
                onClick={() => setDraft(new Date(today.getFullYear(), today.getMonth(), today.getDate()))}
              />
            </div>
          )}
          {calendar}
        </div>
        <div className="baps-calendar-card__footer">
          {range && (
            <div className="baps-calendar-card__fields baps-calendar-card__fields--range">
              <input
                type="date"
                className="baps-calendar-card__input"
                aria-label="Start date"
                value={toIsoDate(pair[0])}
                onChange={(e) => setDraft([fromIsoDate(e.target.value), pair[1]])}
              />
              <span className="baps-calendar-card__dash" aria-hidden="true">
                –
              </span>
              <input
                type="date"
                className="baps-calendar-card__input"
                aria-label="End date"
                value={toIsoDate(pair[1])}
                onChange={(e) => setDraft([pair[0], fromIsoDate(e.target.value)])}
              />
            </div>
          )}
          <div className="baps-calendar-card__actions">
            <Action brand={brand} small={range} label="Cancel" onClick={() => onCancel?.()} />
            <Action brand={brand} primary small={range} label="Apply" onClick={apply} />
          </div>
        </div>
      </div>
    </div>,
  );
}

BapsCalendarCard.displayName = 'BapsCalendarCard';
