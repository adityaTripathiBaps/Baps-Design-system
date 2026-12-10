import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { BapsSteps } from './steps.component';

@Component({
  imports: [BapsSteps],
  template: `<baps-steps
    [model]="items"
    [readonly]="false"
    [(activeIndex)]="active"
  />`,
})
class Host {
  items = [{ label: 'Personal' }, { label: 'Seat' }, { label: 'Payment' }];
  active = 0;
}

describe('BapsSteps', () => {
  it('renders without provideRouter', () => {
    const f = TestBed.createComponent(Host);
    f.detectChanges();
    expect(f.nativeElement.querySelectorAll('.p-steps-item').length).toBe(3);
  });

  it('marks the active step and emits activeIndexChange on click', () => {
    const f = TestBed.createComponent(Host);
    f.detectChanges();
    const links: HTMLElement[] = Array.from(
      f.nativeElement.querySelectorAll('.p-steps-item-link'),
    );
    expect(
      f.nativeElement.querySelector('[aria-current="step"]')?.textContent,
    ).toContain('Personal');
    links[2].click();
    f.detectChanges();
    expect(f.componentInstance.active).toBe(2);
  });

  it('still renders under provideRouter', async () => {
    const { provideRouter } = await import('@angular/router');
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const f = TestBed.createComponent(Host);
    f.detectChanges();
    expect(f.nativeElement.querySelectorAll('.p-steps-item').length).toBe(3);
  });
});
