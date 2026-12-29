import { Component, Input, ViewEncapsulation } from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsIcon } from '../icon/icon.component';

/**
 * baps-badge-group — a tinted pill holding a small badge and a message, for
 * "what's new" or status announcements.
 *
 * Untitled UI "Badge group" (Figma zXcpCj6tGToI8RVYKsSZll, 1046:8088):
 * geometry and type exactly as Untitled; colours are the BAPS tag tokens of
 * the matching severity (see ../../styles/components/badge-group/_badge-group.scss).
 *
 * ## Usage
 *   <baps-badge-group badge="New" message="Volunteer sign-up is open for the Diwali shibir" />
 *   <baps-badge-group badge="Update" badgePosition="trailing" color="success" size="lg" message="…" />
 *   <baps-badge-group theme="modern" color="success" badge="Live" message="…" />
 *
 * Static text, not interactive. To make it a link, wrap it in an <a>.
 */
export type BapsBadgeGroupColor = 'primary' | 'gray' | 'error' | 'warning' | 'success';
/** md: 12/18 text, 30px tall · lg: 14/20 text, 32px tall. */
export type BapsBadgeGroupSize = 'md' | 'lg';
/** Where the inner badge sits relative to the message. */
export type BapsBadgeGroupPosition = 'leading' | 'trailing';
/** light: the tinted pill · modern: Untitled "Modern", a neutral pill with a coloured dot in the badge. */
export type BapsBadgeGroupTheme = 'light' | 'modern';

@Component({
  selector: 'baps-badge-group',
  imports: [BapsIcon],
  template: `
    @if (badgePosition === 'trailing') {
      <!-- Untitled modern trailing: the dot leads the pill, not the badge. -->
      @if (theme === 'modern') {
        <span class="baps-badge-group__dot" aria-hidden="true"></span>
      }
      <span class="baps-badge-group__message">{{ message }}</span>
      <span class="baps-badge-group__badge">
        {{ badge }}
        @if (arrow) {
          <baps-icon class="baps-badge-group__arrow" name="arrow-right" [size]="12" />
        }
      </span>
    } @else {
      <span class="baps-badge-group__badge">
        @if (theme === 'modern') {
          <span class="baps-badge-group__dot" aria-hidden="true"></span>
        }
        {{ badge }}
      </span>
      <span class="baps-badge-group__content">
        <span class="baps-badge-group__message">{{ message }}</span>
        @if (arrow) {
          <baps-icon class="baps-badge-group__arrow" name="arrow-right" [size]="16" />
        }
      </span>
    }
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/badge-group/_badge-group.scss'],
  host: {
    '[class]': 'hostClasses',
    '[class.baps-sampark]': "brand === 'sampark'",
    '[class.baps-badge-group--modern]': "theme === 'modern'",
  },
})
export class BapsBadgeGroup {
  /** Text of the inner badge, e.g. "New". */
  @Input({ required: true }) badge!: string;
  /** The announcement itself. */
  @Input({ required: true }) message!: string;
  @Input() badgePosition: BapsBadgeGroupPosition = 'leading';
  /** primary follows the brand; the others are the tag severities. */
  @Input() color: BapsBadgeGroupColor = 'primary';
  @Input() size: BapsBadgeGroupSize = 'md';
  /** Untitled "Icon=True": a decorative arrow after the message (leading) or in the badge (trailing). */
  @Input() arrow = false;
  /** light (default): tinted pill. modern: white pill with a grey ring; the colour lives in the badge's dot. */
  @Input() theme: BapsBadgeGroupTheme = 'light';
  /** Visual skin. Defaults to the app's provided brand, else mybky. */
  @Input() brand: BapsBrand = injectBapsBrand();

  get hostClasses(): string {
    return [
      `baps-badge-group--${this.color}`,
      `baps-badge-group--${this.size}`,
      `baps-badge-group--${this.badgePosition}`,
    ].join(' ');
  }
}
