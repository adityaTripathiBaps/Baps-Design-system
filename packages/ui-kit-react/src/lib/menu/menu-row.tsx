import type { ReactElement } from 'react';
import { ANGLE_RIGHT } from '../internal/menu-tree.js';

/**
 * How a selectable row shows that it is on (Untitled `selectionIndicator`).
 * checkmark (the default) is a trailing tick drawn only when checked;
 * checkbox and radio lead the row; toggle trails it; none shows nothing.
 */
export type BapsMenuSelectionIndicator = 'checkmark' | 'checkbox' | 'radio' | 'toggle' | 'none';

/** The Untitled dropdown item fields BapsMenu and BapsContextMenu draw. */
export interface BapsMenuRowFields {
  label?: string;
  icon?: string;
  /** Shown at the end of the row, e.g. "⌘C" (Untitled `addon`). Display only. */
  shortcut?: string;
  /** Second line under the label (Untitled integrations dropdown). */
  description?: string;
  /** A round 24px picture before the label, e.g. a person. */
  avatarUrl?: string;
  /** A square 24px picture before the label, e.g. an app logo. */
  imageUrl?: string;
  /** Set (true or false) to make the row selectable. BapsContextMenu only. */
  checked?: boolean;
  selectionIndicator?: BapsMenuSelectionIndicator;
  /** BapsContextMenu only: a non-focusable heading row above a group. */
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

/** Class list of a rich row's link, the same as Angular's a[bapsMenuRow]. */
export const menuRowClass = (item: BapsMenuRowFields, prefix: 'p-menu' | 'p-contextmenu'): string =>
  `${prefix}-item-link baps-menu-row${item.sectionHeader ? ' baps-menu-row--header' : ''}`;

const TICK = <path d="M20 6 9 17l-5-5" />;

/**
 * The inside of one rich row, markup for markup with Angular's
 * a[bapsMenuRow]: indicator, picture or icon, label and description,
 * shortcut, trailing indicator, submenu arrow. The caller owns the link.
 */
export function MenuRowParts({
  item,
  prefix,
  hasSubmenu = false,
}: {
  item: BapsMenuRowFields;
  prefix: 'p-menu' | 'p-contextmenu';
  hasSubmenu?: boolean;
}): ReactElement {
  const indicator = item.checked === undefined ? null : (item.selectionIndicator ?? 'checkmark');
  const on = item.checked ? ' is-checked' : '';
  return (
    <>
      {(indicator === 'checkbox' || indicator === 'radio') && (
        <span className={`baps-menu-row__control baps-menu-row__control--${indicator}${on}`} aria-hidden="true">
          {indicator === 'checkbox' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              {TICK}
            </svg>
          )}
        </span>
      )}
      {item.avatarUrl ? (
        <img className="baps-menu-row__avatar" src={item.avatarUrl} alt="" />
      ) : item.imageUrl ? (
        <img className="baps-menu-row__image" src={item.imageUrl} alt="" />
      ) : item.icon ? (
        <span className={`${prefix}-item-icon ${item.icon}`} aria-hidden="true" />
      ) : null}
      <span className="baps-menu-row__text">
        <span className={`${prefix}-item-label`}>{item.label}</span>
        {item.description && <span className="baps-menu-row__description">{item.description}</span>}
      </span>
      {item.shortcut && <kbd className="baps-menu-row__shortcut">{item.shortcut}</kbd>}
      {indicator === 'toggle' ? (
        <span className={`baps-menu-row__toggle${on}`} aria-hidden="true" />
      ) : indicator === 'checkmark' && item.checked ? (
        <svg className="baps-menu-row__checkmark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {TICK}
        </svg>
      ) : null}
      {hasSubmenu && (
        <svg className={`${prefix}-submenu-icon p-icon`} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path fill="currentColor" d={ANGLE_RIGHT} />
        </svg>
      )}
    </>
  );
}
