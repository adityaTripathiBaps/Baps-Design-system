import {
  Component,
  ContentChildren,
  EventEmitter,
  Input,
  Output,
  QueryList,
  TemplateRef,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import type { MenuItem } from 'primeng/api';
import { PrimeTemplate, SharedModule } from 'primeng/api';
import { Menubar } from 'primeng/menubar';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';

/**
 * baps-menubar — a horizontal bar of menu items whose submenus drop down.
 * Wraps PrimeNG Menubar (primeng.dev/menubar). Below `breakpoint` the bar
 * collapses into a menu button.
 *
 * Write `pTemplate="start"` / `"end"` for content at either end (a logo, a
 * search field, an avatar), `"item"` to draw the rows, `"menuicon"` for the
 * collapsed button and `"submenuicon"` for the arrows.
 *
 * PrimeNG 21.1.3 Menubar stores a `pTemplate="item"` but hands its
 * submenus only the `#item` ContentChild, so `pTemplate="item"` drew
 * nothing; the wrapper re-declares it as `#item`.
 */
@Component({
  selector: 'baps-menubar, baps-menu-bar',
  imports: [Menubar, SharedModule, NgTemplateOutlet],
  template: `
    <p-menubar
      [class.baps-sampark]="brand === 'sampark'"
      [model]="model"
      [autoDisplay]="autoDisplay"
      [autoHide]="autoHide"
      [autoHideDelay]="autoHideDelay"
      [breakpoint]="breakpoint"
      [autoZIndex]="autoZIndex"
      [baseZIndex]="baseZIndex"
      [ariaLabel]="ariaLabel"
      [ariaLabelledBy]="ariaLabelledBy"
      [styleClass]="styleClass"
      (onFocus)="focused.emit($event)"
      (onBlur)="blurred.emit($event)"
    >
      @if (tpl('start'); as t) {
        <ng-template pTemplate="start"
          ><ng-container *ngTemplateOutlet="t"
        /></ng-template>
      }
      @if (tpl('end'); as t) {
        <ng-template pTemplate="end"
          ><ng-container *ngTemplateOutlet="t"
        /></ng-template>
      }
      @if (tpl('item'); as t) {
        <ng-template #item let-item let-root="root"
          ><ng-container
            *ngTemplateOutlet="t; context: { $implicit: item, root: root }"
        /></ng-template>
      }
      @if (tpl('menuicon'); as t) {
        <ng-template pTemplate="menuicon"
          ><ng-container *ngTemplateOutlet="t"
        /></ng-template>
      }
      @if (tpl('submenuicon'); as t) {
        <ng-template pTemplate="submenuicon"
          ><ng-container *ngTemplateOutlet="t"
        /></ng-template>
      }
    </p-menubar>
  `,
})
export class BapsMenubar {
  /** Menu items; an item with `items` drops down a submenu. */
  @Input() model: MenuItem[] = [];
  /** Open submenus on hover once one has been opened by click. */
  @Input() autoDisplay = true;
  /** Close an open submenu when the pointer leaves the bar. */
  @Input() autoHide = false;
  /** Delay, in ms, before `autoHide` closes the submenu. */
  @Input() autoHideDelay = 100;
  /** Below this width the bar collapses into a menu button. */
  @Input() breakpoint = '960px';
  @Input() autoZIndex = true;
  @Input() baseZIndex = 0;
  @Input() ariaLabel?: string;
  @Input() ariaLabelledBy?: string;
  @Input() styleClass?: string;
  @Input() brand: BapsBrand = injectBapsBrand();

  @Output() readonly focused = new EventEmitter<FocusEvent>();
  @Output() readonly blurred = new EventEmitter<FocusEvent>();

  @ContentChildren(PrimeTemplate) templates?: QueryList<PrimeTemplate>;

  tpl(type: string): TemplateRef<unknown> | undefined {
    return this.templates?.find((t) => t.getType() === type)?.template;
  }
}
