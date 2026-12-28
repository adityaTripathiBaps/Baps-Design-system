import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, ViewEncapsulation } from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsIcon } from '../icon/icon.component';

export interface BapsFilterOption {
  label: string;
  value: string;
}

/** A field a row can filter on. With `options` the value is a select; otherwise a text or date input. */
export interface BapsFilterField extends BapsFilterOption {
  options?: BapsFilterOption[];
  /** Input type for a free value. Default text. */
  type?: 'text' | 'date' | 'number';
  /** Operators for this field. Default BAPS_FILTER_OPERATORS. */
  operators?: BapsFilterOption[];
}

/** One condition: field, operator, value. */
export interface BapsFilterRow {
  field: string;
  operator: string;
  value: string;
}

export const BAPS_FILTER_OPERATORS: BapsFilterOption[] = [
  { label: 'is', value: 'is' },
  { label: 'is not', value: 'is-not' },
  { label: 'contains', value: 'contains' },
];

/** A new row on `fields[0]` with its first operator and an empty value. */
export function bapsNewFilterRow(fields: readonly BapsFilterField[]): BapsFilterRow {
  const field = fields[0];
  return { field: field?.value ?? '', operator: (field?.operators ?? BAPS_FILTER_OPERATORS)[0].value, value: '' };
}

/**
 * baps-filter-rows — Untitled UI "advanced filter" rows: Where / and, then
 * field, operator and value, a remove button per row and "Add filter".
 *
 * Native selects and inputs, so every row is keyboard and screen reader
 * ready without a popup to manage; each control is named with its row
 * number ("Field, filter 2"). Changing the field resets the operator and
 * value. The rows are yours: bind [(rows)].
 *
 *   <baps-filter-rows [fields]="fields" [(rows)]="rows" />
 */
@Component({
  selector: 'baps-filter-rows',
  imports: [BapsIcon],
  template: `
    <div class="baps-filter-rows__list" role="group" [attr.aria-label]="ariaLabel">
      @for (row of rows; track $index; let i = $index) {
        @let field = fieldOf(row);
        <div class="baps-filter-rows__row">
          <span class="baps-filter-rows__join">{{ i === 0 ? whereLabel : joinLabel }}</span>
          <select class="baps-filter-rows__control" [attr.aria-label]="'Field, filter ' + (i + 1)" [disabled]="disabled" #f (change)="setField(i, f.value)">
            @for (opt of fields; track opt.value) {
              <option [value]="opt.value" [selected]="opt.value === row.field">{{ opt.label }}</option>
            }
          </select>
          <select class="baps-filter-rows__control" [attr.aria-label]="'Operator, filter ' + (i + 1)" [disabled]="disabled" #o (change)="patch(i, { operator: o.value })">
            @for (opt of field?.operators ?? operators; track opt.value) {
              <option [value]="opt.value" [selected]="opt.value === row.operator">{{ opt.label }}</option>
            }
          </select>
          @if (field?.options; as options) {
            <select class="baps-filter-rows__control baps-filter-rows__value" [attr.aria-label]="'Value, filter ' + (i + 1)" [disabled]="disabled" #v (change)="patch(i, { value: v.value })">
              <option value="" [selected]="!row.value">{{ valuePlaceholder }}</option>
              @for (opt of options; track opt.value) {
                <option [value]="opt.value" [selected]="opt.value === row.value">{{ opt.label }}</option>
              }
            </select>
          } @else {
            <input
              class="baps-filter-rows__control baps-filter-rows__value"
              [type]="field?.type ?? 'text'"
              [attr.aria-label]="'Value, filter ' + (i + 1)"
              [placeholder]="valuePlaceholder"
              [disabled]="disabled"
              [value]="row.value"
              #t
              (change)="patch(i, { value: t.value })"
            />
          }
          <button type="button" class="baps-filter-rows__remove" [attr.aria-label]="'Remove filter ' + (i + 1)" [disabled]="disabled" (click)="remove(i)">
            <baps-icon name="x" [size]="16" />
          </button>
        </div>
      }
    </div>
    <button type="button" class="baps-filter-rows__add" [disabled]="disabled || (maxRows !== undefined && rows.length >= maxRows)" (click)="add()">
      <baps-icon name="plus" [size]="16" />
      {{ addLabel }}
    </button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/filter-bar/_filter-bar.scss'],
  host: {
    '[class.baps-sampark]': "brand === 'sampark'",
  },
})
export class BapsFilterRows {
  @Input() fields: BapsFilterField[] = [];
  @Input() rows: BapsFilterRow[] = [];
  /** Operators for fields that do not name their own. */
  @Input() operators: BapsFilterOption[] = BAPS_FILTER_OPERATORS;
  @Input() whereLabel = 'Where';
  /** Word before every row after the first. */
  @Input() joinLabel = 'and';
  @Input() addLabel = 'Add filter';
  @Input() valuePlaceholder = 'Any';
  @Input() maxRows?: number;
  @Input() ariaLabel = 'Filter conditions';
  @Input() disabled = false;
  @Input() brand: BapsBrand = injectBapsBrand();

  @Output() readonly rowsChange = new EventEmitter<BapsFilterRow[]>();

  fieldOf(row: BapsFilterRow): BapsFilterField | undefined {
    return this.fields.find((f) => f.value === row.field);
  }

  setField(i: number, field: string): void {
    const def = this.fields.find((f) => f.value === field);
    this.patch(i, { field, operator: (def?.operators ?? this.operators)[0]?.value ?? '', value: '' });
  }

  patch(i: number, change: Partial<BapsFilterRow>): void {
    this.emit(this.rows.map((r, j) => (j === i ? { ...r, ...change } : r)));
  }

  add(): void {
    const row = bapsNewFilterRow(this.fields);
    if (!this.fields.length) return;
    this.emit([...this.rows, { ...row, operator: (this.fields[0].operators ?? this.operators)[0]?.value ?? row.operator }]);
  }

  remove(i: number): void {
    this.emit(this.rows.filter((_, j) => j !== i));
  }

  private emit(rows: BapsFilterRow[]): void {
    this.rows = rows;
    this.rowsChange.emit(rows);
  }
}
