import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BapsGradientPicker, bapsGradientCss, type BapsGradientStop } from './gradient-picker.component';

@Component({
  imports: [BapsGradientPicker],
  template: `
    <baps-gradient-picker id="d" />
    <baps-gradient-picker
      id="m"
      brand="sampark"
      [multiStop]="true"
      [angle]="45"
      [stops]="stops"
      [swatches]="swatches"
      (stopsChange)="stops = $event"
      (cssChange)="css = $event"
    />
  `,
})
class HostComponent {
  stops: BapsGradientStop[] = [
    { color: '#ffffff', position: 0 },
    { color: '#000000', position: 100 },
  ];
  swatches = ['#ffffff', '#000000', '#ff0000'];
  css = '';
}

describe('BapsGradientPicker', () => {
  let fixture: ComponentFixture<HostComponent>;
  const q = (sel: string) => fixture.nativeElement.querySelector(sel) as HTMLElement;
  const qa = (sel: string) => Array.from(fixture.nativeElement.querySelectorAll(sel)) as HTMLElement[];
  const picker = () => fixture.debugElement.children[1].componentInstance as BapsGradientPicker;

  beforeEach(() => {
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
  });

  it('bapsGradientCss sorts stops and rounds', () => {
    expect(
      bapsGradientCss(
        [
          { color: 'red', position: 100 },
          { color: 'blue', position: 12.4 },
        ],
        44.6,
      ),
    ).toBe('linear-gradient(45deg, blue 12%, red 100%)');
  });

  it('bapsGradientCss draws radial, angular and diamond', () => {
    const stops = [
      { color: 'red', position: 0 },
      { color: 'blue', position: 100 },
    ];
    expect(bapsGradientCss(stops, 30, 'radial')).toBe('radial-gradient(circle, red 0%, blue 100%)');
    expect(bapsGradientCss(stops, 30, 'angular')).toBe('conic-gradient(from 30deg, red 0%, blue 100%)');
    const diamond = bapsGradientCss(stops, 30, 'diamond');
    expect(diamond.split('linear-gradient').length - 1).toBe(4);
    expect(diamond).toContain('linear-gradient(to top left, red 0%, blue 100%) top left / 50% 50% no-repeat');
  });

  it('setType emits the new CSS and hides the angle for radial and diamond', () => {
    picker().setType('radial');
    fixture.detectChanges();
    expect(fixture.componentInstance.css).toBe('radial-gradient(circle, #ffffff 0%, #000000 100%)');
    expect(q('#m .baps-gradient-picker__angle')).toBeNull();
    picker().setType('angular');
    fixture.detectChanges();
    expect(fixture.componentInstance.css).toBe('conic-gradient(from 45deg, #ffffff 0%, #000000 100%)');
    expect(q('#m .baps-gradient-picker__angle')).not.toBeNull();
  });

  it('defaults to two brand token stops at 90deg, no add/remove, minimal colour panel', () => {
    expect(q('#d .baps-gradient-picker__css').textContent).toBe(
      'linear-gradient(90deg, var(--color-mybky-blue-700) 0%, var(--color-mybky-blue-100) 100%)',
    );
    expect(qa('#d [role="slider"]').length).toBe(2);
    expect(qa('#d .baps-gradient-picker__action').map((b) => b.textContent?.trim())).toEqual(['Copy CSS']);
    expect(q('#d baps-color-picker-panel').classList.contains('baps-color-picker-panel--minimal')).toBe(true);
  });

  it('stops are sliders: arrows move 1, shift 10, Home/End jump, value text in percent', () => {
    const stop = qa('#m [role="slider"]')[0];
    expect(stop.getAttribute('aria-valuenow')).toBe('0');
    stop.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    fixture.detectChanges();
    expect(fixture.componentInstance.stops[0].position).toBe(1);
    stop.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', shiftKey: true }));
    fixture.detectChanges();
    expect(fixture.componentInstance.stops[0].position).toBe(11);
    stop.dispatchEvent(new KeyboardEvent('keydown', { key: 'End' }));
    fixture.detectChanges();
    expect(fixture.componentInstance.stops[0].position).toBe(100);
    expect(qa('#m [role="slider"]')[0].getAttribute('aria-valuetext')).toBe('100%');
    expect(fixture.componentInstance.css).toBe('linear-gradient(45deg, #ffffff 100%, #000000 100%)');
  });

  it('multi-stop adds midway with the selected colour and never removes below two', () => {
    const [add, remove] = qa('#m .baps-gradient-picker__action');
    expect((remove as HTMLButtonElement).disabled).toBe(true);
    add.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.stops).toEqual([
      { color: '#ffffff', position: 0 },
      { color: '#000000', position: 100 },
      { color: '#ffffff', position: 50 },
    ]);
    expect(picker().selected).toBe(2);
    qa('#m [role="slider"]')[2].dispatchEvent(new KeyboardEvent('keydown', { key: 'Delete' }));
    fixture.detectChanges();
    expect(fixture.componentInstance.stops.length).toBe(2);
    qa('#m [role="slider"]')[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'Delete' }));
    expect(fixture.componentInstance.stops.length).toBe(2);
  });

  it('a swatch colours the selected stop; angle field clamps', () => {
    qa('#m [role="slider"]')[1].click();
    fixture.detectChanges();
    picker().setColor('#ff0000');
    fixture.detectChanges();
    expect(fixture.componentInstance.stops[1].color).toBe('#ff0000');
    expect(q('#m baps-color-picker-panel').classList.contains('baps-color-picker-panel--swatch')).toBe(true);
    picker().setAngle(500);
    expect(picker().angle).toBe(360);
    expect(q('#m').classList.contains('baps-sampark')).toBe(true);
  });
});
