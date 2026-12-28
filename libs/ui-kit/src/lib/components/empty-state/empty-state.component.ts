import { Component, Input, ViewEncapsulation } from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import {
  BapsFeaturedIcon,
  type BapsFeaturedIconSeverity,
  type BapsFeaturedIconSize,
  type BapsFeaturedIconTheme,
} from '../featured-icon/featured-icon.component';
import type { BapsIconName } from '../icon/icon-set';

export type BapsEmptyStateSize = 'sm' | 'md' | 'lg';

/** Decorative background behind the media, pure CSS. */
export type BapsEmptyStatePattern = 'none' | 'grid' | 'circles';

const ICON_SIZE: Record<BapsEmptyStateSize, BapsFeaturedIconSize> = { sm: 'md', md: 'lg', lg: 'xl' };

/**
 * baps-empty-state — what a page or panel shows when it has nothing yet,
 * after Untitled UI "Empty states": featured icon, illustration, file icon or
 * avatars as the media, an optional grid or circles pattern behind it, three
 * sizes, title, description and actions.
 *
 * Media, first that is set wins: [emptyStateMedia] slot (a baps-illustration,
 * avatars), then fileType, then icon.
 *
 *   <baps-empty-state icon="calendar" title="No sabhas scheduled"
 *     description="Plan the first sabha of the month and invite your mandal.">
 *     <baps-button label="Clear filters" severity="secondary" [outlined]="true" />
 *     <baps-button label="New sabha" icon="plus" />
 *   </baps-empty-state>
 *
 * The default slot is the action row. For an empty table use baps-table-state,
 * which also announces itself (role="status").
 * Styles: ../../styles/components/empty-state/_empty-state.scss.
 */
@Component({
  selector: 'baps-empty-state',
  imports: [BapsFeaturedIcon],
  template: `
    <div class="baps-empty-state__media">
      <ng-content select="[emptyStateMedia]" />
      @if (fileType) {
        <span class="baps-empty-state__file" aria-hidden="true">
          <svg viewBox="0 0 40 40" fill="none" focusable="false">
            <path class="baps-empty-state__file-page" d="M7.75 4A3.25 3.25 0 0 1 11 .75h16L35.25 9v27A3.25 3.25 0 0 1 32 39.25H11A3.25 3.25 0 0 1 7.75 36z" />
            <path class="baps-empty-state__file-fold" d="M27 .75V6a3 3 0 0 0 3 3h5.25" />
          </svg>
          <span class="baps-empty-state__file-label">{{ fileType }}</span>
        </span>
      } @else if (icon) {
        <baps-featured-icon [icon]="icon" [severity]="iconSeverity" [theme]="iconTheme" [size]="iconSize" [brand]="brand" />
      }
    </div>
    <div class="baps-empty-state__text">
      <p class="baps-empty-state__title">{{ title }}</p>
      @if (description) {
        <p class="baps-empty-state__description">{{ description }}</p>
      }
    </div>
    <div class="baps-empty-state__actions"><ng-content /></div>
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/empty-state/_empty-state.scss'],
  host: {
    '[class]': 'hostClasses',
    '[class.baps-sampark]': "brand === 'sampark'",
    '[attr.title]': 'null',
  },
})
export class BapsEmptyState {
  @Input() title = '';
  @Input() description?: string;
  /** sm · md · lg: featured icon 40 / 48 / 56, title 16 / 18 / 20px. */
  @Input() size: BapsEmptyStateSize = 'md';
  /** Featured icon glyph. */
  @Input() icon?: BapsIconName;
  @Input() iconSeverity: BapsFeaturedIconSeverity = 'grey';
  /** Untitled uses the framed square. */
  @Input() iconTheme: BapsFeaturedIconTheme = 'modern';
  /** A file icon with this label, e.g. "CSV" or "PDF"; wins over icon. */
  @Input() fileType?: string;
  /** Faint grid or rings behind the media, fading out from its centre. */
  @Input() pattern: BapsEmptyStatePattern = 'none';
  @Input() brand: BapsBrand = injectBapsBrand();

  get iconSize(): BapsFeaturedIconSize {
    return ICON_SIZE[this.size];
  }

  get hostClasses(): string {
    return `baps-empty-state--${this.size} baps-empty-state--pattern-${this.pattern}`;
  }
}
