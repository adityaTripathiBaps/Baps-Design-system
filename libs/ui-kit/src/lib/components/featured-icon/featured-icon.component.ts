import { Component, Input, ViewEncapsulation } from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsIcon } from '../icon/icon.component';
import type { BapsIconName } from '../icon/icon-set';

/**
 * baps-featured-icon — an icon set inside a tinted, solid, ringed or framed
 * shape, used to lead an empty state, a modal or a metric card.
 *
 * Anatomy and variants follow Untitled UI "Featured icons"; values are BAPS
 * tokens only (see ../../styles/components/featured-icon/_featured-icon.scss).
 *
 * ## Usage
 *   <baps-featured-icon icon="check-circle" severity="success" />
 *   <baps-featured-icon icon="search" theme="modern" severity="grey" size="lg" />
 *   <baps-featured-icon severity="error">
 *     <svg viewBox="0 0 24 24" …>…</svg>   <!-- any glyph, projected -->
 *   </baps-featured-icon>
 *
 * Decorative by default. Set `ariaLabel` when the icon carries meaning that no
 * nearby text states.
 */
export type BapsFeaturedIconSeverity =
  | 'primary'
  | 'grey'
  | 'info'
  | 'success'
  | 'warning'
  | 'error';

/**
 * light: tinted circle · dark: solid circle · outline: ringed · modern: framed square.
 * Untitled additions: gradient (tinted ringed circle around a solid disc),
 * dark-square (Untitled "dark": solid rounded square with an inner hairline),
 * modern-neue (framed square with an inset inner frame).
 */
export type BapsFeaturedIconTheme =
  | 'light'
  | 'gradient'
  | 'dark'
  | 'dark-square'
  | 'outline'
  | 'modern'
  | 'modern-neue';

/** sm 32px · md 40px · lg 48px · xl 56px; the glyph is half the box. */
export type BapsFeaturedIconSize = 'sm' | 'md' | 'lg' | 'xl';

const GLYPH_PX: Record<BapsFeaturedIconSize, number> = {
  sm: 16,
  md: 20,
  lg: 24,
  xl: 28,
};

/** gradient sizes its glyph to the solid disc (Untitled: 16 / 16 / 20 / 20), not half the box. */
const GRADIENT_GLYPH_PX: Record<BapsFeaturedIconSize, number> = {
  sm: 16,
  md: 16,
  lg: 20,
  xl: 20,
};

@Component({
  selector: 'baps-featured-icon',
  imports: [BapsIcon],
  template: `
    <span class="baps-featured-icon__glyph" [attr.aria-hidden]="ariaLabel ? null : 'true'">
      @if (icon) {
        <baps-icon [name]="icon" [size]="glyphPx" />
      }
      <ng-content></ng-content>
    </span>
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/featured-icon/_featured-icon.scss'],
  host: {
    // Ivy merges a host [class] binding with the consumer's classes, so a
    // class="…" or [class] on the tag survives (asserted in the spec).
    '[class]': 'hostClasses',
    '[class.baps-sampark]': "brand === 'sampark'",
    '[attr.role]': "ariaLabel ? 'img' : null",
    '[attr.aria-label]': 'ariaLabel || null',
  },
})
export class BapsFeaturedIcon {
  /** Glyph from the BAPS icon set. Omit it to project your own SVG instead. */
  @Input() icon?: BapsIconName;
  /** Colour. `primary` follows the brand; `grey` is the neutral. */
  @Input() severity: BapsFeaturedIconSeverity = 'primary';
  /** Shape and fill treatment. */
  @Input() theme: BapsFeaturedIconTheme = 'light';
  /** sm 32px · md 40px · lg 48px · xl 56px. */
  @Input() size: BapsFeaturedIconSize = 'md';
  /** Visual skin. Defaults to the app's provided brand, else mybky. */
  @Input() brand: BapsBrand = injectBapsBrand();
  /**
   * Leave unset when nearby text already says what the icon means; it is then
   * hidden from assistive tech. Set it and the host becomes role="img".
   */
  @Input() ariaLabel?: string;

  get glyphPx(): number {
    return (this.theme === 'gradient' ? GRADIENT_GLYPH_PX : GLYPH_PX)[this.size];
  }

  get hostClasses(): string {
    return [
      `baps-featured-icon--${this.theme}`,
      `baps-featured-icon--${this.severity}`,
      `baps-featured-icon--${this.size}`,
    ].join(' ');
  }
}
