import { Component, EventEmitter, Input, Output, ViewEncapsulation } from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsButton } from '../button/button.component';

/**
 * baps-section-header — the heading row of a section inside a page, after
 * Untitled UI "Section headers": with buttons, search, a button group or
 * tabs, an optional dots menu, description and divider.
 *
 * Slots:
 *   [sectionHeaderSearch]   trailing, e.g. a search input
 *   [sectionHeaderActions]  trailing buttons or a baps-button-group
 *   [sectionHeaderTabs]     under the heading row, e.g. a p-tabs strip
 *
 *   <baps-section-header title="Seva teams" description="Who serves where this weekend." [divider]="true">
 *     <baps-button sectionHeaderActions label="Add team" icon="plus" />
 *   </baps-section-header>
 *
 * Styles: ../../styles/components/section-header/_section-header.scss.
 */
@Component({
  selector: 'baps-section-header',
  imports: [BapsButton],
  template: `
    <div class="baps-section-header__main">
      <div class="baps-section-header__heading">
        <h2 class="baps-section-header__title" [attr.aria-level]="headingLevel === 2 ? null : headingLevel">{{ title }}</h2>
        @if (description) {
          <p class="baps-section-header__description">{{ description }}</p>
        }
      </div>
      <div class="baps-section-header__end">
        <ng-content select="[sectionHeaderSearch]" />
        <ng-content select="[sectionHeaderActions]" />
        @if (menu) {
          <baps-button
            class="baps-section-header__menu"
            icon="more"
            severity="secondary"
            [text]="true"
            [ariaLabel]="menuLabel"
            [brand]="brand"
            (click)="menuClick.emit($event)"
          />
        }
      </div>
    </div>
    <ng-content select="[sectionHeaderTabs]" />
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/section-header/_section-header.scss'],
  host: {
    '[class.baps-section-header--divider]': 'divider',
    '[class.baps-sampark]': "brand === 'sampark'",
    '[attr.title]': 'null',
  },
})
export class BapsSectionHeader {
  /** Section title. */
  @Input() title = '';
  /** Supporting line under the title. */
  @Input() description?: string;
  /** A trailing dots button; listen to menuClick to open your menu. */
  @Input() menu = false;
  /** Accessible name of the dots button. */
  @Input() menuLabel = 'More actions';
  /** Hairline under the header, 20px below the content. */
  @Input() divider = false;
  /** Level the title announces; the element stays an h2. */
  @Input() headingLevel = 2;
  @Input() brand: BapsBrand = injectBapsBrand();

  /** The dots button was clicked; open a baps-menu against event.currentTarget. */
  @Output() readonly menuClick = new EventEmitter<MouseEvent>();
}
