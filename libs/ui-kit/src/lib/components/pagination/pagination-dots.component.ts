import {
  Component,
  EventEmitter,
  Input,
  Output,
  ViewEncapsulation,
  booleanAttribute,
  computed,
  signal,
} from '@angular/core';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';

/**
 * baps-pagination-dots — Untitled UI "Pagination dot group"
 * (zXcpCj6tGToI8RVYKsSZll, 1111:38): a row of dots or short lines that marks
 * the current slide or step, optionally on a brand-filled pill (`framed`) so
 * it reads over a photo.
 *
 *   dot  md 8px, 12px apart · lg 10px, 16px apart
 *   line md 40 × 6, 12px apart · lg 40 × 8, 16px apart
 *   framed adds 8px (md) / 12px (lg) of padding on a pill
 *
 * Each mark is a button named by `itemLabel` ({page} = its number);
 * the current one carries aria-current. `page` is 1-based and two-way.
 *
 *   <baps-pagination-dots [(page)]="slide" [total]="5" />
 *   <baps-pagination-dots type="line" size="lg" framed [(page)]="slide" [total]="3" />
 */
@Component({
  selector: 'baps-pagination-dots',
  template: `
    <div class="baps-pagination-dots__track" role="group" [attr.aria-label]="ariaLabel">
      @for (p of marks(); track p) {
        <button
          type="button"
          class="baps-pagination-dots__mark"
          [class.baps-pagination-dots__mark--current]="p === current()"
          [attr.aria-current]="p === current() ? 'true' : null"
          [attr.aria-label]="label(p)"
          (click)="goTo(p)"
        ></button>
      }
    </div>
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/pagination/_pagination-dots.scss'],
  host: {
    '[class]': 'hostClasses',
    '[class.baps-sampark]': "brand === 'sampark'",
  },
})
export class BapsPaginationDots {
  /** Dots or short lines. */
  @Input() type: 'dot' | 'line' = 'dot';
  @Input() size: 'md' | 'lg' = 'md';
  /** A brand-filled pill behind the marks, for use over images. */
  @Input({ transform: booleanAttribute }) framed = false;
  /** Current mark, 1-based. Two-way: [(page)]. */
  @Input() set page(v: number) {
    this._page.set(v ?? 1);
  }
  get page(): number {
    return this._page();
  }
  private readonly _page = signal(1);
  /** Number of marks. */
  @Input() set total(v: number) {
    this._total.set(v ?? 1);
  }
  get total(): number {
    return this._total();
  }
  private readonly _total = signal(1);
  /** Name of each mark; {page} is its number, {total} the count. */
  @Input() itemLabel = 'Go to slide {page} of {total}';
  /** Accessible name of the group. */
  @Input() ariaLabel = 'Slides';
  @Input() brand: BapsBrand = injectBapsBrand();

  @Output() readonly pageChange = new EventEmitter<number>();

  private readonly count = computed(() => Math.max(1, Math.floor(this._total())));
  protected readonly marks = computed(() => Array.from({ length: this.count() }, (_, i) => i + 1));
  protected readonly current = computed(() =>
    Math.min(this.count(), Math.max(1, Math.floor(this._page()))),
  );

  get hostClasses(): string {
    return [
      `baps-pagination-dots--${this.type}`,
      `baps-pagination-dots--${this.size}`,
      this.framed ? 'baps-pagination-dots--framed' : '',
    ]
      .filter(Boolean)
      .join(' ');
  }

  protected label(page: number): string {
    return this.itemLabel
      .replace('{page}', String(page))
      .replace('{total}', String(this.count()));
  }

  protected goTo(page: number): void {
    if (page === this.current()) return;
    this._page.set(page);
    this.pageChange.emit(page);
  }
}
