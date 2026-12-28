import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import {
  BapsProgressCircle,
  clampProgress,
  progressCircleGeometry,
  type BapsProgressCircleShape,
  type BapsProgressCircleSize,
} from './progress-circle.component';
import { provideBapsBrand } from '../../theme/brand';

@Component({
  standalone: true,
  imports: [BapsProgressCircle],
  template: `
    <baps-progress-circle
      class="consumer"
      [value]="value()"
      [size]="size()"
      [shape]="shape()"
      [label]="label()"
      [ariaLabel]="ariaLabel()"
    />
  `,
})
class Host {
  readonly value = signal<number>(40);
  readonly size = signal<BapsProgressCircleSize>('md');
  readonly shape = signal<BapsProgressCircleShape>('circle');
  readonly label = signal<string | undefined>('Registrations');
  readonly ariaLabel = signal<string | undefined>(undefined);
}

async function setup() {
  const fixture = TestBed.createComponent(Host);
  fixture.detectChanges();
  await fixture.whenStable();
  const host: HTMLElement = fixture.nativeElement.querySelector('baps-progress-circle');
  return { fixture, host };
}

describe('BapsProgressCircle', () => {
  it('exposes progressbar semantics named by the label', async () => {
    const { host } = await setup();
    expect(host.getAttribute('role')).toBe('progressbar');
    expect(host.getAttribute('aria-valuemin')).toBe('0');
    expect(host.getAttribute('aria-valuemax')).toBe('100');
    expect(host.getAttribute('aria-valuenow')).toBe('40');
    expect(host.getAttribute('aria-label')).toBe('Registrations');
    // The visible text is hidden so the value is read once.
    expect(host.querySelector('.baps-progress-circle__content')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('prefers ariaLabel over the caption', async () => {
    const { fixture, host } = await setup();
    fixture.componentInstance.ariaLabel.set('Diwali registrations');
    fixture.detectChanges();
    expect(host.getAttribute('aria-label')).toBe('Diwali registrations');
  });

  it('maps size and shape to classes and keeps the consumer class', async () => {
    const { fixture, host } = await setup();
    expect(host.classList).toContain('baps-progress-circle--md');
    expect(host.classList).toContain('baps-progress-circle--circle');
    expect(host.classList).toContain('consumer');
    fixture.componentInstance.size.set('lg');
    fixture.componentInstance.shape.set('half');
    fixture.detectChanges();
    expect(host.classList).toContain('baps-progress-circle--lg');
    expect(host.classList).toContain('baps-progress-circle--half');
    expect(host.classList).not.toContain('baps-progress-circle--md');
    expect(host.querySelector('svg')?.getAttribute('viewBox')).toBe('0 0 280 154');
  });

  it('clamps the value and draws the fill to it', async () => {
    const { fixture, host } = await setup();
    fixture.componentInstance.value.set(140);
    fixture.detectChanges();
    expect(host.getAttribute('aria-valuenow')).toBe('100');
    expect(host.querySelector('.baps-progress-circle__value')?.textContent).toBe('100%');
    expect(host.querySelector('.baps-progress-circle__fill')?.getAttribute('stroke-dasharray')).toBe('100 100');
  });

  it('draws no fill at 0, so the round cap leaves no dot', async () => {
    const { fixture, host } = await setup();
    fixture.componentInstance.value.set(0);
    fixture.detectChanges();
    expect(host.querySelector('.baps-progress-circle__fill')).toBeNull();
    expect(host.querySelector('.baps-progress-circle__track')).not.toBeNull();
  });

  it('puts the caption under the ring at xxs', async () => {
    const { fixture, host } = await setup();
    fixture.componentInstance.size.set('xxs');
    fixture.detectChanges();
    expect(host.querySelector('.baps-progress-circle__content .baps-progress-circle__caption')).toBeNull();
    const caption = host.querySelector(':scope > .baps-progress-circle__caption');
    expect(caption?.textContent).toBe('Registrations');
    expect(caption?.getAttribute('aria-hidden')).toBe('true');
  });

  it('takes the provided brand', async () => {
    TestBed.configureTestingModule({ providers: [provideBapsBrand('sampark')] });
    const { host } = await setup();
    expect(host.classList).toContain('baps-sampark');
  });
});

describe('progress circle geometry', () => {
  it('uses a tenth of the box as stroke, xxs rounded to 6', () => {
    expect(progressCircleGeometry('md', 'circle')).toEqual({
      viewBox: '0 0 240 240',
      path: 'M 120 12 A 108 108 0 0 1 120 228 A 108 108 0 0 1 120 12',
      stroke: 24,
    });
    expect(progressCircleGeometry('xxs', 'circle').stroke).toBe(6);
  });

  it('opens the half ring at the bottom, Untitled 240 x 132', () => {
    expect(progressCircleGeometry('md', 'half')).toEqual({
      viewBox: '0 0 240 132',
      path: 'M 12 120 A 108 108 0 0 1 228 120',
      stroke: 24,
    });
  });

  it('clamps', () => {
    expect(clampProgress(-5)).toBe(0);
    expect(clampProgress(250)).toBe(100);
    expect(clampProgress(Number.NaN)).toBe(0);
    expect(clampProgress(42.5)).toBe(42.5);
  });
});
