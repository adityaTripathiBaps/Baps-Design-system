import {
  Component,
  EventEmitter,
  Input,
  Output,
  ViewEncapsulation,
  computed,
  signal,
} from '@angular/core';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsIcon } from '../icon/icon.component';

/**
 * Layout of a baps-pagination-bar, after Untitled UI "Pagination"
 * (zXcpCj6tGToI8RVYKsSZll, frame 1115:68622):
 *
 *   page          Previous / Next as gray links, numbered pages between (226:519)
 *   page-minimal  the same with bordered Previous / Next buttons (1116:4645)
 *   card          page-minimal padded for the foot of a card (226:158)
 *   card-minimal  "Page 1 of 10" and text-only Previous / Next (226:331)
 *   button-group  one segmented group: Previous, pages, Next (1115:69408)
 *   card-advanced rows per page, first / previous, a page field, next / last
 *                 (no Untitled frame; built from the same parts)
 */
export type BapsPaginationBarType =
  | 'page'
  | 'page-minimal'
  | 'card'
  | 'card-minimal'
  | 'button-group'
  | 'card-advanced';

/** Where the controls sit. Read by card-minimal, button-group and card-advanced. */
export type BapsPaginationBarAlign = 'left' | 'center' | 'right';

/**
 * Page numbers to draw, 1-based, `null` for an ellipsis. Untitled draws three
 * pages at each end and the current page's neighbours ("1 2 3 … 8 9 10"). An
 * ellipsis that would hide a single page shows that page instead.
 */
export function paginationBarPages(current: number, total: number): (number | null)[] {
  const last = Math.max(1, Math.floor(total));
  const page = Math.min(last, Math.max(1, Math.floor(current)));
  const keep = new Set([1, 2, 3, last - 2, last - 1, last, page - 1, page, page + 1]);
  const sorted = [...keep].filter((n) => n >= 1 && n <= last).sort((a, b) => a - b);
  const out: (number | null)[] = [];
  let prev = 0;
  for (const n of sorted) {
    if (prev && n - prev === 2) out.push(prev + 1);
    else if (prev && n - prev > 2) out.push(null);
    out.push(n);
    prev = n;
  }
  return out;
}

/**
 * baps-pagination-bar — Untitled UI page and card pagination.
 *
 * `page` is 1-based and two-way (`[(page)]`); `total` is the page count. The
 * card-advanced type adds a rows-per-page select (`[(rows)]`) and a page field
 * that commits on Enter or blur.
 *
 * Not a PrimeNG wrapper, for the reason baps-paginator gives: p-paginator has
 * no ellipsis and no hook inside its link row. Colours are BAPS tokens
 * (../../styles/components/pagination/_pagination-bar.scss).
 *
 *   <baps-pagination-bar [(page)]="page" [total]="10" />
 *   <baps-pagination-bar type="card-minimal" align="center" [(page)]="page" [total]="10" />
 */
