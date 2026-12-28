import {
  Component,
  ElementRef,
  Input,
  ViewChild,
  ViewEncapsulation,
} from '@angular/core';
import type { MenuItem as PrimeMenuItem } from 'primeng/api';
import { Menu } from 'primeng/menu';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsInputText } from '../form-field/directives/input-text.directive';
import {
  BapsMenuRow,
  hasRichMenuRows,
  type BapsMenuRowFields,
} from './menu-row.component';

export type {
  BapsMenuRowFields,
  BapsMenuSelectionIndicator,
} from './menu-row.component';

type BapsMenuModelItemBase = Pick<
  PrimeMenuItem,
  | 'label'
  | 'visible'
  | 'icon'
  | 'styleClass'
  | 'routerLink'
  | 'command'
  | 'disabled'
  | 'separator'
>;

/**
 * The menu-item keys approved from measured consumer usage, plus the Untitled
 * dropdown fields (shortcut, description, avatarUrl, imageUrl). Selection is
 * not offered here: PrimeNG Menu cannot mark a row menuitemcheckbox, so a
 * checkable list is composed from baps-menu-item (CheckboxMenu story), or is
 * a baps-context-menu, which can.
 */
export interface BapsMenuModelItem
  extends BapsMenuModelItemBase,
    Omit<BapsMenuRowFields, 'checked' | 'selectionIndicator' | 'sectionHeader' | 'label' | 'icon'> {
  items?: BapsMenuModelItem[];
}

/**
 * baps-menu — a popup (or inline) navigation / command menu.
 *
 * Wraps PrimeNG Menu. Submenus are supported: any `MenuItem` with an `items`
 * array renders as a submenu header with a nested group. Items with
 * `visible: false` do not render (the most-used key after `label`).
 *
 * The panel portals to `<body>` by default when used as a popup, so the brand
 * rides on the panel's own class list — exactly the same pattern as
 * `baps-popover` and `baps-toast`.
 *
 * Rows that use an Untitled field (shortcut, description, avatarUrl,
 * imageUrl) are drawn by the kit's row template. A model without them keeps
 * PrimeNG's own row, so `routerLink` rows are untouched; a rich row links
 * with `url` only.
 */
@Component({
  selector: 'baps-menu',
  imports: [Menu, BapsMenuRow, BapsInputText],
  template: `
    <p-menu
      [model]="visibleModel"
      [popup]="popup"
      [appendTo]="appendTo ?? 'body'"
      [ariaLabel]="ariaLabel"
      [styleClass]="panelClass"
      (onShow)="focusFilter()"
    >
      <!-- PrimeNG renders this above the list, outside role="menu". It is
           always declared so a projected header needs no input; an empty
           start area is invisible (the padding keys off :has(> *)). -->
      <ng-template #start>
        @if (header) {
          <span class="baps-menu-header">{{ header }}</span>
        }
        <ng-content select="[bapsMenuHeader]"></ng-content>
        @if (filter) {
          <span class="baps-menu-search">
            <svg class="baps-menu-search__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              #filterInput
              bapsInputText
              type="search"
              class="baps-menu-search__input"
              [brand]="brand"
              [placeholder]="filterPlaceholder"
              [attr.aria-label]="filterPlaceholder"
              [value]="query"
              (input)="onQuery($any($event.target).value)"
              (keydown.arrowdown)="$event.preventDefault(); focusList()"
            />
          </span>
        }
      </ng-template>
      @if (rich) {
        <ng-template #item let-item>
          <a class="p-menu-item-link baps-menu-row" [class.baps-menu-row--header]="item.sectionHeader" tabindex="-1" [attr.href]="item.url ?? null" [attr.target]="item.target ?? null"><baps-menu-row [row]="item" prefix="p-menu" /></a>
        </ng-template>
      }
    </p-menu>
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/menu/_menu.scss'],
})
export class BapsMenu {
  @ViewChild(Menu) private readonly menu?: Menu;
  @ViewChild('filterInput') private readonly filterInput?: ElementRef<HTMLInputElement>;

  /** Menu items. Nested `items` arrays render submenus. */
  @Input()
  set model(value: BapsMenuModelItem[] | undefined) {
    this._model = value;
    this.rich = hasRichMenuRows(value);
    this.applyFilter();
  }
  get model(): BapsMenuModelItem[] | undefined {
    return this._model;
  }
  private _model?: BapsMenuModelItem[];
  /** Show as a popup anchored to the triggering event. */
  @Input() popup = false;
  /**
   * 'body' by default, NOT PrimeNG's 'self'. Rendered inline the panel is
   * clipped by any ancestor with `overflow` or a `transform`.
   */
  @Input() appendTo: unknown = 'body';
  /**
   * Plain heading row above the items (Untitled "_Dropdown list header",
   * Type=Header). For the avatar header, project content instead:
   * `<baps-avatar-label-group bapsMenuHeader name="…" supportingText="…" />`.
   */
  @Input() header?: string;
  /**
   * Untitled "Search" dropdown: a search field above the items that keeps
   * the rows whose label contains the text (case-insensitive). A submenu
   * group stays while any of its rows match. Arrow down moves into the list.
   */
  @Input() filter = false;
  /** Placeholder and accessible name of the search field. */
  @Input() filterPlaceholder = 'Search';
  /** Accessible name of the list. */
  @Input() ariaLabel = 'Menu';
  /** Extra class(es) for the menu panel. */
  @Input() styleClass?: string;
  /** Visual skin: 'mybky' (default) or 'sampark'. */
  @Input() brand: BapsBrand = injectBapsBrand();

  protected query = '';
  protected visibleModel?: BapsMenuModelItem[];
  protected rich = false;

  protected onQuery(value: string): void {
    this.query = value;
    this.applyFilter();
  }

  /** Recomputed only on a model or query change, so p-menu keeps its rows. */
  private applyFilter(): void {
    const q = this.query.trim().toLowerCase();
    this.visibleModel = q ? filterMenuItems(this.model ?? [], q) : this.model;
  }

  protected focusFilter(): void {
    if (this.filter) setTimeout(() => this.filterInput?.nativeElement.focus());
  }

  protected focusList(): void {
    this.menu?.listViewChild()?.nativeElement.focus();
  }

  /**
   * The panel is portalled out of this host, so the brand cannot be carried by
   * a host class — it rides along on the panel's own class list instead.
   * `baps-menu-panel` is what _menu.scss roots every rule at.
   */
  protected get panelClass(): string {
    const brandClass =
      this.brand === 'sampark' ? 'baps-ds-sampark baps-menu-sampark' : '';
    return ['baps-menu-panel', brandClass, this.styleClass]
      .filter(Boolean)
      .join(' ');
  }

  /** Open (or close) the popup menu against the event that triggered it. */
  toggle(event: Event): void {
    this.menu?.toggle(event);
  }
}

/** Rows whose label contains `q` (already lower-cased); groups keep matching rows. */
export function filterMenuItems(
  items: BapsMenuModelItem[],
  q: string,
): BapsMenuModelItem[] {
  const out: BapsMenuModelItem[] = [];
  for (const item of items) {
    if (item.separator) continue;
    if (item.items) {
      const kept = filterMenuItems(item.items, q);
      if (kept.length) out.push({ ...item, items: kept });
    } else if (item.label?.toLowerCase().includes(q)) {
      out.push(item);
    }
  }
  return out;
}
