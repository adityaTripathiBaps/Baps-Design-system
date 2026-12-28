import { Component, Input, ViewEncapsulation } from '@angular/core';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';

/**
 * baps-table-card — Untitled UI "TableCard": a bordered card holding a table,
 * with a header (title, badge, description, trailing actions) and an optional
 * footer, usually a `baps-pagination-bar type="card"`.
 *
 * Slots:
 *   [bapsTableCardBadge]    beside the title, e.g. <baps-tag [rounded]="true" value="86 karyakars" />
 *   [bapsTableCardActions]  trailing header actions (buttons, a menu)
 *   (default)               the table
 *   [bapsTableCardFooter]   under the table
 *
 * The inner table's own outer frame is dropped: the card is the frame.
 * Styles: ../../styles/components/table/_table-card.scss.
 *
 *   <baps-table-card title="Karyakars" description="Everyone on seva this Diwali.">
 *     <baps-tag bapsTableCardBadge [rounded]="true" severity="primary" value="86 karyakars" />
 *     <baps-button bapsTableCardActions label="Add karyakar" />
 *     <baps-table …></baps-table>
 *   </baps-table-card>
 */
@Component({
  selector: 'baps-table-card',
  template: `
    <div class="baps-table-card__header">
      <div class="baps-table-card__heading">
        <div class="baps-table-card__title-row">
          <h2 class="baps-table-card__title" [attr.aria-level]="headingLevel === 2 ? null : headingLevel">{{ title }}</h2>
          <ng-content select="[bapsTableCardBadge]" />
        </div>
        @if (description) {
          <p class="baps-table-card__description">{{ description }}</p>
        }
      </div>
      <div class="baps-table-card__actions"><ng-content select="[bapsTableCardActions]" /></div>
    </div>
    <div class="baps-table-card__body"><ng-content /></div>
    <ng-content select="[bapsTableCardFooter]" />
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/table/_table-card.scss'],
  host: {
    '[class.baps-table-card--sm]': "size === 'sm'",
    '[class.baps-sampark]': "brand === 'sampark'",
    // title is an input here; never leave it as a native tooltip on the host.
    '[attr.title]': 'null',
  },
})
export class BapsTableCard {
  /** Card heading. */
  @Input() title = '';
  /** Supporting line under the heading. */
  @Input() description?: string;
  /** md: 20/24px header padding, 18px title · sm: 16/20px, 16px title. */
  @Input() size: 'sm' | 'md' = 'md';
  /** Heading level the title announces; the element stays an h2. */
  @Input() headingLevel = 2;
  @Input() brand: BapsBrand = injectBapsBrand();
}
