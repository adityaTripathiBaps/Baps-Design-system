import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { BapsActivityGauge } from './activity-gauge.component';
import { type BapsActivityGaugeSize, activityGaugeRings } from '../line-chart/chart-math';

@Component({
  standalone: true,
  imports: [BapsActivityGauge],
  template: `
    <baps-activity-gauge label="Seva goal" value="82%" ariaLabel="Seva progress" [data]="data" [size]="size()" />
  `,
})
class Host {
  readonly data = [
    { label: 'Kitchen', value: 82 },
    { label: 'Parking', value: 140 },
  ];
  readonly size = signal<BapsActivityGaugeSize>('md');
}

describe('BapsActivityGauge', () => {
  it('rings step inward by stroke + 4 and clamp to the goal', () => {
    const rings = activityGaugeRings([{ label: 'a', value: 50 }, { label: 'b', value: 140 }], 'sm');
    expect(rings.map((r) => r.r)).toEqual([93, 75]);
    expect(rings.map((r) => r.dash)).toEqual(['50 100', '100 100']);
  });

  it('is one named image with every ring value, and a legend', async () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    await fixture.whenStable();
    const host: HTMLElement = fixture.nativeElement.querySelector('baps-activity-gauge');
    const figure = host.querySelector('[role="img"]') as HTMLElement;
    expect(figure.getAttribute('aria-label')).toBe('Seva progress 82%: Kitchen 82%, Parking 140%');
    expect(host.querySelectorAll('.baps-activity-gauge__fill').length).toBe(2);
    expect(host.classList).toContain('baps-activity-gauge--md');
    fixture.componentInstance.size.set('lg');
    fixture.detectChanges();
    expect(figure.style.width).toBe('280px');
  });
});
