import {
  AfterViewChecked,
  Component,
  ContentChildren,
  ElementRef,
  Input,
  inject,
  QueryList,
  TemplateRef,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import type { MegaMenuItem } from 'primeng/api';
import { PrimeTemplate, SharedModule } from 'primeng/api';
import { MegaMenu } from 'primeng/megamenu';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';

/**
 * baps-mega-menu — a menu bar whose items open wide panels of grouped
 * links laid out in columns. Wraps PrimeNG MegaMenu (primeng.dev/megamenu).
 *
 * An item's `items` is an array of columns; each column is an array of
 * groups (`{ label, items }`). `orientation="vertical"` stacks the bar and
 * opens panels to the side. Below `breakpoint` the bar collapses into a
 * menu button.
 *
 * Templates: `start`, `end`, `item`, `submenuicon`, and `button` /
 * `buttonicon` for the collapsed button. PrimeNG's `menuicon` template is
 * stored but never drawn in 21.1.3, so it is not offered.
 *
 * PrimeNG 21.1.3 passes `ariaLabel` / `ariaLabelledBy` to its root list
 * but the list never writes them, so the menubar had no name; the wrapper
 * sets them on `role="menubar"` itself. It also writes `aria-level` on each
 * `role="menuitem"`, which ARIA does not allow there (axe
 * aria-allowed-attr, critical); the wrapper removes it.
 */
@Component({
  selector: 'baps-mega-menu, baps-megamenu',
  imports: [MegaMenu, SharedModule, NgTemplateOutlet],
  template: `
    <p-megamenu
      [class.baps-sampark]="brand === 'sampark'"
      [model]="model"
      [orientation]="orientation"
      [breakpoint]="breakpoint"
      [scrollHeight]="scrollHeight"
      [disabled]="disabled"
      [tabindex]="tabindex"
      [ariaLabel]="ariaLabel"
      [ariaLabelledBy]="ariaLabelledBy"
      [styleClass]="styleClass"
    >
      @for (type of passthrough; track type) {
        @if (tpl(type); as t) {
          <ng-template [pTemplate]="type"
            ><ng-container *ngTemplateOutlet="t"
          /></ng-template>
        }
      }
      @if (tpl('item'); as t) {
        <ng-template pTemplate="item" let-item
          ><ng-container *ngTemplateOutlet="t; context: { $implicit: item }"
        /></ng-template>
      }
    </p-megamenu>
  `,
})
export class BapsMegaMenu implements AfterViewChecked {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Top-level items; each item's `items` is columns of groups. */
  @Input() model: MegaMenuItem[] = [];
  @Input() orientation: 'horizontal' | 'vertical' = 'horizontal';
  /** Below this width the bar collapses into a menu button. */
  @Input() breakpoint = '960px';
  /** Maximum height of a panel in the collapsed (mobile) view. */
  @Input() scrollHeight = '20rem';
  @Input() disabled = false;
  @Input() tabindex = 0;
  @Input() ariaLabel?: string;
  @Input() ariaLabelledBy?: string;
  @Input() styleClass?: string;
  @Input() brand: BapsBrand = injectBapsBrand();

  /** Templates forwarded as they are, without a context. */
  protected readonly passthrough = [
    'start',
    'end',
    'submenuicon',
    'button',
    'buttonicon',
  ];

  @ContentChildren(PrimeTemplate) templates?: QueryList<PrimeTemplate>;

  tpl(type: string): TemplateRef<unknown> | undefined {
    return this.templates?.find((t) => t.getType() === type)?.template;
  }

  ngAfterViewChecked(): void {
    const bar = this.host.nativeElement.querySelector('[role="menubar"]');
    if (!bar) return;
    bar
      .querySelectorAll('[role="menuitem"][aria-level]')
      .forEach((item) => item.removeAttribute('aria-level'));
    for (const [name, value] of [
      ['aria-label', this.ariaLabel],
      ['aria-labelledby', this.ariaLabelledBy],
    ] as const) {
      if (value) bar.setAttribute(name, value);
      else bar.removeAttribute(name);
    }
  }
}
