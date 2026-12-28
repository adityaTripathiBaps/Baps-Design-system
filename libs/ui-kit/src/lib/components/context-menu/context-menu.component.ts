import {
  AfterViewInit,
  Component,
  ContentChildren,
  EventEmitter,
  Input,
  OnDestroy,
  Output,
  QueryList,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import type { MenuItem } from 'primeng/api';
import { PrimeTemplate, SharedModule } from 'primeng/api';
import { ContextMenu } from 'primeng/contextmenu';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import {
  BapsMenuRow,
  hasRichMenuRows,
  type BapsMenuRowFields,
} from '../menu/menu-row.component';

/**
 * A context-menu item: PrimeNG's MenuItem plus the Untitled fields.
 * `checked` (true or false) makes the row selectable; it is then announced
 * as menuitemcheckbox, or menuitemradio with `selectionIndicator: 'radio'`.
 * Toggle `checked` in `command`. `sectionHeader` is a heading row that focus
 * skips.
 */
export interface BapsContextMenuItem
  extends MenuItem,
    BapsMenuRowFields {
  items?: BapsContextMenuItem[];
}

/** Header rows become disabled so PrimeNG's keyboard model skips them. */
function markHeaders(items: BapsContextMenuItem[]): BapsContextMenuItem[] {
  let changed = false;
  const out = items.map((item) => {
    if (item.sectionHeader && !item.disabled) {
      changed = true;
      return { ...item, disabled: true };
    }
    if (item.items) {
      const kids = markHeaders(item.items);
      if (kids !== item.items) {
        changed = true;
        return { ...item, items: kids };
      }
    }
    return item;
  });
  return changed ? out : items;
}

type ItemPtContext = { context: { item: BapsContextMenuItem } };

/**
 * Per-item attributes PrimeNG's row cannot express: the checkable roles and
 * a presentational heading. pt is the last resort (primeng-wrapper.md §7):
 * ContextMenu binds role="menuitem" on every li and has no input for it.
 * One constant object, so PrimeNG sees no new pt on each change detection.
 */
const ITEM_PT = {
  item: ({ context: { item } }: ItemPtContext) => {
    if (item.sectionHeader) {
      return { role: 'presentation', 'aria-label': null, 'aria-disabled': null };
    }
    if (item.checked === undefined) return {};
    return {
      role: item.selectionIndicator === 'radio' ? 'menuitemradio' : 'menuitemcheckbox',
      'aria-checked': String(!!item.checked),
    };
  },
};

/**
 * baps-context-menu — the menu that opens on right-click (long-press on
 * touch) over a target element, or anywhere with `global`. Wraps PrimeNG
 * ContextMenu (primeng.dev/contextmenu).
 *
 * `target` takes an element (`#card` on a div). PrimeNG binds the listener
 * once, after the view is ready, so set `target` in the template rather than
 * later. Items with `items` open submenus. The panel portals to <body> and
 * the brand rides on its class list, as in `baps-menu`; rows take the
 * overlay-list skin. `pTemplate="item"` / `"submenuicon"` replace the row or
 * the arrow.
 *
 * Untitled "Advanced": items with `shortcut`, `checked` +
 * `selectionIndicator`, `description`, `avatarUrl` / `imageUrl` or
 * `sectionHeader` are drawn by the kit's row template. A model without them
 * keeps PrimeNG's own row. Keyboard: on a focusable target, Shift+F10 and
 * Ctrl+Enter open the menu at the target (the ContextMenu key already fires
 * contextmenu).
 */
@Component({
  selector: 'baps-context-menu, baps-contextmenu',
  imports: [ContextMenu, SharedModule, NgTemplateOutlet, BapsMenuRow],
  template: `
    <p-contextmenu
      [model]="items"
      [target]="target"
      [global]="global"
      [triggerEvent]="triggerEvent"
      [appendTo]="appendTo ?? 'body'"
      [breakpoint]="breakpoint"
      [pressDelay]="pressDelay"
      [autoZIndex]="autoZIndex"
      [baseZIndex]="baseZIndex"
      [ariaLabel]="ariaLabel"
      [ariaLabelledBy]="ariaLabelledBy"
      [styleClass]="panelClass"
      [pt]="pt"
      (onShow)="shown.emit()"
      (onHide)="hidden.emit()"
    >
      @if (tpl('item'); as t) {
        <ng-template pTemplate="item" let-item
          ><ng-container *ngTemplateOutlet="t; context: { $implicit: item }"
        /></ng-template>
      } @else if (rich) {
        <ng-template #item let-item>
          <a class="p-contextmenu-item-link baps-menu-row" [class.baps-menu-row--header]="item.sectionHeader" tabindex="-1" [attr.href]="item.url ?? null" [attr.target]="item.target ?? null"><baps-menu-row [row]="item" prefix="p-contextmenu" [hasSubmenu]="!!item.items?.length" /></a>
        </ng-template>
      }
      @if (tpl('submenuicon'); as t) {
        <ng-template pTemplate="submenuicon"
          ><ng-container *ngTemplateOutlet="t"
        /></ng-template>
      }
    </p-contextmenu>
  `,
})
export class BapsContextMenu implements AfterViewInit, OnDestroy {
  @ViewChild(ContextMenu) private readonly menu?: ContextMenu;

  /** Menu items; an item with `items` opens a submenu. */
  @Input()
  set model(value: BapsContextMenuItem[]) {
    this._model = value;
    this.items = markHeaders(value ?? []) as MenuItem[];
    this.rich = hasRichMenuRows(value);
    this.pt = this.rich ? ITEM_PT : undefined;
  }
  get model(): BapsContextMenuItem[] {
    return this._model;
  }
  private _model: BapsContextMenuItem[] = [];
  /** The element whose right-click opens the menu. */
  @Input() target?: HTMLElement | string | null;
  /** Open on right-click anywhere in the document instead of on `target`. */
  @Input() global = false;
  /** The event that opens the menu on desktop. */
  @Input() triggerEvent = 'contextmenu';
  @Input() appendTo: unknown = 'body';
  /** Below this width submenus open in place instead of to the side. */
  @Input() breakpoint = '960px';
  /** Long-press time, in ms, that opens the menu on touch. */
  @Input() pressDelay = 500;
  @Input() autoZIndex = true;
  @Input() baseZIndex = 0;
  @Input() ariaLabel?: string;
  @Input() ariaLabelledBy?: string;
  @Input() styleClass?: string;
  @Input() brand: BapsBrand = injectBapsBrand();

  @Output() readonly shown = new EventEmitter<void>();
  @Output() readonly hidden = new EventEmitter<void>();

  @ContentChildren(PrimeTemplate) templates?: QueryList<PrimeTemplate>;

  protected items: MenuItem[] = [];
  protected rich = false;
  protected pt?: typeof ITEM_PT;
  private keyTarget?: HTMLElement;

  tpl(type: string): TemplateRef<unknown> | undefined {
    return this.templates?.find((t) => t.getType() === type)?.template;
  }

  protected get panelClass(): string {
    return [this.brand === 'sampark' ? 'baps-ds-sampark' : '', this.styleClass]
      .filter(Boolean)
      .join(' ');
  }

  ngAfterViewInit(): void {
    if (this.target instanceof HTMLElement && !this.global) {
      this.keyTarget = this.target;
      this.keyTarget.addEventListener('keydown', this.onTargetKeydown);
    }
  }

  ngOnDestroy(): void {
    this.keyTarget?.removeEventListener('keydown', this.onTargetKeydown);
  }

  /** Untitled keyboard open: Shift+F10 or Ctrl+Enter, at the target's corner. */
  private readonly onTargetKeydown = (event: KeyboardEvent): void => {
    const open =
      (event.shiftKey && event.key === 'F10') ||
      (event.ctrlKey && event.key === 'Enter');
    if (!open || !this.keyTarget) return;
    event.preventDefault();
    const rect = this.keyTarget.getBoundingClientRect();
    this.show(
      new MouseEvent('contextmenu', {
        bubbles: true,
        cancelable: true,
        clientX: rect.left,
        clientY: rect.bottom,
      }),
    );
  };

  /** Open at the pointer of `event` (for example a table row's contextmenu). */
  show(event: MouseEvent): void {
    this.menu?.show(event);
  }

  hide(): void {
    this.menu?.hide();
  }

  toggle(event: MouseEvent): void {
    this.menu?.toggle(event);
  }
}
