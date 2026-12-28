import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { BapsMetric, type BapsMetricLayout, type BapsMetricTrend } from './metric.component';

@Component({
  standalone: true,
  imports: [BapsMetric],
  template: `
    <baps-metric
      label="Active volunteers"
      value="2,420"
      change="12%"
      changeLabel="vs last month"
      icon="users-2"
      [trend]="trend()"
      [layout]="layout()"
      [chartData]="[10, 12, 11, 14]"
      [menu]="true"
      actionLabel="View report"
      (menuClick)="menus = menus + 1"
    />
  `,
})
class Host {
  readonly layout = signal<BapsMetricLayout>('simple');
  readonly trend = signal<BapsMetricTrend>('up');
  menus = 0;
}

async function setup() {
  const fixture = TestBed.createComponent(Host);
  fixture.detectChanges();
  await fixture.whenStable();
  const host: HTMLElement = fixture.nativeElement.querySelector('baps-metric');
  return { fixture, host };
}

describe('BapsMetric', () => {
  it('says the direction in words and keeps value and label', async () => {
    const { host } = await setup();
    expect(host.querySelector('.baps-metric__value')?.textContent).toBe('2,420');
    expect(host.querySelector('.baps-metric__change .baps-chart__sr-only')?.textContent).toBe('Up');
    expect(host.classList).toContain('baps-metric--trend-up');
    expect(host.querySelector('svg.baps-metric__chart')).toBeNull();
  });

  it('places the featured icon per icon layout and draws the chart layouts', async () => {
    const { fixture, host } = await setup();
    const where = (layout: BapsMetricLayout) => {
      fixture.componentInstance.layout.set(layout);
      fixture.detectChanges();
      return host.querySelector('baps-featured-icon')?.parentElement?.className ?? null;
    };
    expect(where('icon-01')).toBe('baps-metric__body');
    expect(where('icon-02')).toBe('baps-metric__main');
    expect(where('icon-03')).toBe('baps-metric__header');
    expect(where('chart-01')).toBeNull();
    expect(host.querySelector('.baps-metric__area')).not.toBeNull();
    fixture.componentInstance.layout.set('chart-04');
    fixture.detectChanges();
    expect(host.querySelectorAll('.baps-metric__bar').length).toBe(4);
    fixture.componentInstance.layout.set('chart-02');
    fixture.detectChanges();
    expect(host.querySelector('.baps-metric__chart--wide')).not.toBeNull();
  });

  it('names the menu button with the label and emits menuClick', async () => {
    const { fixture, host } = await setup();
    const menu = host.querySelector('.baps-metric__menu') as HTMLButtonElement;
    expect(menu.getAttribute('aria-label')).toBe('More options, Active volunteers');
    menu.click();
    expect(fixture.componentInstance.menus).toBe(1);
    expect(host.querySelector('.baps-metric__footer baps-button')).not.toBeNull();
  });
});
