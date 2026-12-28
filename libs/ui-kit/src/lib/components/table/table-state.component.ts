import { Component, Input, ViewEncapsulation } from '@angular/core';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import {
  BapsFeaturedIcon,
  type BapsFeaturedIconSeverity,
  type BapsFeaturedIconTheme,
} from '../featured-icon/featured-icon.component';
import type { BapsIconName } from '../icon/icon-set';

/**
 * baps-table-state — the message a table shows instead of rows, after the
 * Untitled UI table empty states (No results found, Something went wrong, No
 * users found, Offline …): a featured icon, a title, a description and
 * optional actions, centred in the table body.
 *
 * Put it in the table's `emptymessage` template, spanning every column:
 *
 *   <ng-template pTemplate="emptymessage">
 *     <tr><td colspan="4">
 *       <baps-table-state icon="search-2" title="No results found"
 *         description="No karyakars match “Ramesh”. Try another name.">
 *         <baps-button label="Clear search" severity="secondary" [outlined]="true" />
 *       </baps-table-state>
 *     </td></tr>
 *   </ng-template>
 *
 * role="status", so a state that replaces rows after a search or a failed
 * load is announced without moving focus.
 */
@Component({
  selector: 'baps-table-state',
  imports: [BapsFeaturedIcon],
  template: `
    <baps-featured-icon [icon]="icon" [severity]="severity" [theme]="theme" size="lg" [brand]="brand" />
    <div class="baps-table-state__text">
      <p class="baps-table-state__title">{{ title }}</p>
      @if (description) {
        <p class="baps-table-state__description">{{ description }}</p>
      }
    </div>
    <div class="baps-table-state__actions"><ng-content /></div>
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/table/_table-state.scss'],
  host: {
    role: 'status',
    '[class.baps-sampark]': "brand === 'sampark'",
    // title is an input here; never leave it as a native tooltip on the host.
    '[attr.title]': 'null',
  },
})
export class BapsTableState {
  /** Glyph in the featured icon. */
  @Input() icon: BapsIconName = 'search-2';
  /** Featured icon colour; `error` for a failed load. */
  @Input() severity: BapsFeaturedIconSeverity = 'grey';
  /** Featured icon treatment. Untitled uses the framed square. */
  @Input() theme: BapsFeaturedIconTheme = 'modern';
  @Input() title = '';
  @Input() description?: string;
  @Input() brand: BapsBrand = injectBapsBrand();
}
