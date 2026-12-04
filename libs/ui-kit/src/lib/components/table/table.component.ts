import {
  Component,
  ContentChildren,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  QueryList,
  SimpleChanges,
  ViewChild,
  ViewEncapsulation,
} from '@angular/core';
import type { TrackByFunction } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe, NgTemplateOutlet } from '@angular/common';
import { Table, TableModule } from 'primeng/table';
import type { TableColumnReorderEvent } from 'primeng/table';
import { PrimeTemplate, SharedModule, SortMeta } from 'primeng/api';
import type { ScrollerOptions } from 'primeng/api';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsAvatar } from '../avatar/avatar.component';
import { BapsAvatarGroup } from '../avatar/avatar-group.component';
import { BapsButton } from '../button/button.component';
import { BapsCheckbox } from '../checkbox/checkbox.component';
import { BapsInputText } from '../form-field/directives/input-text.directive';
import { BapsLink } from '../link/link.component';
import { BapsPaginator, type BapsPageEvent } from '../pagination/pagination.component';
import { BapsPriority, type BapsPriorityLevel } from '../priority/priority.component';
import { BapsProgressBar } from '../progress-bar/progress-bar.component';
import { BapsTag } from '../tag/tag.component';
import { BapsToggleSwitch } from '../toggle-switch/toggle-switch.component';
import { BapsSortIcon } from './sort-icon.component';

export type BapsTableCellType =
  | 'text'
  | 'lead'
  | 'link'
  | 'badges'
  | 'input'
  | 'avatar'
  | 'avatar-group'
  | 'progress'
  | 'priority'
  | 'toggle'
  | 'number'
  | 'actions'
  | 'checkbox';

export type BapsTableTagSeverity =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'info'
  | 'warn'
  | 'danger'
  | 'contrast';

export type BapsTableButtonSeverity =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'info'
  | 'warn'
  | 'help'
  | 'danger'
  | 'contrast';

export interface BapsTableRowAction {
  /** Action identifier emitted via `(cellAction)`. */
  action: string;
  /** Optional PrimeIcons class (e.g. `'pi pi-pencil'`, `'pi pi-eye'`). */
  icon?: string;
  /** Optional button label (renders `<baps-button>` when set). */
  label?: string;
  /** Accessible name for icon-only buttons. */
  ariaLabel?: string;
  severity?: BapsTableButtonSeverity;
  outlined?: boolean;
}

export interface BapsTableColumn {
  /** Property key on each row object (and unique column identifier). */
  key: string;
  /** Header text. `label` is accepted as an alias for `baps-table-column-config` compatibility. */
  header?: string;
  label?: string;
  /** Accessible header label when no visible header text is shown. */
  ariaLabel?: string;
  /** Cell renderer type (defaults to `'text'`). */
  type?: BapsTableCellType;
  /** CSS width (e.g. `'21.25rem'`, `'220px'`). */
  width?: string;
  /** Numeric pixel width used to compute cumulative `left` offsets for frozen columns. */
  widthPx?: number;
  sortable?: boolean;
  sortField?: string;
  /** Pin column to `'left'` (`true` also pins left) or `'right'`. */
  frozen?: boolean | 'left' | 'right';
  visible?: boolean;
  locked?: boolean;
  end?: boolean;
  align?: 'left' | 'center' | 'right';
  /** Secondary caption field for `'text'`, `'lead'`, or `'link'` cells. */
  secondaryField?: string;
  /** Avatar initials/label field for `'lead'` or `'avatar'` cells. */
  avatarField?: string;
  /** Optional boolean/icon field for inline icon beside primary text (e.g. recurring sync icon). */
  iconField?: string;
  /** Optional PrimeIcons class for `'badges'` count pill (e.g. `'pi pi-users'`). */
  badgeIcon?: string;
  /** Optional href field for `'link'` cells. */
  hrefField?: string;
  /** Maps tag/status string values to `baps-tag` severity. */
  badgeSeverityMap?: Record<string, BapsTableTagSeverity | undefined>;
  /** Optional overflow count field (e.g. `+2`) for `'badges'` cells. */
  moreField?: string;
  /** Target denominator field for `'progress'` cells with meta (e.g. `1800 / 2000 Families`). */
  progressTargetField?: string;
  /** Unit label shown in progress meta (e.g. `'Families'`). */
  progressUnit?: string;
  /** Placeholder for `'input'` cells. */
  placeholder?: string;
  /** Row actions rendered in `'actions'` cells. */
  actions?: BapsTableRowAction[];
  /** Extra CSS class on `<td>`. */
  className?: string;
  /** Forces tree-spine indentation/connectors on this cell. */
  treeSpine?: boolean;
}

export interface BapsTableCellActionEvent {
  action: string;
  row: Record<string, unknown>;
  rowIndex: number;
  column: BapsTableColumn;
}

export interface BapsTableCellValueChangeEvent {
  value: unknown;
  row: Record<string, unknown>;
  rowIndex: number;
  column: BapsTableColumn;
}