@Component({
  selector: 'baps-pagination-bar',
  imports: [BapsIcon],
  template: `
    <nav class="baps-pagination-bar__nav" [attr.aria-label]="ariaLabel">
      @switch (type) {
        @case ('card-minimal') {
          <span class="baps-pagination-bar__report">{{ report() }}</span>
          <span class="baps-pagination-bar__actions">
            <button type="button" class="baps-pagination-bar__button baps-pagination-bar__prev"
              [disabled]="current() <= 1" (click)="goTo(current() - 1)">{{ prevLabel }}</button>
            <button type="button" class="baps-pagination-bar__button baps-pagination-bar__next"
              [disabled]="current() >= pageCount()" (click)="goTo(current() + 1)">{{ nextLabel }}</button>
          </span>
        }
        @case ('button-group') {
          <span class="baps-pagination-bar__group">
            <button type="button" class="baps-pagination-bar__segment baps-pagination-bar__prev"
              [disabled]="current() <= 1" (click)="goTo(current() - 1)">
              <baps-icon name="arrow-left" [size]="20" aria-hidden="true" /><span class="baps-pagination-bar__label">{{ prevLabel }}</span>
            </button>
            @for (p of pages(); track $index) {
              @if (p === null) {
                <span class="baps-pagination-bar__segment baps-pagination-bar__gap" aria-hidden="true">...</span>
              } @else {
                <button type="button" class="baps-pagination-bar__segment baps-pagination-bar__page"
                  [class.baps-pagination-bar__page--current]="p === current()"
                  [attr.aria-current]="p === current() ? 'page' : null"
                  [attr.aria-label]="'Page ' + p" (click)="goTo(p)">{{ p }}</button>
              }
            }
            <button type="button" class="baps-pagination-bar__segment baps-pagination-bar__next"
              [disabled]="current() >= pageCount()" (click)="goTo(current() + 1)">
              <span class="baps-pagination-bar__label">{{ nextLabel }}</span><baps-icon name="arrow-right" [size]="20" aria-hidden="true" />
            </button>
          </span>
        }
        @case ('card-advanced') {
          <label class="baps-pagination-bar__rows">
            <span>Rows per page</span>
            <select #rowsSelect class="baps-pagination-bar__select" [value]="rows" (change)="onRows(rowsSelect.value)">
              @for (o of rowsPerPageOptions; track o) {
                <option [value]="o" [selected]="o === rows">{{ o }}</option>
              }
            </select>
          </label>
          <span class="baps-pagination-bar__controls">
            <button type="button" class="baps-pagination-bar__button baps-pagination-bar__icon-button"
              aria-label="First page" [disabled]="current() <= 1" (click)="goTo(1)">
              <baps-icon name="double-alt-arrow-left" [size]="20" aria-hidden="true" />
            </button>
            <button type="button" class="baps-pagination-bar__button baps-pagination-bar__icon-button"
              aria-label="Previous page" [disabled]="current() <= 1" (click)="goTo(current() - 1)">
              <baps-icon name="arrow-left" [size]="20" aria-hidden="true" />
            </button>
            <span class="baps-pagination-bar__jump">
              Page
              <input #jump class="baps-pagination-bar__input" type="text" inputmode="numeric"
                aria-label="Current page" [value]="current()"
                (keydown.enter)="commit(jump); jump.select()" (blur)="commit(jump)" />
              of {{ pageCount() }}
            </span>
            <button type="button" class="baps-pagination-bar__button baps-pagination-bar__icon-button"
              aria-label="Next page" [disabled]="current() >= pageCount()" (click)="goTo(current() + 1)">
              <baps-icon name="arrow-right" [size]="20" aria-hidden="true" />
            </button>
            <button type="button" class="baps-pagination-bar__button baps-pagination-bar__icon-button"
              aria-label="Last page" [disabled]="current() >= pageCount()" (click)="goTo(pageCount())">
              <baps-icon name="double-alt-arrow-right" [size]="20" aria-hidden="true" />
            </button>
          </span>
        }
        @default {
          <span class="baps-pagination-bar__side">
            <button type="button" class="baps-pagination-bar__button baps-pagination-bar__prev"
              [attr.aria-label]="prevLabel" [disabled]="current() <= 1" (click)="goTo(current() - 1)">
              <baps-icon name="arrow-left" [size]="20" aria-hidden="true" /><span class="baps-pagination-bar__label">{{ prevLabel }}</span>
            </button>
          </span>
          <span class="baps-pagination-bar__report baps-pagination-bar__report--mobile">{{ report() }}</span>
          <span class="baps-pagination-bar__pages">
            @for (p of pages(); track $index) {
              @if (p === null) {
                <span class="baps-pagination-bar__page baps-pagination-bar__gap" aria-hidden="true">...</span>
              } @else {
                <button type="button" class="baps-pagination-bar__page"
                  [class.baps-pagination-bar__page--current]="p === current()"
                  [attr.aria-current]="p === current() ? 'page' : null"
                  [attr.aria-label]="'Page ' + p" (click)="goTo(p)">{{ p }}</button>
              }
            }
          </span>
          <span class="baps-pagination-bar__side baps-pagination-bar__side--end">
            <button type="button" class="baps-pagination-bar__button baps-pagination-bar__next"
              [attr.aria-label]="nextLabel" [disabled]="current() >= pageCount()" (click)="goTo(current() + 1)">
              <span class="baps-pagination-bar__label">{{ nextLabel }}</span><baps-icon name="arrow-right" [size]="20" aria-hidden="true" />
            </button>
          </span>
        }
      }
    </nav>
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/pagination/_pagination-bar.scss'],
  host: {
    '[class]': 'hostClasses',
    '[class.baps-sampark]': "brand === 'sampark'",
  },
})
export class BapsPaginationBar {
  /** Layout; see BapsPaginationBarType. */
  @Input() type: BapsPaginationBarType = 'page';
  /** Where the controls sit (card-minimal, button-group, card-advanced). */
  @Input() align: BapsPaginationBarAlign = 'right';
  /** Square (8px) or round page numbers. */
  @Input() shape: 'square' | 'circle' = 'square';
  /** Current page, 1-based. Two-way: [(page)]. */
  @Input() set page(v: number) {
    this._page.set(v ?? 1);
  }
  get page(): number {
    return this._page();
  }
  private readonly _page = signal(1);
  /** Number of pages. */
  @Input() set total(v: number) {
    this._total.set(v ?? 1);
  }
  get total(): number {
    return this._total();
  }
  private readonly _total = signal(1);
  /** card-advanced: rows per page. Two-way: [(rows)]. */
  @Input() rows = 10;
  /** card-advanced: choices in the rows-per-page select. */
  @Input() rowsPerPageOptions: number[] = [10, 25, 50, 100];
  @Input() prevLabel = 'Previous';
  @Input() nextLabel = 'Next';
  /** Accessible name of the nav landmark. */
  @Input() ariaLabel = 'Pagination';
  @Input() brand: BapsBrand = injectBapsBrand();

  @Output() readonly pageChange = new EventEmitter<number>();
  @Output() readonly rowsChange = new EventEmitter<number>();

  protected readonly pageCount = computed(() => Math.max(1, Math.floor(this._total())));
  protected readonly current = computed(() =>
    Math.min(this.pageCount(), Math.max(1, Math.floor(this._page()))),
  );
  protected readonly pages = computed(() => paginationBarPages(this.current(), this.pageCount()));
  protected readonly report = computed(() => `Page ${this.current()} of ${this.pageCount()}`);

  get hostClasses(): string {
    return [
      `baps-pagination-bar--${this.type}`,
      `baps-pagination-bar--align-${this.align}`,
      this.shape === 'circle' ? 'baps-pagination-bar--circle' : '',
    ]
      .filter(Boolean)
      .join(' ');
  }

  protected goTo(page: number): void {
    const next = Math.min(this.pageCount(), Math.max(1, page));
    if (next === this.current()) return;
    this._page.set(next);
    this.pageChange.emit(next);
  }

  /** Commits the page field; anything unparseable snaps back to the current page. */
  protected commit(input: HTMLInputElement): void {
    const n = Number.parseInt(input.value, 10);
    if (Number.isFinite(n)) this.goTo(n);
    input.value = String(this.current());
  }

  protected onRows(value: string): void {
    const rows = Number(value);
    if (!Number.isFinite(rows) || rows === this.rows) return;
    this.rows = rows;
    this.rowsChange.emit(rows);
  }
}
