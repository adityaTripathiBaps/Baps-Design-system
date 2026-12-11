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
import { PrimeTemplate, SharedModule } from 'primeng/api';
import { Inplace } from 'primeng/inplace';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';

/**
 * baps-inplace — shows a read-only display that turns into an editor (or any
 * content) on click. Wraps PrimeNG Inplace (primeng.dev/inplace).
 *
 * Write `pTemplate="display"` and `pTemplate="content"` inside the tag; the
 * content template gets `closeCallback` to switch back. `closeicon` is
 * forwarded too. Defaults are PrimeNG's own (primeng-inplace.mjs).
 */
@Component({
  selector: 'baps-inplace',
  imports: [Inplace, SharedModule, NgTemplateOutlet],
  template: `
    <p-inplace
      [class.baps-sampark]="brand === 'sampark'"
      [active]="active"
      [closable]="closable"
      [disabled]="disabled"
      [preventClick]="preventClick!"
      [styleClass]="styleClass!"
      [closeIcon]="closeIcon!"
      [closeAriaLabel]="closeAriaLabel"
      (onActivate)="onToggle(true, $event)"
      (onDeactivate)="onToggle(false, $event)"
    >
      @if (tpl('display'); as t) {
        <ng-template pTemplate="display"
          ><ng-container *ngTemplateOutlet="t"
        /></ng-template>
      }
      @if (tpl('content'); as t) {
        <ng-template pTemplate="content" let-closeCallback="closeCallback">
          <ng-container
            *ngTemplateOutlet="t; context: { closeCallback: closeCallback }"
          />
        </ng-template>
      }
      @if (tpl('closeicon'); as t) {
        <ng-template pTemplate="closeicon"
          ><ng-container *ngTemplateOutlet="t"
        /></ng-template>
      }
    </p-inplace>
  `,
  host: { style: 'display: block' },
})
export class BapsInplace {
  /** Content showing instead of the display. Two-way bindable: `[(active)]`. */
  @Input() active = false;
  /** @deprecated PrimeNG v20: call `closeCallback` from the content template. */
  @Input() closable = false;
  @Input() disabled = false;
  /** Ignore clicks on the display, so only code opens it. */
  @Input() preventClick?: boolean;
  @Input() styleClass?: string;
  @Input() closeIcon?: string;
  /** Accessible name of the close button; PrimeNG leaves it empty. */
  @Input() closeAriaLabel = 'Close';
  @Input() brand: BapsBrand = injectBapsBrand();

  @Output() readonly activeChange = new EventEmitter<boolean>();
  @Output() readonly activated = new EventEmitter<Event>();
  @Output() readonly deactivated = new EventEmitter<Event>();

  @ContentChildren(PrimeTemplate) templates?: QueryList<PrimeTemplate>;

  tpl(type: string): TemplateRef<unknown> | undefined {
    return this.templates?.find((t) => t.getType() === type)?.template;
  }

  protected onToggle(value: boolean, event: Event): void {
    this.active = value;
    this.activeChange.emit(value);
    (value ? this.activated : this.deactivated).emit(event);
  }
}
