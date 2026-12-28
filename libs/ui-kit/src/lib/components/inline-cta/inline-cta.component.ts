import { Component, EventEmitter, Input, Output, ViewEncapsulation } from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsButton } from '../button/button.component';
import {
  BapsFeaturedIcon,
  type BapsFeaturedIconSeverity,
  type BapsFeaturedIconTheme,
} from '../featured-icon/featured-icon.component';
import type { BapsIconName } from '../icon/icon-set';

/** row: media beside the text · column: media above it (Untitled "with image"). */
export type BapsInlineCtaLayout = 'row' | 'column';

/**
 * baps-inline-cta — a small bordered call to action inside a page, after
 * Untitled UI "Inline CTAs": with image, actions, email capture, change plan,
 * upgrade, payment method and receipt. The variants are content, not inputs:
 * pick the media (image, featured icon or the media slot) and project the rest.
 *
 * Slots:
 *   [inlineCtaMedia]    custom media, e.g. a card tile; replaces icon / image
 *   (default)           under the text, e.g. an email field + button
 *   [inlineCtaActions]  the action row
 *
 *   <baps-inline-cta icon="calendar" title="Diwali seva sign-up is open"
 *     description="Choose a shift before 20 October.">
 *     <baps-button inlineCtaActions label="Choose a shift" />
 *   </baps-inline-cta>
 *
 * Styles: ../../styles/components/inline-cta/_inline-cta.scss.
 */
@Component({
  selector: 'baps-inline-cta',
  imports: [BapsButton, BapsFeaturedIcon],
  template: `
    <div class="baps-inline-cta__media">
      <ng-content select="[inlineCtaMedia]" />
      @if (image) {
        <img class="baps-inline-cta__image" [src]="image" [alt]="imageAlt" />
      } @else if (icon) {
        <baps-featured-icon [icon]="icon" [severity]="iconSeverity" [theme]="iconTheme" size="md" [brand]="brand" />
      }
    </div>
    <div class="baps-inline-cta__body">
      @if (title || description) {
        <div class="baps-inline-cta__text">
          @if (title) {
            <p class="baps-inline-cta__title">{{ title }}</p>
          }
          @if (description) {
            <p class="baps-inline-cta__description">{{ description }}</p>
          }
        </div>
      }
      <ng-content />
      <div class="baps-inline-cta__actions"><ng-content select="[inlineCtaActions]" /></div>
    </div>
    @if (dismissible) {
      <baps-button
        class="baps-inline-cta__dismiss"
        icon="x"
        severity="secondary"
        size="small"
        [text]="true"
        [ariaLabel]="dismissLabel"
        [brand]="brand"
        (click)="dismissed.emit()"
      />
    }
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/inline-cta/_inline-cta.scss'],
  host: {
    '[class.baps-inline-cta--column]': "layout === 'column'",
    '[class.baps-inline-cta--tinted]': 'tinted',
    '[class.baps-inline-cta--dismissible]': 'dismissible',
    '[class.baps-sampark]': "brand === 'sampark'",
    '[attr.title]': 'null',
  },
})
export class BapsInlineCta {
  @Input() title?: string;
  @Input() description?: string;
  /** Featured icon glyph, beside the text. */
  @Input() icon?: BapsIconName;
  @Input() iconSeverity: BapsFeaturedIconSeverity = 'primary';
  @Input() iconTheme: BapsFeaturedIconTheme = 'light';
  /** Image URL; wins over icon. */
  @Input() image?: string;
  /** Alt text for image; empty marks it decorative. */
  @Input() imageAlt = '';
  @Input() layout: BapsInlineCtaLayout = 'row';
  /** Untitled "secondary" surface instead of the white card. */
  @Input() tinted = false;
  /** An X in the corner that emits dismissed; hiding the CTA is yours. */
  @Input() dismissible = false;
  @Input() dismissLabel = 'Dismiss';
  @Input() brand: BapsBrand = injectBapsBrand();

  @Output() readonly dismissed = new EventEmitter<void>();
}
