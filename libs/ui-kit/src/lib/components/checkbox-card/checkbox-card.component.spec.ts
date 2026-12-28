import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';

import { BapsCheckboxCard } from './checkbox-card.component';

@Component({
  imports: [BapsCheckboxCard, FormsModule],
  template: `
    <baps-checkbox-card id="cb" label="Parking" hint="North lot" labelMeta="4 PM" [(ngModel)]="on" />
    <baps-checkbox-card id="r1" type="radio" control="checkbox" name="shift" value="am" label="Morning" [(ngModel)]="shift" />
    <baps-checkbox-card id="r2" type="radio" name="shift" value="pm" label="Evening" indicator="trailing"
      icon="clock" size="md" [(ngModel)]="shift" />
    <baps-checkbox-card id="off" label="Closed" [disabled]="true" />
  `,
})
class HostComponent {
  on = false;
  shift = 'pm';
}

describe('BapsCheckboxCard', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;
  const el = (sel: string) => fixture.nativeElement.querySelector(sel) as HTMLElement;
  const input = (id: string) => el(`#${id} input`) as HTMLInputElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  });

  it('maps inputs to host classes', () => {
    expect(el('#cb').className).toContain('baps-checkbox-card--checkbox');
    expect(el('#cb').className).toContain('baps-checkbox-card--leading');
    expect(el('#cb').className).toContain('baps-checkbox-card--sm');
    expect(el('#r2').className).toContain('baps-checkbox-card--radio');
    expect(el('#r2').className).toContain('baps-checkbox-card--trailing');
    expect(el('#r2').className).toContain('baps-checkbox-card--md');
    expect(el('#r2 baps-featured-icon')).toBeTruthy();
  });

  it('control="checkbox" marks the host with --box and keeps a real radio', () => {
    expect(el('#r1').className).toContain('baps-checkbox-card--box');
    expect(el('#r1').className).toContain('baps-checkbox-card--radio');
    expect(input('r1').type).toBe('radio');
    expect(el('#r2').className).not.toContain('baps-checkbox-card--box');
  });

  it('names the input by its title and describes it by the hint', () => {
    const cb = input('cb');
    const labelId = cb.getAttribute('aria-labelledby') as string;
    const hintId = cb.getAttribute('aria-describedby') as string;
    expect(fixture.nativeElement.querySelector(`[id="${labelId}"]`).textContent).toBe('Parking4 PM');
    expect(fixture.nativeElement.querySelector(`[id="${hintId}"]`).textContent).toBe('North lot');
    expect(input('r1').hasAttribute('aria-describedby')).toBe(false);
  });

  it('a checkbox card writes a boolean to ngModel when clicked', async () => {
    el('#cb label').click();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(host.on).toBe(true);
    expect(input('cb').checked).toBe(true);
  });

  it('radio cards share one model', async () => {
    expect(input('r2').checked).toBe(true);
    expect(input('r1').checked).toBe(false);
    el('#r1 label').click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(host.shift).toBe('am');
    expect(input('r1').checked).toBe(true);
    expect(input('r2').checked).toBe(false);
  });

  it('a model write re-checks a radio the browser had unchecked', async () => {
    el('#r1 label').click();
    fixture.detectChanges();
    await fixture.whenStable();
    host.shift = 'pm';
    fixture.detectChanges();
    await fixture.whenStable();
    expect(input('r2').checked).toBe(true);
  });

  it('a disabled card does not toggle', () => {
    el('#off label').click();
    expect(input('off').disabled).toBe(true);
    expect(input('off').checked).toBe(false);
  });
});
