import { Component, Input, ViewEncapsulation } from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsAvatar, type BapsAvatarSize, type BapsAvatarStatus } from '../avatar/avatar.component';

/** sm 32 · md 36 · lg 48 · xl 60px avatar, with Untitled's type scale beside it. */
export type BapsAvatarLabelGroupSize = 'sm' | 'md' | 'lg' | 'xl';

const AVATAR_SIZE: Record<BapsAvatarLabelGroupSize, BapsAvatarSize> = {
  sm: 's',
  md: 'm',
  lg: 'l',
  xl: 'xl',
};

/** "Nilesh Patel" -> "NP": the fallback when neither label nor image is set. */
export function initialsOf(name: string | undefined): string {
  return (name ?? '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');
}

/**
 * baps-avatar-label-group — an avatar beside a name and a supporting line
 * (email, role, mandal). Untitled UI "Avatar label group", node 82:2793.
 *
 * ## Usage
 *   <baps-avatar-label-group name="Nilesh Patel" supportingText="nilesh@example.org" />
 *   <baps-avatar-label-group name="Nilesh Patel" supportingText="Parking lead"
 *     size="lg" statusDot="online" />
 *
 * The avatar is decorative (the name is right beside it), so it is hidden from
 * screen readers; an online/offline status is read after the name instead.
 * Put it inside a link or a button to make it interactive: the avatar then
 * shows its focus ring when that element has keyboard focus.
 */
@Component({
  selector: 'baps-avatar-label-group',
  imports: [BapsAvatar],
  template: `
    <baps-avatar
      aria-hidden="true"
      [size]="avatarSize"
      [label]="image ? undefined : avatarLabel"
      [image]="image"
      [statusDot]="statusDot"
      [companyImage]="companyImage"
      [brand]="brand"
    />
    <span class="baps-avatar-label-group__text">
      <span class="baps-avatar-label-group__title">{{ name }}</span>
      @if (supportingText) {
        <span class="baps-avatar-label-group__supporting">{{ supportingText }}</span>
      }
      @if (statusText) {
        <span class="baps-avatar-label-group__sr">{{ statusText }}</span>
      }
    </span>
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/avatar-label-group/_avatar-label-group.scss'],
  host: {
    '[class]': "'baps-avatar-label-group--' + size",
    '[class.baps-sampark]': "brand === 'sampark'",
  },
})
export class BapsAvatarLabelGroup {
  /** The person's name. (Not `title`: that would also raise a browser tooltip.) */
  @Input() name = '';
  /** Second line: an email, a role or a mandal. */
  @Input() supportingText?: string;
  @Input() size: BapsAvatarLabelGroupSize = 'md';
  /** Initials. Defaults to the first letters of the first two words of `name`. */
  @Input() label?: string;
  /** Photo URL. Wins over `label`. */
  @Input() image?: string;
  /** Online indicator on the avatar; see `baps-avatar`. */
  @Input() statusDot: BapsAvatarStatus = false;
  /** Screen-reader text for `statusDot="online" | "offline"`. */
  @Input() statusLabel?: string;
  /** Company logo on the avatar's corner. */
  @Input() companyImage?: string;
  @Input() brand: BapsBrand = injectBapsBrand();

  get avatarSize(): BapsAvatarSize {
    return AVATAR_SIZE[this.size] ?? 'm';
  }

  get avatarLabel(): string {
    return this.label ?? initialsOf(this.name);
  }

  get statusText(): string | null {
    if (this.statusDot === 'online') return this.statusLabel ?? 'Online';
    if (this.statusDot === 'offline') return this.statusLabel ?? 'Offline';
    return null;
  }
}