/**
 * baps-table — data table with sorting, filtering, pagination, and selection.
 *
 * Wraps PrimeNG Table. The Sampark SCSS skin (_table-sampark.scss) provides
 * the visual overrides; this wrapper provides the baps-* API surface.
 *
 * Usage relies on PrimeNG's template-driven approach — column definitions
 * are passed via ng-template with pTemplate:
 *
 *   <baps-table [value]="data" [paginator]="true" [rows]="10" brand="sampark">
 *     <ng-template pTemplate="header">
 *       <tr><th pSortableColumn="name">Name <p-sortIcon field="name" /></th></tr>
 *     </ng-template>
 *     <ng-template pTemplate="body" let-row>
 *       <tr><td>{{ row.name }}</td></tr>
 *     </ng-template>
 *   </baps-table>
 *
 * Template-driven features (sticky columns via pFrozenColumn, skeleton
 * loading via pTemplate="loadingbody", row-group headers via
 * pTemplate="groupheader") need TableModule imported by the *consumer*,
 * since the ng-templates are declared in the consumer's component.
 */
@Component({
  selector: 'baps-table',
  imports: [
    TableModule,
    NgTemplateOutlet,
    DecimalPipe,
    FormsModule,
    SharedModule,
    BapsAvatar,
    BapsAvatarGroup,
    BapsButton,
    BapsCheckbox,
    BapsInputText,
    BapsLink,
    BapsPaginator,
    BapsPriority,
    BapsProgressBar,
    BapsTag,
    BapsToggleSwitch,
    BapsSortIcon,
  ],
  template: `
    <p-table
      #pt
      [value]="value"
      [frozenValue]="frozenValue"
      [paginator]="paginator"
      [first]="first"
      [rows]="rows"
      [totalRecords]="totalRecords"
      [rowsPerPageOptions]="rowsPerPageOptions"
      [showCurrentPageReport]="showCurrentPageReport"
      [currentPageReportTemplate]="currentPageReportTemplate"
      [sortMode]="sortMode"
      [sortField]="sortField"
      [sortOrder]="sortOrder!"
      [multiSortMeta]="multiSortMeta!"
      [showInitialSortBadge]="showInitialSortBadge"
      [scrollable]="scrollable"
      [scrollHeight]="scrollHeight"
      [virtualScroll]="virtualScroll"
      [virtualScrollItemSize]="virtualScrollItemSize!"
      [virtualScrollDelay]="virtualScrollDelay ?? PRIME_VIRTUAL_SCROLL_DELAY"
      [virtualScrollOptions]="resolvedVirtualScrollOptions"
      [selectionMode]="selectionMode"
      [(selection)]="selection"
      [loading]="loading"
      [lazy]="lazy"
      [rowHover]="rowHover"
      [rowTrackBy]="rowTrackBy!"
      [globalFilterFields]="globalFilterFields"
      [rowGroupMode]="rowGroupMode!"
      [groupRowsBy]="groupRowsBy"
      [resizableColumns]="resizableColumns"
      [columnResizeMode]="columnResizeMode"
      [reorderableColumns]="reorderableColumns"
      [showGridlines]="showGridlines"
      [stripedRows]="stripedRows"
      [size]="size"
      [responsiveLayout]="responsiveLayout"
      [style]="style"
      [styleClass]="computedStyleClass"
      [tableStyle]="tableStyle"
      [dataKey]="dataKey"
      (onSort)="sortEvent.emit($event)"
      (onPage)="pageEvent.emit($event)"
      (onRowSelect)="rowSelect.emit($event)"
      (onRowUnselect)="rowUnselect.emit($event)"
      (onLazyLoad)="lazyLoad.emit($event)"
      (onColReorder)="colReorder.emit($event)"
      (dragstart)="onProjectedColumnDragStart($event)"
      (dragover)="onProjectedColumnDragOver($event)"
      (dragenter)="onProjectedColumnDragEnter($event)"
      (dragleave)="onProjectedColumnDragLeave($event)"
      (drop)="onProjectedColumnDrop($event)"
      (dragend)="clearProjectedColumnDrag()"
      (selectionChange)="selectionChange.emit($event)"
      (firstChange)="firstChange.emit($event)"
    >
      @for (t of templates; track t) {
        <ng-template
          [pTemplate]="t.getType()"
          let-rowData
          let-columns="columns"
          let-rowIndex="rowIndex"
          let-expanded="expanded"
          let-editing="editing"
          let-frozen="frozen"
          let-rowgroup="rowgroup"
          let-rowspan="rowspan"
        >
          @if (
            t.getType() !== 'body' || !isGroupCollapsed(groupKeyOf(rowData))
          ) {
            <ng-container
              *ngTemplateOutlet="
                t.template;
                context: {
                  $implicit: rowData,
                  columns: columns,
                  rowIndex: rowIndex,
                  expanded: expanded,
                  editing: editing,
                  frozen: frozen,
                  rowgroup: rowgroup,
                  rowspan: rowspan,
                  collapsed: isGroupCollapsed(groupKeyOf(rowData)),
                  toggleGroup: toggleGroupFor(rowData),
                }
              "
            ></ng-container>
          }
        </ng-template>
      }

      @if (columns?.length) {
        @if (!hasTemplate('header')) {
          <ng-template pTemplate="header">
            <tr>
              @for (col of visibleColumns; track col.key; let i = $index) {
                @if (showColumnConfig && col.type === 'actions' && isLastVisibleColumn(i)) {
                  <th
                    class="dt-frozen-right baps-table-config-cell"
                    [style.width]="col.width"
                  >
                    <button
                      type="button"
                      class="baps-table-action"
                      aria-label="Column settings"
                      (click)="columnConfigClick.emit()"
                    >
                      <i class="pi pi-objects-column" aria-hidden="true"></i>
                    </button>
                  </th>
                } @else {
                  <th
                    [class.dt-frozen-left]="isFrozenLeft(col)"
                    [class.dt-frozen-right]="isFrozenRight(col)"
                    [style.left.px]="frozenLeftOffset(i)"
                    [style.width]="col.width"
                    [style.text-align]="headerAlign(col)"
                    [attr.tabindex]="col.sortable ? 0 : null"
                    (click)="col.sortable ? sort(col.sortField || col.key, $event) : null"
                    (keydown.enter)="col.sortable ? sort(col.sortField || col.key, $event) : null"
                  >
                    @if (col.header || col.label) {
                      {{ col.header || col.label }}
                    } @else if (col.ariaLabel) {
                      <span class="p-hidden-accessible">{{ col.ariaLabel }}</span>
                    }
                    @if (col.sortable) {
                      <baps-sort-icon
                        [order]="sortOrderOf(col.sortField || col.key)"
                        [index]="sortIndexOf(col.sortField || col.key)"
                      />
                    }
                  </th>
                }
              }
              @if (showColumnConfig && !hasTrailingActionsColumn) {
                <th class="dt-frozen-right baps-table-config-cell" style="width: 3.5rem">
                  <button
                    type="button"
                    class="baps-table-action"
                    aria-label="Column settings"
                    (click)="columnConfigClick.emit()"
                  >
                    <i class="pi pi-objects-column" aria-hidden="true"></i>
                  </button>
                </th>
              }
            </tr>
          </ng-template>
        }

        @if (!hasTemplate('groupheader') && rowGroupMode === 'subheader') {
          <ng-template pTemplate="groupheader" let-row>
            <tr
              class="baps-table-group-row"
              [class.baps-table-group-collapsed]="isGroupCollapsed(groupKeyOf(row))"
            >
              <td [attr.colspan]="declarativeColSpan">
                <button
                  type="button"
                  class="baps-table-group-toggle"
                  [attr.aria-expanded]="!isGroupCollapsed(groupKeyOf(row))"
                  (click)="toggleGroupFor(row)()"
                >
                  <i class="pi pi-chevron-right" aria-hidden="true"></i>
                  <span>{{ groupKeyOf(row) }}</span>
                  <span class="baps-table-badge baps-table-badge-sm">
                    {{ groupCountOf(groupKeyOf(row)) }}
                    {{ groupCountLabel(groupCountOf(groupKeyOf(row))) }}
                  </span>
                </button>
              </td>
            </tr>
          </ng-template>
        }

        @if (!hasTemplate('body')) {
          <ng-template pTemplate="body" let-row let-rowIndex="rowIndex">
            @if (!isGroupCollapsed(groupKeyOf(row))) {
              <tr [class.baps-table-child-row]="rowGroupMode === 'subheader'">
                @for (col of visibleColumns; track col.key; let i = $index) {
                  <td
                    [class.dt-frozen-left]="isFrozenLeft(col)"
                    [class.dt-frozen-right]="isFrozenRight(col)"
                    [class.baps-table-cell-lead]="col.type === 'lead'"
                    [class.baps-table-cell-center]="isCenteredCell(col)"
                    [class.baps-table-cell-input]="col.type === 'input'"
                    [class.baps-table-cell-num]="col.type === 'number'"
                    [class.baps-table-cell-end]="col.type === 'actions' && !hasSingleIconAction(col)"
                    [class.baps-table-action-cell]="col.type === 'actions' && hasSingleIconAction(col)"
                    [class.spm-name-col]="isTreeSpineCell(col, i)"
                    [class.spm-last-in-group]="isTreeSpineCell(col, i) && isLastRowInGroup(rowIndex)"
                    [class]="col.className || ''"
                    [style.left.px]="frozenLeftOffset(i)"
                  >
                    @switch (col.type || 'text') {
                      @case ('checkbox') {
                        <baps-checkbox
                          [binary]="true"
                          [brand]="brand"
                          [ngModel]="!!row[col.key]"
                          (ngModelChange)="onCellModelChange(col, row, rowIndex, $event)"
                          [inputId]="'baps-tbl-chk-' + col.key + '-' + rowIndex"
                        />
                        <label class="p-hidden-accessible" [for]="'baps-tbl-chk-' + col.key + '-' + rowIndex">
                          {{ col.ariaLabel || 'Select row' }}
                        </label>
                      }
                      @case ('lead') {
                        <div style="display: flex; align-items: center; gap: 0.5rem">
                          <baps-avatar
                            [brand]="brand"
                            variant="secondary"
                            shape="square"
                            [size]="avatarSize"
                            [label]="col.avatarField ? asText(row[col.avatarField]) : initialsOf(row[col.key])"
                          />
                          <span class="baps-table-cell">
                            {{ row[col.key] }}
                            @if (col.secondaryField && row[col.secondaryField]) {
                              <small>{{ row[col.secondaryField] }}</small>
                            }
                          </span>
                        </div>
                      }
                      @case ('link') {
                        <span class="baps-table-cell">
                          <baps-link
                            [brand]="brand"
                            [href]="col.hrefField && row[col.hrefField] ? asText(row[col.hrefField]) : '#'"
                            (click)="emitCellAction('link', row, rowIndex, col)"
                          >
                            {{ row[col.key] }}
                          </baps-link>
                          @if (col.secondaryField && row[col.secondaryField]) {
                            <small>{{ row[col.secondaryField] }}</small>
                          }
                        </span>
                      }
                      @case ('badges') {
                        @if (isArray(row[col.key])) {
                          <span style="display: flex; align-items: center; gap: 0.25rem; flex-wrap: wrap">
                            @for (item of row[col.key]; track item) {
                              <baps-tag
                                [brand]="brand"
                                [value]="asText(item)"
                                [severity]="tagSeverityOf(col, item)"
                              />
                            }
                            @if (col.moreField && row[col.moreField]) {
                              <baps-tag [brand]="brand" [value]="asText(row[col.moreField])" />
                            }
                          </span>
                        } @else if (col.badgeIcon) {
                          <span class="baps-table-badge">
                            <i [class]="'pi ' + col.badgeIcon" aria-hidden="true"></i>{{ row[col.key] }}
                          </span>
                        } @else {
                          <baps-tag
                            [brand]="brand"
                            [value]="asText(row[col.key])"
                            [severity]="tagSeverityOf(col, row[col.key])"
                          />
                        }
                      }
                      @case ('input') {
                        <input
                          bapsInputText
                          [ngModel]="row[col.key]"
                          (ngModelChange)="onCellModelChange(col, row, rowIndex, $event)"
                          [placeholder]="col.placeholder || ''"
                          [attr.aria-label]="col.ariaLabel || col.header || col.label || col.key"
                        />
                      }
                      @case ('avatar') {
                        <baps-avatar
                          [brand]="brand"
                          variant="secondary"
                          shape="square"
                          [size]="avatarSize"
                          [label]="asText(row[col.key])"
                        />
                      }
                      @case ('avatar-group') {
                        <baps-avatargroup [size]="avatarSize">
                          @for (lbl of asStringArray(row[col.key]); track lbl) {
                            <baps-avatar
                              [brand]="brand"
                              variant="secondary"
                              shape="square"
                              [size]="avatarSize"
                              [label]="lbl"
                            />
                          }
                        </baps-avatargroup>
                      }
                      @case ('progress') {
                        @if (col.progressTargetField && row[col.progressTargetField] !== null && row[col.progressTargetField] !== undefined) {
                          <span class="baps-table-progress">
                            <baps-progressbar
                              [brand]="brand"
                              severity="success"
                              [value]="progressPercent(row, col)"
                              [ariaLabel]="row[col.key] + ' of ' + row[col.progressTargetField] + (col.progressUnit ? ' ' + col.progressUnit : '')"
                            />
                            <span class="baps-table-progress-meta">
                              <span>
                                {{ row[col.key] }} / {{ row[col.progressTargetField] }}{{ col.progressUnit ? ' ' + col.progressUnit : '' }}
                              </span>
                              <span>{{ progressPercent(row, col) | number: '1.0-0' }}%</span>
                            </span>
                          </span>
                        } @else {
                          <baps-progressbar
                            [brand]="brand"
                            severity="success"
                            [value]="asNumber(row[col.key])"
                            [ariaLabel]="(row[col.key] ?? 0) + '% complete'"
                          />
                        }
                      }
                      @case ('priority') {
                        <baps-priority
                          [brand]="brand"
                          [level]="priorityLevelOf(row[col.key])"
                        />
                      }
                      @case ('toggle') {
                        <baps-toggleswitch
                          [brand]="brand"
                          size="xs"
                          [ngModel]="!!row[col.key]"
                          (ngModelChange)="onCellModelChange(col, row, rowIndex, $event)"
                          [inputId]="'baps-tbl-tgl-' + col.key + '-' + rowIndex"
                        />
                        <label class="p-hidden-accessible" [for]="'baps-tbl-tgl-' + col.key + '-' + rowIndex">
                          {{ col.ariaLabel || col.header || col.label || col.key }}
                        </label>
                      }
                      @case ('number') {
                        {{ row[col.key] | number }}
                      }
                      @case ('actions') {
                        @if (hasSingleIconAction(col)) {
                          @let act = col.actions![0];
                          <button
                            type="button"
                            class="baps-table-action"
                            [attr.aria-label]="act.ariaLabel || act.label || act.action"
                            (click)="emitCellAction(act.action, row, rowIndex, col)"
                          >
                            <i [class]="act.icon" aria-hidden="true"></i>
                          </button>
                        } @else {
                          <span class="baps-table-cell-end__row">
                            @for (act of col.actions || []; track act.action) {
                              @if (act.label) {
                                <baps-button
                                  [brand]="brand"
                                  [label]="act.label"
                                  [severity]="act.severity || 'secondary'"
                                  [outlined]="act.outlined ?? true"
                                  size="small"
                                  (onClick)="emitCellAction(act.action, row, rowIndex, col)"
                                />
                              } @else if (act.icon) {
                                <button
                                  type="button"
                                  class="baps-table-action"
                                  [attr.aria-label]="act.ariaLabel || act.action"
                                  (click)="emitCellAction(act.action, row, rowIndex, col)"
                                >
                                  <i [class]="act.icon" aria-hidden="true"></i>
                                </button>
                              }
                            }
                          </span>
                        }
                      }
                      @default {
                        <span class="baps-table-cell">
                          @if (col.iconField && row[col.iconField]) {
                            <span style="display: flex; align-items: center; gap: 0.5rem">
                              {{ row[col.key] }}
                              <i class="pi pi-sync" aria-hidden="true"></i>
                            </span>
                          } @else {
                            {{ row[col.key] }}
                          }
                          @if (col.secondaryField && row[col.secondaryField]) {
                            <small>{{ row[col.secondaryField] }}</small>
                          }
                        </span>
                      }
                    }
                  </td>
                }
                @if (showColumnConfig && !hasTrailingActionsColumn) {
                  <td></td>
                }
              </tr>
            }
          </ng-template>
        }

        @if (!hasTemplate('emptymessage')) {
          <ng-template pTemplate="emptymessage">
            <tr class="baps-table-empty">
              <td [attr.colspan]="declarativeColSpan">{{ emptyMessage }}</td>
            </tr>
          </ng-template>
        }
      }
    </p-table>

    @if (showBapsPaginator) {
      <baps-paginator
        [brand]="brand"
        [first]="first"
        [rows]="rows"
        [totalRecords]="totalRecords"
        [rowsPerPageOptions]="rowsPerPageOptions ?? [10, 20, 50]"
        [showCurrentPageReport]="showCurrentPageReport"
        [currentPageReportTemplate]="currentPageReportTemplate"
        [showJumpToPage]="showJumpToPage"
        (pageChange)="onBapsPaginatorChange($event)"
      />
    }
  `,
  encapsulation: ViewEncapsulation.None,
  styles: `
    baps-table {
      display: block;
    }
  `,
  host: {
    '[class.baps-sampark]': "brand === 'sampark'",
  },
})
export class BapsTable implements OnChanges {
  /**
   * The PrimeNG table underneath.
   *
   * Exposed because a consumer's own header markup CANNOT reach it any other
   * way. `pSortableColumn`, `p-sortIcon` and `pSelectableRow` all inject
   * `Table`, and content projected into this wrapper sits under the CONSUMER
   * in the declaration tree rather than under `p-table` — so the lookup walks
   * straight past it and throws NG0201. That is the same element-injector trap
   * that made accordion and tabs ship as directives instead of wrappers; here
   * it is answered by handing the instance out through a template reference
   * rather than through DI:
   *
   *     <baps-table #t sortMode="multiple" [multiSortMeta]="order">
   *       <ng-template pTemplate="header">
   *         <th (click)="t.sort('name', $event)">
   *           Name <baps-sort-icon [order]="t.sortOrderOf('name')"
   *                                [index]="t.sortIndexOf('name')" />
   *         </th>
   *
   * Prefer the three methods below to poking at this directly — they are the
   * supported surface, and they are what the icon needs.
   */
  @ViewChild(Table) table?: Table;
  /** Array of data objects to display. */
  @Input() value: any[] = [];
  /** Rows pinned above the scrollable body (sticky header rows). */
  @Input() frozenValue?: any[];
  @Input() paginator = false;
  /** Index of the first displayed record — two-way via (firstChange). */
  @Input() first = 0;
  @Input() rows = 10;
  @Input() totalRecords = 0;
  @Input() rowsPerPageOptions?: number[];
  @Input() showCurrentPageReport = false;
  @Input() currentPageReportTemplate = '{first} - {last} of {totalRecords}';
  @Input() sortMode: 'single' | 'multiple' = 'single';
  @Input() sortField?: string;
  @Input() sortOrder: number | undefined;
  /**
   * The multi-column sort order, highest priority first — PrimeNG's own
   * SortMeta, so `baps-table-sort-config`'s output drops straight in.
   *
   * Without this input the panel had nowhere to send its result: sortField /
   * sortOrder describe one column, and ctrl-clicking headers was the only way
   * to reach a multi-column order at all.
   */
  @Input() multiSortMeta?: SortMeta[];
  /**
   * Whether a sorted column shows its position in the order.
   *
   * PrimeNG only stamps the badge when this is on, the mode is 'multiple' AND
   * two or more columns are sorted — which is exactly when an order number
   * carries information. The Sampark skin draws the arrow and that badge as one
   * bordered pill; a single sorted column stays a bare arrow.
   */
  @Input() showInitialSortBadge = true;
  @Input() scrollable = false;
  @Input() scrollHeight?: string;
  /** Needs [scrollable]="true", a [scrollHeight] and [virtualScrollItemSize]. */
  @Input() virtualScroll = false;
  @Input() virtualScrollItemSize?: number;
  /** Lazy scroller debounce in milliseconds. Unset keeps PrimeNG's own default. */
  @Input() virtualScrollDelay?: number;
  /** PrimeNG 21's own `virtualScrollDelay`; the spec fails if upstream changes it. */
  protected readonly PRIME_VIRTUAL_SCROLL_DELAY = 250;
  /** Additional PrimeNG scroller options for large, virtualised datasets. */
  @Input() virtualScrollOptions?: ScrollerOptions;
  /** Preserve the virtual viewport when the value changes instead of resetting to the first row. */
  @Input() keepScrollPosition = false;
  @Input() selectionMode?: 'single' | 'multiple' | null;
  @Input() selection: any;
  @Input() loading = false;
  @Input() lazy = false;
  /** Row hover highlight. PrimeNG also enables it implicitly when selectable. */
  @Input() rowHover = true;
  /** trackBy for the row ngFor — pass the app's existing trackBy function. */
  @Input() rowTrackBy?: TrackByFunction<any>;
  @Input() globalFilterFields?: string[];
  /** 'subheader' needs pTemplate="groupheader"; 'rowspan' merges cells. */
  @Input() rowGroupMode?: 'subheader' | 'rowspan';
  @Input() groupRowsBy?: any;
  /** Enables wrapper-owned collapse state for subheader groups. */
  @Input() collapsibleGroups = false;
  /** Group keys hidden initially or by controlled updates. */
  @Input() collapsedGroupKeys: readonly string[] = [];
  @Input() resizableColumns = false;
  @Input() columnResizeMode: 'fit' | 'expand' = 'fit';
  @Input() reorderableColumns = false;
  @Input() showGridlines = false;
  /** Off by default — the Sampark Figma spec has flat white rows. */
  @Input() stripedRows = false;
  @Input() size?: 'small' | 'large';
  @Input() responsiveLayout: 'scroll' | 'stack' = 'scroll';
  @Input() style?: Record<string, string | number>;
  @Input() styleClass?: string;
  @Input() tableStyle?: Record<string, string | number>;
  @Input() dataKey?: string;
  @Input() brand: BapsBrand = injectBapsBrand();
  /** Declarative column definitions for template-free `<baps-table [value] [columns]>` usage. */
  @Input() columns?: BapsTableColumn[];
  /** Renders the column-config trigger button in the trailing header cell. */
  @Input() showColumnConfig = false;
  /** Empty state text shown when `columns` is used without a custom `emptymessage` template. */
  @Input() emptyMessage = 'No records found';
  /** Singular/plural suffix for the declarative group count badge (e.g. `['Project', 'Projects']`). */
  @Input() groupLabelSuffix?: [string, string];
  /** Renders `<baps-paginator>` below the table (Sampark FullListingPage style). */
  @Input() showBapsPaginator = false;
  /** Shows the Go-to-page input in `<baps-paginator>` when `showBapsPaginator` is true. */
  @Input() showJumpToPage = true;

