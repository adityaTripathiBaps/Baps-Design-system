import { ChangeDetectionStrategy, Component, Input, ViewEncapsulation } from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsIcon } from '../icon/icon.component';
import type { BapsIconName } from '../icon/icon-set';

export type BapsIllustrationType = 'box' | 'cloud' | 'documents' | 'credit-card';
/** sm 152x126 (48px badge) · md 172x148 (56px badge) · lg 220x181 (56px badge). */
export type BapsIllustrationSize = 'sm' | 'md' | 'lg';

/** The badge glyph each type uses when `icon` is unset. */
export const BAPS_ILLUSTRATION_ICONS: Record<BapsIllustrationType, BapsIconName> = {
  box: 'cloud-upload',
  cloud: 'search-2',
  documents: 'cloud-upload',
  'credit-card': 'alert-circle',
};

/**
 * baps-illustration — line art for an empty state or an upload area, with a
 * round badge holding an icon.
 *
 * Untitled UI "Illustrations" (box, cloud, documents, credit card at sm, md,
 * lg): the boxes, badge sizes and badge positions are Untitled's. The art is
 * the kit's own drawing in BAPS mono and primary tokens, not Untitled's.
 *
 * ## Usage
 *   <baps-illustration type="cloud" />
 *   <baps-illustration type="box" size="sm" icon="upload" />
 *   <baps-illustration type="documents" icon="none" />
 *   <baps-illustration type="cloud"><baps-icon name="map-pin" [size]="28" /></baps-illustration>
 *
 * Decorative by default (aria-hidden): the heading next to it says what is
 * empty. Give ariaLabel only when the picture itself carries the message.
 */
@Component({
  selector: 'baps-illustration',
  imports: [BapsIcon],
  template: `
    <svg class="baps-illustration__art" viewBox="0 0 220 181" fill="none" aria-hidden="true" focusable="false">
      <circle class="baps-illustration__bg" cx="110" cy="84" r="76" />
      <circle class="baps-illustration__bg" cx="30" cy="40" r="6" />
      <circle class="baps-illustration__bg" cx="24" cy="150" r="9" />
      <circle class="baps-illustration__bg" cx="202" cy="62" r="9" />
      <circle class="baps-illustration__bg" cx="190" cy="24" r="5" />
      @switch (type) {
        @case ('cloud') {
          <path
            class="baps-illustration__surface baps-illustration__line"
            d="M72 128H156A26 26 0 0 0 160 76.3A38 38 0 0 0 88 64A34 34 0 0 0 72 128Z"
          />
          <path class="baps-illustration__accent" d="M96 92a22 22 0 0 1 30-14" stroke-width="4" stroke-linecap="round" />
        }
        @case ('documents') {
          <rect class="baps-illustration__shade baps-illustration__line" x="72" y="36" width="64" height="84" rx="6" transform="rotate(-8 104 78)" />
          <rect class="baps-illustration__surface baps-illustration__line" x="88" y="44" width="64" height="84" rx="6" />
          <path class="baps-illustration__accent" d="M100 64H140M100 76H140M100 88H140M100 100H124" stroke-width="4" stroke-linecap="round" />
        }
        @case ('credit-card') {
          <rect class="baps-illustration__shade baps-illustration__line" x="56" y="52" width="100" height="64" rx="8" transform="rotate(-12 106 84)" />
          <rect class="baps-illustration__surface baps-illustration__line" x="70" y="62" width="100" height="64" rx="8" />
          <rect class="baps-illustration__accent-fill" x="70" y="76" width="100" height="12" />
          <rect class="baps-illustration__shade" x="82" y="98" width="16" height="12" rx="2" />
          <path class="baps-illustration__accent" d="M108 104H156" stroke-width="4" stroke-linecap="round" />
        }
        @default {
          <path class="baps-illustration__shade baps-illustration__line" d="M54 54L110 78V140L54 116Z" />
          <path class="baps-illustration__accent-fill baps-illustration__line" d="M110 78L166 54V116L110 140Z" />
          <path class="baps-illustration__surface baps-illustration__line" d="M110 30L166 54L110 78L54 54Z" />
          <path class="baps-illustration__accent-fill" d="M80 42.9L136 66.9L144 63.4L88 39.4Z" />
        }
      }
    </svg>
    @if (icon !== 'none') {
      <span class="baps-illustration__badge">
        <ng-content />
        <baps-icon class="baps-illustration__default-icon" [name]="glyph" [size]="size === 'sm' ? 24 : 28" />
      </span>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/illustration/_illustration.scss'],
  host: {
    '[class]': "'baps-illustration--' + type + ' baps-illustration--' + size",
    '[class.baps-sampark]': "brand === 'sampark'",
    '[attr.role]': "ariaLabel ? 'img' : null",
    '[attr.aria-label]': 'ariaLabel || null',
    '[attr.aria-hidden]': "ariaLabel ? null : 'true'",
  },
})
export class BapsIllustration {
  @Input() type: BapsIllustrationType = 'box';
  @Input() size: BapsIllustrationSize = 'lg';
  /**
   * Badge glyph. Unset = the type's default (cloud-upload for box and
   * documents, search for cloud, alert-circle for credit card). 'none' drops
   * the badge. Projected content replaces the glyph.
   */
  @Input() icon?: BapsIconName | 'none';
  /** Set only when the picture itself carries meaning. Unset = decorative. */
  @Input() ariaLabel?: string;
  /** Visual skin. Defaults to the app's provided brand, else mybky. */
  @Input() brand: BapsBrand = injectBapsBrand();

  get glyph(): BapsIconName {
    return this.icon && this.icon !== 'none' ? this.icon : BAPS_ILLUSTRATION_ICONS[this.type];
  }
}
