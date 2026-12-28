import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { action } from '@storybook/addon-actions';

import { BapsCalendar, type BapsCalendarEvent } from './calendar.component';

/**
 * Calendar — Untitled UI application calendar: month, week and day views,
 * event colours, multi-day events, "+N more" and the narrow list layout.
 * Colours follow the brand toolbar; no story pins a brand. Every story fixes
 * "today" at 3 November 2026, 10:00 AM so the views and the current-time
 * line render the same on every run.
 */
const TODAY = new Date(2026, 10, 3, 10, 0);
const at = (day: number, h: number, m = 0) => new Date(2026, 10, day, h, m);

const EVENTS: BapsCalendarEvent[] = [
  { id: 'aarti', title: 'Mangla aarti', start: at(3, 6, 30), end: at(3, 7, 0) },
  { id: 'kitchen', title: 'Kitchen seva', start: at(3, 9, 0), end: at(3, 11, 0), color: 'sage' },
  { id: 'meeting', title: 'Volunteer meeting', start: at(3, 9, 30), end: at(3, 10, 30), color: 'slate' },
  { id: 'yuva', title: 'Yuva sabha', start: at(3, 18, 30), end: at(3, 20, 0), color: 'indigo' },
  { id: 'bal', title: 'Bal sabha', start: at(1, 16, 0), end: at(1, 17, 30), color: 'indigo' },
  { id: 'donations', title: 'Donation desk', start: at(5, 11, 0), end: at(5, 13, 0), color: 'clay' },
  { id: 'diwali', title: 'Diwali celebration', start: at(8, 0), end: at(8, 0), allDay: true, color: 'brand' },
  { id: 'annakut', title: 'Annakut darshan', start: at(9, 0), end: at(11, 0), allDay: true, color: 'clay' },
  { id: 'parking', title: 'Parking seva briefing', start: at(7, 17, 0), end: at(7, 18, 0), color: 'gray' },
  { id: 'shibir', title: 'Karyakar shibir', start: at(20, 0), end: at(22, 0), allDay: true, color: 'sage' },
  { id: 'mahila', title: 'Mahila sabha', start: at(14, 15, 0), end: at(14, 16, 30), color: 'indigo' },
  { id: 'cleanup', title: 'Mandir cleanup', start: at(28, 8, 0), end: at(28, 11, 0), color: 'sage' },
];

const meta: Meta<BapsCalendar> = {
  title: 'Components/Organisms/Calendar',
  id: 'components-calendar',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsCalendar,
  decorators: [moduleMetadata({ imports: [BapsCalendar] })],
  argTypes: {
    view: { control: 'inline-radio', options: ['month', 'week', 'day'] },
    weekStartsOn: { control: 'inline-radio', options: [0, 1] },
    maxEvents: { control: { type: 'number', min: 1, max: 6 } },
    showAddEvent: { control: 'boolean' },
  },
  args: {
    view: 'month',
    weekStartsOn: 0,
    maxEvents: 3,
    showAddEvent: true,
  },
};

export default meta;

type Story = StoryObj<BapsCalendar>;

const fixed = { events: EVENTS, date: TODAY, today: TODAY };
const reporters = { onEventClick: action('eventClick'), onAddEvent: action('addEvent') };

export const Playground: Story = {
  render: (args) => ({
    props: { ...args, ...fixed, ...reporters },
    template: `<baps-calendar [events]="events" [date]="date" [today]="today" [view]="view" [weekStartsOn]="weekStartsOn" [maxEvents]="maxEvents" [showAddEvent]="showAddEvent" (eventClick)="onEventClick($event)" (addEvent)="onAddEvent($event)" />`,
  }),
};

/** The mandir's month: sabhas, seva shifts and festival days. */
export const Example: Story = {
  render: () => ({
    props: { ...fixed, ...reporters },
    template: `<baps-calendar [events]="events" [date]="date" [today]="today" (eventClick)="onEventClick($event)" (addEvent)="onAddEvent($event)" />`,
  }),
};

/** Week view: timed events on the hour grid, overlaps side by side, all-day row above, current-time line on today. */
export const WeekView: Story = {
  render: () => ({
    props: { ...fixed, ...reporters },
    template: `<baps-calendar view="week" [events]="events" [date]="date" [today]="today" (eventClick)="onEventClick($event)" />`,
  }),
};

/** Day view: one column, wider blocks. */
export const DayView: Story = {
  render: () => ({
    props: { ...fixed, ...reporters },
    template: `<baps-calendar view="day" [events]="events" [date]="date" [today]="today" (eventClick)="onEventClick($event)" />`,
  }),
};

/** Multi-day events run across the cells they cover; the title repeats at the start of each week row. */
export const MultiDayEvents: Story = {
  render: () => ({
    props: {
      today: TODAY,
      date: new Date(2026, 10, 9),
      events: [
        { id: 'annakut', title: 'Annakut darshan', start: at(9, 0), end: at(11, 0), allDay: true, color: 'clay' },
        { id: 'shibir', title: 'Karyakar shibir', start: at(13, 0), end: at(17, 0), allDay: true, color: 'sage' },
        { id: 'parayan', title: 'Vachanamrut parayan', start: at(24, 0), end: at(26, 0), allDay: true, color: 'indigo' },
      ],
    },
    template: `<baps-calendar [events]="events" [date]="date" [today]="today" />`,
  }),
};

/** Six colours: brand and gray follow the brand ramps, slate, clay, indigo and sage are the BAPS accents. */
export const EventColors: Story = {
  render: () => ({
    props: {
      today: TODAY,
      date: TODAY,
      events: [
        { id: 'c1', title: 'Brand: Diwali', start: at(3, 0), end: at(3, 0), allDay: true, color: 'brand' },
        { id: 'c2', title: 'Gray: parking seva', start: at(3, 7, 0), end: at(3, 8, 0), color: 'gray' },
        { id: 'c3', title: 'Slate: admin review', start: at(3, 8, 0), end: at(3, 9, 0), color: 'slate' },
        { id: 'c4', title: 'Clay: donation desk', start: at(3, 10, 0), end: at(3, 11, 0), color: 'clay' },
        { id: 'c5', title: 'Indigo: satsang', start: at(3, 12, 0), end: at(3, 13, 0), color: 'indigo' },
        { id: 'c6', title: 'Sage: seva shift', start: at(3, 14, 0), end: at(3, 15, 0), color: 'sage' },
      ],
    },
    template: `<baps-calendar view="day" [events]="events" [date]="date" [today]="today" [hourStart]="6" [hourEnd]="16" />`,
  }),
};

/** A busy day: three pills become two and "+2 more", which opens the day view. */
export const MoreEvents: Story = {
  render: () => ({
    props: { ...fixed },
    template: `<baps-calendar [events]="events" [date]="date" [today]="today" [maxEvents]="3" />`,
  }),
};

/** Under 640px of its own width the month shows dots and lists the selected day; the week becomes a list. */
export const Mobile: Story = {
  render: () => ({
    props: { ...fixed },
    template: `
      <div style="max-width:24rem">
        <baps-calendar [events]="events" [date]="date" [today]="today" [showAddEvent]="false" />
      </div>
    `,
  }),
};

/** Monday-first weeks, for centres that plan that way. */
export const MondayStart: Story = {
  render: () => ({
    props: { ...fixed },
    template: `<baps-calendar [events]="events" [date]="date" [today]="today" [weekStartsOn]="1" />`,
  }),
};
