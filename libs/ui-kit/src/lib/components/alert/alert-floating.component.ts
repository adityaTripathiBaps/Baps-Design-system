import { Component, Directive, EventEmitter, Input, Output, ViewEncapsulation } from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsButton } from '../button/button.component';
import {
  BapsFeaturedIcon,
  type BapsFeaturedIconSeverity,
  type BapsFeaturedIconTheme,
} from '../featured-icon/featured-icon.component';
import { BapsIcon } from '../icon/icon.component';
import type { BapsIconName } from '../icon/icon-set';

/**
 * Untitled UI "Alerts" — the floating card and the full-width banner.
 *
 * Both carry a featured icon, a title, a description, a dismiss + confirm
 * action pair and a close X. Colour only changes the featured icon; the
 * surface stays neutral, as in Untitled. `default` and `gray` use the grey
 * icon (default in the framed "modern" shape), `brand` the brand primary.
 *
 *   <baps-alert-floating color="success" title="Changes saved"
 *     description="The sabha attendance for 12 May is updated."
 *     confirmLabel="View changes" (dismissed)="…" (confirmed)="…" />
 *
 *   <baps-alert-full-width color="brand" actionType="link" … />
 *
 * Styles: ../../styles/components/alert/_alert-floating.scss.
 */
export type BapsAlertColor = 'default' | 'brand' | 'gray' | 'error' | 'warning' | 'success';

const ICON: Record<BapsAlertColor, BapsIconName> = {
  default: 'info-circle',
  brand: 'info-circle',
  gray: 'info-circle',
  error: 'alert-circle',
  warning: 'alert-circle',
  success: 'check-circle',
};

const SEVERITY: Record<BapsAlertColor, BapsFeaturedIconSeverity> = {
  default: 'grey',
  brand: 'primary',
  gray: 'grey',
  error: 'error',
  warning: 'warning',
  success: 'success',
};

/** Featured-icon inputs and the default glyph for an alert colour. */
export function bapsAlertIcon(color: BapsAlertColor): {
  icon: BapsIconName;
  severity: BapsFeaturedIconSeverity;
  theme: BapsFeaturedIconTheme;
} {
  return {
    icon: ICON[color],
    severity: SEVERITY[color],
    theme: color === 'default' ? 'modern' : 'outline',
  };
}

@Directive()
abstract class BapsAlertBase {
  @Input() color: BapsAlertColor = 'default';
  @Input() title = '';
  @Input() description?: string;
  /** Confirm action label. Omit to hide the action. */
  @Input() confirmLabel?: string;
  /** Dismiss action label. Set to '' to hide the action; the close X stays. */
  @Input() dismissLabel = 'Dismiss';
  /** Overrides the colour's default glyph. */
  @Input() icon?: BapsIconName;
  /** Accessible name of the close X. */
  @Input() closeLabel = 'Close';
  @Input() brand: BapsBrand = injectBapsBrand();

  /** The close X or the dismiss action was used. */
  @Output() dismissed = new EventEmitter<void>();
  @Output() confirmed = new EventEmitter<void>();

  get featured() {
    return bapsAlertIcon(this.color);
  }

  /** Errors interrupt; everything else waits for a pause. */
  get role(): string {
    return this.color === 'error' ? 'alert' : 'status';
  }
}

/** Untitled UI AlertFloating: a bordered card with a featured icon. */
@Component({
  selector: 'baps-alert-floating',
  imports: [BapsFeaturedIcon, BapsIcon],
  template: `
    <baps-featured-icon
    class="baps-alert-floating__icon"
    [icon]="icon ?? featured.icon"
    [severity]="featured.severity"
    [theme]="featured.theme"
    [brand]="brand"
    size="md"
  />
    <div class="baps-alert-floating__content">
      <div class="baps-alert-floating__text">
        <p class="baps-alert-floating__title">{{ title }}</p>
        @if (description) {
          <p class="baps-alert-floating__description">{{ description }}</p>
        }
        <ng-content></ng-content>
      </div>
      @if (dismissLabel || confirmLabel) {
        <div class="baps-alert-floating__actions">@if (dismissLabel) {
    <button type="button" class="baps-alert-floating__link baps-alert-floating__link--gray" (click)="dismissed.emit()">{{ dismissLabel }}</button>
  }
  @if (confirmLabel) {
    <button type="button" class="baps-alert-floating__link baps-alert-floating__link--color" (click)="confirmed.emit()">{{ confirmLabel }}</button>
  }</div>
      }
    </div>
    <button type="button" class="baps-alert-floating__close" [attr.aria-label]="closeLabel" (click)="dismissed.emit()">
    <baps-icon name="x" [size]="20" />
  </button>
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/alert/_alert-floating.scss'],
  host: {
    '[class]': "'baps-alert-floating--' + color",
    '[class.baps-sampark]': "brand === 'sampark'",
    '[attr.role]': 'role',
    // title is an input; a static title="…" would also become a native tooltip.
    '[attr.title]': 'null',
  },
})
export class BapsAlertFloating extends BapsAlertBase {}

/**
 * Untitled UI AlertFullWidth: an edge-to-edge banner. From md the title and
 * description sit on one row and the description truncates to one line.
 * `actionType="button"` renders secondary + primary buttons, `link` renders
 * grey + colour text links.
 */
@Component({
  selector: 'baps-alert-full-width',
  imports: [BapsButton, BapsFeaturedIcon, BapsIcon],
  template: `
    <div class="baps-alert-full-width__inner">
      <div class="baps-alert-full-width__body">
        <baps-featured-icon
    class="baps-alert-floating__icon"
    [icon]="icon ?? featured.icon"
    [severity]="featured.severity"
    [theme]="featured.theme"
    [brand]="brand"
    size="md"
  />
        <div class="baps-alert-full-width__text">
          <p class="baps-alert-floating__title">{{ title }}</p>
          @if (description) {
            <p class="baps-alert-floating__description" [attr.title]="description">{{ description }}</p>
          }
        </div>
      </div>
      <div class="baps-alert-floating__actions">
        @if (actionType === 'button') {
          @if (dismissLabel) {
            <baps-button severity="secondary" size="small" [brand]="brand" [label]="dismissLabel" (click)="dismissed.emit()" />
          }
          @if (confirmLabel) {
            <baps-button size="small" [brand]="brand" [label]="confirmLabel" (click)="confirmed.emit()" />
          }
        } @else {
          @if (dismissLabel) {
    <button type="button" class="baps-alert-floating__link baps-alert-floating__link--gray" (click)="dismissed.emit()">{{ dismissLabel }}</button>
  }
  @if (confirmLabel) {
    <button type="button" class="baps-alert-floating__link baps-alert-floating__link--color" (click)="confirmed.emit()">{{ confirmLabel }}</button>
  }
        }
        <button type="button" class="baps-alert-floating__close" [attr.aria-label]="closeLabel" (click)="dismissed.emit()">
    <baps-icon name="x" [size]="20" />
  </button>
      </div>
    </div>
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/alert/_alert-floating.scss'],
  host: {
    '[class]': "'baps-alert-floating--' + color + ' baps-alert-full-width--' + actionType",
    '[class.baps-sampark]': "brand === 'sampark'",
    '[attr.role]': 'role',
    // title is an input; a static title="…" would also become a native tooltip.
    '[attr.title]': 'null',
  },
})
export class BapsAlertFullWidth extends BapsAlertBase {
  /** `button`: secondary + primary buttons. `link`: grey + colour text links. */
  @Input() actionType: 'button' | 'link' = 'button';
}
