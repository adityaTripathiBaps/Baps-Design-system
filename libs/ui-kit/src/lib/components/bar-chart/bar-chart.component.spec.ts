import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { BapsBarChart, type BapsBarChartOrientation } from './bar-chart.component';
import type { BapsChartSeries } from '../line-chart/chart-math';

@Component({
  standalone: true,
  imports: [BapsBarChart],
  template: `
    <baps-bar-chart ariaLabel="Seva hours by month" [labels]="labels" [series]="series()" [stacked]="stacked()" [orientation]="orientation()" />
  `,
})
class Host {
  readonly labels = ['Jan', 'Feb', 'Mar'];
  readonly series = signal<BapsChartSeries[]>([
    { name: 'Kitchen', data: [120, 140, 90] },
    { name: 'Parking', data: [60, 0, 40] },
  ]);
  readonly stacked = signal(false);
  readonly orientation = signal<BapsBarChartOrientation>('vertical');
}

async function setup() {
  const fixture = TestBed.createComponent(Host);
  fixture.detectChanges();
  await fixture.whenStable();
  const host: HTMLElement = fixture.nativeElement.querySelector('baps-bar-chart');
  return { fixture, host };
}

describe('BapsBarChart', () => {
  it('draws one bar per value when grouped, with a legend for two series', async () => {
    const { host } = await setup();
    const bars = host.querySelectorAll('path.baps-chart__fill');
    // The zero-height Parking bar in Feb draws an empty path.
    expect(bars.length).toBe(6);
    expect(host.querySelectorAll('.baps-chart__legend-item').length).toBe(2);
    expect(host.querySelector('caption')?.textContent).toBe('Seva hours by month');
  });

  it('stacked skips zero segments; horizontal moves the grid to vertical lines', async () => {
    const { fixture, host } = await setup();
    fixture.componentInstance.stacked.set(true);
    fixture.detectChanges();
    expect(host.querySelectorAll('path.baps-chart__fill').length).toBe(5);
    fixture.componentInstance.orientation.set('horizontal');
    fixture.detectChanges();
    const grid = host.querySelector('.baps-chart__grid') as SVGLineElement;
    expect(grid.getAttribute('x1')).toBe(grid.getAttribute('x2'));
  });

  it('keyboard focus dims the other categories and reads the active one', async () => {
    const { fixture, host } = await setup();
    const plot = host.querySelector('.baps-chart__plot') as HTMLElement;
    plot.dispatchEvent(new FocusEvent('focus'));
    plot.dispatchEvent(new KeyboardEvent('keydown', { key: 'End' }));
    fixture.detectChanges();
    expect(host.querySelector('[aria-live]')?.textContent?.trim()).toBe('Mar: Kitchen 90, Parking 40');
    expect(host.querySelectorAll('.baps-chart__mark--dim').length).toBe(4);
  });
});
