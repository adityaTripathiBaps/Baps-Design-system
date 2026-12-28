import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import {
  BapsCalendarCard,
  BapsCalendarCardValue,
  bapsDatePresets,
  fromIsoDate,
  toIsoDate,
} from './calendar-card.component';

@Component({
  imports: [BapsCalendarCard],
  template: `
    <baps-calendar-card
      [selectionMode]="mode"
      [showPresets]="presets"
      [showTime]="time"
      [today]="today"
      [value]="value"
      brand="sampark"
      (apply)="applied = $event"
      (dismiss)="cancelled = true"
    />
  `,
})
class Host {
  mode: 'single' | 'range' = 'single';
  presets = false;
  time = false;
  today = new Date(2026, 10, 11); // a Wednesday
  value: BapsCalendarCardValue = new Date(2026, 10, 8);
  applied: BapsCalendarCardValue | undefined;
  cancelled = false;
}

async function render(overrides: Partial<Host> = {}) {
  const fixture = TestBed.createComponent(Host);
  Object.assign(fixture.componentInstance, overrides);
  fixture.detectChanges();
  await fixture.whenStable();
  const el = fixture.nativeElement as HTMLElement;
  const card = fixture.debugElement.query(By.directive(BapsCalendarCard)).componentInstance as BapsCalendarCard;
  const click = async (label: string) => {
    const button = [...el.querySelectorAll('button')].find((b) => b.textContent?.trim() === label);
    if (!button) throw new Error(`no button "${label}"`);
    button.click();
    fixture.detectChanges();
    await fixture.whenStable();
  };
  return { fixture, el, card, click };
}

describe('bapsDatePresets', () => {
  it('counts the nine Untitled presets from today, weeks from Sunday', () => {
    const presets = bapsDatePresets(new Date(2026, 10, 11));
    expect(presets.map((p) => p.label)).toEqual([
      'Today',
      'Yesterday',
      'This week',
      'Last week',
      'This month',
      'Last month',
      'This year',
      'Last year',
      'All time',
    ]);
    const iso = (i: number) => presets[i].range.map(toIsoDate);
    expect(iso(1)).toEqual(['2026-11-10', '2026-11-10']);
    expect(iso(2)).toEqual(['2026-11-08', '2026-11-14']);
    expect(iso(3)).toEqual(['2026-11-01', '2026-11-07']);
    expect(iso(5)).toEqual(['2026-10-01', '2026-10-31']);
    expect(iso(7)).toEqual(['2025-01-01', '2025-12-31']);
  });

  it('round-trips native date input values', () => {
    expect(toIsoDate(fromIsoDate('2026-01-05'))).toBe('2026-01-05');
    expect(fromIsoDate('')).toBeNull();
  });
});

describe('BapsCalendarCard', () => {
  it('stamps the brand class and renders the single layout', async () => {
    const { el } = await render();
    const host = el.querySelector('baps-calendar-card')!;
    expect(host.classList.contains('baps-sampark')).toBe(true);
    expect(host.querySelector('input[type="date"][aria-label="Date"]')).not.toBeNull();
    expect(host.querySelector('.baps-calendar-card__presets')).toBeNull();
    expect(host.querySelector('baps-datepicker')).not.toBeNull();
  });

  it('keeps the pick as a draft until Apply', async () => {
    const { fixture, click } = await render();
    await click('Today');
    expect(fixture.componentInstance.applied).toBeUndefined();
    await click('Apply');
    expect(toIsoDate(fixture.componentInstance.applied as Date)).toBe('2026-11-11');
  });

  it('Cancel emits cancel and no value', async () => {
    const { fixture, click } = await render();
    await click('Cancel');
    expect(fixture.componentInstance.cancelled).toBe(true);
    expect(fixture.componentInstance.applied).toBeUndefined();
  });

  it('carries the time field into the applied date', async () => {
    const { fixture, el, click } = await render({ time: true, value: new Date(2026, 10, 8, 18, 30) });
    const time = el.querySelector<HTMLInputElement>('input[type="time"]')!;
    expect(time.value).toBe('18:30');
    await click('Apply');
    const applied = fixture.componentInstance.applied as Date;
    expect([applied.getHours(), applied.getMinutes()]).toEqual([18, 30]);
  });

  it('range mode: presets fill the draft and mark the active one', async () => {
    const { fixture, el, click } = await render({ mode: 'range', presets: true, value: null });
    expect(el.querySelector('baps-calendar-card')!.classList.contains('baps-calendar-card--range')).toBe(true);
    expect(el.querySelectorAll('.baps-calendar-card__preset').length).toBe(9);
    await click('Last month');
    const active = el.querySelector('.baps-calendar-card__preset--active')!;
    expect(active.textContent?.trim()).toBe('Last month');
    expect(active.getAttribute('aria-pressed')).toBe('true');
    expect(el.querySelector<HTMLInputElement>('input[aria-label="Start date"]')!.value).toBe('2026-10-01');
    await click('Apply');
    expect((fixture.componentInstance.applied as Date[]).map(toIsoDate)).toEqual(['2026-10-01', '2026-10-31']);
  });

  it('range mode: typing an end date updates the draft', async () => {
    const { fixture, el, card, click } = await render({ mode: 'range', value: [new Date(2026, 10, 1), null] });
    const end = el.querySelector<HTMLInputElement>('input[aria-label="End date"]')!;
    end.value = '2026-11-20';
    end.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    expect(card.rangeDraft.map(toIsoDate)).toEqual(['2026-11-01', '2026-11-20']);
    await click('Apply');
    expect((fixture.componentInstance.applied as Date[]).map(toIsoDate)).toEqual(['2026-11-01', '2026-11-20']);
  });
});
