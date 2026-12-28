import { Component, EventEmitter, Input, Output, ViewEncapsulation } from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsAvatar } from '../avatar/avatar.component';
import {
  BapsFeaturedIcon,
  type BapsFeaturedIconSeverity,
} from '../featured-icon/featured-icon.component';
import { BapsIcon } from '../icon/icon.component';
import type { BapsIconName } from '../icon/icon-set';
import { BapsProgressBar } from '../progress-bar/progress-bar.component';

/**
 * baps-notification — Untitled UI "Notifications": the card a toast shows.
 *
 * One card, four Untitled examples, picked by which inputs are set:
 *   icon (default)  featured icon in one of six colours
 *   progress        the icon card plus a progress bar ("40% uploaded…")
 *   avatarImage /
 *   avatarLabel     an avatar, a name and a timestamp
 *   imageSrc        a 160px thumbnail on the left; the card widens to 496px
 *
 *   <baps-notification color="success" title="Registration confirmed"
 *     description="…" confirmLabel="View details" (dismissed)="…" />
 *
 * Presentational: it does not time out or stack. Show it inside a toast
 * outlet, a fixed corner container or a page.
 *
 * Styles: ../../styles/components/toast/_notification.scss.
 */
export type BapsNotificationColor =
  'default' | 'brand' | 'gray' | 'error' | 'warning' | 'success';

const ICON: Record<BapsNotificationColor, BapsIconName> = {
  default: 'info-circle',
  brand: 'info-circle',
  gray: 'info-circle',
  error: 'alert-circle',
  warning: 'alert-circle',
  success: 'check-circle',
};

const SEVERITY: Record<BapsNotificationColor, BapsFeaturedIconSeverity> = {
  default: 'grey',
  brand: 'primary',
  gray: 'grey',
  error: 'error',
  warning: 'warning',
  success: 'success',
};

@Component({
  selector: 'baps-notification',
  imports: [BapsAvatar, BapsFeaturedIcon, BapsIcon, BapsProgressBar],
  template: `
    @if (imageSrc) {
      <img class="baps-notification__image" [src]="imageSrc" [alt]="imageAlt" />
    } @else if (isAvatar) {
      <baps-avatar
        class="baps-notification__leading"
        [image]="avatarImage"
        [label]="avatarImage ? undefined : avatarLabel"
        shape="circle"
        size="m"
        statusDot="online"
        statusLabel="Online"
        [brand]="brand"
      />
    } @else {
      <baps-featured-icon
        class="baps-notification__leading"
        [icon]="icon ?? defaultIcon"
        [severity]="severity"
        [theme]="color === 'default' ? 'modern' : 'outline'"
        [brand]="brand"
        size="md"
      />
    }
    <div class="baps-notification__content">
      <div class="baps-notification__text">
        <p class="baps-notification__heading">
          <span class="baps-notification__title">{{ title }}</span>
          @if (timestamp) {
            <span class="baps-notification__time">{{ timestamp }}</span>
          }
        </p>
        @if (description) {
          <p class="baps-notification__description">{{ description }}</p>
        }
        <ng-content></ng-content>
      </div>
      @if (progress !== undefined && progress !== null) {
        <baps-progressbar
          class="baps-notification__progress"
          [value]="progress"
          labelLayout="detailed"
          [label]="progressLabel ?? progress + '% uploaded...'"
          [ariaLabel]="title"
          [brand]="brand"
        />
      }
      @if (dismissLabel || confirmLabel) {
        <div class="baps-notification__actions">
          @if (dismissLabel) {
            <button type="button" class="baps-notification__link baps-notification__link--gray" (click)="dismissed.emit()">{{ dismissLabel }}</button>
          }
          @if (confirmLabel) {
            <button type="button" class="baps-notification__link baps-notification__link--color" (click)="confirmed.emit()">{{ confirmLabel }}</button>
          }
        </div>
      }
    </div>
    <button type="button" class="baps-notification__close" [attr.aria-label]="closeLabel" (click)="dismissed.emit()">
      <baps-icon name="x" [size]="20" />
    </button>
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/toast/_notification.scss'],
  host: {
    '[class]': 'hostClasses',
    '[class.baps-sampark]': "brand === 'sampark'",
    '[attr.role]': "color === 'error' ? 'alert' : 'status'",
    // title is an input; a static title="…" would also become a native tooltip.
    '[attr.title]': 'null',
  },
})
export class BapsNotification {
  /** Featured-icon colour (icon and progress cards). */
  @Input() color: BapsNotificationColor = 'default';
  /** Title, or the person's name on an avatar card. */
  @Input() title = '';
  @Input() description?: string;
  /** Relative time after the title, e.g. "2 mins ago". */
  @Input() timestamp?: string;
  @Input() confirmLabel?: string;
  /** Set to '' to hide the action; the close X stays. */
  @Input() dismissLabel = 'Dismiss';
  /** Overrides the colour's default glyph. */
  @Input() icon?: BapsIconName;
  /** 0–100. Adds a progress bar under the text. */
  @Input() progress?: number;
  /** Caption under the bar. Defaults to "<n>% uploaded...". */
  @Input() progressLabel?: string;
  /** Avatar card: photo URL. */
  @Input() avatarImage?: string;
  /** Avatar card: initials, used when there is no photo. */
  @Input() avatarLabel?: string;
  /** Image card: thumbnail URL. The card widens to 496px. */
  @Input() imageSrc?: string;
  /** Leave empty when the thumbnail is decorative. */
  @Input() imageAlt = '';
  @Input() closeLabel = 'Close';
  @Input() brand: BapsBrand = injectBapsBrand();

  /** The close X or the dismiss action was used. */
  @Output() dismissed = new EventEmitter<void>();
  @Output() confirmed = new EventEmitter<void>();

  get isAvatar(): boolean {
    return !!(this.avatarImage || this.avatarLabel);
  }

  get defaultIcon(): BapsIconName {
    return ICON[this.color];
  }

  get severity(): BapsFeaturedIconSeverity {
    return SEVERITY[this.color];
  }

  get hostClasses(): string {
    const type = this.imageSrc ? 'image' : this.isAvatar ? 'avatar' : 'icon';
    return `baps-notification--${type} baps-notification--${this.color}`;
  }
}
