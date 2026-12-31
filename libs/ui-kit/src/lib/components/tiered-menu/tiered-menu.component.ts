import {
  AfterViewInit,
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
import { TieredMenu } from 'primeng/tieredmenu';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';

/**
 * baps-tiered-menu — a menu whose items open nested submenus to the side.
 * Wraps PrimeNG TieredMenu (primeng.dev/tieredmenu); inline by default,
 * or a popup opened with `toggle(event)` like `baps-menu`.
 *
 * Item rows take the kit's overlay-list skin (hover fill, accent bar). The
 * popup panel portals to <body>, so the brand rides on the panel's class
 * list (`baps-ds-sampark`), as in `baps-menu`. Write `pTemplate="item"` or
 * `pTemplate="submenuicon"` inside the tag to replace either.
 */
@Component({
  selector: 'baps-tiered-menu, baps-tieredmenu',
  imports: [TieredMenu, SharedModule, NgTemplateOutlet],
  // PrimeNG gives the inline menu only a min-width, so as a block it filled
  // its container and the submenus, at min-width 100%, covered it instead of
  // opening beside it. Inline-block sizes the menu to its items.
  host: { style: 'display: inline-block' },
  template: `
    <p-tieredmenu
      [model]="model"
      [popup]="popup"
      [appendTo]="appendTo ?? 'body'"
      [autoDisplay]="autoDisplay"
      [breakpoint]="breakpoint"
      [autoZIndex]="autoZIndex"
      [baseZIndex]="baseZIndex"
      [ariaLabel]="ariaLabel"
      [ariaLabelledBy]="ariaLabelledBy"
      [disabled]="disabled"
      [tabindex]="tabindex"
      [styleClass]="panelClass"
      (onShow)="shown.emit()"
      (onHide)="hidden.emit()"
    >
      @if (tpl('item'); as t) {
        <ng-template pTemplate="item" let-item let-hasSubmenu="hasSubmenu"
          ><ng-container
            *ngTemplateOutlet="
              t;
              context: { $implicit: item, hasSubmenu: hasSubmenu }
            "
        /></ng-template>
      }
      @if (tpl('submenuicon'); as t) {
        <ng-template pTemplate="submenuicon"
          ><ng-container *ngTemplateOutlet="t"
        /></ng-template>
      }
    </p-tieredmenu>
  `,
})
export class BapsTieredMenu implements AfterViewInit {
  @ViewChild(TieredMenu) private readonly menu?: TieredMenu;

  /** Menu items; an item with `items` opens a submenu. */
  @Input() model: MenuItem[] = [];
  /** Show as a popup opened by `toggle(event)` / `show(event)`. */
  @Input() popup = false;
  /** 'body' by default so the popup is not clipped by an overflow ancestor. */
  @Input() appendTo: unknown = 'body';
  /** Open submenus on hover once one has been opened by click. */
  @Input() autoDisplay = true;
  /** Below this width the submenus stack instead of opening sideways. */
  @Input() breakpoint = '960px';
  @Input() autoZIndex = true;
  @Input() baseZIndex = 0;
  @Input() ariaLabel?: string;
  @Input() ariaLabelledBy?: string;
  @Input() disabled = false;
  @Input() tabindex = 0;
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

  /** Open or close the popup against the event that triggered it. */
  toggle(event: Event): void {
    this.menu?.toggle(event);
  }

  show(event: Event): void {
    this.menu?.show(event);
  }

  hide(): void {
    this.menu?.hide();
  }

  /**
   * PrimeNG 21.1 focuses the root list on every motion after-enter, and an
   * inline menu runs that motion on first render: each inline menu stole
   * focus on page load and scrolled the page to itself. The popup keeps the
   * focus (keyboard users land in the menu it opened); the inline menu gets
   * none of the after-enter work, since the rest of it is popup-only.
   */
  ngAfterViewInit(): void {
    const menu = this.menu;
    if (!menu) return;
    const afterEnter = menu.onOverlayAfterEnter.bind(menu);
    menu.onOverlayAfterEnter = () => {
      if (this.popup) afterEnter();
    };
  }
}
