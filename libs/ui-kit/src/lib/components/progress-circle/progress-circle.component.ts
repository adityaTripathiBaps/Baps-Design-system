import { Component, Input, ViewEncapsulation } from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import {
  type BapsProgressCircleShape,
  type BapsProgressCircleSize,
  clampProgress,
  progressCircleGeometry,
} from './progress-circle.geometry';

export * from './progress-circle.geometry';

/**
 * baps-progress-circle — a ring or half-ring gauge with the value in the middle.
 *
 * Anatomy, sizes and type follow Untitled UI "Progress circle" (Figma
 * zXcpCj6tGToI8RVYKsSZll 1154:89981); colours are BAPS tokens only (see
 * ../../styles/components/progress-circle/_progress-circle.scss).
 *
 * ## Usage
 *   <baps-progress-circle [value]="40" ariaLabel="Diwali registrations" />
 *   <baps-progress-circle [value]="72" label="Registrations" size="sm" />
 *   <baps-progress-circle [value]="40" shape="half" label="Seva hours" />
 *
 * Pure SVG + CSS. The host is role="progressbar" with aria-valuenow/min/max;
 * the visible number and caption are hidden from assistive tech so the value
 * is announced once.
 */

@Component({
  selector: 'baps-progress-circle',
  template: `
    <span class="baps-progress-circle__ring">
      <svg [attr.viewBox]="geometry.viewBox" aria-hidden="true" focusable="false">
        <path
          class="baps-progress-circle__track"
          [attr.d]="geometry.path"
          [attr.stroke-width]="geometry.stroke"
          pathLength="100"
        />
        @if (clamped > 0) {
          <path
            class="baps-progress-circle__fill"
            [attr.d]="geometry.path"
            [attr.stroke-width]="geometry.stroke"
            pathLength="100"
            [attr.stroke-dasharray]="clamped + ' 100'"
          />
        }
      </svg>
      <span class="baps-progress-circle__content" aria-hidden="true">
        @if (label && size !== 'xxs') {
          <span class="baps-progress-circle__caption">{{ label }}</span>
        }
        <span class="baps-progress-circle__value">{{ valueText }}</span>
      </span>
    </span>
    @if (label && size === 'xxs') {
      <span class="baps-progress-circle__caption" aria-hidden="true">{{ label }}</span>
    }
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/progress-circle/_progress-circle.scss'],
  host: {
    '[class]': 'hostClasses',
    '[class.baps-sampark]': "brand === 'sampark'",
    role: 'progressbar',
    'aria-valuemin': '0',
    'aria-valuemax': '100',
    '[attr.aria-valuenow]': 'clamped',
    '[attr.aria-label]': 'ariaLabel || label || null',
  },
})
export class BapsProgressCircle {
  /** Progress, 0–100. Values outside are clamped. */
  @Input() value = 0;
  /** xxs 64 · xs 160 · sm 200 · md 240 · lg 280 px. */
  @Input() size: BapsProgressCircleSize = 'md';
  /** A full ring, or a half-ring gauge open at the bottom. */
  @Input() shape: BapsProgressCircleShape = 'circle';
  /**
   * Caption above the value, e.g. "Registrations". At xxs it sits under the
   * ring. Also the accessible name when `ariaLabel` is unset.
   */
  @Input() label?: string;
  /** Accessible name. Set it when there is no `label`. */
  @Input() ariaLabel?: string;
  /** Visual skin. Defaults to the app's provided brand, else mybky. */
  @Input() brand: BapsBrand = injectBapsBrand();

  get clamped(): number {
    return clampProgress(this.value);
  }

  get valueText(): string {
    return `${Math.round(this.clamped)}%`;
  }

  get geometry(): ReturnType<typeof progressCircleGeometry> {
    return progressCircleGeometry(this.size, this.shape);
  }

  get hostClasses(): string {
    return `baps-progress-circle--${this.size} baps-progress-circle--${this.shape}`;
  }
}
