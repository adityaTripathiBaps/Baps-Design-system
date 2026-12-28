import { Component, Input, ViewEncapsulation } from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';

/** section: hairline above, 16px over the buttons · card: the footer strip of a card, 16px / 24px padding. */
export type BapsSectionFooterVariant = 'section' | 'card';

/** Where the default slot's buttons sit when the start slot is empty. */
export type BapsSectionFooterAlign = 'start' | 'end';

/**
 * baps-section-footer — the action row that closes a section or a card,
 * after Untitled UI "Section footers": divider + buttons, card footer, with
 * a button group, left or right aligned.
 *
 * Slots:
 *   (default)             the buttons, e.g. Cancel + Save
 *   [sectionFooterStart]  opposite the buttons, e.g. a link or a baps-button-group
 *
 *   <baps-section-footer>
 *     <baps-button label="Cancel" severity="secondary" [outlined]="true" />
 *     <baps-button label="Save" />
 *   </baps-section-footer>
 *
 * Styles: ../../styles/components/section-footer/_section-footer.scss.
 */
@Component({
  selector: 'baps-section-footer',
  template: `
    <div class="baps-section-footer__start"><ng-content select="[sectionFooterStart]" /></div>
    <div class="baps-section-footer__end"><ng-content /></div>
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/section-footer/_section-footer.scss'],
  host: {
    '[class.baps-section-footer--card]': "variant === 'card'",
    '[class.baps-section-footer--start]': "align === 'start'",
    '[class.baps-section-footer--plain]': '!divider',
    '[class.baps-sampark]': "brand === 'sampark'",
  },
})
export class BapsSectionFooter {
  /** section (page) or card footer. */
  @Input() variant: BapsSectionFooterVariant = 'section';
  /** end (Untitled default) or start. */
  @Input() align: BapsSectionFooterAlign = 'end';
  /** The hairline above the footer. */
  @Input() divider = true;
  @Input() brand: BapsBrand = injectBapsBrand();
}
