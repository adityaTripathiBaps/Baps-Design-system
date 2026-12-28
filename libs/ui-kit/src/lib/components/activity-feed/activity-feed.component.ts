import { Component, EventEmitter, Input, Output, ViewEncapsulation } from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsAvatar } from '../avatar/avatar.component';
import { BapsButton } from '../button/button.component';
import { BapsFeaturedIcon, type BapsFeaturedIconSeverity } from '../featured-icon/featured-icon.component';
import { BapsIcon } from '../icon/icon.component';
import type { BapsIconName } from '../icon/icon-set';
import { BapsTag } from '../tag/tag.component';

/** divided: hairlines between items · connected: a timeline line joins the avatars · spaced: gaps, no lines. */
export type BapsActivityFeedLayout = 'divided' | 'connected' | 'spaced';

/** feed: who did what, with optional extras · messages: a conversation, each comment in a bubble. */
export type BapsActivityFeedVariant = 'feed' | 'messages';

/** A file attached to an activity. */
export interface BapsActivityAttachment {
  name: string;
  /** Already formatted, e.g. "720 KB". */
  size?: string;
  /** Defaults to the file glyph. */
  icon?: BapsIconName;
  /** Makes the attachment a link. */
  href?: string;
}

export interface BapsActivityTag {
  value: string;
  severity?: 'secondary' | 'success' | 'info' | 'warn' | 'danger';
}

export interface BapsActivityAction {
  label: string;
  /** Echoed back in `actionClick`; defaults to the label. */
  key?: string;
  /** primary: filled · secondary (default): outlined. */
  severity?: 'primary' | 'secondary';
}

export interface BapsActivityItem {
  /** Who acted, e.g. "Nilesh Patel". */
  name: string;
  /** When, already formatted, e.g. "2 mins ago" or "25 April 2026, 6:30 PM". */
  time: string;
  /** Machine-readable time for the <time> element. */
  datetime?: string;
  /** Avatar image URL. */
  avatar?: string;
  /** Avatar initials when there is no image, e.g. "NP". */
  initials?: string;
  /** A featured icon instead of an avatar, for system events. */
  icon?: BapsIconName;
  iconSeverity?: BapsFeaturedIconSeverity;
  /** Green online indicator on the avatar. */
  online?: boolean;
  /** What happened, e.g. "Added a file to". */
  text?: string;
  /** What it happened to, emphasised after the text, e.g. "Diwali seva". */
  target?: string;
  /** A comment, in a bubble. */
  comment?: string;
  attachment?: BapsActivityAttachment;
  tags?: BapsActivityTag[];
  actions?: BapsActivityAction[];
  /** Brand dot and "Unread" for screen readers. */
  unread?: boolean;
  /** messages variant: your own message, drawn on the right. */
  self?: boolean;
}

/** What `actionClick` emits. */
export interface BapsActivityActionEvent {
  item: BapsActivityItem;
  index: number;
  key: string;
}

/**
 * baps-activity-feed — a list of recent activity: who did what, when, with
 * optional attachment, comment, tags and actions.
 *
 * Anatomy after Untitled UI "Activity feeds": divided, connected (timeline)
 * and spaced layouts, avatar or featured icon, name and time, an unread dot,
 * and a messages variant where each comment sits in a bubble.
 *
 * ## Usage
 *   <baps-activity-feed layout="connected" [items]="[
 *     { name: 'Nilesh Patel', initials: 'NP', time: '2 mins ago', text: 'Signed up for', target: 'Diwali parking seva' }
 *   ]" />
 *
 * Semantics: an ordered list, newest first; each time is a <time>. The avatar
 * is hidden from assistive tech because the name is printed beside it.
 */
