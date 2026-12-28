import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import {
  BapsCalendar,
  type BapsCalendarEvent,
  type BapsCalendarView,
  bapsAddMonths,
  bapsEventsOn,
  bapsFormatTime,
  bapsLayoutTimed,
  bapsMonthGrid,
  bapsStartOfWeek,
} from './calendar.component';

const EVENTS: BapsCalendarEvent[] = [
  { id: 'sabha', title: 'Yuva sabha', start: new Date(2026, 10, 3, 18, 30), end: new Date(2026, 10, 3, 20, 0), color: 'indigo' },
  { id: 'seva', title: 'Kitchen seva', start: new Date(2026, 10, 3, 9, 0), end: new Date(2026, 10, 3, 11, 0), color: 'sage' },
  { id: 'aarti', title: 'Aarti', start: new Date(2026, 10, 3, 7, 0), end: new Date(2026, 10, 3, 7, 30) },
  { id: 'meet', title: 'Volunteer meeting', start: new Date(2026, 10, 3, 9, 30), end: new Date(2026, 10, 3, 10, 30), color: 'slate' },
  { id: 'annakut', title: 'Annakut', start: new Date(2026, 10, 9), end: new Date(2026, 10, 11), allDay: true, color: 'clay' },
];

@Component({
  imports: [BapsCalendar],
  template: `<baps-calendar [events]="events" [view]="view" [date]="date" [today]="today" (dateChange)="moved = $event" (viewChange)="viewed = $event" (eventClick)="clicked = $event" />`,
})
class HostComponent {
  events = EVENTS;
  view: BapsCalendarView = 'month';
  date = new Date(2026, 10, 3);
  today = new Date(2026, 10, 3, 10, 0);
  moved?: Date;
  viewed?: BapsCalendarView;
  clicked?: BapsCalendarEvent;
}

describe('calendar date maths', () => {
  it('builds whole weeks for a month and starts weeks on Sunday or Monday', () => {
    const grid = bapsMonthGrid(new Date(2026, 10, 15));
    expect(grid.length).toBe(5);
    expect(grid[0][0]).toEqual(new Date(2026, 10, 1));
    expect(grid[4][6]).toEqual(new Date(2026, 11, 5));
    expect(bapsStartOfWeek(new Date(2026, 10, 4), 1)).toEqual(new Date(2026, 10, 2));
  });

  it('clamps the day when adding months, formats 12-hour time', () => {
    expect(bapsAddMonths(new Date(2027, 0, 31), 1)).toEqual(new Date(2027, 1, 28));
    expect(bapsFormatTime(new Date(2026, 0, 1, 18, 30))).toBe('6:30 PM');
    expect(bapsFormatTime(new Date(2026, 0, 1, 0, 5))).toBe('12:05 AM');
  });

  it('marks multi-day parts and names them', () => {
    const middle = bapsEventsOn(new Date(2026, 10, 10), EVENTS);
    expect(middle.map((i) => i.part)).toEqual(['middle']);
    expect(middle[0].label).toBe('Annakut, 9 Nov to 11 Nov, day 2 of 3');
    const day = bapsEventsOn(new Date(2026, 10, 3), EVENTS);
    expect(day.map((i) => i.event.id)).toEqual(['aarti', 'seva', 'meet', 'sabha']);
    expect(day[0].label).toBe('Aarti, 7:00 AM to 7:30 AM');
  });

  it('lays overlapping timed events side by side', () => {
    const placed = bapsLayoutTimed(bapsEventsOn(new Date(2026, 10, 3), EVENTS), 6, 22);
    const seva = placed.find((p) => p.event.id === 'seva');
    const meet = placed.find((p) => p.event.id === 'meet');
    expect(seva?.width).toBe(50);
    expect(meet?.left).toBe(50);
    expect(seva?.top).toBeCloseTo((180 / 960) * 100, 5);
  });
});

