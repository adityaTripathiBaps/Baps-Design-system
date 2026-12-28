/* Pure calendar date maths, mirrored from the Angular baps-calendar so both
 * frameworks place events identically. Local time, no dependency. */
export type BapsCalendarView = 'month' | 'week' | 'day';

/**
 * Event colours. `brand` follows the brand primary and `gray` the brand mono
 * ramp; the other four are the BAPS accent ramps, identical in both brands.
 */
export type BapsCalendarEventColor = 'brand' | 'gray' | 'slate' | 'clay' | 'indigo' | 'sage';

export const BAPS_CALENDAR_EVENT_COLORS: readonly BapsCalendarEventColor[] = ['brand', 'gray', 'slate', 'clay', 'indigo', 'sage'];

export interface BapsCalendarEvent {
  id: string;
  title: string;
  start: Date;
  /** Timed: when it ends. All-day: the last day it covers (inclusive). */
  end: Date;
  allDay?: boolean;
  color?: BapsCalendarEventColor;
}

/** Where one day sits in an event that covers several. */
export type BapsCalendarSpanPart = 'single' | 'start' | 'middle' | 'end';

export interface BapsCalendarItem {
  event: BapsCalendarEvent;
  part: BapsCalendarSpanPart;
  /** Accessible name: title, when, and "day 2 of 3" for a multi-day event. */
  label: string;
  /** Start time for a timed single-day event, else empty. */
  time: string;
}

export interface BapsCalendarTimedItem extends BapsCalendarItem {
  /** Percent of the visible hour range. */
  top: number;
  height: number;
  left: number;
  width: number;
}

export interface BapsCalendarDay {
  date: Date;
  key: string;
  /** "Tuesday 3 November 2026". */
  label: string;
  inMonth: boolean;
  today: boolean;
  items: BapsCalendarItem[];
}

/* ---------------------------------------------------------------- date maths
 * Pure, local time, no dependency. Exported for the spec and the React port. */

export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const DAY_MS = 86_400_000;

export function bapsStartOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

export function bapsAddDays(d: Date, n: number): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, d.getHours(), d.getMinutes());
}

/** Same day of month, clamped: 31 January + 1 month = 28 or 29 February. */
export function bapsAddMonths(d: Date, n: number): Date {
  const first = new Date(d.getFullYear(), d.getMonth() + n, 1);
  const last = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  return new Date(first.getFullYear(), first.getMonth(), Math.min(d.getDate(), last));
}

export function bapsSameDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

export function bapsStartOfWeek(d: Date, weekStartsOn: 0 | 1 = 0): Date {
  const day = bapsStartOfDay(d);
  return bapsAddDays(day, -((day.getDay() - weekStartsOn + 7) % 7));
}

/** The seven days of the week containing `d`. */
export function bapsWeekDays(d: Date, weekStartsOn: 0 | 1 = 0): Date[] {
  const start = bapsStartOfWeek(d, weekStartsOn);
  return Array.from({ length: 7 }, (_, i) => bapsAddDays(start, i));
}

/** Whole weeks covering the month of `d`: four to six rows of seven days. */
export function bapsMonthGrid(d: Date, weekStartsOn: 0 | 1 = 0): Date[][] {
  const first = new Date(d.getFullYear(), d.getMonth(), 1);
  const last = new Date(d.getFullYear(), d.getMonth() + 1, 0);
  const weeks: Date[][] = [];
  for (let start = bapsStartOfWeek(first, weekStartsOn); start <= last; start = bapsAddDays(start, 7)) {
    weeks.push(Array.from({ length: 7 }, (_, i) => bapsAddDays(start, i)));
  }
  return weeks;
}

/** The first and last day an event covers. A timed event ending at midnight does not spill into the next day. */
export function bapsEventDays(e: BapsCalendarEvent): [Date, Date] {
  const first = bapsStartOfDay(e.start);
  const lastMoment = e.allDay ? e.end : new Date(Math.max(e.start.getTime(), e.end.getTime() - 1));
  return [first, bapsStartOfDay(lastMoment)];
}

export function bapsIsMultiDay(e: BapsCalendarEvent): boolean {
  const [first, last] = bapsEventDays(e);
  return last > first;
}

/** "6:30 PM": 12-hour, a space before AM/PM (content rules). */
export function bapsFormatTime(d: Date): string {
  const h = d.getHours();
  return `${h % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
}

/** "Tuesday 3 November 2026": day first (content rules). */
export function bapsFormatDate(d: Date): string {
  return `${WEEKDAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

export function dayKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function shortDate(d: Date): string {
  return `${d.getDate()} ${(MONTHS[d.getMonth()] ?? '').slice(0, 3)}`;
}

/** The events on one day, all-day and multi-day first, then by start. */
export function bapsEventsOn(day: Date, events: readonly BapsCalendarEvent[]): BapsCalendarItem[] {
  const target = bapsStartOfDay(day).getTime();
  const items: BapsCalendarItem[] = [];
  for (const event of events) {
    const [first, last] = bapsEventDays(event);
    if (target < first.getTime() || target > last.getTime()) continue;
    const total = Math.round((last.getTime() - first.getTime()) / DAY_MS) + 1;
    const index = Math.round((target - first.getTime()) / DAY_MS) + 1;
    const part: BapsCalendarSpanPart = total === 1 ? 'single' : index === 1 ? 'start' : index === total ? 'end' : 'middle';
    const timed = !event.allDay && total === 1;
    const when = timed
      ? `${bapsFormatTime(event.start)} to ${bapsFormatTime(event.end)}`
      : total === 1
        ? 'all day'
        : `${shortDate(first)} to ${shortDate(last)}, day ${index} of ${total}`;
    items.push({ event, part, label: `${event.title}, ${when}`, time: timed ? bapsFormatTime(event.start) : '' });
  }
  const spans = (i: BapsCalendarItem) => (i.time ? 1 : 0);
  return items.sort((a, b) => spans(a) - spans(b) || a.event.start.getTime() - b.event.start.getTime());
}

/**
 * Places a day's timed events in the visible hour range. Overlapping events
 * share the column side by side.
 *
 * ponytail: lanes are counted per day, not per overlap cluster, so one busy
 * morning narrows that day's evening events too. Cluster the lanes if a real
 * schedule makes that visible.
 */
export function bapsLayoutTimed(items: readonly BapsCalendarItem[], hourStart: number, hourEnd: number): BapsCalendarTimedItem[] {
  const span = (hourEnd - hourStart) * 60;
  const minutes = (d: Date) => d.getHours() * 60 + d.getMinutes() - hourStart * 60;
  const timed = items.filter((i) => i.time).sort((a, b) => a.event.start.getTime() - b.event.start.getTime());
  const laneEnds: number[] = [];
  const placed = timed.map((item) => {
    const start = Math.max(0, minutes(item.event.start));
    const end = Math.min(span, Math.max(start + 15, minutes(item.event.end)));
    let lane = laneEnds.findIndex((laneEnd) => laneEnd <= start);
    if (lane === -1) lane = laneEnds.push(end) - 1;
    else laneEnds[lane] = end;
    return { item, start, end, lane };
  });
  const lanes = Math.max(1, laneEnds.length);
  return placed
    .filter((p) => p.end > 0 && p.start < span)
    .map(({ item, start, end, lane }) => ({
      ...item,
      top: (start / span) * 100,
      height: ((end - start) / span) * 100,
      left: (lane / lanes) * 100,
      width: 100 / lanes,
    }));
}