  /**
   * Sort by one column, replacing any existing order.
   *
   * Deliberately single-column: multi-column order is reached through
   * `baps-table-sort-config`, where the priority is visible and draggable,
   * not by holding a modifier nobody is told about. Passing the event through
   * lets PrimeNG honour ctrl/meta-click for anyone who does want it — in
   * 'multiple' mode a plain click already resets the order to this column.
   */
  sort(field: string, event?: Event): void {
    this.table?.sort({ originalEvent: event ?? new MouseEvent('click'), field });
  }

  /**
   * 1 ascending, -1 descending, 0 unsorted — the shape baps-sort-icon wants.
   *
   * Read off the INPUTS, not off the PrimeNG instance. The header template is
   * evaluated during the consumer's change detection, and asking a ViewChild
   * for it returned 0 for every column even while multiSortMeta plainly held
   * one — the inputs are the source of truth the consumer already owns, so
   * they are what the icon should follow.
   */
  sortOrderOf(field: string): 1 | -1 | 0 {
    if (this.sortMode === 'single') {
      return this.sortField === field ? ((this.sortOrder as 1 | -1) ?? 0) : 0;
    }
    const meta = this.multiSortMeta?.find((m) => m.field === field);
    return meta ? ((meta.order as 1 | -1) ?? 0) : 0;
  }

