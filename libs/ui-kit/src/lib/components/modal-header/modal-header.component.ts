import { Component, Input, ViewEncapsulation } from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';

export type BapsModalHeaderLayout = 'stacked' | 'horizontal';

export type BapsModalHeaderAlign = 'start' | 'center';

/**
 * baps-modal-header — the head of an Untitled UI modal: a featured icon,
 * avatar group or photo, then a title and one line of supporting text.
 *
 * It goes in baps-dialog's `dialog-title` slot, so the id PrimeNG writes into
 * `aria-labelledby` resolves to it and the dialog is named by what is on
 * screen:
 *
 *   <baps-dialog [(visible)]="open" styleClass="baps-modal-panel" width="25rem" align="start" [closable]="true">
 *     <baps-modal-header dialog-title heading="Seva shift confirmed" description="…">
 *       <baps-featured-icon modalHeaderMedia icon="check-circle" severity="success" />
 *     </baps-modal-header>
 *     …
 *   </baps-dialog>
 *
 * Its stylesheet also carries `.baps-modal-panel`, the class that moves the
 * dialog shell onto Untitled's 24px frame, and the body helpers the modal
 * templates share (`baps-modal-body`, `baps-modal-field`, …). Both only
 * matter when a header is on the page, which is why they live here.
 */
@Component({
  selector: 'baps-modal-header',
  template: `
    <div class="baps-modal-header__media"><ng-content select="[modalHeaderMedia]" /></div>
    <div class="baps-modal-header__text">
      @if (heading) {
        <span class="baps-modal-header__title">{{ heading }}</span>
      }
      @if (description) {
        <p class="baps-modal-header__description">{{ description }}</p>
      }
      <ng-content />
    </div>
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/modal-header/_modal-header.scss'],
  host: {
    '[class.baps-modal-header--horizontal]': "layout === 'horizontal'",
    '[class.baps-modal-header--center]': "align === 'center' && layout !== 'horizontal'",
    '[class.baps-sampark]': "brand === 'sampark'",
  },
})
export class BapsModalHeader {
  /** Not `title`: a static title attribute would also stay on the host as a
   *  native tooltip over the whole header. */
  @Input() heading?: string;
  @Input() description?: string;
  /** stacked: media above the text. horizontal: media to the left. */
  @Input() layout: BapsModalHeaderLayout = 'stacked';
  /** Stacked only; a horizontal header always reads from the start. */
  @Input() align: BapsModalHeaderAlign = 'start';
  @Input() brand: BapsBrand = injectBapsBrand();
}
