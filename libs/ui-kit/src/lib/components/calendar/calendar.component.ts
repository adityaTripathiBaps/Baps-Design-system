import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  ViewEncapsulation,
  inject,
} from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsButton } from '../button/button.component';
import { BapsButtonGroup } from '../button-group/button-group.component';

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

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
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

function dayKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function shortDate(d: Date): string {
  return `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}`;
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

/**
 * baps-calendar — an application calendar: month, week and day views of
 * events. Not a date picker; for picking a date use baps-datepicker.
 *
 * Untitled UI "Calendar" geometry: 12px-radius frame, header 20px 24px with
 * a date tile, title and range; prev / Today / next and the view switch as
 * button groups; an Add event button. Month cells hold up to `maxEvents`
 * pills and a "+N more" that opens the day. Week and day views put timed
 * events on an hour grid with a current-time line, and all-day and
 * multi-day events in a row above it. Under 640px of its own width the
 * month view shows dots and lists the selected day's events below; the
 * week view becomes that list for the whole week.
 *
 *   <baps-calendar [events]="events" [(view)]="view" [(date)]="date" (eventClick)="open($event)" (addEvent)="create($event)" />
 *
 * The month view is a role="grid": arrows move a day or a week, Home / End
 * go to the start / end of the week, Page Up / Page Down change month. The
 * focused day is the one tab stop; its event buttons follow it in tab order.
 */
@Component({
  selector: 'baps-calendar',
  imports: [BapsButton, BapsButtonGroup],
  template: `
    <div class="baps-calendar__header">
      <div class="baps-calendar__heading">
        <span class="baps-calendar__tile" aria-hidden="true">
          <span class="baps-calendar__tile-month">{{ tileMonth }}</span>
          <span class="baps-calendar__tile-day">{{ today.getDate() }}</span>
        </span>
        <div class="baps-calendar__titles">
          <h2 class="baps-calendar__title" [id]="titleId">{{ title }}</h2>
          <p class="baps-calendar__range">{{ range }}</p>
        </div>
      </div>
      <div class="baps-calendar__actions">
        <baps-button-group ariaLabel="Change period">
          <baps-button icon="angle-left" severity="secondary" [outlined]="true" [ariaLabel]="'Previous ' + view" [brand]="brand" (click)="step(-1)" />
          <baps-button label="Today" severity="secondary" [outlined]="true" [brand]="brand" (click)="goToday()" />
          <baps-button icon="angle-right" severity="secondary" [outlined]="true" [ariaLabel]="'Next ' + view" [brand]="brand" (click)="step(1)" />
        </baps-button-group>
        <baps-button-group ariaLabel="Calendar view">
          @for (v of views; track v.value) {
            <baps-button [label]="v.label" severity="secondary" [outlined]="true" [pressed]="view === v.value" [brand]="brand" (click)="setView(v.value)" />
          }
        </baps-button-group>
        @if (showAddEvent) {
          <baps-button [label]="addEventLabel" icon="plus" [brand]="brand" (click)="addEvent.emit(date)" />
        }
      </div>
    </div>

    @if (view === 'month') {
      <div class="baps-calendar__month" role="grid" [attr.aria-labelledby]="titleId">
        <div class="baps-calendar__weekdays" role="row">
          @for (d of weekdayNames; track d) {
            <span class="baps-calendar__weekday" role="columnheader"><abbr [attr.title]="d">{{ d.slice(0, 3) }}</abbr></span>
          }
        </div>
        @for (week of weeks; track week[0].key) {
          <div class="baps-calendar__week" role="row">
            @for (day of week; track day.key) {
              <div
                role="gridcell"
                class="baps-calendar__cell"
                [class.baps-calendar__cell--outside]="!day.inMonth"
                [class.baps-calendar__cell--today]="day.today"
                [attr.data-date]="day.key"
                [attr.tabindex]="day.key === focusKey ? 0 : -1"
                [attr.aria-selected]="day.key === focusKey"
                [attr.aria-current]="day.today ? 'date' : null"
                (click)="focusDay(day.date)"
                (keydown)="onGridKey($event)"
              >
                <span class="baps-calendar__date" aria-hidden="true">{{ day.date.getDate() }}</span>
                <span class="baps-calendar__sr">{{ cellLabel(day) }}</span>
                <span class="baps-calendar__dots" aria-hidden="true">
                  @for (item of day.items.slice(0, 3); track item.event.id) {
                    <span [class]="'baps-calendar__dot baps-calendar--' + (item.event.color || 'brand')"></span>
                  }
                </span>
                <div class="baps-calendar__events">
                  @for (item of day.items.slice(0, visibleCount(day)); track item.event.id) {
                    <button
                      type="button"
                      [class]="'baps-calendar__event baps-calendar__event--' + item.part + ' baps-calendar--' + (item.event.color || 'brand')"
                      [attr.tabindex]="day.key === focusKey ? 0 : -1"
                      [attr.aria-label]="item.label"
                      (click)="eventClick.emit(item.event)"
                    >
                      <span class="baps-calendar__event-dot" aria-hidden="true"></span>
                      <span class="baps-calendar__event-title">{{ item.part === 'single' || item.part === 'start' || day.date.getDay() === weekStartsOn ? item.event.title : '' }}</span>
                      @if (item.time) {
                        <span class="baps-calendar__event-time">{{ item.time }}</span>
                      }
                    </button>
                  }
                  @if (day.items.length > visibleCount(day)) {
                    <button
                      type="button"
                      class="baps-calendar__more"
                      [attr.tabindex]="day.key === focusKey ? 0 : -1"
                      [attr.aria-label]="(day.items.length - visibleCount(day)) + ' more events on ' + day.label"
                      (click)="openDay(day.date)"
                    >
                      {{ day.items.length - visibleCount(day) }} more
                    </button>
                  }
                </div>
              </div>
            }
          </div>
        }
      </div>
    } @else {
      <div class="baps-calendar__timeline" [class.baps-calendar__timeline--day]="view === 'day'">
        <div class="baps-calendar__columns">
          <span class="baps-calendar__gutter"></span>
          @for (day of days; track day.key) {
            <span class="baps-calendar__column-head" [class.baps-calendar__column-head--today]="day.today">
              <span class="baps-calendar__column-weekday">{{ weekdayNames[day.date.getDay()].slice(0, 3) }}</span>
              <span class="baps-calendar__column-date">{{ day.date.getDate() }}</span>
            </span>
          }
        </div>
        @if (hasAllDay) {
          <div class="baps-calendar__all-day">
            <span class="baps-calendar__gutter">All day</span>
            @for (day of days; track day.key) {
              <div class="baps-calendar__all-day-cell" role="group" [attr.aria-label]="'All day, ' + day.label">
                @for (item of allDay(day); track item.event.id) {
                  <button
                    type="button"
                    [class]="'baps-calendar__event baps-calendar__event--' + item.part + ' baps-calendar--' + (item.event.color || 'brand')"
                    [attr.aria-label]="item.label"
                    (click)="eventClick.emit(item.event)"
                  >
                    <span class="baps-calendar__event-dot" aria-hidden="true"></span>
                    <span class="baps-calendar__event-title">{{ item.part === 'single' || item.part === 'start' || day.key === days[0].key ? item.event.title : '' }}</span>
                  </button>
                }
              </div>
            }
          </div>
        }
        <div class="baps-calendar__scroller">
          <div class="baps-calendar__grid" [style.--baps-calendar-hours]="hours.length">
            <div class="baps-calendar__hours" aria-hidden="true">
              @for (h of hours; track h) {
                <span class="baps-calendar__hour">{{ h }}</span>
              }
            </div>
            @for (day of days; track day.key) {
              <div class="baps-calendar__day-column" role="group" [attr.aria-label]="day.label">
                @for (item of timed(day); track item.event.id) {
                  <button
                    type="button"
                    [class]="'baps-calendar__block baps-calendar--' + (item.event.color || 'brand')"
                    [style.top.%]="item.top"
                    [style.height.%]="item.height"
                    [style.left.%]="item.left"
                    [style.width.%]="item.width"
                    [attr.aria-label]="item.label"
                    (click)="eventClick.emit(item.event)"
                  >
                    <span class="baps-calendar__block-title">{{ item.event.title }}</span>
                    <span class="baps-calendar__block-time">{{ item.time }}</span>
                  </button>
                }
                @if (day.today && nowTop !== null) {
                  <span class="baps-calendar__now" [style.top.%]="nowTop" aria-hidden="true"></span>
                }
              </div>
            }
          </div>
        </div>
      </div>
    }

    @if (view !== 'day') {
      <div class="baps-calendar__agenda">
        @for (day of agendaDays; track day.key) {
          <section class="baps-calendar__agenda-day" [attr.aria-label]="day.label">
            <p class="baps-calendar__agenda-date" aria-hidden="true">{{ day.label }}</p>
            @if (day.items.length) {
              <ul class="baps-calendar__agenda-list">
                @for (item of day.items; track item.event.id) {
                  <li>
                    <button type="button" [class]="'baps-calendar__agenda-item baps-calendar--' + (item.event.color || 'brand')" [attr.aria-label]="item.label" (click)="eventClick.emit(item.event)">
                      <span class="baps-calendar__event-dot" aria-hidden="true"></span>
                      <span class="baps-calendar__event-title">{{ item.event.title }}</span>
                      <span class="baps-calendar__event-time">{{ item.time || (item.part === 'single' ? 'All day' : '') }}</span>
                    </button>
                  </li>
                }
              </ul>
            } @else {
              <p class="baps-calendar__agenda-empty">No events</p>
            }
          </section>
        }
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/calendar/_calendar.scss'],
  host: {
    '[class]': "'baps-calendar--' + view",
    '[class.baps-sampark]': "brand === 'sampark'",
  },
})
export class BapsCalendar implements OnChanges {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly cdr = inject(ChangeDetectorRef);
  private static nextId = 0;

  @Input() events: readonly BapsCalendarEvent[] = [];
  @Input() view: BapsCalendarView = 'month';
  /** The focused day; the view shows the month, week or day around it. */
  @Input() date: Date = new Date();
  /** "Now": highlights today and places the current-time line. Pass a fixed value in tests and stories. */
  @Input() today: Date = new Date();
  /** 0 Sunday, 1 Monday. */
  @Input() weekStartsOn: 0 | 1 = 0;
  /** Pills a month cell shows before "+N more". */
  @Input() maxEvents = 3;
  /** First and last hour of the week / day grid. */
  @Input() hourStart = 6;
  @Input() hourEnd = 22;
  @Input() showAddEvent = true;
  @Input() addEventLabel = 'Add event';
  /** Visual skin. Defaults to the app's provided brand, else mybky. */
  @Input() brand: BapsBrand = injectBapsBrand();

  @Output() viewChange = new EventEmitter<BapsCalendarView>();
  @Output() dateChange = new EventEmitter<Date>();
  @Output() eventClick = new EventEmitter<BapsCalendarEvent>();
  /** The focused day, for a new event's default date. */
  @Output() addEvent = new EventEmitter<Date>();

  readonly titleId = `baps-calendar-title-${BapsCalendar.nextId++}`;
  readonly views: { value: BapsCalendarView; label: string }[] = [
    { value: 'month', label: 'Month' },
    { value: 'week', label: 'Week' },
    { value: 'day', label: 'Day' },
  ];

  weeks: BapsCalendarDay[][] = [];
  days: BapsCalendarDay[] = [];
  agendaDays: BapsCalendarDay[] = [];
  weekdayNames: string[] = [];
  hours: string[] = [];
  focusKey = '';
  title = '';
  range = '';
  tileMonth = '';
  hasAllDay = false;
  nowTop: number | null = null;

  ngOnChanges(): void {
    this.rebuild();
  }

  setView(view: BapsCalendarView): void {
    if (view === this.view) return;
    this.view = view;
    this.viewChange.emit(view);
    this.rebuild();
  }

  step(direction: 1 | -1): void {
    const next = this.view === 'month' ? bapsAddMonths(this.date, direction) : bapsAddDays(this.date, direction * (this.view === 'week' ? 7 : 1));
    this.moveTo(next);
  }

  goToday(): void {
    this.moveTo(bapsStartOfDay(this.today));
  }

  focusDay(date: Date): void {
    if (!bapsSameDay(date, this.date)) this.moveTo(date);
  }

  /** "+N more": the day view for that day. */
  openDay(date: Date): void {
    this.moveTo(date);
    this.setView('day');
  }

  onGridKey(event: KeyboardEvent): void {
    if ((event.target as HTMLElement).getAttribute('role') !== 'gridcell') return;
    const d = this.date;
    const moves: Record<string, () => Date> = {
      ArrowLeft: () => bapsAddDays(d, -1),
      ArrowRight: () => bapsAddDays(d, 1),
      ArrowUp: () => bapsAddDays(d, -7),
      ArrowDown: () => bapsAddDays(d, 7),
      Home: () => bapsStartOfWeek(d, this.weekStartsOn),
      End: () => bapsAddDays(bapsStartOfWeek(d, this.weekStartsOn), 6),
      PageUp: () => bapsAddMonths(d, event.shiftKey ? -12 : -1),
      PageDown: () => bapsAddMonths(d, event.shiftKey ? 12 : 1),
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    this.moveTo(move());
    this.cdr.detectChanges();
    this.host.nativeElement.querySelector<HTMLElement>(`[data-date="${this.focusKey}"]`)?.focus();
  }

  visibleCount(day: BapsCalendarDay): number {
    // "+N more" replaces the last pill rather than adding a row under it.
    return day.items.length > this.maxEvents ? Math.max(0, this.maxEvents - 1) : day.items.length;
  }

  cellLabel(day: BapsCalendarDay): string {
    const n = day.items.length;
    return `${day.label}${day.today ? ', today' : ''}, ${n === 0 ? 'no events' : n === 1 ? '1 event' : `${n} events`}`;
  }

  allDay(day: BapsCalendarDay): BapsCalendarItem[] {
    return day.items.filter((i) => !i.time);
  }

  timed(day: BapsCalendarDay): BapsCalendarTimedItem[] {
    return bapsLayoutTimed(day.items, this.hourStart, this.hourEnd);
  }

  private moveTo(date: Date): void {
    this.date = bapsStartOfDay(date);
    this.dateChange.emit(this.date);
    this.rebuild();
  }

  private rebuild(): void {
    const toDay = (date: Date, inMonth = true): BapsCalendarDay => ({
      date,
      key: dayKey(date),
      label: bapsFormatDate(date),
      inMonth,
      today: bapsSameDay(date, this.today),
      items: bapsEventsOn(date, this.events),
    });
    const d = this.date;
    this.focusKey = dayKey(d);
    this.weekdayNames = Array.from({ length: 7 }, (_, i) => WEEKDAYS[(i + this.weekStartsOn) % 7]);
    this.tileMonth = MONTHS[this.today.getMonth()].slice(0, 3);
    this.weeks = this.view === 'month' ? bapsMonthGrid(d, this.weekStartsOn).map((w) => w.map((day) => toDay(day, day.getMonth() === d.getMonth()))) : [];
    this.days = this.view === 'week' ? bapsWeekDays(d, this.weekStartsOn).map((day) => toDay(day)) : this.view === 'day' ? [toDay(bapsStartOfDay(d))] : [];
    this.agendaDays = this.view === 'month' ? this.weeks.flat().filter((day) => day.key === this.focusKey) : this.days;
    this.hasAllDay = this.days.some((day) => day.items.some((i) => !i.time));
    this.hours = [];
    for (let h = this.hourStart; h < this.hourEnd; h++) this.hours.push(`${h % 12 || 12} ${h < 12 ? 'AM' : 'PM'}`);
    const nowMinutes = this.today.getHours() * 60 + this.today.getMinutes() - this.hourStart * 60;
    const span = (this.hourEnd - this.hourStart) * 60;
    this.nowTop = nowMinutes >= 0 && nowMinutes <= span ? (nowMinutes / span) * 100 : null;

    if (this.view === 'month') {
      const first = new Date(d.getFullYear(), d.getMonth(), 1);
      const last = new Date(d.getFullYear(), d.getMonth() + 1, 0);
      this.title = `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
      this.range = `${shortDate(first)} ${first.getFullYear()} – ${shortDate(last)} ${last.getFullYear()}`;
    } else if (this.view === 'week') {
      const first = this.days[0].date;
      const last = this.days[6].date;
      this.title = first.getMonth() === last.getMonth() ? `${MONTHS[first.getMonth()]} ${first.getFullYear()}` : `${MONTHS[first.getMonth()].slice(0, 3)} – ${MONTHS[last.getMonth()].slice(0, 3)} ${last.getFullYear()}`;
      this.range = `${shortDate(first)} ${first.getFullYear()} – ${shortDate(last)} ${last.getFullYear()}`;
    } else {
      this.title = bapsFormatDate(d);
      const n = this.days[0].items.length;
      this.range = n === 0 ? 'No events' : n === 1 ? '1 event' : `${n} events`;
    }
  }
}