  /**
   * 1-based position in the multi-column order, or 0 when the badge should not
   * show. Mirrors PrimeNG's own rule: only in 'multiple' mode, and only once
   * MORE THAN ONE column is sorted — an order number on a single sorted column
   * says nothing.
   */
  sortIndexOf(field: string): number {
    const meta = this.multiSortMeta;
    if (this.sortMode !== 'multiple' || !meta || meta.length < 2) return 0;
    const i = meta.findIndex((m) => m.field === field);
    return i === -1 ? 0 : i + 1;
  }

  @Output() sortEvent = new EventEmitter<any>();
  @Output() pageEvent = new EventEmitter<any>();
  @Output() rowSelect = new EventEmitter<any>();
  @Output() rowUnselect = new EventEmitter<any>();
  @Output() lazyLoad = new EventEmitter<any>();
  @Output() selectionChange = new EventEmitter<any>();
  @Output() firstChange = new EventEmitter<number>();
  @Output() colReorder = new EventEmitter<TableColumnReorderEvent>();
  @Output() collapsedGroupKeysChange = new EventEmitter<string[]>();
  @Output() columnConfigClick = new EventEmitter<void>();
  @Output() cellAction = new EventEmitter<BapsTableCellActionEvent>();
  @Output() cellValueChange = new EventEmitter<BapsTableCellValueChangeEvent>();