@Component({
  selector: 'baps-activity-feed',
  imports: [BapsAvatar, BapsButton, BapsFeaturedIcon, BapsIcon, BapsTag],
  template: `
    <ol class="baps-activity-feed__list" [attr.aria-label]="ariaLabel || null">
      @for (item of items; track $index; let i = $index) {
        <li class="baps-activity-feed__item" [class.baps-activity-feed__item--self]="variant === 'messages' && item.self">
          <span class="baps-activity-feed__lead" aria-hidden="true">
            @if (item.icon) {
              <baps-featured-icon [icon]="item.icon" [severity]="item.iconSeverity ?? 'primary'" size="md" [brand]="brand" />
            } @else {
              <baps-avatar
                [image]="item.avatar"
                [label]="item.avatar ? undefined : item.initials"
                size="m"
                shape="circle"
                [statusDot]="item.online ? 'online' : false"
                [brand]="brand"
              />
            }
          </span>
          <div class="baps-activity-feed__content">
            <div class="baps-activity-feed__header">
              <span class="baps-activity-feed__name">{{ item.name }}</span>
              <time class="baps-activity-feed__time" [attr.datetime]="item.datetime || null">{{ item.time }}</time>
              @if (item.unread) {
                <span class="baps-activity-feed__unread"><span class="baps-activity-feed__sr">Unread</span></span>
              }
            </div>
            @if (item.text || item.target) {
              <p class="baps-activity-feed__text">
                {{ item.text }}
                @if (item.target) {
                  <strong class="baps-activity-feed__target">{{ item.target }}</strong>
                }
              </p>
            }
            @if (item.comment) {
              <p class="baps-activity-feed__bubble">{{ item.comment }}</p>
            }
            @if (item.attachment; as file) {
              @if (file.href) {
                <a class="baps-activity-feed__file" [href]="file.href">
                  <span class="baps-activity-feed__file-icon"><baps-icon [name]="file.icon ?? 'file'" size="md" /></span>
                  <span class="baps-activity-feed__file-text">
                    <span class="baps-activity-feed__file-name">{{ file.name }}</span>
                    @if (file.size) {
                      <span class="baps-activity-feed__file-size">{{ file.size }}</span>
                    }
                  </span>
                </a>
              } @else {
                <span class="baps-activity-feed__file">
                  <span class="baps-activity-feed__file-icon"><baps-icon [name]="file.icon ?? 'file'" size="md" /></span>
                  <span class="baps-activity-feed__file-text">
                    <span class="baps-activity-feed__file-name">{{ file.name }}</span>
                    @if (file.size) {
                      <span class="baps-activity-feed__file-size">{{ file.size }}</span>
                    }
                  </span>
                </span>
              }
            }
            @if (item.tags?.length) {
              <span class="baps-activity-feed__tags">
                @for (tag of item.tags; track $index) {
                  <baps-tag [value]="tag.value" [severity]="tag.severity ?? 'secondary'" [brand]="brand" />
                }
              </span>
            }
            @if (item.actions?.length) {
              <span class="baps-activity-feed__actions">
                @for (action of item.actions; track $index) {
                  <baps-button
                    [label]="action.label"
                    [severity]="action.severity === 'primary' ? 'primary' : 'secondary'"
                    [outlined]="action.severity !== 'primary'"
                    size="small"
                    [brand]="brand"
                    (click)="actionClick.emit({ item, index: i, key: action.key ?? action.label })"
                  />
                }
              </span>
            }
          </div>
        </li>
      }
    </ol>
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/activity-feed/_activity-feed.scss'],
  host: {
    '[class]': "'baps-activity-feed baps-activity-feed--' + layout + ' baps-activity-feed--' + variant",
    '[class.baps-sampark]': "brand === 'sampark'",
  },
})
export class BapsActivityFeed {
  /** The activity, newest first. */
  @Input() items: BapsActivityItem[] = [];
  /** divided, connected (timeline) or spaced. */
  @Input() layout: BapsActivityFeedLayout = 'divided';
  /** feed or messages. */
  @Input() variant: BapsActivityFeedVariant = 'feed';
  /** Names the list when no heading above it does, e.g. "Recent seva activity". */
  @Input() ariaLabel?: string;
  /** Visual skin. Defaults to the app's provided brand, else mybky. */
  @Input() brand: BapsBrand = injectBapsBrand();

  /** An item's action button was pressed. */
  @Output() actionClick = new EventEmitter<BapsActivityActionEvent>();
}
