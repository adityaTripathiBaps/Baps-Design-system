import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  ViewEncapsulation,
  ChangeDetectorRef,
  inject,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsButton } from '../button/button.component';
import { BapsDatepicker } from './datepicker.component';

/** A range: start, then end (null until the second pick). */
export type BapsCalendarRange = [Date | null, Date | null];
/** What `apply` emits: a Date in single mode, a range in range mode. */
export type BapsCalendarCardValue = Date | BapsCalendarRange | null;

export interface BapsDatePreset {
  label: string;
  range: [Date, Date];
}

const day = (y: number, m: number, d: number) => new Date(y, m, d);

/**
 * Untitled UI's nine range presets, counted from `today`. Weeks start on
 * Sunday, the calendar's own first day.
 */
export function bapsDatePresets(today: Date): BapsDatePreset[] {
  const y = today.getFullYear();
  const m = today.getMonth();
  const d = today.getDate();
  const weekStart = d - today.getDay();
  return [
    { label: 'Today', range: [day(y, m, d), day(y, m, d)] },
    { label: 'Yesterday', range: [day(y, m, d - 1), day(y, m, d - 1)] },
    { label: 'This week', range: [day(y, m, weekStart), day(y, m, weekStart + 6)] },
    { label: 'Last week', range: [day(y, m, weekStart - 7), day(y, m, weekStart - 1)] },
    { label: 'This month', range: [day(y, m, 1), day(y, m + 1, 0)] },
    { label: 'Last month', range: [day(y, m - 1, 1), day(y, m, 0)] },
    { label: 'This year', range: [day(y, 0, 1), day(y, 11, 31)] },
    { label: 'Last year', range: [day(y - 1, 0, 1), day(y - 1, 11, 31)] },
    { label: 'All time', range: [day(2000, 0, 1), day(y, m, d)] },
  ];
}

const sameDay = (a: Date | null | undefined, b: Date | null | undefined) =>
  !!a && !!b && a.toDateString() === b.toDateString();

