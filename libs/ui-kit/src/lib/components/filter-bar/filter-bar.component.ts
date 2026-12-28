import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  Output,
  ViewChild,
  ViewEncapsulation,
  inject,
} from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsIcon } from '../icon/icon.component';

/**
 * baps-filter-bar — the row above a table or list that narrows it.
 *
 * Untitled UI "Filter bars": a leading group (tabs as a button group, a
 * search field, date filters, dropdowns), and a trailing group with the
 * Filters dropdown trigger, its applied-count badge and "Clear all". The bar
 * owns layout and the Filters dropdown; the controls are kit components you
 * project:
 *
 *   [bapsFilterBarStart]    leading controls: baps-button-group tabs, search, selects
 *   [bapsFilterBarEnd]      trailing controls before the Filters button (date picker, export)
 *   [bapsFilterBarPanel]    the Filters dropdown body (e.g. baps-filter-rows)
 *   [bapsFilterBarApplied]  a row of applied-filter tags under the bar
 *
 * The dropdown is a disclosure: the trigger carries aria-expanded and
 * aria-controls; Escape or a click outside closes it and Escape returns
 * focus to the trigger.
 *
 *   <baps-filter-bar [appliedCount]="2" [(filtersOpen)]="open" (clearAll)="reset()">
 *     <baps-iconfield bapsFilterBarStart>…search…</baps-iconfield>
 *     <baps-filter-rows bapsFilterBarPanel [fields]="fields" [(rows)]="rows" />
 *   </baps-filter-bar>
 */
@Component({
  selector: 'baps-filter-bar',
  imports: [BapsIcon],
  template: `
    <div class="baps-filter-bar__bar" role="group" [attr.aria-label]="ariaLabel">
      <div class="baps-filter-bar__start"><ng-content select="[bapsFilterBarStart]" /></div>
      <div class="baps-filter-bar__end">
        <ng-content select="[bapsFilterBarEnd]" />
        @if (filtersButton) {
          <div class="baps-filter-bar__dropdown">
            <button
              #trigger
              type="button"
              class="baps-filter-bar__trigger"
              [class.baps-filter-bar__trigger--applied]="appliedCount > 0"
              [attr.aria-expanded]="filtersOpen"
              [attr.aria-controls]="panelId"
              [disabled]="disabled"
              (click)="setOpen(!filtersOpen)"
            >
              <baps-icon name="filter" [size]="20" />
              <span>{{ filtersLabel }}</span>
              @if (appliedCount > 0) {
                <span class="baps-filter-bar__count" aria-hidden="true">{{ appliedCount }}</span>
                <span class="baps-filter-bar__sr">, {{ appliedCount }} applied</span>
              }
            </button>
            <div class="baps-filter-bar__panel" role="group" [id]="panelId" [attr.aria-label]="filtersLabel" [hidden]="!filtersOpen">
              <ng-content select="[bapsFilterBarPanel]" />
            </div>
          </div>
        }
        @if (clearable && appliedCount > 0) {
          <button type="button" class="baps-filter-bar__clear" [disabled]="disabled" (click)="clearAll.emit()">{{ clearLabel }}</button>
        }
      </div>
    </div>
    <div class="baps-filter-bar__applied"><ng-content select="[bapsFilterBarApplied]" /></div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/filter-bar/_filter-bar.scss'],
  host: {
    '[class.baps-sampark]': "brand === 'sampark'",
    '[class.baps-filter-bar--open]': 'filtersOpen',
  },
})
export class BapsFilterBar {
  private static nextId = 0;
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Show the Filters dropdown trigger. */
  @Input() filtersButton = true;
  @Input() filtersLabel = 'Filters';
  /** Whether the Filters dropdown is open. Two-way: [(filtersOpen)]. */
  @Input() filtersOpen = false;
  /** How many filters are applied: drawn as a count on the trigger, and enables Clear all. */
  @Input() appliedCount = 0;
  /** Show "Clear all" while filters are applied. */
  @Input() clearable = true;
  @Input() clearLabel = 'Clear all';
  @Input() ariaLabel = 'Filters';
  @Input() disabled = false;
  @Input() brand: BapsBrand = injectBapsBrand();

  @Output() readonly filtersOpenChange = new EventEmitter<boolean>();
  /** Clear all was pressed; reset your filters and appliedCount. */
  @Output() readonly clearAll = new EventEmitter<void>();

  @ViewChild('trigger') private trigger?: ElementRef<HTMLButtonElement>;

  readonly panelId = `baps-filter-bar-panel-${BapsFilterBar.nextId++}`;

  setOpen(open: boolean): void {
    if (open === this.filtersOpen) return;
    this.filtersOpen = open;
    this.filtersOpenChange.emit(open);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.filtersOpen) return;
    const dropdown = this.host.nativeElement.querySelector('.baps-filter-bar__dropdown');
    if (dropdown && !event.composedPath().includes(dropdown)) this.setOpen(false);
  }

  @HostListener('keydown.escape')
  onEscape(): void {
    if (!this.filtersOpen) return;
    this.setOpen(false);
    this.trigger?.nativeElement.focus();
  }
}
