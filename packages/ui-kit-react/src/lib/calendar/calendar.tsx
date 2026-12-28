import { createElement, useEffect, useId, useRef, useState, type HTMLAttributes, type KeyboardEvent, type ReactElement, type ReactNode } from 'react';

import { BapsButton } from '../button/button.js';
import { BapsButtonGroup } from '../button-group/button-group.js';
import {
  MONTHS,
  WEEKDAYS,
  bapsAddDays,
  bapsAddMonths,
  bapsEventsOn,
  bapsFormatDate,
  bapsLayoutTimed,
  bapsMonthGrid,
  bapsSameDay,
  bapsStartOfDay,
  bapsStartOfWeek,
  bapsWeekDays,
  dayKey,
  shortDate,
  type BapsCalendarDay,
  type BapsCalendarEvent,
  type BapsCalendarItem,
  type BapsCalendarView,
} from './calendar-math.js';

export type BapsCalendarBrand = 'mybky' | 'sampark';

export type BapsCalendarProps = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
  events?: readonly BapsCalendarEvent[];
  /** Controlled view; leave unset to let the calendar keep its own. */
  view?: BapsCalendarView;
  /** Controlled focused day; leave unset to let the calendar keep its own. */
  date?: Date;
  /** "Now": highlights today and places the current-time line. */
  today?: Date;
  weekStartsOn?: 0 | 1;
  /** Rows a month cell shows before "+N more". */
  maxEvents?: number;
  hourStart?: number;
  hourEnd?: number;
  showAddEvent?: boolean;
  addEventLabel?: string;
  brand?: BapsCalendarBrand;
  onViewChange?: (view: BapsCalendarView) => void;
  onDateChange?: (date: Date) => void;
  onEventClick?: (event: BapsCalendarEvent) => void;
  onAddEvent?: (date: Date) => void;
};

const VIEWS: { value: BapsCalendarView; label: string }[] = [
  { value: 'month', label: 'Month' },
  { value: 'week', label: 'Week' },
  { value: 'day', label: 'Day' },
];

const count = (n: number) => (n === 0 ? 'no events' : n === 1 ? '1 event' : `${n} events`);
/** BapsButton discriminates its props on a literal brand. */
const buttonBrand = (brand: BapsCalendarBrand) =>
  brand === 'sampark' ? ({ brand: 'sampark' } as const) : ({ brand: 'mybky' } as const);
const colorClass = (e: BapsCalendarEvent) => `baps-calendar--${e.color || 'brand'}`;

/** Title and range line for the header, exported for tests. */
export function getCalendarHeading(view: BapsCalendarView, date: Date, days: BapsCalendarDay[]): { title: string; range: string } {
  if (view === 'month') {
    const first = new Date(date.getFullYear(), date.getMonth(), 1);
    const last = new Date(date.getFullYear(), date.getMonth() + 1, 0);
    return { title: `${MONTHS[date.getMonth()]} ${date.getFullYear()}`, range: `${shortDate(first)} ${first.getFullYear()} – ${shortDate(last)} ${last.getFullYear()}` };
  }
  if (view === 'week') {
    const first = days[0]?.date ?? date;
    const last = days[6]?.date ?? date;
    const title =
      first.getMonth() === last.getMonth()
        ? `${MONTHS[first.getMonth()]} ${first.getFullYear()}`
        : `${(MONTHS[first.getMonth()] ?? '').slice(0, 3)} – ${(MONTHS[last.getMonth()] ?? '').slice(0, 3)} ${last.getFullYear()}`;
    return { title, range: `${shortDate(first)} ${first.getFullYear()} – ${shortDate(last)} ${last.getFullYear()}` };
  }
  const n = days[0]?.items.length ?? 0;
  return { title: bapsFormatDate(date), range: n === 0 ? 'No events' : n === 1 ? '1 event' : `${n} events` };
}