/** yyyy-mm-dd for a native date input, in local time. */
export function toIsoDate(date: Date | null | undefined): string {
  if (!date) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** The reverse of toIsoDate; null for an empty or unparsable field. */
export function fromIsoDate(value: string): Date | null {
  const [y, m, d] = value.split('-').map(Number);
  return y && m && d ? new Date(y, m - 1, d) : null;
}

/**
 * baps-calendar-card — Untitled UI "Calendar card" and "Range calendar card":
 * a BAPS calendar in a card with a Cancel / Apply footer.
 *
 * - single: a date field and Today above the calendar (and a time field with
 *   `showTime`, Untitled "Date time picker"); Cancel and Apply share the footer.
 * - range: two months side by side from 768px (one below), start and end date
 *   fields in the footer, and with `showPresets` the nine-preset sidebar from
 *   768px, a wrapping row above the calendar below it (Untitled "Date range
 *   picker with presets").
 *
 * The picked value is a draft until Apply, which emits it; Cancel emits
 * nothing but `dismiss`. Put the card in a baps-popover with
 * `styleClass="baps-calendar-card-popover"` for the dropdown pickers.
 *
 * The calendar itself is baps-datepicker, unchanged: its cells, colours and
 * keyboard grid are the BAPS ones. Only the card shell follows Untitled.
 */
@Component({
  selector: 'baps-calendar-card',
  imports: [BapsDatepicker, BapsButton, FormsModule],
  template: `
    <div class="baps-calendar-card__panel" role="group" [attr.aria-label]="ariaLabel">
      @if (selectionMode === 'range' && showPresets) {
        <div class="baps-calendar-card__presets" role="group" aria-label="Presets">
          @for (preset of presets; track preset.label) {
            <button
              type="button"
              class="baps-calendar-card__preset"
              [class.baps-calendar-card__preset--active]="isActive(preset)"
              [attr.aria-pressed]="isActive(preset)"
              (click)="pickPreset(preset)"
            >
              {{ preset.label }}
            </button>
          }
        </div>
      }
      <div class="baps-calendar-card__main">
        <div class="baps-calendar-card__body">
          @if (selectionMode === 'single') {
            <div class="baps-calendar-card__fields">
              <input
                type="date"
                class="baps-calendar-card__input"
                aria-label="Date"
                #singleField
                [value]="iso(single)"
                (change)="typeSingle(singleField.value)"
              />
              @if (showTime) {
                <input
                  type="time"
                  class="baps-calendar-card__input baps-calendar-card__input--time"
                  aria-label="Time"
                  [(ngModel)]="time"
                />
              }
              <baps-button label="Today" severity="secondary" [outlined]="true" size="small" [brand]="brand" (click)="pickToday()" />
            </div>
          }
          <baps-datepicker
            class="baps-calendar-card__calendar"
            [inline]="true"
            [selectionMode]="selectionMode"
            [numberOfMonths]="months"
            [brand]="brand"
            [ariaLabel]="ariaLabel"
            [(ngModel)]="draft"
          />
        </div>
        <div class="baps-calendar-card__footer">
          @if (selectionMode === 'range') {
            <div class="baps-calendar-card__fields baps-calendar-card__fields--range">
              <input
                type="date"
                class="baps-calendar-card__input"
                aria-label="Start date"
                #startField
                [value]="iso(rangeDraft[0])"
                (change)="typeRange(0, startField.value)"
              />
              <span class="baps-calendar-card__dash" aria-hidden="true">–</span>
              <input
                type="date"
                class="baps-calendar-card__input"
                aria-label="End date"
                #endField
                [value]="iso(rangeDraft[1])"
                (change)="typeRange(1, endField.value)"
              />
            </div>
          }
          <div class="baps-calendar-card__actions">
            <baps-button label="Cancel" severity="secondary" [outlined]="true" [size]="actionSize" [brand]="brand" (click)="dismiss.emit()" />
            <baps-button label="Apply" [size]="actionSize" [brand]="brand" (click)="onApply()" />
          </div>
        </div>
      </div>
    </div>
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/datepicker/_calendar-card.scss'],
  host: {
    '[class.baps-sampark]': "brand === 'sampark'",
    '[class.baps-calendar-card--range]': "selectionMode === 'range'",
  },
})
export class BapsCalendarCard implements OnInit, OnDestroy {
  /** One date, or a start and end. */
  @Input() selectionMode: 'single' | 'range' = 'single';
  /** The value the card opens on; it stays a draft until Apply. */
  @Input() set value(value: BapsCalendarCardValue) {
    this.draft = Array.isArray(value) ? [value[0], value[1]] : value;
    if (value instanceof Date) this.time = `${String(value.getHours()).padStart(2, '0')}:${String(value.getMinutes()).padStart(2, '0')}`;
  }
  /** Range only: the nine presets, a sidebar from 768px and a row above the calendar below. */
  @Input() showPresets = false;
  /** Single only: a time field beside the date; Apply carries the time. */
  @Input() showTime = false;
  /** The day Today and the presets count from. */
  @Input() today = new Date();
  /** Names the card and the calendar inside it. */
  @Input() ariaLabel = 'Calendar';
  @Input() brand: BapsBrand = injectBapsBrand();

  /** Apply was pressed; carries the draft. */
  @Output() readonly apply = new EventEmitter<BapsCalendarCardValue>();
  @Output() readonly dismiss = new EventEmitter<void>();

  draft: BapsCalendarCardValue = null;
  time = '09:00';
  private readonly cdr = inject(ChangeDetectorRef);
  private media?: MediaQueryList;
  private readonly onMedia = () => this.cdr.markForCheck();

  ngOnInit(): void {
    this.media = typeof matchMedia === 'function' ? matchMedia('(min-width: 48rem)') : undefined;
    this.media?.addEventListener('change', this.onMedia);
  }

  /** Range: 2 months from 768px, else 1. */
  get months(): number {
    return this.selectionMode === 'range' && this.media?.matches ? 2 : 1;
  }

  ngOnDestroy(): void {
    this.media?.removeEventListener('change', this.onMedia);
  }

  get presets(): BapsDatePreset[] {
    return bapsDatePresets(this.today);
  }

  /** Untitled's single footer is two md buttons; the range footer uses sm. */
  get actionSize(): 'small' | undefined {
    return this.selectionMode === 'range' ? 'small' : undefined;
  }

  get single(): Date | null {
    return this.draft instanceof Date ? this.draft : null;
  }

  get rangeDraft(): BapsCalendarRange {
    return Array.isArray(this.draft) ? this.draft : [null, null];
  }

  iso(date: Date | null): string {
    return toIsoDate(date);
  }

  isActive(preset: BapsDatePreset): boolean {
    const [start, end] = this.rangeDraft;
    return sameDay(start, preset.range[0]) && sameDay(end, preset.range[1]);
  }

  pickPreset(preset: BapsDatePreset): void {
    this.draft = [preset.range[0], preset.range[1]];
  }

  pickToday(): void {
    const t = this.today;
    this.draft = new Date(t.getFullYear(), t.getMonth(), t.getDate());
  }

  typeSingle(value: string): void {
    this.draft = fromIsoDate(value);
  }

  typeRange(index: 0 | 1, value: string): void {
    const next: BapsCalendarRange = [...this.rangeDraft];
    next[index] = fromIsoDate(value);
    this.draft = next;
  }

  onApply(): void {
    const value = this.draft;
    if (this.showTime && value instanceof Date) {
      const [h, m] = this.time.split(':').map(Number);
      const withTime = new Date(value);
      withTime.setHours(h || 0, m || 0, 0, 0);
      this.apply.emit(withTime);
      return;
    }
    this.apply.emit(value);
  }
}
