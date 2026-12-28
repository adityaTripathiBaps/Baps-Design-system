import { Component, Input, ViewEncapsulation } from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { STAR_PATH, WREATH_PATHS } from './rating-badge-art';

/** `dark`: dark ink, for a light surface. `light`: light ink, for a dark surface (Untitled naming). */
export type BapsRatingBadgeTheme = 'dark' | 'light';

/** 0–100: how much of star `index` (0-based) a rating out of 5 fills. Untitled getStarProgress. */
export function ratingStarProgress(
  index: number,
  rating: number,
  stars = 5,
): number {
  const diff = Math.min(Math.max(rating, 0), stars) - index;
  if (diff >= 1) return 100;
  if (diff <= 0) return 0;
  return Math.round(diff * 100);
}

/**
 * baps-rating-badge — a laurel-framed review score: five stars, a title and a
 * subtitle, for marketing pages and app-store style proof.
 *
 * Untitled UI "Rating badge" (rating-badge.tsx in Untitled's MIT React kit;
 * the Figma page is locked in the free file): wreath 36 x 81 overlapping the
 * body by 2px, stars 16px with a 2px gap, 4px to the text, title 14/20
 * semibold, subtitle 12/18 medium. Colours are BAPS tokens: warning stars,
 * brand text tokens (see ../../styles/components/rating/_rating-badge.scss).
 *
 *   <baps-rating-badge heading="Best seva app" subtitle="2,000+ reviews" />
 *   <baps-rating-badge heading="Top rated" [rating]="4.5" theme="light" />
 *
 * `heading`, not Untitled's `title`: a `title` attribute on the host would
 * also raise the browser's tooltip.
 */
@Component({
  selector: 'baps-rating-badge',
  template: `
    <svg
      class="baps-rating-badge__wreath"
      width="36"
      height="81"
      viewBox="0 0 36 81"
      aria-hidden="true"
      focusable="false"
    >
      @for (d of wreath; track $index) {
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          [attr.d]="d"
          fill="currentColor"
        />
      }
    </svg>
    <span class="baps-rating-badge__body">
      <span
        class="baps-rating-badge__stars"
        role="img"
        [attr.aria-label]="starsLabel"
      >
        @for (fill of progress; track $index) {
          <span class="baps-rating-badge__star">
            <svg
              class="baps-rating-badge__star-off"
              viewBox="0 0 20 20"
              aria-hidden="true"
              focusable="false"
            >
              <path [attr.d]="star" />
            </svg>
            @if (fill > 0) {
              <svg
                class="baps-rating-badge__star-on"
                viewBox="0 0 20 20"
                aria-hidden="true"
                focusable="false"
                [style.clip-path]="'inset(0 ' + (100 - fill) + '% 0 0)'"
              >
                <path [attr.d]="star" />
              </svg>
            }
          </span>
        }
      </span>
      <span class="baps-rating-badge__heading">{{ heading }}</span>
      @if (subtitle) {
        <span class="baps-rating-badge__subtitle">{{ subtitle }}</span>
      }
    </span>
    <svg
      class="baps-rating-badge__wreath baps-rating-badge__wreath--end"
      width="36"
      height="81"
      viewBox="0 0 36 81"
      aria-hidden="true"
      focusable="false"
    >
      @for (d of wreath; track $index) {
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          [attr.d]="d"
          fill="currentColor"
        />
      }
    </svg>
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/rating/_rating-badge.scss'],
  host: {
    '[class.baps-rating-badge--dark]': "theme === 'dark'",
    '[class.baps-rating-badge--light]': "theme === 'light'",
    '[class.baps-sampark]': "brand === 'sampark'",
  },
})
export class BapsRatingBadge {
  /** The award or claim, e.g. "Best seva app". */
  @Input({ required: true }) heading!: string;
  /** Supporting line under the heading, e.g. "2,000+ reviews". */
  @Input() subtitle?: string;
  /** Score out of 5 that fills the stars; fractions fill part of a star. */
  @Input() rating = 5;
  /** `dark` ink for a light surface (default), `light` ink for a dark surface. */
  @Input() theme: BapsRatingBadgeTheme = 'dark';
  /** Visual skin. Defaults to the app's provided brand, else mybky. */
  @Input() brand: BapsBrand = injectBapsBrand();

  protected readonly wreath = WREATH_PATHS;
  protected readonly star = STAR_PATH;

  get progress(): number[] {
    return [0, 1, 2, 3, 4].map((i) => ratingStarProgress(i, this.rating));
  }

  get starsLabel(): string {
    return `Rated ${Math.min(Math.max(this.rating, 0), 5)} out of 5`;
  }
}
