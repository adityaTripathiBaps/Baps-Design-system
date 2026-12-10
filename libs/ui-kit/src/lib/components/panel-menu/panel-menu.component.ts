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
import type { MenuItem } from 'primeng/api';
import { PrimeTemplate, SharedModule } from 'primeng/api';
import { PanelMenu } from 'primeng/panelmenu';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';

/**
 * baps-panel-menu — a vertical menu of collapsible panels: each top-level
 * item is a header that expands to show its items, which can nest further.
 * Wraps PrimeNG PanelMenu (primeng.dev/panelmenu).
 *
 * One panel opens at a time unless `multiple`. Templates: `item` (headers
 * and rows), `headericon` and `submenuicon`.
 *
 * PrimeNG 21.1.3 hides the default header content when a
 * `pTemplate="item"` is given but draws headers only from the `#item`
 * ContentChild, so headers came out empty; the wrapper re-declares the
 * template as `#item`.
 *
 * PrimeNG binds a header's `aria-expanded` to `item.expanded`, which is
 * undefined until the panel is first opened, so closed headers carried no
 * expanded state at all; the wrapper writes "false" on them.
 */
@Component({
  selector: 'baps-panel-menu, baps-panelmenu',
  imports: [PanelMenu, SharedModule, NgTemplateOutlet],
  template: `
    <p-panelmenu
      [class.baps-sampark]="brand === 'sampark'"
      [model]="model"
      [multiple]="multiple"
      [tabindex]="tabindex"
      [styleClass]="styleClass"
    >
      @if (tpl('item'); as t) {
        <ng-template #item let-item
          ><ng-container *ngTemplateOutlet="t; context: { $implicit: item }"
        /></ng-template>
      }
      @if (tpl('headericon'); as t) {
        <ng-template pTemplate="headericon"
          ><ng-container *ngTemplateOutlet="t"
        /></ng-template>
      }
      @if (tpl('submenuicon'); as t) {
        <ng-template pTemplate="submenuicon"
          ><ng-container *ngTemplateOutlet="t"
        /></ng-template>
      }
    </p-panelmenu>
  `,
})
export class BapsPanelMenu implements AfterViewChecked {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Top-level items are panel headers; their `items` are the rows. */
  @Input() model: MenuItem[] = [];
  /** Let several panels be open at once. */
  @Input() multiple = false;
  @Input() tabindex = 0;
  @Input() styleClass?: string;
  @Input() brand: BapsBrand = injectBapsBrand();

  @ContentChildren(PrimeTemplate) templates?: QueryList<PrimeTemplate>;

  tpl(type: string): TemplateRef<unknown> | undefined {
    return this.templates?.find((t) => t.getType() === type)?.template;
  }

  ngAfterViewChecked(): void {
    const headers = this.host.nativeElement.querySelectorAll(
      '.p-panelmenu-header[role="button"]',
    );
    const shown = this.model.filter((item) => item.visible !== false);
    headers.forEach((header, i) => {
      const item = shown[i];
      if (item?.items?.length) {
        header.setAttribute('aria-expanded', String(!!item.expanded));
      }
    });
  }
}
