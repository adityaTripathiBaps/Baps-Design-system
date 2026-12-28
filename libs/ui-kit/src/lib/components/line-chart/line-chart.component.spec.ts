import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { BapsLineChart, type BapsLineChartType } from './line-chart.component';
import { chartKeyStep, linePath, niceTicks, pieAngles } from './chart-math';
import type { BapsChartSeries } from './chart-math';

@Component({
  standalone: true,
  imports: [BapsLineChart],
  template: `
    <baps-line-chart
      ariaLabel="Weekly sabha attendance"
      [labels]="labels"
      [series]="series()"
      [type]="type()"
      [brand]="brand()"
      xAxisTitle="Week"
    />
  `,
})
class Host {
  readonly labels = ['Week 1', 'Week 2', 'Week 3'];
  readonly series = signal<BapsChartSeries[]>([{ name: 'Attendance', data: [420, 480, 510] }]);
  readonly type = signal<BapsLineChartType>('line');
  readonly brand = signal<'mybky' | 'sampark'>('mybky');
}

async function setup() {
  const fixture = TestBed.createComponent(Host);
  fixture.detectChanges();
  await fixture.whenStable();
  const host: HTMLElement = fixture.nativeElement.querySelector('baps-line-chart');
  return { fixture, host };
}

describe('chart-math', () => {
  it('ticks start at 0 and reach past the maximum on round steps', () => {
    expect(niceTicks(0, 510)).toEqual([0, 200, 400, 600]);
    expect(niceTicks(0, 9)).toEqual([0, 2.5, 5, 7.5, 10]);
  });

  it('the monotone curve never leaves the data range', () => {
    const d = linePath([[0, 10], [10, 0], [20, 0], [30, 10]]);
    const ys = [...d.matchAll(/[\d.]+,([\d.-]+)/g)].map((m) => Number(m[1]));
    expect(Math.min(...ys)).toBeGreaterThanOrEqual(0);
    expect(Math.max(...ys)).toBeLessThanOrEqual(10);
    expect(linePath([[0, 0], [5, 5]], false)).toBe('M0,0L5,5');
  });

  it('pie angles cover the full circle and ignore negatives', () => {
    const a = pieAngles([1, -3, 1]);
    expect(a[0]).toEqual([0, Math.PI]);
    expect(a[1]?.[0]).toBe(a[1]?.[1]);
    expect(a[2]?.[1]).toBeCloseTo(Math.PI * 2);
  });

  it('keyboard steps clamp and jump', () => {
    expect(chartKeyStep('ArrowRight', -1, 3)).toBe(0);
    expect(chartKeyStep('ArrowRight', 2, 3)).toBe(2);
    expect(chartKeyStep('ArrowLeft', 0, 3)).toBe(0);
    expect(chartKeyStep('End', 0, 3)).toBe(2);
    expect(chartKeyStep('a', 0, 3)).toBeNull();
  });
});

describe('BapsLineChart', () => {
  it('names the plot, hides the svg and fills the data table', async () => {
    const { host } = await setup();
    expect(host.classList).toContain('baps-chart');
    const plot = host.querySelector('.baps-chart__plot') as HTMLElement;
    expect(plot.getAttribute('role')).toBe('group');
    expect(plot.getAttribute('aria-label')).toBe('Weekly sabha attendance');
    expect(plot.tabIndex).toBe(0);
    expect(host.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
    expect(host.querySelector('caption')?.textContent).toBe('Weekly sabha attendance');
    const cells = [...host.querySelectorAll('tbody td')].map((td) => td.textContent);
    expect(cells).toEqual(['420', '480', '510']);
    expect(host.querySelector('thead th')?.textContent).toBe('Week');
  });

  it('draws one line, no legend for one series, and an area wash on type="area"', async () => {
    const { fixture, host } = await setup();
    expect(host.querySelectorAll('.baps-chart__line').length).toBe(1);
    expect(host.querySelector('.baps-chart__legend')).toBeNull();
    expect(host.querySelector('.baps-chart__area')).toBeNull();
    fixture.componentInstance.type.set('area');
    fixture.componentInstance.series.set([
      { name: 'Attendance', data: [420, 480, 510] },
      { name: 'Volunteers', data: [60, 72, 80] },
    ]);
    fixture.detectChanges();
    expect(host.querySelectorAll('.baps-chart__area').length).toBe(2);
    expect(host.querySelectorAll('.baps-chart__legend-item').length).toBe(2);
    expect(host.querySelector('.baps-chart--s2')).not.toBeNull();
  });

  it('arrow keys move the active point, show the tooltip and fill the live region', async () => {
    const { fixture, host } = await setup();
    const plot = host.querySelector('.baps-chart__plot') as HTMLElement;
    plot.dispatchEvent(new FocusEvent('focus'));
    fixture.detectChanges();
    expect(host.querySelector('.baps-chart__tooltip-title')?.textContent).toBe('Week 1');
    plot.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    fixture.detectChanges();
    expect(host.querySelector('.baps-chart__tooltip-title')?.textContent).toBe('Week 2');
    expect(host.querySelector('[aria-live]')?.textContent?.trim()).toBe('Week 2: Attendance 480');
    expect(host.querySelectorAll('.baps-chart__dot').length).toBe(1);
    plot.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    expect(host.querySelector('.baps-chart__tooltip')).toBeNull();
  });

  it('takes the Sampark host class', async () => {
    const { fixture, host } = await setup();
    fixture.componentInstance.brand.set('sampark');
    fixture.detectChanges();
    expect(host.classList).toContain('baps-sampark');
  });
});
