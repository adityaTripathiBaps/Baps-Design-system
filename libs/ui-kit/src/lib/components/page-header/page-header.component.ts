import { Component, Input, ViewEncapsulation } from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsAvatar, type BapsAvatarSize } from '../avatar/avatar.component';

/**
 * baps-page-header — the title block at the top of a page, after Untitled UI
 * "Page headers": simple, with avatar, banner, banner with avatar, centred.
 *
 * Slots, selected by bare attribute (as baps-card does):
 *   [pageHeaderBreadcrumbs]  above the title, e.g. <baps-breadcrumb>
 *   [pageHeaderSearch]       trailing, before the actions, e.g. an input
 *   [pageHeaderActions]      trailing buttons
 *   [pageHeaderTabs]         under the title row, e.g. a p-tabs strip
 *   (default)                under the description
 *
 *   <baps-page-header title="Volunteers" description="Everyone on seva for Diwali.">
 *     <baps-button pageHeaderActions label="Add volunteer" icon="plus" />
 *   </baps-page-header>
 *
 * Element classes avoid __row, __actions, __lead, __badge and __links: the
 * Storybook docs shell styles .baps-page-header__* with those names.
 * Styles: ../../styles/components/page-header/_page-header.scss.
 */
@Component({
  selector: 'baps-page-header',
  imports: [BapsAvatar],
  template: `
    @if (banner) {
      <div
        class="baps-page-header__banner"
        [style.background-image]="bannerImage ? 'url(' + bannerImage + ')' : null"
      ></div>
    }
    <ng-content select="[pageHeaderBreadcrumbs]" />
    <div class="baps-page-header__main">
      @if (avatarImage || avatarLabel) {
        <baps-avatar
          class="baps-page-header__avatar"
          [image]="avatarImage"
          [label]="avatarLabel"
          [size]="resolvedAvatarSize"
          shape="circle"
          [border]="banner"
          [brand]="brand"
        />
      }
      <div class="baps-page-header__heading">
        <h1 class="baps-page-header__title" [attr.aria-level]="headingLevel === 1 ? null : headingLevel">{{ title }}</h1>
        @if (description) {
          <p class="baps-page-header__description">{{ description }}</p>
        }
        <ng-content />
      </div>
      <div class="baps-page-header__end">
        <ng-content select="[pageHeaderSearch]" />
        <ng-content select="[pageHeaderActions]" />
      </div>
    </div>
    <ng-content select="[pageHeaderTabs]" />
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/page-header/_page-header.scss'],
  host: {
    '[class.baps-page-header--centered]': 'centered',
    '[class.baps-page-header--banner]': 'banner',
    '[class.baps-page-header--divider]': 'divider',
    '[class.baps-sampark]': "brand === 'sampark'",
    // title is an input; never leave it as a native tooltip on the host.
    '[attr.title]': 'null',
  },
})
export class BapsPageHeader {
  /** Page title. */
  @Input() title = '';
  /** Supporting line under the title. */
  @Input() description?: string;
  /** Untitled "Centered": title, text and actions stacked on the centre line. */
  @Input() centered = false;
  /** Untitled "Banner": a 240px band above the title, the brand tint unless bannerImage is set. */
  @Input() banner = false;
  /** Cover image for the banner. Decorative: describe the page in the title. */
  @Input() bannerImage?: string;
  /** Avatar image URL; the avatar shows when this or avatarLabel is set. */
  @Input() avatarImage?: string;
  /** Avatar initials when there is no image, e.g. "NP". */
  @Input() avatarLabel?: string;
  /** Leave unset: xl (60px), or profile-lg (160px) on a banner. */
  @Input() avatarSize?: BapsAvatarSize;
  /** Hairline under the header, 20px below the content. */
  @Input() divider = false;
  /** Level the title announces; the element stays an h1. */
  @Input() headingLevel = 1;
  @Input() brand: BapsBrand = injectBapsBrand();

  get resolvedAvatarSize(): BapsAvatarSize {
    return this.avatarSize ?? (this.banner ? 'profile-lg' : 'xl');
  }
}
