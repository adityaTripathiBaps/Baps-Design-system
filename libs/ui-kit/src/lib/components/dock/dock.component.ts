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
import { Dock } from 'primeng/dock';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';

/**
 * baps-dock — a row (or column) of icons pinned to one edge of its
 * container, like a desktop dock. Wraps PrimeNG Dock (primeng.dev/dock).
 * PrimeNG 21.1.3 no longer magnifies the item under the pointer.
 *
 * The dock is positioned absolutely, so its container needs
 * `position: relative` and a size. `pTemplate="item"` draws each item, for
 * example an image.
 *
 * PrimeNG 21.1.3 draws routerLink items from the `#item` ContentChild only
 * (`itemTemplate || itemTemplate`), so a `pTemplate="item"` was dropped for
 * them; the wrapper re-declares the template as `#item`.
 */
@Component({
  selector: 'baps-dock',
  imports: [Dock, SharedModule, NgTemplateOutlet],
  template: `
    <p-dock
      [class.baps-sampark]="brand === 'sampark'"
      [model]="model"
      [position]="position"
      [breakpoint]="breakpoint"
      [ariaLabel]="ariaLabel"
      [ariaLabelledBy]="ariaLabelledBy"
      [styleClass]="styleClass"
      (onFocus)="focused.emit($event)"
      (onBlur)="blurred.emit($event)"
    >
      @if (tpl('item'); as t) {
        <ng-template #item let-item
          ><ng-container *ngTemplateOutlet="t; context: { $implicit: item }"
        /></ng-template>
      }
    </p-dock>
  `,
})
export class BapsDock {
  /** Dock items; `label` names each one for screen readers. */
  @Input() model: MenuItem[] = [];
  /** The edge of the container the dock sits on. */
  @Input() position: 'bottom' | 'top' | 'left' | 'right' = 'bottom';
  @Input() breakpoint = '960px';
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
