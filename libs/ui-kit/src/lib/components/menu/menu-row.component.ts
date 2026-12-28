import { Component, Input, ViewEncapsulation } from '@angular/core';

/**
 * How a selectable row shows that it is on (Untitled `selectionIndicator`).
 * checkmark (the default) is a trailing tick drawn only when checked;
 * checkbox and radio lead the row; toggle trails it; none shows nothing.
 */
export type BapsMenuSelectionIndicator =
  | 'checkmark'
  | 'checkbox'
  | 'radio'
  | 'toggle'
  | 'none';

/** The Untitled dropdown item fields baps-menu and baps-context-menu draw. */
export interface BapsMenuRowFields {
  label?: string;
  icon?: string;
  url?: string;
  target?: string;
  /** Shown at the end of the row, e.g. "⌘C" (Untitled `addon`). Display only. */
  shortcut?: string;
  /** Second line under the label (Untitled integrations dropdown). */
  description?: string;
  /** A round 24px picture before the label, e.g. a person. */
  avatarUrl?: string;
  /** A square 24px picture before the label, e.g. an app logo. */
  imageUrl?: string;
  /** Set (true or false) to make the row selectable. */
  checked?: boolean;
  selectionIndicator?: BapsMenuSelectionIndicator;
  /** baps-context-menu only: a non-focusable heading row above a group. */
  sectionHeader?: boolean;
}

/** True when a model uses any field only the rich row draws. */
export function hasRichMenuRows(
  items: readonly (BapsMenuRowFields & { items?: readonly unknown[] })[] | undefined,
): boolean {
  return (items ?? []).some(
    (i) =>
      i.shortcut !== undefined ||
      i.description !== undefined ||
      i.avatarUrl !== undefined ||
      i.imageUrl !== undefined ||
      i.checked !== undefined ||
      !!i.sectionHeader ||
      hasRichMenuRows(i.items as BapsMenuRowFields[] | undefined),
  );
}

/**
 * One menu row with the Untitled parts PrimeNG's own row has no place for:
 * selection indicator, avatar or logo, description, shortcut. Internal: the
 * menu wrappers render it as their item template, keeping PrimeNG's link
 * class so row geometry, hover and focus are the kit's existing ones.
 */
@Component({
  selector: 'a[bapsMenuRow]',
  template: `
    @if (indicator === 'checkbox' || indicator === 'radio') {
      <span
        class="baps-menu-row__control baps-menu-row__control--{{ indicator }}"
        [class.is-checked]="item.checked"
        aria-hidden="true"
      >
        @if (indicator === 'checkbox') {
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        }
      </span>
    }
    @if (item.avatarUrl) {
      <img class="baps-menu-row__avatar" [src]="item.avatarUrl" alt="" />
    } @else if (item.imageUrl) {
      <img class="baps-menu-row__image" [src]="item.imageUrl" alt="" />
    } @else if (item.icon) {
      <span class="{{ prefix }}-item-icon {{ item.icon }}" aria-hidden="true"></span>
    }
    <span class="baps-menu-row__text">
      <span class="{{ prefix }}-item-label">{{ item.label }}</span>
      @if (item.description) {
        <span class="baps-menu-row__description">{{ item.description }}</span>
      }
    </span>
    @if (item.shortcut) {
      <kbd class="baps-menu-row__shortcut">{{ item.shortcut }}</kbd>
    }
    @if (indicator === 'toggle') {
      <span class="baps-menu-row__toggle" [class.is-checked]="item.checked" aria-hidden="true"></span>
    } @else if (indicator === 'checkmark' && item.checked) {
      <svg class="baps-menu-row__checkmark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M20 6 9 17l-5-5" />
      </svg>
    }
    @if (hasSubmenu) {
      <svg class="{{ prefix }}-submenu-icon p-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <path fill="currentColor" d="M5.25 11.1728C5.14929 11.1694 5.05033 11.1455 4.9592 11.1025C4.86806 11.0595 4.78666 10.9984 4.72 10.9228C4.57955 10.7822 4.50066 10.5916 4.50066 10.3928C4.50066 10.1941 4.57955 10.0035 4.72 9.86283L7.72 6.86283L4.72 3.86283C4.66067 3.71882 4.64765 3.55991 4.68275 3.40816C4.71785 3.25642 4.79932 3.11936 4.91585 3.01602C5.03238 2.91268 5.17819 2.84819 5.33305 2.83149C5.4879 2.81479 5.64411 2.84671 5.78 2.92283L9.28 6.42283C9.42045 6.56346 9.49934 6.75408 9.49934 6.95283C9.49934 7.15158 9.42045 7.34221 9.28 7.48283L5.78 10.9228C5.71333 10.9984 5.63193 11.0595 5.5408 11.1025C5.44966 11.1455 5.35071 11.1694 5.25 11.1728Z" />
      </svg>
    }
  `,
  encapsulation: ViewEncapsulation.None,
  host: {
    '[class]': "prefix + '-item-link baps-menu-row' + (item.sectionHeader ? ' baps-menu-row--header' : '')",
    tabindex: '-1',
    '[attr.href]': 'item.url ?? null',
    '[attr.target]': 'item.target ?? null',
  },
})
export class BapsMenuRow {
  @Input({ alias: 'bapsMenuRow', required: true }) item!: BapsMenuRowFields;
  /** PrimeNG class prefix of the hosting menu. */
  @Input() prefix: 'p-menu' | 'p-contextmenu' = 'p-menu';
  @Input() hasSubmenu = false;

  protected get indicator(): BapsMenuSelectionIndicator | null {
    if (this.item.checked === undefined) return null;
    return this.item.selectionIndicator ?? 'checkmark';
  }
}