describe('BapsCalendar', () => {
  let fixture: ComponentFixture<HostComponent>;
  const q = (sel: string) => fixture.nativeElement.querySelector(sel) as HTMLElement;
  const qa = (sel: string) => Array.from(fixture.nativeElement.querySelectorAll(sel)) as HTMLElement[];

  beforeEach(() => {
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
  });

  it('month view: a labelled grid, today marked, one tab stop', () => {
    const grid = q('[role="grid"]');
    expect(q('.baps-calendar__title').textContent?.trim()).toBe('November 2026');
    expect(grid.getAttribute('aria-labelledby')).toBe(q('.baps-calendar__title').id);
    expect(qa('[role="columnheader"]').length).toBe(7);
    expect(qa('[role="gridcell"]').length).toBe(35);
    const today = q('[aria-current="date"]');
    expect(today.getAttribute('data-date')).toBe('2026-11-03');
    expect(qa('[role="gridcell"][tabindex="0"]')).toEqual([today]);
    expect(today.querySelector('.baps-calendar__sr')?.textContent).toBe('Tuesday 3 November 2026, today, 4 events');
  });

  it('shows maxEvents - 1 pills and "+N more", which opens the day view', () => {
    const cell = q('[data-date="2026-11-03"]');
    expect(cell.querySelectorAll('.baps-calendar__event').length).toBe(2);
    const more = cell.querySelector<HTMLButtonElement>('.baps-calendar__more');
    expect(more?.textContent?.trim()).toBe('2 more');
    more?.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.viewed).toBe('day');
    expect(q('.baps-calendar__title').textContent?.trim()).toBe('Tuesday 3 November 2026');
  });

  it('arrow keys move focus and emit the date; Page Down changes month', () => {
    const cell = q('[data-date="2026-11-03"]');
    cell.focus();
    cell.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    expect(fixture.componentInstance.moved).toEqual(new Date(2026, 10, 10));
    expect(document.activeElement?.getAttribute('data-date')).toBe('2026-11-10');
    (document.activeElement as HTMLElement).dispatchEvent(new KeyboardEvent('keydown', { key: 'PageDown', bubbles: true }));
    fixture.detectChanges();
    expect(q('.baps-calendar__title').textContent?.trim()).toBe('December 2026');
  });

  it('multi-day events render a part per day with continuing classes', () => {
    expect(q('[data-date="2026-11-09"] .baps-calendar__event--start')).not.toBeNull();
    expect(q('[data-date="2026-11-10"] .baps-calendar__event--middle')).not.toBeNull();
    expect(q('[data-date="2026-11-11"] .baps-calendar__event--end')).not.toBeNull();
  });

  it('week view: timed blocks, all-day row, current-time line on today', () => {
    fixture = TestBed.createComponent(HostComponent);
    fixture.componentInstance.view = 'week';
    fixture.detectChanges();
    expect(qa('.baps-calendar__day-column').length).toBe(7);
    expect(qa('.baps-calendar__block').length).toBe(4);
    const now = q('.baps-calendar__now');
    expect(now.style.top).toBe(`${(240 / 960) * 100}%`);
    expect(now.getAttribute('aria-hidden')).toBe('true');
    expect(q('.baps-calendar__all-day')).toBeNull();
    const block = q('.baps-calendar__block');
    block.click();
    expect(fixture.componentInstance.clicked?.id).toBe('aarti');
    expect(block.getAttribute('aria-label')).toBe('Aarti, 7:00 AM to 7:30 AM');
  });

  it('view switch is a pressed button group; next steps a week', () => {
    const pressed = qa('baps-button-group button[aria-pressed="true"]');
    expect(pressed.map((b) => b.textContent?.trim())).toEqual(['Month']);
    const week = qa('baps-button-group button').find((b) => b.textContent?.trim() === 'Week');
    week?.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.viewed).toBe('week');
    q('baps-button-group button[aria-label="Next week"]').click();
    expect(fixture.componentInstance.moved).toEqual(new Date(2026, 10, 10));
  });
});
