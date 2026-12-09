import {
  Component,
  ContentChildren,
  Input,
  OnDestroy,
  OnInit,
  QueryList,
  inject,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { Confirmation, ConfirmationService, PrimeTemplate, SharedModule } from 'primeng/api';
import { ConfirmPopup } from 'primeng/confirmpopup';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import {
  BapsConfirmation,
  BapsConfirmationService,
  subscribeToBapsConfirmations,
} from '../confirm-dialog/confirmation.service';

/**
 * baps-confirmpopup (also `baps-confirm-popup`) — a small confirmation that
 * opens next to the element that asked for it. Wraps PrimeNG ConfirmPopup
 * (primeng.dev/confirmpopup).
 *
 * Driven by BapsConfirmationService, like baps-confirm-dialog: call
 * `confirm({ target: event.currentTarget, message, accept, reject })`. A
 * confirmation with a `target` goes to the popup whose `key` matches; the
 * dialog ignores it. The popup relays it to its own private PrimeNG
 * ConfirmationService, so apps never import PrimeNG's.
 *
 * `pTemplate="content"` (gets the confirmation), `"headless"`, `"accepticon"`
 * and `"rejecticon"` are handed to PrimeNG under the same type.
 */
@Component({
  selector: 'baps-confirmpopup, baps-confirm-popup',
  imports: [ConfirmPopup, SharedModule, NgTemplateOutlet],
  providers: [ConfirmationService],
  template: `
    <p-confirmpopup
      [key]="key!"
      [defaultFocus]="defaultFocus"
      [appendTo]="appendTo ?? 'body'"
      [autoZIndex]="autoZIndex"
      [baseZIndex]="baseZIndex"
      [style]="style"
      [styleClass]="resolvedStyleClass"
    >
      @for (t of templates?.toArray() ?? []; track t) {
        <ng-template [pTemplate]="t.getType()" let-confirmation>
          <ng-container *ngTemplateOutlet="t.template; context: { $implicit: confirmation }" />
        </ng-template>
      }
    </p-confirmpopup>
  `,
})
export class BapsConfirmPopup implements OnInit, OnDestroy {
  /** Matches confirmation.key; leave both unset for one popup per page. */
  @Input() key?: string;
  /** Which button takes focus when the popup opens. */
  @Input() defaultFocus: 'accept' | 'reject' | 'none' = 'accept';
  @Input() appendTo: any = 'body';
  @Input() autoZIndex = true;
  @Input() baseZIndex = 0;
  @Input() style: any;
  @Input() styleClass?: string;
  @Input() brand: BapsBrand = injectBapsBrand();

  @ContentChildren(PrimeTemplate) templates?: QueryList<PrimeTemplate>;

  private readonly confirmations = inject(BapsConfirmationService);
  private readonly prime = inject(ConfirmationService, { self: true });
  private unsubscribe?: () => void;

  /** The popup is appended to body, so the Sampark scope rides on its class. */
  get resolvedStyleClass(): string {
    const consumer = this.styleClass ?? '';
    if (this.brand !== 'sampark' || consumer.includes('baps-ds-sampark')) return consumer;
    return `${consumer} baps-ds-sampark`.trim();
  }

  ngOnInit(): void {
    this.unsubscribe = subscribeToBapsConfirmations(this.confirmations, (c) => {
      if (!c) {
        this.prime.close();
        return;
      }
      if (!c.target || c.key !== this.key) return;
      this.prime.confirm(this.toPrime(c));
    });
  }

  ngOnDestroy(): void {
    this.unsubscribe?.();
  }

  private toPrime(c: BapsConfirmation): Confirmation {
    return {
      target: c.target as EventTarget,
      key: c.key,
      message: c.message,
      icon: c.icon,
      accept: c.accept,
      reject: c.reject,
      acceptLabel: c.acceptLabel,
      rejectLabel: c.rejectLabel,
      acceptIcon: c.acceptIcon,
      rejectIcon: c.rejectIcon,
      acceptVisible: c.acceptVisible,
      rejectVisible: c.rejectVisible,
      acceptButtonStyleClass: c.acceptButtonStyleClass,
      rejectButtonStyleClass: c.rejectButtonStyleClass,
      closeOnEscape: c.closeOnEscape,
      acceptButtonProps: c.acceptSeverity ? { severity: c.acceptSeverity } : undefined,
      rejectButtonProps: c.rejectSeverity ? { severity: c.rejectSeverity } : undefined,
    } as Confirmation;
  }
}