  @ContentChildren(PrimeTemplate) templates!: QueryList<PrimeTemplate>;

  /** Stable options reference: PrimeNG setters must not receive a new object every change pass. */
  resolvedVirtualScrollOptions?: ScrollerOptions;
  private collapsedGroups = new Set<string>();
  private readonly groupToggleCallbacks = new Map<string, () => void>();
  private draggedHeader?: HTMLTableCellElement;
  private dropHeader?: HTMLTableCellElement;
  private dropAfter = false;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['virtualScrollOptions'] || changes['keepScrollPosition']) {
      this.resolvedVirtualScrollOptions = this.keepScrollPosition
        ? { ...this.virtualScrollOptions, autoSize: false }
        : this.virtualScrollOptions;
    }

    if (changes['collapsedGroupKeys']) {
      this.collapsedGroups = new Set(this.collapsedGroupKeys);
    }

    if (
      changes['value'] &&
      !changes['value'].firstChange &&
      this.virtualScroll &&
      !this.keepScrollPosition
    ) {
      setTimeout(() => this.table?.resetScrollTop());
    }
  }

  /** The grouping value for a row, normalised to the public string-key contract. */
  groupKeyOf(row: unknown): string {
    if (!row || typeof this.groupRowsBy !== 'string') return '';
    const value = (row as Record<string, unknown>)[this.groupRowsBy];
    return String(value ?? '');
  }

  /** Whether the projected body template should be suppressed for this group. */
  isGroupCollapsed(key: string): boolean {
    return this.collapsibleGroups && this.collapsedGroups.has(key);
  }

  /** Toggle function supplied to the projected group-header template context. */
  toggleGroupFor(row: unknown): () => void {
    const key = this.groupKeyOf(row);
    let callback = this.groupToggleCallbacks.get(key);
    if (!callback) {
      callback = () => this.toggleGroup(key);
      this.groupToggleCallbacks.set(key, callback);
    }
    return callback;
  }

  private toggleGroup(key: string): void {
    if (!this.collapsibleGroups) return;
    if (this.collapsedGroups.has(key)) this.collapsedGroups.delete(key);
    else this.collapsedGroups.add(key);
    this.collapsedGroupKeysChange.emit([...this.collapsedGroups]);
  }

  /**
   * PrimeNG's pReorderableColumn directive injects its parent p-table and
   * therefore cannot be used from a consumer-owned projected header template.
   * A projected header opts into the same behaviour with the native
   * `draggable="true"` attribute. The wrapper then emits its existing
   * `colReorder` event and the consumer remains the owner of its column array.
   */
  onProjectedColumnDragStart(event: DragEvent): void {
    if (!this.reorderableColumns) return;
    const header = this.reorderableHeaderOf(event.target);
    if (!header) return;

    this.draggedHeader = header;
    header.classList.add('baps-table-column-dragging');
    event.dataTransfer?.setData('text/plain', 'baps-table-column');
    if (event.dataTransfer) event.dataTransfer.effectAllowed = 'move';
  }

  onProjectedColumnDragOver(event: DragEvent): void {
    if (!this.draggedHeader || !this.reorderableHeaderOf(event.target)) return;
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
  }

  onProjectedColumnDragEnter(event: DragEvent): void {
    if (!this.draggedHeader) return;
    const header = this.reorderableHeaderOf(event.target);
    if (!header || header === this.draggedHeader) return;

    this.clearDropCue();
    this.dropHeader = header;
    const bounds = header.getBoundingClientRect();
    this.dropAfter = event.clientX > bounds.left + bounds.width / 2;
    header.classList.add(
      this.dropAfter
        ? 'baps-table-column-drop-after'
        : 'baps-table-column-drop-before',
    );
  }

  onProjectedColumnDragLeave(event: DragEvent): void {
    const header = this.reorderableHeaderOf(event.target);
    if (!header || header !== this.dropHeader) return;
    const next = event.relatedTarget;
    if (next instanceof Node && header.contains(next)) return;
    this.clearDropCue();
  }

  onProjectedColumnDrop(event: DragEvent): void {
    if (!this.draggedHeader) return;
    const target = this.reorderableHeaderOf(event.target) ?? this.dropHeader;
    if (!target || target === this.draggedHeader) {
      this.clearProjectedColumnDrag();
      return;
    }

    event.preventDefault();
    const headers = this.projectedReorderHeaders();
    const dragIndex = headers.indexOf(this.draggedHeader);
    const targetIndex = headers.indexOf(target);
    if (dragIndex === -1 || targetIndex === -1) {
      this.clearProjectedColumnDrag();
      return;
    }

    let dropIndex = targetIndex + (this.dropAfter ? 1 : 0);
    if (dragIndex < dropIndex) dropIndex -= 1;
    if (dragIndex !== dropIndex) this.colReorder.emit({ dragIndex, dropIndex });
    this.clearProjectedColumnDrag();
  }

  clearProjectedColumnDrag(): void {
    this.draggedHeader?.classList.remove('baps-table-column-dragging');
    this.draggedHeader = undefined;
    this.clearDropCue();
  }

  private reorderableHeaderOf(
    target: EventTarget | null,
  ): HTMLTableCellElement | undefined {
    if (!(target instanceof Element)) return undefined;
    const header = target.closest<HTMLTableCellElement>('th[draggable="true"]');
    const head = this.tableHead();
    return header && head?.contains(header) ? header : undefined;
  }

  private projectedReorderHeaders(): HTMLTableCellElement[] {
    return [
      ...(this.tableHead()?.querySelectorAll<HTMLTableCellElement>(
        'th[draggable="true"]',
      ) ?? []),
    ];
  }

  private tableHead(): HTMLTableSectionElement | null {
    return (
      this.table?.el.nativeElement.querySelector('.p-datatable-thead') ?? null
    );
  }

  private clearDropCue(): void {
    this.dropHeader?.classList.remove(
      'baps-table-column-drop-before',
      'baps-table-column-drop-after',
    );
    this.dropHeader = undefined;
    this.dropAfter = false;
  }

  get computedStyleClass(): string {
    return this.styleClass || '';
  }

  get visibleColumns(): BapsTableColumn[] {
    return (this.columns ?? []).filter((c) => c.visible !== false);
  }

  get hasTrailingActionsColumn(): boolean {
    const cols = this.visibleColumns;
    return cols.length > 0 && cols[cols.length - 1].type === 'actions';
  }

  get declarativeColSpan(): number {
    const extra = this.showColumnConfig && !this.hasTrailingActionsColumn ? 1 : 0;
    return Math.max(1, this.visibleColumns.length + extra);
  }

  get avatarSize(): 's' | 'm' {
    return this.size === 'small' ? 's' : 'm';
  }

  hasTemplate(type: string): boolean {
    return Boolean(this.templates?.some((t) => t.getType() === type));
  }

  isLastVisibleColumn(index: number): boolean {
    return index === this.visibleColumns.length - 1;
  }

  isFrozenLeft(col: BapsTableColumn): boolean {
    return col.frozen === true || col.frozen === 'left';
  }

  isFrozenRight(col: BapsTableColumn): boolean {
    return col.frozen === 'right';
  }

  frozenLeftOffset(index: number): number | null {
    const cols = this.visibleColumns;
    const col = cols[index];
    if (!col || !this.isFrozenLeft(col)) return null;
    let left = 0;
    for (let i = 0; i < index; i++) {
      if (this.isFrozenLeft(cols[i])) {
        left += cols[i].widthPx ?? 0;
      }
    }
    return left;
  }

  headerAlign(col: BapsTableColumn): string | null {
    if (col.align) return col.align;
    return col.type === 'number' ? 'right' : null;
  }

  isCenteredCell(col: BapsTableColumn): boolean {
    return (
      col.align === 'center' ||
      col.type === 'checkbox' ||
      col.type === 'avatar' ||
      col.type === 'avatar-group' ||
      col.type === 'priority' ||
      col.type === 'toggle'
    );
  }

  hasSingleIconAction(col: BapsTableColumn): boolean {
    const acts = col.actions ?? [];
    return acts.length === 1 && !acts[0].label && Boolean(acts[0].icon);
  }

  isTreeSpineCell(col: BapsTableColumn, index: number): boolean {
    if (col.treeSpine) return true;
    return this.rowGroupMode === 'subheader' && this.collapsibleGroups && index === 0;
  }

  isLastRowInGroup(rowIndex: number): boolean {
    if (this.rowGroupMode !== 'subheader' || !this.value?.length) return false;
    const currentKey = this.groupKeyOf(this.value[rowIndex]);
    const nextRow = this.value[rowIndex + 1];
    return !nextRow || this.groupKeyOf(nextRow) !== currentKey;
  }

  groupCountOf(key: string): number {
    if (!this.value?.length) return 0;
    return this.value.filter((r) => this.groupKeyOf(r) === key).length;
  }

  groupCountLabel(count: number): string {
    if (!this.groupLabelSuffix) return '';
    return count === 1 ? this.groupLabelSuffix[0] : this.groupLabelSuffix[1];
  }

  onCellModelChange(
    col: BapsTableColumn,
    row: Record<string, unknown>,
    rowIndex: number,
    nextValue: unknown,
  ): void {
    row[col.key] = nextValue;
    this.cellValueChange.emit({ value: nextValue, row, rowIndex, column: col });
  }

  emitCellAction(
    action: string,
    row: Record<string, unknown>,
    rowIndex: number,
    column: BapsTableColumn,
  ): void {
    this.cellAction.emit({ action, row, rowIndex, column });
  }

  onBapsPaginatorChange(event: BapsPageEvent): void {
    this.first = event.first;
    this.rows = event.rows;
    this.firstChange.emit(event.first);
    this.pageEvent.emit(event);
  }

  asText(value: unknown): string {
    return value == null ? '' : String(value);
  }

  asNumber(value: unknown): number {
    const n = Number(value ?? 0);
    return Number.isFinite(n) ? n : 0;
  }

  isArray(value: unknown): value is unknown[] {
    return Array.isArray(value);
  }

  asStringArray(value: unknown): string[] {
    return Array.isArray(value) ? value.map((v) => String(v)) : [];
  }

  initialsOf(value: unknown): string {
    const text = this.asText(value).trim();
    if (!text) return '';
    const parts = text.split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  tagSeverityOf(col: BapsTableColumn, value: unknown): BapsTableTagSeverity | undefined {
    return col.badgeSeverityMap?.[this.asText(value)];
  }

  progressPercent(row: Record<string, unknown>, col: BapsTableColumn): number {
    const done = this.asNumber(row[col.key]);
    const target = col.progressTargetField ? this.asNumber(row[col.progressTargetField]) : 100;
    return target > 0 ? (done / target) * 100 : 0;
  }

  priorityLevelOf(value: unknown): BapsPriorityLevel {
    if (value === true || value === 'high') return 'high';
    if (value === 'medium') return 'medium';
    if (value === 'low') return 'low';
    return 'none';
  }
}
