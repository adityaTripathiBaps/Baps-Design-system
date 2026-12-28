import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BapsFilterBar } from './filter-bar.component';
import { BapsFilterRows, bapsNewFilterRow, type BapsFilterField, type BapsFilterRow } from './filter-rows.component';

const FIELDS: BapsFilterField[] = [
  {
    label: 'Mandir',
    value: 'mandir',
    options: [
      { label: 'Neasden', value: 'neasden' },
      { label: 'Robbinsville', value: 'robbinsville' },
    ],
  },
  { label: 'Volunteer name', value: 'name' },
  { label: 'Joined', value: 'joined', type: 'date', operators: [{ label: 'after', value: 'after' }] },
];

@Component({
  imports: [BapsFilterBar, BapsFilterRows],
  template: `
    <baps-filter-bar id="bar" [appliedCount]="count" [(filtersOpen)]="open" (clearAll)="count = 0; rows = []">
      <input bapsFilterBarStart aria-label="Search volunteers" />
      <baps-filter-rows bapsFilterBarPanel [fields]="fields" [(rows)]="rows" />
    </baps-filter-bar>
    <baps-filter-bar id="plain" [filtersButton]="false" brand="sampark" />
    <button id="outside" type="button">Outside</button>
  `,
})
class HostComponent {
  fields = FIELDS;
  rows: BapsFilterRow[] = [{ field: 'mandir', operator: 'is', value: 'neasden' }];
  count = 1;
  open = false;
}

describe('BapsFilterBar + BapsFilterRows', () => {
  let fixture: ComponentFixture<HostComponent>;
  const q = (sel: string) => fixture.nativeElement.querySelector(sel) as HTMLElement | null;
  const qa = (sel: string) => Array.from(fixture.nativeElement.querySelectorAll(sel)) as HTMLElement[];
  const trigger = () => q('#bar .baps-filter-bar__trigger') as HTMLButtonElement;

  beforeEach(() => {
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
  });

  it('bar: labelled group, start slot, trigger as a disclosure with the applied count', () => {
    expect(q('#bar .baps-filter-bar__bar')?.getAttribute('aria-label')).toBe('Filters');
    expect(q('#bar .baps-filter-bar__start input')?.getAttribute('aria-label')).toBe('Search volunteers');
    const t = trigger();
    expect(t.getAttribute('aria-expanded')).toBe('false');
    expect(t.getAttribute('aria-controls')).toBe(q('#bar .baps-filter-bar__panel')?.id);
    expect(q('#bar .baps-filter-bar__count')?.textContent).toBe('1');
    expect(q('#bar .baps-filter-bar__sr')?.textContent).toBe(', 1 applied');
    expect((q('#bar .baps-filter-bar__panel') as HTMLElement).hidden).toBe(true);
  });

  it('opens and closes: click, Escape returns focus, outside click', () => {
    trigger().click();
    fixture.detectChanges();
    expect(fixture.componentInstance.open).toBe(true);
    expect(trigger().getAttribute('aria-expanded')).toBe('true');
    expect((q('#bar .baps-filter-bar__panel') as HTMLElement).hidden).toBe(false);
    q('#bar baps-filter-rows select')?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    expect(fixture.componentInstance.open).toBe(false);
    expect(document.activeElement).toBe(trigger());
    trigger().click();
    fixture.detectChanges();
    q('#outside')?.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.open).toBe(false);
  });

  it('Clear all shows only while filters apply and resets the host state', () => {
    const clear = q('#bar .baps-filter-bar__clear') as HTMLButtonElement;
    expect(clear.textContent).toBe('Clear all');
    clear.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.count).toBe(0);
    expect(q('#bar .baps-filter-bar__clear')).toBeNull();
    expect(q('#bar .baps-filter-bar__count')).toBeNull();
  });

  it('a bar without the Filters button renders no trigger; brand class lands', () => {
    expect(q('#plain .baps-filter-bar__trigger')).toBeNull();
    expect(q('#plain')?.classList.contains('baps-sampark')).toBe(true);
  });

  it('rows: Where/and, named controls, option select or typed input per field', () => {
    expect(bapsNewFilterRow(FIELDS)).toEqual({ field: 'mandir', operator: 'is', value: '' });
    const add = q('#bar .baps-filter-rows__add') as HTMLButtonElement;
    add.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.rows.length).toBe(2);
    expect(qa('#bar .baps-filter-rows__join').map((j) => j.textContent)).toEqual(['Where', 'and']);
    expect(q('#bar [aria-label="Value, filter 1"]')?.tagName).toBe('SELECT');
    const field2 = q('#bar [aria-label="Field, filter 2"]') as HTMLSelectElement;
    field2.value = 'joined';
    field2.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    expect(fixture.componentInstance.rows[1]).toEqual({ field: 'joined', operator: 'after', value: '' });
    const value2 = q('#bar [aria-label="Value, filter 2"]') as HTMLInputElement;
    expect(value2.type).toBe('date');
    value2.value = '2026-01-01';
    value2.dispatchEvent(new Event('change'));
    expect(fixture.componentInstance.rows[1].value).toBe('2026-01-01');
  });

  it('rows: remove drops the row', () => {
    (q('#bar [aria-label="Remove filter 1"]') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(fixture.componentInstance.rows).toEqual([]);
    expect(qa('#bar .baps-filter-rows__row').length).toBe(0);
  });
});
