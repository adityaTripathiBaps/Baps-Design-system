import { Component, EventEmitter, Input, Output, ViewEncapsulation } from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsAvatar } from '../avatar/avatar.component';
import { BapsButton } from '../button/button.component';

/**
 * baps-card-header — the heading strip of a card, after Untitled UI "Card
 * headers": title + badge, with avatar, supporting text, actions and a dots
 * menu. Put it first inside a `<baps-card padding="none">`, or any bordered box.
 *
 * Slots:
 *   [cardHeaderBadge]    beside the title, e.g. <baps-tag [rounded]="true" value="12 new" />
 *   [cardHeaderActions]  trailing buttons
 *
 *   <baps-card-header title="Sabha attendance" description="Last 7 days, all mandirs.">
 *     <baps-tag cardHeaderBadge [rounded]="true" value="Live" severity="success" />
 *     <baps-button cardHeaderActions label="Export" severity="secondary" [outlined]="true" />
 *   </baps-card-header>
 *
 * Styles: ../../styles/components/card-header/_card-header.scss.
 */
@Component({
  selector: 'baps-card-header',
  imports: [BapsAvatar, BapsButton],
  template: `
    @if (avatarImage || avatarLabel) {
      <baps-avatar
        class="baps-card-header__avatar"
        [image]="avatarImage"
        [label]="avatarLabel"
        size="l"
        shape="circle"
        [brand]="brand"
      />
    }
    <div class="baps-card-header__heading">
      <div class="baps-card-header__title-line">
        <h3 class="baps-card-header__title" [attr.aria-level]="headingLevel === 3 ? null : headingLevel">{{ title }}</h3>
        <ng-content select="[cardHeaderBadge]" />
      </div>
      @if (description) {
        <p class="baps-card-header__description">{{ description }}</p>
      }
    </div>
    <div class="baps-card-header__end">
      <ng-content select="[cardHeaderActions]" />
      @if (menu) {
        <baps-button
          class="baps-card-header__menu"
          icon="more"
          severity="secondary"
          [text]="true"
          [ariaLabel]="menuLabel"
          [brand]="brand"
          (click)="menuClick.emit($event)"
        />
      }
    </div>
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/card-header/_card-header.scss'],
  host: {
    '[class.baps-card-header--plain]': '!divider',
    '[class.baps-sampark]': "brand === 'sampark'",
    '[attr.title]': 'null',
  },
})
export class BapsCardHeader {
  /** Card title. */
  @Input() title = '';
  /** Supporting line under the title. */
  @Input() description?: string;
  /** Avatar image URL; the 48px avatar shows when this or avatarLabel is set. */
  @Input() avatarImage?: string;
  /** Avatar initials when there is no image. */
  @Input() avatarLabel?: string;
  /** A trailing dots button; listen to menuClick to open your menu. */
  @Input() menu = false;
  /** Accessible name of the dots button. */
  @Input() menuLabel = 'More actions';
  /** Hairline under the header. On by default, as in Untitled. */
  @Input() divider = true;
  /** Level the title announces; the element stays an h3. */
  @Input() headingLevel = 3;
  @Input() brand: BapsBrand = injectBapsBrand();

  /** The dots button was clicked. */
  @Output() readonly menuClick = new EventEmitter<MouseEvent>();
}
