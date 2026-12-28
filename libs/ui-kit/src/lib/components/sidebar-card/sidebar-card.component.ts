import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, ViewEncapsulation } from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsProgressBar } from '../progress-bar/progress-bar.component';
import { BapsCloseButton } from '../utility-button/close-button.component';

/** default: the muted panel fill · brand: the brand tint · outline: the card surface with a border. */
export type BapsSidebarCardTone = 'default' | 'brand' | 'outline';
/** stack: media, text, actions in a column · row: one line (an account card). */
export type BapsSidebarCardLayout = 'stack' | 'row';

/**
 * baps-sidebar-card — the featured card that sits in a sidebar footer.
 *
 * Untitled UI sidebar navigation "featured cards": 16px padding (12px in
 * a row), brand md radius, title 14/20 semibold, text 14/20, a 12px gap,
 * an optional 8px progress bar, image, dismiss X and a row of link
 * actions. One component, built by slot, covers the Untitled set: usage
 * progress, upgrade, new feature, survey, cookie notice, referral, image,
 * app download (with baps-qr-code), onboarding steps, message, event, and
 * the account card (layout="row", tone="outline").
 *
 * Slots: [bapsSidebarCardMedia] above the text (icon, avatar, QR code),
 * the default slot under the text, [bapsSidebarCardActions] at the bottom.
 *
 *   <baps-sidebar-card heading="Seva hours used" text="Your team has used 80% of this month's hours." [progress]="80" [dismissible]="true">
 *     <div bapsSidebarCardActions><baps-button [link]="true" label="View report" /></div>
 *   </baps-sidebar-card>
 */
@Component({
  selector: 'baps-sidebar-card',
  imports: [BapsProgressBar, BapsCloseButton],
  template: `
    @if (image) {
      <img class="baps-sidebar-card__image" [src]="image" [alt]="imageAlt" />
    }
    <div class="baps-sidebar-card__media"><ng-content select="[bapsSidebarCardMedia]" /></div>
    @if (heading || text) {
      <div class="baps-sidebar-card__text">
        @if (heading) {
          <p class="baps-sidebar-card__heading">{{ heading }}</p>
        }
        @if (text) {
          <p class="baps-sidebar-card__supporting">{{ text }}</p>
        }
      </div>
    }
    @if (progress !== undefined) {
      <baps-progressbar
        class="baps-sidebar-card__progress"
        [value]="progress"
        [showValue]="false"
        [ariaLabel]="progressLabel || heading || 'Progress'"
        [brand]="brand"
      />
    }
    <div class="baps-sidebar-card__content"><ng-content /></div>
    <div class="baps-sidebar-card__actions"><ng-content select="[bapsSidebarCardActions]" /></div>
    @if (dismissible) {
      <baps-close-button class="baps-sidebar-card__dismiss" size="xs" [label]="dismissLabel" [brand]="brand" (click)="dismissed.emit()" />
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/sidebar-card/_sidebar-card.scss'],
  host: {
    '[class]': "'baps-sidebar-card--' + tone + ' baps-sidebar-card--' + layout",
    '[class.baps-sampark]': "brand === 'sampark'",
    '[class.baps-sidebar-card--dismissible]': 'dismissible',
  },
})
export class BapsSidebarCard {
  /** Card title, 14/20 semibold. Named heading because title is a native attribute. */
  @Input() heading?: string;
  /** Supporting text under the title. */
  @Input() text?: string;
  /** 0-100: draws a progress bar under the text (usage, onboarding). */
  @Input() progress?: number;
  /** The progress bar's accessible name. Default: the heading. */
  @Input() progressLabel?: string;
  /** Image URL on top of the card (Untitled "image" card). */
  @Input() image?: string;
  @Input() imageAlt = '';
  /** Shows the X in the top-right corner; listen to (dismissed) and remove the card. */
  @Input() dismissible = false;
  @Input() dismissLabel = 'Dismiss';
  @Input() tone: BapsSidebarCardTone = 'default';
  @Input() layout: BapsSidebarCardLayout = 'stack';
  @Input() brand: BapsBrand = injectBapsBrand();

  @Output() readonly dismissed = new EventEmitter<void>();
}
