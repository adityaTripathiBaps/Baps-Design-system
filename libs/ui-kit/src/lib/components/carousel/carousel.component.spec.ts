import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SharedModule } from 'primeng/api';
import { BapsCarousel } from './carousel.component';
import { BapsPaginationDots } from '../pagination/pagination-dots.component';

@Component({
  imports: [BapsCarousel, SharedModule],
  template: `<baps-carousel
    [value]="items"
    [numVisible]="2"
    [numScroll]="2"
    [(page)]="page"
  >
    <ng-template pTemplate="header"><h4 class="head">Products</h4></ng-template>
    <ng-template pTemplate="item" let-item
      ><div class="card">{{ item }}</div></ng-template
    >
  </baps-carousel>`,
})
class Host {
  items = ['A', 'B', 'C', 'D', 'E'];
  page = 0;
}

describe('BapsCarousel', () => {
  it('draws items and header from templates, and pages two-way', async () => {
    const f = TestBed.createComponent(Host);
    f.detectChanges();
    await f.whenStable();
    const el: HTMLElement = f.nativeElement;
    expect(el.querySelector('.head')?.textContent).toBe('Products');
    expect(
      Array.from(el.querySelectorAll('.card')).map((c) => c.textContent),
    ).toEqual(['A', 'B', 'C', 'D', 'E']);
    const dots = el.querySelectorAll('.p-carousel-indicator button');
    expect(dots.length).toBe(3);
    (dots[2] as HTMLElement).click();
    f.detectChanges();
    expect(f.componentInstance.page).toBe(2);
  });

  it('keeps PrimeNG text-style arrows, named and without autofocus', () => {
    const f = TestBed.createComponent(Host);
    f.detectChanges();
    const next = f.nativeElement.querySelector(
      '.p-carousel-next-button button',
    );
    expect(next?.classList).toContain('p-button-text');
    expect(next?.classList).toContain('p-button-rounded');
    expect(next?.getAttribute('aria-label')).toBe('Next Page');
    expect(next?.hasAttribute('autofocus')).toBe(false);
  });
});

@Component({
  imports: [BapsCarousel, BapsPaginationDots, SharedModule],
  template: `
    <baps-carousel [value]="items" [numVisible]="1" [(page)]="page" [showIndicators]="false">
      <ng-template pTemplate="item" let-item><div class="card">{{ item }}</div></ng-template>
    </baps-carousel>
    <baps-pagination-dots [framed]="true" [total]="items.length" [page]="page + 1" (pageChange)="page = $event - 1" />
  `,
})
class FramedHost {
  items = ['Annakut', 'Shibir', 'Bal Sabha'];
  page = 0;
}

describe('BapsCarousel with framed pagination dots', () => {
  it('replaces PrimeNG dots and stays in step with the carousel page', async () => {
    const f = TestBed.createComponent(FramedHost);
    f.detectChanges();
    await f.whenStable();
    const el: HTMLElement = f.nativeElement;
    expect(el.querySelectorAll('.p-carousel-indicator').length).toBe(0);
    const marks = el.querySelectorAll<HTMLButtonElement>('.baps-pagination-dots__mark');
    expect(marks.length).toBe(3);
    marks[2].click();
    f.detectChanges();
    expect(f.componentInstance.page).toBe(2);
    el.querySelector<HTMLElement>('.p-carousel-prev-button button')!.click();
    f.detectChanges();
    expect(f.componentInstance.page).toBe(1);
    expect(marks[1].getAttribute('aria-current')).toBe('true');
  });
});