/** Application calendar; same markup and CSS as the Angular baps-calendar. */
export function BapsCalendar({
  events = [],
  view: viewProp,
  date: dateProp,
  today = new Date(),
  weekStartsOn = 0,
  maxEvents = 3,
  hourStart = 6,
  hourEnd = 22,
  showAddEvent = true,
  addEventLabel = 'Add event',
  brand = 'mybky',
  onViewChange,
  onDateChange,
  onEventClick,
  onAddEvent,
  className,
  ...nativeProps
}: BapsCalendarProps): ReactElement {
  const [ownView, setOwnView] = useState<BapsCalendarView>(viewProp ?? 'month');
  const [ownDate, setOwnDate] = useState<Date>(() => bapsStartOfDay(dateProp ?? today));
  const view = viewProp ?? ownView;
  const date = dateProp ?? ownDate;
  const titleId = useId();
  const hostRef = useRef<HTMLElement>(null);
  const refocus = useRef(false);
  const focusKey = dayKey(date);

  useEffect(() => {
    if (!refocus.current) return;
    refocus.current = false;
    hostRef.current?.querySelector<HTMLElement>(`[data-date="${focusKey}"]`)?.focus();
  }, [focusKey]);

  const setView = (next: BapsCalendarView) => {
    if (next === view) return;
    setOwnView(next);
    onViewChange?.(next);
  };
  const moveTo = (next: Date) => {
    const day = bapsStartOfDay(next);
    setOwnDate(day);
    onDateChange?.(day);
  };
  const step = (direction: 1 | -1) =>
    moveTo(view === 'month' ? bapsAddMonths(date, direction) : bapsAddDays(date, direction * (view === 'week' ? 7 : 1)));

  const toDay = (d: Date, inMonth = true): BapsCalendarDay => ({
    date: d,
    key: dayKey(d),
    label: bapsFormatDate(d),
    inMonth,
    today: bapsSameDay(d, today),
    items: bapsEventsOn(d, events),
  });
  const weeks = view === 'month' ? bapsMonthGrid(date, weekStartsOn).map((w) => w.map((d) => toDay(d, d.getMonth() === date.getMonth()))) : [];
  const days = view === 'week' ? bapsWeekDays(date, weekStartsOn).map((d) => toDay(d)) : view === 'day' ? [toDay(bapsStartOfDay(date))] : [];
  const agendaDays = view === 'month' ? weeks.flat().filter((d) => d.key === focusKey) : days;
  const weekdayNames = Array.from({ length: 7 }, (_, i) => WEEKDAYS[(i + weekStartsOn) % 7] ?? '');
  const hours: string[] = [];
  for (let h = hourStart; h < hourEnd; h++) hours.push(`${h % 12 || 12} ${h < 12 ? 'AM' : 'PM'}`);
  const span = (hourEnd - hourStart) * 60;
  const nowMinutes = today.getHours() * 60 + today.getMinutes() - hourStart * 60;
  const nowTop = nowMinutes >= 0 && nowMinutes <= span ? (nowMinutes / span) * 100 : null;
  const { title, range } = getCalendarHeading(view, date, days);
  const visible = (day: BapsCalendarDay) => (day.items.length > maxEvents ? Math.max(0, maxEvents - 1) : day.items.length);

  const onGridKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).getAttribute('role') !== 'gridcell') return;
    const moves: Record<string, () => Date> = {
      ArrowLeft: () => bapsAddDays(date, -1),
      ArrowRight: () => bapsAddDays(date, 1),
      ArrowUp: () => bapsAddDays(date, -7),
      ArrowDown: () => bapsAddDays(date, 7),
      Home: () => bapsStartOfWeek(date, weekStartsOn),
      End: () => bapsAddDays(bapsStartOfWeek(date, weekStartsOn), 6),
      PageUp: () => bapsAddMonths(date, event.shiftKey ? -12 : -1),
      PageDown: () => bapsAddMonths(date, event.shiftKey ? 12 : 1),
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    refocus.current = true;
    moveTo(move());
  };

  const pill = (item: BapsCalendarItem, showTitle: boolean, tabIndex?: number): ReactNode => (
    <button
      key={item.event.id}
      type="button"
      className={`baps-calendar__event baps-calendar__event--${item.part} ${colorClass(item.event)}`}
      tabIndex={tabIndex}
      aria-label={item.label}
      onClick={() => onEventClick?.(item.event)}
    >
      <span className="baps-calendar__event-dot" aria-hidden="true" />
      <span className="baps-calendar__event-title">{showTitle ? item.event.title : ''}</span>
      {item.time && <span className="baps-calendar__event-time">{item.time}</span>}
    </button>
  );

  const header = (
    <div className="baps-calendar__header">
      <div className="baps-calendar__heading">
        <span className="baps-calendar__tile" aria-hidden="true">
          <span className="baps-calendar__tile-month">{MONTHS[today.getMonth()]?.slice(0, 3)}</span>
          <span className="baps-calendar__tile-day">{today.getDate()}</span>
        </span>
        <div className="baps-calendar__titles">
          <h2 className="baps-calendar__title" id={titleId}>
            {title}
          </h2>
          <p className="baps-calendar__range">{range}</p>
        </div>
      </div>
      <div className="baps-calendar__actions">
        <BapsButtonGroup aria-label="Change period">
          <BapsButton icon="angle-left" severity="secondary" outlined {...buttonBrand(brand)} aria-label={`Previous ${view}`} onClick={() => step(-1)} />
          <BapsButton label="Today" severity="secondary" outlined {...buttonBrand(brand)} onClick={() => moveTo(today)} />
          <BapsButton icon="angle-right" severity="secondary" outlined {...buttonBrand(brand)} aria-label={`Next ${view}`} onClick={() => step(1)} />
        </BapsButtonGroup>
        <BapsButtonGroup aria-label="Calendar view">
          {VIEWS.map((v) => (
            <BapsButton key={v.value} label={v.label} severity="secondary" outlined {...buttonBrand(brand)} aria-pressed={view === v.value} onClick={() => setView(v.value)} />
          ))}
        </BapsButtonGroup>
        {showAddEvent && <BapsButton label={addEventLabel} icon="plus" {...buttonBrand(brand)} onClick={() => onAddEvent?.(date)} />}
      </div>
    </div>
  );

  const month = (
    <div className="baps-calendar__month" role="grid" aria-labelledby={titleId} onKeyDown={onGridKey}>
      <div className="baps-calendar__weekdays" role="row">
        {weekdayNames.map((d) => (
          <span key={d} className="baps-calendar__weekday" role="columnheader">
            <abbr title={d}>{d.slice(0, 3)}</abbr>
          </span>
        ))}
      </div>
      {weeks.map((week) => (
        <div key={week[0]?.key} className="baps-calendar__week" role="row">
          {week.map((day) => {
            const focused = day.key === focusKey;
            const shown = visible(day);
            return (
              <div
                key={day.key}
                role="gridcell"
                className={['baps-calendar__cell', !day.inMonth && 'baps-calendar__cell--outside', day.today && 'baps-calendar__cell--today'].filter(Boolean).join(' ')}
                data-date={day.key}
                tabIndex={focused ? 0 : -1}
                aria-selected={focused}
                aria-current={day.today ? 'date' : undefined}
                onClick={() => !bapsSameDay(day.date, date) && moveTo(day.date)}
              >
                <span className="baps-calendar__date" aria-hidden="true">
                  {day.date.getDate()}
                </span>
                <span className="baps-calendar__sr">{`${day.label}${day.today ? ', today' : ''}, ${count(day.items.length)}`}</span>
                <span className="baps-calendar__dots" aria-hidden="true">
                  {day.items.slice(0, 3).map((item) => (
                    <span key={item.event.id} className={`baps-calendar__dot ${colorClass(item.event)}`} />
                  ))}
                </span>
                <div className="baps-calendar__events">
                  {day.items
                    .slice(0, shown)
                    .map((item) => pill(item, item.part === 'single' || item.part === 'start' || day.date.getDay() === weekStartsOn, focused ? 0 : -1))}
                  {day.items.length > shown && (
                    <button
                      type="button"
                      className="baps-calendar__more"
                      tabIndex={focused ? 0 : -1}
                      aria-label={`${day.items.length - shown} more events on ${day.label}`}
                      onClick={() => {
                        moveTo(day.date);
                        setView('day');
                      }}
                    >
                      {day.items.length - shown} more
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );

  const timeline = (
    <div className={['baps-calendar__timeline', view === 'day' && 'baps-calendar__timeline--day'].filter(Boolean).join(' ')}>
      <div className="baps-calendar__columns">
        <span className="baps-calendar__gutter" />
        {days.map((day) => (
          <span key={day.key} className={['baps-calendar__column-head', day.today && 'baps-calendar__column-head--today'].filter(Boolean).join(' ')}>
            <span className="baps-calendar__column-weekday">{WEEKDAYS[day.date.getDay()]?.slice(0, 3)}</span>
            <span className="baps-calendar__column-date">{day.date.getDate()}</span>
          </span>
        ))}
      </div>
      {days.some((day) => day.items.some((i) => !i.time)) && (
        <div className="baps-calendar__all-day">
          <span className="baps-calendar__gutter">All day</span>
          {days.map((day, index) => (
            <div key={day.key} className="baps-calendar__all-day-cell" role="group" aria-label={`All day, ${day.label}`}>
              {day.items.filter((i) => !i.time).map((item) => pill(item, item.part === 'single' || item.part === 'start' || index === 0))}
            </div>
          ))}
        </div>
      )}
      <div className="baps-calendar__scroller">
        <div className="baps-calendar__grid" style={{ ['--baps-calendar-hours' as string]: hours.length }}>
          <div className="baps-calendar__hours" aria-hidden="true">
            {hours.map((h) => (
              <span key={h} className="baps-calendar__hour">
                {h}
              </span>
            ))}
          </div>
          {days.map((day) => (
            <div key={day.key} className="baps-calendar__day-column" role="group" aria-label={day.label}>
              {bapsLayoutTimed(day.items, hourStart, hourEnd).map((item) => (
                <button
                  key={item.event.id}
                  type="button"
                  className={`baps-calendar__block ${colorClass(item.event)}`}
                  style={{ top: `${item.top}%`, height: `${item.height}%`, left: `${item.left}%`, width: `${item.width}%` }}
                  aria-label={item.label}
                  onClick={() => onEventClick?.(item.event)}
                >
                  <span className="baps-calendar__block-title">{item.event.title}</span>
                  <span className="baps-calendar__block-time">{item.time}</span>
                </button>
              ))}
              {day.today && nowTop !== null && <span className="baps-calendar__now" style={{ top: `${nowTop}%` }} aria-hidden="true" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const agenda = (
    <div className="baps-calendar__agenda">
      {agendaDays.map((day) => (
        <section key={day.key} className="baps-calendar__agenda-day" aria-label={day.label}>
          <p className="baps-calendar__agenda-date" aria-hidden="true">
            {day.label}
          </p>
          {day.items.length ? (
            <ul className="baps-calendar__agenda-list">
              {day.items.map((item) => (
                <li key={item.event.id}>
                  <button type="button" className={`baps-calendar__agenda-item ${colorClass(item.event)}`} aria-label={item.label} onClick={() => onEventClick?.(item.event)}>
                    <span className="baps-calendar__event-dot" aria-hidden="true" />
                    <span className="baps-calendar__event-title">{item.event.title}</span>
                    <span className="baps-calendar__event-time">{item.time || (item.part === 'single' ? 'All day' : '')}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="baps-calendar__agenda-empty">No events</p>
          )}
        </section>
      ))}
    </div>
  );

  return createElement(
    'baps-calendar',
    {
      ...nativeProps,
      ref: hostRef,
      className: [`baps-calendar--${view}`, brand === 'sampark' && 'baps-sampark', className].filter(Boolean).join(' '),
    },
    header,
    view === 'month' ? month : timeline,
    view !== 'day' ? agenda : null,
  );
}

BapsCalendar.displayName = 'BapsCalendar';
