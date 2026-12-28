import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { BapsPieChart } from './pie-chart.component';
import type { BapsPieChartSize } from '../line-chart/chart-math';

@Component({
  standalone: true,
  imports: [BapsPieChart],
  template: `
    <baps-pie-chart ariaLabel="Volunteers by seva" [data]="data" [size]="size()" [donut]="donut()" centerLabel="Volunteers" centerValue="100" />
  `,
})
class Host {
  readonly data = [
    { label: 'Kitchen', value: 50 },
    { label: 'Parking', value: 30 },
    { label: 'Seating', value: 20 },
  ];
  readonly size = signal<BapsPieChartSize>('sm');
  readonly donut = signal(true);
}

async function setup() {
  const fixture = TestBed.createComponent(Host);
  fixture.detectChanges();
  await fixture.whenStable();
  const host: HTMLElement = fixture.nativeElement.querySelector('baps-pie-chart');
  return { fixture, host };
}

describe('BapsPieChart', () => {
  it('sizes the plot, draws a slice per part and lists shares', async () => {
    const { host } = await setup();
    expect(host.classList).toContain('baps-pie-chart--sm');
    expect((host.querySelector('.baps-chart__plot') as HTMLElement).style.width).toBe('200px');
    expect(host.querySelectorAll('.baps-pie-chart__slice').length).toBe(3);
    const shares = [...host.querySelectorAll('.baps-chart__legend-value')].map((e) => e.textContent?.trim());
    expect(shares).toEqual(['50%', '30%', '20%']);
    expect(host.querySelector('.baps-pie-chart__center-value')?.textContent).toBe('100');
  });

  it('hides the centre at xxs and on a full pie', async () => {
    const { fixture, host } = await setup();
    fixture.componentInstance.size.set('xxs');
    fixture.detectChanges();
    expect(host.querySelector('.baps-pie-chart__center')).toBeNull();
    fixture.componentInstance.size.set('md');
    fixture.componentInstance.donut.set(false);
    fixture.detectChanges();
    expect(host.querySelector('.baps-pie-chart__center')).toBeNull();
  });

  it('arrow keys walk the slices', async () => {
    const { fixture, host } = await setup();
    const plot = host.querySelector('.baps-chart__plot') as HTMLElement;
    plot.dispatchEvent(new FocusEvent('focus'));
    plot.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
    fixture.detectChanges();
    expect(host.querySelector('[aria-live]')?.textContent?.trim()).toBe('Parking: 30 (30%)');
    expect(host.querySelectorAll('.baps-chart__mark--dim').length).toBe(2);
  });
});
