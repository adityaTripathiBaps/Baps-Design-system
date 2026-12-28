import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { BapsRadarChart } from './radar-chart.component';

@Component({
  standalone: true,
  imports: [BapsRadarChart],
  template: `
    <baps-radar-chart
      ariaLabel="Mandir readiness"
      [labels]="['Kitchen', 'Parking', 'Seating', 'Sound', 'Security']"
      [series]="[{ name: 'This week', data: [8, 6, 9, 7, 5] }, { name: 'Last week', data: [6, 6, 7, 5, 4] }]"
      [max]="10"
      [levels]="5"
    />
  `,
})
class Host {}

describe('BapsRadarChart', () => {
  it('draws rings, spokes, a polygon per series and the legend', async () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    await fixture.whenStable();
    const host: HTMLElement = fixture.nativeElement.querySelector('baps-radar-chart');
    expect(host.querySelectorAll('.baps-radar-chart__ring').length).toBe(5);
    expect(host.querySelectorAll('.baps-radar-chart__label').length).toBe(5);
    expect(host.querySelectorAll('.baps-chart__line').length).toBe(2);
    expect(host.querySelectorAll('.baps-chart__legend-item').length).toBe(2);
    expect(host.querySelectorAll('tbody tr').length).toBe(5);

    const plot = host.querySelector('.baps-chart__plot') as HTMLElement;
    plot.dispatchEvent(new FocusEvent('focus'));
    plot.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    fixture.detectChanges();
    expect(host.querySelector('[aria-live]')?.textContent?.trim()).toBe('Parking: This week 6, Last week 6');
    expect(host.querySelector('.baps-radar-chart__label--active')?.textContent).toBe('Parking');
  });
});
