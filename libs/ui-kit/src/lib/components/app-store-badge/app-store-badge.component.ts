import { Component, Input, ViewEncapsulation, inject } from '@angular/core';
import { DomSanitizer, type SafeHtml } from '@angular/platform-browser';

import { APP_STORE_BADGES } from './app-store-badges';

/**
 * baps-app-store-badge — a "Get it on Google Play" style link to an app's
 * store listing.
 *
 * Untitled UI "Mobile app store badge" (Figma zXcpCj6tGToI8RVYKsSZll,
 * 1303:2162), matched exactly, colours included: the badge art is each
 * store's own and neither BAPS brand may restyle it. See
 * ../../styles/components/app-store-badge/_app-store-badge.scss.
 *
 * ## Usage
 *   <baps-app-store-badge store="google-play" href="https://play.google.com/store/apps/details?id=org.baps.app" />
 *   <baps-app-store-badge store="app-store" theme="black-outline" size="lg" href="…" />
 *
 * Renders a real <a href>. The art is hidden from assistive tech; the link is
 * named "Get it on Google Play" (or your `label`).
 */
export type BapsAppStore = 'google-play' | 'app-store' | 'galaxy-store' | 'app-gallery' | 'f-droid';
/**
 * brand: black badge with the colour logo · black-outline: white badge with a
 * black outline and art · white-outline: transparent with white outline and
 * art, for dark or photo backgrounds.
 */
export type BapsAppStoreBadgeTheme = 'brand' | 'black-outline' | 'white-outline';
/** md 40px · lg 44px tall; the width follows each store's artwork. */
export type BapsAppStoreBadgeSize = 'md' | 'lg';

/** Each store's own call to action, as printed on its badge. */
const LABEL: Record<BapsAppStore, string> = {
  'google-play': 'Get it on Google Play',
  'app-store': 'Download on the App Store',
  'galaxy-store': 'Available on Galaxy Store',
  'app-gallery': 'Explore it on AppGallery',
  'f-droid': 'Get it on F-Droid',
};

export function bapsAppStoreLabel(store: BapsAppStore): string {
  return LABEL[store];
}

export function bapsAppStoreArt(store: BapsAppStore, theme: BapsAppStoreBadgeTheme): string {
  return APP_STORE_BADGES[`${store}-${theme}`];
}

@Component({
  selector: 'baps-app-store-badge',
  template: `
    <a
      class="baps-app-store-badge__link"
      [attr.href]="href"
      [attr.target]="target || null"
      [attr.rel]="target === '_blank' ? 'noopener noreferrer' : null"
      [attr.aria-label]="text"
    >
      <span class="baps-app-store-badge__art" aria-hidden="true" [innerHTML]="art"></span>
    </a>
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/app-store-badge/_app-store-badge.scss'],
  host: {
    '[class]': 'hostClasses',
  },
})
export class BapsAppStoreBadge {
  private readonly sanitizer = inject(DomSanitizer);

  @Input({ required: true }) store!: BapsAppStore;
  /** The app's listing on that store. */
  @Input({ required: true }) href!: string;
  @Input() theme: BapsAppStoreBadgeTheme = 'brand';
  @Input() size: BapsAppStoreBadgeSize = 'md';
  /** `_blank` opens a new tab and adds rel="noopener noreferrer". */
  @Input() target?: string;
  /** Accessible name. Defaults to the store's own wording, e.g. "Get it on Google Play". */
  @Input() label?: string;

  get text(): string {
    return this.label || bapsAppStoreLabel(this.store);
  }

  private artKey?: string;
  private artHtml?: SafeHtml;

  // Constant, build-time SVG from app-store-badges.ts; never user input.
  // Angular's sanitiser would otherwise strip the <svg>. Memoised so change
  // detection sees the same object and does not rewrite innerHTML every cycle.
  get art(): SafeHtml {
    const key = `${this.store}-${this.theme}`;
    if (key !== this.artKey || !this.artHtml) {
      this.artKey = key;
      this.artHtml = this.sanitizer.bypassSecurityTrustHtml(bapsAppStoreArt(this.store, this.theme));
    }
    return this.artHtml;
  }

  get hostClasses(): string {
    return [
      `baps-app-store-badge--${this.store}`,
      `baps-app-store-badge--${this.theme}`,
      `baps-app-store-badge--${this.size}`,
    ].join(' ');
  }
}
