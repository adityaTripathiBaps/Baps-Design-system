import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { Rating } from 'primeng/rating';
import { BapsRating } from './rating.component';

@Component({
  imports: [BapsRating, ReactiveFormsModule],
  template: `<baps-rating [stars]="10" [formControl]="control" />`,
})
class Host {
  readonly control = new FormControl<number | null>(2);
}

async function render() {
  const f = TestBed.createComponent(Host);
  f.detectChanges();
  await f.whenStable();
  f.detectChanges();
  return f;
}
const wrapper = (f: Awaited<ReturnType<typeof render>>) => f.debugElement.query(By.directive(BapsRating)).componentInstance as any;

describe('BapsRating', () => {
  it('renders the given number of stars', async () => {
    const f = await render();
    expect((f.debugElement.query(By.directive(Rating)).componentInstance as any).stars).toBe(10);
    expect(f.nativeElement.querySelectorAll('.p-rating-option').length).toBe(10);
  });

  it('reports a pick to the form', async () => {
    const f = await render();
    wrapper(f).onPick(4);
    expect(f.componentInstance.control.value).toBe(4);
  });

  it('follows the form disabled state', async () => {
    const f = await render();
    f.componentInstance.control.disable();
    f.detectChanges();
    expect(wrapper(f).disabled).toBe(true);
  });
});

@Component({
  imports: [BapsRating, ReactiveFormsModule],
  template: `<baps-rating [readonly]="readonly" [formControl]="control" />`,
})
class DisplayHost {
  readonly = true;
  readonly control = new FormControl<number | null>(3.5);
}

describe('BapsRating read-only fractional display (Untitled rating stars)', () => {
  async function display(overrides: Partial<DisplayHost> = {}) {
    const f = TestBed.createComponent(DisplayHost);
    Object.assign(f.componentInstance, overrides);
    f.detectChanges();
    await f.whenStable();
    f.detectChanges();
    return f.nativeElement as HTMLElement;
  }

  it('draws 3.5 as three full stars and one half star, named as one image', async () => {
    const el = await display();
    const row = el.querySelector('.baps-rating__display')!;
    expect(row.getAttribute('role')).toBe('img');
    expect(row.getAttribute('aria-label')).toBe('Rated 3.5 out of 5');
    expect(row.querySelectorAll('.p-rating-option-active').length).toBe(3);
    const partial = row.querySelector('.baps-rating__partial') as SVGElement;
    expect(partial.style.clipPath).toBe('inset(0 50% 0 0)');
    expect(el.querySelector('p-rating')).toBeNull();
  });

  it('keeps PrimeNG for whole values and for an editable fraction', async () => {
    expect((await display({ control: new FormControl<number | null>(3) })).querySelector('p-rating')).not.toBeNull();
    expect((await display({ readonly: false })).querySelector('p-rating')).not.toBeNull();
  });
});
