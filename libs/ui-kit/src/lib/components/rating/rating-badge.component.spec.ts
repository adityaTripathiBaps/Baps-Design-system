import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { BapsRatingBadge, type BapsRatingBadgeTheme, ratingStarProgress } from './rating-badge.component';
import { WREATH_PATHS } from './rating-badge-art';

@Component({
  imports: [BapsRatingBadge],
  template: `<baps-rating-badge [heading]="heading" [subtitle]="subtitle" [rating]="rating" [theme]="theme" [brand]="brand" />`,
})
class Host {
  heading = 'Best seva app';
  subtitle?: string = '2,000+ reviews';
  rating = 5;
  theme: BapsRatingBadgeTheme = 'dark';
  brand: 'mybky' | 'sampark' = 'mybky';
}

async function badge(overrides: Partial<Host> = {}): Promise<HTMLElement> {
  const f = TestBed.createComponent(Host);
  Object.assign(f.componentInstance, overrides);
  f.detectChanges();
  await f.whenStable();
  f.detectChanges();
  return (f.nativeElement as HTMLElement).querySelector('baps-rating-badge')!;
}

describe('ratingStarProgress (Untitled getStarProgress)', () => {
  it('fills whole, part and empty stars', () => {
    expect([0, 1, 2, 3, 4].map((i) => ratingStarProgress(i, 3.5))).toEqual([100, 100, 100, 50, 0]);
    expect(ratingStarProgress(4, 9)).toBe(100);
    expect(ratingStarProgress(0, -1)).toBe(0);
  });
});

describe('BapsRatingBadge', () => {
  it('renders two decorative wreaths, the second mirrored', async () => {
    const wreaths = (await badge()).querySelectorAll('.baps-rating-badge__wreath');
    expect(wreaths.length).toBe(2);
    expect(wreaths[1].classList.contains('baps-rating-badge__wreath--end')).toBe(true);
    wreaths.forEach((w) => {
      expect(w.getAttribute('aria-hidden')).toBe('true');
      expect(w.querySelectorAll('path').length).toBe(WREATH_PATHS.length);
    });
  });

  it('names the stars as one image and fills them to the rating', async () => {
    const el = await badge({ rating: 4.5 });
    const stars = el.querySelector('.baps-rating-badge__stars')!;
    expect(stars.getAttribute('role')).toBe('img');
    expect(stars.getAttribute('aria-label')).toBe('Rated 4.5 out of 5');
    const on = el.querySelectorAll('.baps-rating-badge__star-on');
    expect(on.length).toBe(5);
    expect((on[4] as SVGElement).style.clipPath).toBe('inset(0 50% 0 0)');
  });

  it('renders heading and subtitle, and drops an empty subtitle', async () => {
    const el = await badge();
    expect(el.querySelector('.baps-rating-badge__heading')!.textContent!.trim()).toBe('Best seva app');
    expect(el.querySelector('.baps-rating-badge__subtitle')!.textContent!.trim()).toBe('2,000+ reviews');
    expect((await badge({ subtitle: undefined })).querySelector('.baps-rating-badge__subtitle')).toBeNull();
  });

  it('writes the theme and brand classes', async () => {
    const el = await badge({ theme: 'light', brand: 'sampark' });
    expect(el.classList.contains('baps-rating-badge--light')).toBe(true);
    expect(el.classList.contains('baps-rating-badge--dark')).toBe(false);
    expect(el.classList.contains('baps-sampark')).toBe(true);
  });
});
