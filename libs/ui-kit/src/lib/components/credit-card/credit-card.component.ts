import { ChangeDetectionStrategy, Component, Input, ViewEncapsulation } from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';

/**
 * The thirteen Untitled UI card faces. brand-* follow the brand primary;
 * gray-* use the brand mono ramp; transparent-* sit over imagery; *-strip
 * add a dark band across the bottom half, *-strip-vertical a dark band down
 * the left.
 */
export type BapsCreditCardType =
  | 'brand-dark'
  | 'brand-light'
  | 'gray-dark'
  | 'gray-light'
  | 'transparent'
  | 'transparent-gradient'
  | 'transparent-strip'
  | 'gray-strip'
  | 'gradient-strip'
  | 'salmon-strip'
  | 'gray-strip-vertical'
  | 'gradient-strip-vertical'
  | 'salmon-strip-vertical';

export const BAPS_CREDIT_CARD_TYPES: readonly BapsCreditCardType[] = [
  'brand-dark',
  'brand-light',
  'gray-dark',
  'gray-light',
  'transparent',
  'transparent-gradient',
  'transparent-strip',
  'gray-strip',
  'gradient-strip',
  'salmon-strip',
  'gray-strip-vertical',
  'gradient-strip-vertical',
  'salmon-strip-vertical',
];

/** The card's designed width; width scales the whole face from it. */
export const BAPS_CREDIT_CARD_WIDTH = 316;
/** The card's designed height. */
export const BAPS_CREDIT_CARD_HEIGHT = 190;

/**
 * baps-credit-card — a picture of a payment card, for a donation or
 * payment-method screen.
 *
 * Untitled UI "Credit card": 316x190 face, 16px radius and padding, company
 * 16px semibold, holder and expiry 12px semibold caps, number 16px semibold,
 * 46x32 network tile. `width` scales the whole face with a transform, so
 * every size keeps the designed proportions.
 *
 * The network mark is a neutral BAPS drawing, not a card-scheme logo, and
 * the contactless mark is drawn here too.
 *
 * ## Usage
 *   <baps-credit-card company="BAPS Charities" cardHolder="Nilesh Patel" cardNumber="•••• •••• •••• 2100" cardExpiration="08/29" />
 *   <baps-credit-card type="gray-strip" [width]="240" … />
 *
 * It is a picture: the whole card is one role="img" with a label built from
 * its text, so a screen reader hears it once rather than as five fragments.
 */
@Component({
  selector: 'baps-credit-card',
  template: `
    <div class="baps-credit-card__face" [style.transform]="transform">
      @if (type === 'transparent-gradient') {
        <span class="baps-credit-card__diffuser" aria-hidden="true">
          <span></span><span></span><span></span><span></span>
        </span>
      }
      @if (stripe) {
        <span class="baps-credit-card__stripe" aria-hidden="true"></span>
      }
      <div class="baps-credit-card__header">
        <span class="baps-credit-card__company">{{ company }}</span>
        <svg class="baps-credit-card__contactless" viewBox="0 0 20 24" fill="none" aria-hidden="true" focusable="false">
          <path d="M6 8.5a5 5 0 0 1 0 7" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" />
          <path d="M10 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" />
          <path d="M14 3.5a12 12 0 0 1 0 17" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" />
        </svg>
      </div>
      <div class="baps-credit-card__footer">
        <div class="baps-credit-card__details">
          <div class="baps-credit-card__meta">
            <span class="baps-credit-card__holder">{{ cardHolder }}</span>
            <span class="baps-credit-card__expiration">{{ cardExpiration }}</span>
          </div>
          <span class="baps-credit-card__number">{{ cardNumber }}<span class="baps-credit-card__strut">&#8203;</span></span>
        </div>
        <span class="baps-credit-card__network">
          <svg viewBox="0 0 28 20" fill="none" aria-hidden="true" focusable="false">
            <rect x="1" y="1" width="26" height="18" rx="3" stroke="currentColor" stroke-width="1.5" />
            <path d="M1 7h26" stroke="currentColor" stroke-width="1.5" />
            <path d="M5 13h8M5 15.5h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          </svg>
        </span>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/credit-card/_credit-card.scss'],
  host: {
    role: 'img',
    '[attr.aria-label]': 'label',
    '[class]': "'baps-credit-card--' + type",
    '[class.baps-sampark]': "brand === 'sampark'",
    '[style.width.px]': 'width',
    '[style.height.px]': 'height',
  },
})
export class BapsCreditCard {
  @Input() type: BapsCreditCardType = 'brand-dark';
  /** Issuer or fund name, top left. */
  @Input() company = '';
  /** Write it as it should be read; mask digits yourself (•••• 2100). */
  @Input() cardNumber = '';
  /** Shown in capitals by CSS; the accessible name keeps the original case. */
  @Input() cardHolder = '';
  /** MM/YY. */
  @Input() cardExpiration = '';
  /** Rendered width in px. The face is designed at 316x190 and scaled to fit. */
  @Input() width = BAPS_CREDIT_CARD_WIDTH;
  /** Overrides the generated accessible name. */
  @Input() ariaLabel?: string;
  /** Visual skin. Defaults to the app's provided brand, else mybky. */
  @Input() brand: BapsBrand = injectBapsBrand();

  get height(): number {
    return (this.width * BAPS_CREDIT_CARD_HEIGHT) / BAPS_CREDIT_CARD_WIDTH;
  }

  get transform(): string | null {
    return this.width === BAPS_CREDIT_CARD_WIDTH ? null : `scale(${this.width / BAPS_CREDIT_CARD_WIDTH})`;
  }

  get stripe(): boolean {
    return this.type.includes('strip');
  }

  get label(): string {
    if (this.ariaLabel) return this.ariaLabel;
    const parts = [this.company && `${this.company} card`, this.cardNumber, this.cardHolder, this.cardExpiration && `expires ${this.cardExpiration}`];
    return parts.filter(Boolean).join(', ') || 'Payment card';
  }
}
