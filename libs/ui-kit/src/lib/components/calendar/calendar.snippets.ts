/**
 * Framework snippets for the Calendar docs page.
 *
 *   view="week"         -> baps-calendar--week   (month | week | day)
 *   events[].color      -> baps-calendar--<color> on each pill
 *   brand="sampark"     -> baps-sampark (or a page-wide .baps-ds-sampark)
 *
 * No Custom tab: the calendar is behaviour (date maths, keyboard grid), not
 * markup a reader could paste. The React port renders the same classes.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const EVENTS_TS = `const at = (day: number, h: number, m = 0) => new Date(2026, 10, day, h, m);

const events: BapsCalendarEvent[] = [
  { id: 'aarti', title: 'Mangla aarti', start: at(3, 6, 30), end: at(3, 7, 0) },
  { id: 'kitchen', title: 'Kitchen seva', start: at(3, 9, 0), end: at(3, 11, 0), color: 'sage' },
  { id: 'meeting', title: 'Volunteer meeting', start: at(3, 9, 30), end: at(3, 10, 30), color: 'slate' },
  { id: 'yuva', title: 'Yuva sabha', start: at(3, 18, 30), end: at(3, 20, 0), color: 'indigo' },
  { id: 'annakut', title: 'Annakut darshan', start: at(9, 0), end: at(11, 0), allDay: true, color: 'clay' },
];`;

const angular = (attrs: string): string => `import { Component } from '@angular/core';
import { BapsCalendar, type BapsCalendarEvent, type BapsCalendarView } from '@org/ui-kit';

${EVENTS_TS}

@Component({
  selector: 'app-mandir-calendar',
  imports: [BapsCalendar],
  template: \`
    <baps-calendar
      [events]="events"
      [(view)]="view"
      [(date)]="date"${attrs}
      (eventClick)="open($event)"
      (addEvent)="create($event)"
    />
  \`,
})
export class MandirCalendar {
  events = events;
  view: BapsCalendarView = 'month';
  date = new Date();

  open(event: BapsCalendarEvent): void {
    console.log('Open', event.title);
  }

  create(day: Date): void {
    console.log('New event on', day.toDateString());
  }
}`;

const SETUP = `${setupFor('calendar', false, '@org/ui-kit-react/styles')}

import { BapsCalendar, type BapsCalendarEvent } from '@org/ui-kit-react';`;

const react = (name: string, props: string): Pick<SnippetSet, 'react' | 'next'> => {
  const body = `${EVENTS_TS}

export function ${name}() {
  return (
    <BapsCalendar
      events={events}${props}
      onEventClick={(event) => console.log('Open', event.title)}
      onAddEvent={(day) => console.log('New event on', day.toDateString())}
    />
  );
}`;
  return {
    react: `${SETUP}

${body}`,
    next: `'use client'; // the calendar keeps its view and date in state

${SETUP}

${body.replace(`export function ${name}`, `export default function ${name}`)}`,
  };
};

const set = (name: string, attrs: string, props: string): SnippetSet => ({ primeng: angular(attrs), ...react(name, props) });

export const calendarSnippets: Record<string, SnippetSet> = {
  Playground: set('MandirCalendar', '', ''),
  Example: set('MandirCalendar', '', ''),
  WeekView: set('WeekCalendar', `
      view="week"`, `
      view="week"`),
  DayView: set('DayCalendar', `
      view="day"`, `
      view="day"`),
  MultiDayEvents: set('FestivalCalendar', '', ''),
  EventColors: set('ColourCalendar', `
      view="day"
      [hourStart]="6"
      [hourEnd]="16"`, `
      view="day"
      hourStart={6}
      hourEnd={16}`),
  MoreEvents: set('BusyCalendar', `
      [maxEvents]="3"`, `
      maxEvents={3}`),
  Mobile: set('PhoneCalendar', `
      [showAddEvent]="false"`, `
      showAddEvent={false}`),
  MondayStart: set('MondayCalendar', `
      [weekStartsOn]="1"`, `
      weekStartsOn={1}`),
};
