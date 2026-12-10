import {
  Component,
  ContentChildren,
  EventEmitter,
  Input,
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
 */
@Component({
  selector: 'baps-context-menu, baps-contextmenu',
  imports: [ContextMenu, SharedModule, NgTemplateOutlet],
  template: `
    <p-contextmenu
      [model]="model"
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
      (onShow)="shown.emit()"
      (onHide)="hidden.emit()"
    >
      @if (tpl('item'); as t) {
        <ng-template pTemplate="item" let-item
          ><ng-container *ngTemplateOutlet="t; context: { $implicit: item }"
        /></ng-template>
      }
      @if (tpl('submenuicon'); as t) {
        <ng-template pTemplate="submenuicon"
          ><ng-container *ngTemplateOutlet="t"
        /></ng-template>
      }
    </p-contextmenu>
  `,
})
export class BapsContextMenu {
  @ViewChild(ContextMenu) private readonly menu?: ContextMenu;

  /** Menu items; an item with `items` opens a submenu. */
  @Input() model: MenuItem[] = [];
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

  tpl(type: string): TemplateRef<unknown> | undefined {
    return this.templates?.find((t) => t.getType() === type)?.template;
  }

  protected get panelClass(): string {
    return [this.brand === 'sampark' ? 'baps-ds-sampark' : '', this.styleClass]
      .filter(Boolean)
      .join(' ');
  }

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
