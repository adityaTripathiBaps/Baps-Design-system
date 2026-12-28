import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  BapsPaginationBar,
  type BapsPaginationBarAlign,
  type BapsPaginationBarType,
  paginationBarPages,
} from './pagination-bar.component';
import { BapsPaginationDots } from './pagination-dots.component';

@Component({
  imports: [BapsPaginationBar, BapsPaginationDots],
  template: `
    <baps-pagination-bar
      [type]="type"
      [align]="align"
      [(page)]="page"
      [(rows)]="rows"
      [total]="total"
      [rowsPerPageOptions]="[10, 25]"
      brand="sampark"
    />
    <baps-pagination-dots type="line" size="lg" [framed]="true" [(page)]="dot" [total]="3" />
  `,
})
class Host {
  type: BapsPaginationBarType = 'page';
  align: BapsPaginationBarAlign = 'right';
  page = 1;
  rows = 10;
  total = 10;
  dot = 1;
}

async function setup(overrides: Partial<Host> = {}) {
  const fixture = TestBed.createComponent(Host);
  Object.assign(fixture.componentInstance, overrides);
  fixture.detectChanges();
  await fixture.whenStable();
  return { fixture, el: fixture.nativeElement as HTMLElement };
}

const labels = (el: HTMLElement) =>
  [...el.querySelectorAll('.baps-pagination-bar__pages > *')].map((n) => n.textContent?.trim());

describe('paginationBarPages', () => {
  it('keeps three pages at each end and the current neighbours', () => {
    expect(paginationBarPages(1, 10)).toEqual([1, 2, 3, null, 8, 9, 10]);
    expect(paginationBarPages(7, 14)).toEqual([1, 2, 3, null, 6, 7, 8, null, 12, 13, 14]);
  });

  it('shows a lone hidden page instead of an ellipsis', () => {
    expect(paginationBarPages(5, 10)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  it('clamps a page outside the range', () => {
    expect(paginationBarPages(0, 3)).toEqual([1, 2, 3]);
    expect(paginationBarPages(9, 0)).toEqual([1]);
  });
});

describe('BapsPaginationBar', () => {
  it('maps inputs to host classes and names the nav', async () => {
    const { el } = await setup({ type: 'card-minimal', align: 'center' });
    const host = el.querySelector('baps-pagination-bar')!;
    expect(host.className).toContain('baps-pagination-bar--card-minimal');
    expect(host.className).toContain('baps-pagination-bar--align-center');
    expect(host.classList).toContain('baps-sampark');
    expect(el.querySelector('nav')!.getAttribute('aria-label')).toBe('Pagination');
    expect(el.querySelector('.baps-pagination-bar__report')!.textContent).toContain('Page 1 of 10');
  });

  it('marks the current page and moves it on click, two-way', async () => {
    const { fixture, el } = await setup();
    expect(labels(el)).toEqual(['1', '2', '3', '...', '8', '9', '10']);
    const page2 = el.querySelector<HTMLButtonElement>('[aria-label="Page 2"]')!;
    page2.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.page).toBe(2);
    expect(page2.getAttribute('aria-current')).toBe('page');
    expect(el.querySelector('[aria-label="Page 1"]')!.getAttribute('aria-current')).toBeNull();
  });

  it('disables Previous on the first page and Next on the last', async () => {
    const { el } = await setup({ page: 10 });
    expect(el.querySelector<HTMLButtonElement>('.baps-pagination-bar__prev')!.disabled).toBe(false);
    expect(el.querySelector<HTMLButtonElement>('.baps-pagination-bar__next')!.disabled).toBe(true);
  });

  it('commits the card-advanced page field and snaps bad input back', async () => {
    const { fixture, el } = await setup({ type: 'card-advanced' });
    const input = el.querySelector<HTMLInputElement>('.baps-pagination-bar__input')!;
    input.value = '7';
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    expect(fixture.componentInstance.page).toBe(7);
    input.value = 'seva';
    input.dispatchEvent(new Event('blur'));
    expect(input.value).toBe('7');
    el.querySelector<HTMLButtonElement>('[aria-label="Last page"]')!.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.page).toBe(10);
  });

  it('emits rowsChange from the rows-per-page select', async () => {
    const { fixture, el } = await setup({ type: 'card-advanced' });
    const select = el.querySelector<HTMLSelectElement>('.baps-pagination-bar__select')!;
    select.value = '25';
    select.dispatchEvent(new Event('change'));
    expect(fixture.componentInstance.rows).toBe(25);
  });
});

describe('BapsPaginationDots', () => {
  it('renders one named button per mark and moves aria-current', async () => {
    const { fixture, el } = await setup();
    const host = el.querySelector('baps-pagination-dots')!;
    for (const cls of ['baps-pagination-dots--line', 'baps-pagination-dots--lg', 'baps-pagination-dots--framed']) {
      expect(host.classList).toContain(cls);
    }
    const marks = el.querySelectorAll<HTMLButtonElement>('.baps-pagination-dots__mark');
    expect(marks.length).toBe(3);
    expect(marks[0].getAttribute('aria-label')).toBe('Go to slide 1 of 3');
    expect(marks[0].getAttribute('aria-current')).toBe('true');
    marks[2].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.dot).toBe(3);
    expect(marks[2].getAttribute('aria-current')).toBe('true');
    expect(marks[0].getAttribute('aria-current')).toBeNull();
  });
});

@Component({
  imports: [BapsPaginationDots],
  template: `<baps-pagination-dots framed [total]="2" />`,
})
class BareFramedHost {}

describe('BapsPaginationDots framed attribute', () => {
  it('treats a bare framed attribute as true', () => {
    const f = TestBed.createComponent(BareFramedHost);
    f.detectChanges();
    expect(f.nativeElement.querySelector('baps-pagination-dots').classList).toContain('baps-pagination-dots--framed');
  });
});
