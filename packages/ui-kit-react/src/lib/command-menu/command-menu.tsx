'use client';

import {
  createElement,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactElement,
  type ReactNode,
} from 'react';
import { BapsAvatar } from '../avatar/avatar.js';
import { BapsDialog } from '../dialog/dialog.js';
import { BapsFeaturedIcon } from '../featured-icon/featured-icon.js';
import { BapsIcon } from '../icon/icon.js';
import type { BapsIconName } from '../icon/icon.js';

/** Colour of a `dot` row's leading status dot. */
export type BapsCommandMenuDot = 'success' | 'grey' | 'warning' | 'error';

/**
 * One command. The leading part follows the fields that are set: `icon`
 * (a kit icon), `imageUrl` (a square 24px logo), `avatarUrl` / `avatarLabel`
 * (a 24px avatar) or `dot`.
 */
export interface BapsCommandMenuItem {
  id: string;
  label: string;
  /** Muted text after the label, or under it when stacked. */
  description?: string;
  /** Keys shown at the end, each in its own box, e.g. ['⌘', 'K']. Display only. */
  shortcutKeys?: string[];
  /** Two-line row: description under the label. Overrides the menu's `stacked`. */
  stacked?: boolean;
  icon?: BapsIconName;
  /** A square 24px picture, e.g. an app logo (Untitled integrations menu). */
  imageUrl?: string;
  avatarUrl?: string;
  /** Initials when there is no picture. */
  avatarLabel?: string;
  dot?: BapsCommandMenuDot;
  disabled?: boolean;
}

/** A titled group of commands. Groups with no match are hidden while filtering. */
export interface BapsCommandMenuSection {
  id: string;
  title?: string;
  items: BapsCommandMenuItem[];
}

export interface BapsCommandMenuProps {
  sections?: BapsCommandMenuSection[];
  /** Whether the dialog is open (controlled). Opening clears the search. */
  visible?: boolean;
  onVisibleChange?: (visible: boolean) => void;
  /** The command picked with Enter or a click. The dialog closes after it. */
  onSelectionChange?: (item: BapsCommandMenuItem) => void;
  /** Placeholder and accessible name of the search field. */
  placeholder?: string;
  /** Accessible name of the dialog and the list. */
  ariaLabel?: string;
  /** Two-line rows for every item that does not set `stacked`. */
  stacked?: boolean;
  /** Keyboard hints under the list. */
  footer?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  /** Render the panel in place instead of in a dialog. */
  inline?: boolean;
  /** ⌘K (Mac) / Ctrl+K calls onVisibleChange with the opposite of `visible`. */
  shortcut?: boolean;
  /** Dialog width. 640px (Untitled) is 40rem; no width token exists. */
  width?: string;
  /** A pane beside the list for the active row. */
  preview?: (item: BapsCommandMenuItem) => ReactNode;
  brand?: 'mybky' | 'sampark';
}

/** Rows whose label contains `query`, case-insensitive; empty sections dropped. */
export function filterCommandSections(
  sections: readonly BapsCommandMenuSection[],
  query: string,
): BapsCommandMenuSection[] {
  const q = query.trim().toLowerCase();
  if (!q) return sections.filter((s) => s.items.length);
  return sections
    .map((s) => ({ ...s, items: s.items.filter((i) => i.label.toLowerCase().includes(q)) }))
    .filter((s) => s.items.length);
}

/**
 * A ⌘K / Ctrl+K command palette: a search field over grouped commands,
 * filtered as you type. Same DOM and classes as Angular baps-command-menu
 * (command-menu styles).
 *
 * Opens in a BapsDialog (native modal dialog: focus trap, Escape, focus
 * return). With `inline` it renders the panel in place.
 *
 * The list is the WAI-ARIA combobox pattern: focus stays in the search field
 * and arrow keys move `aria-activedescendant` through `role="option"` rows,
 * grouped by `role="group"` sections.
 */
export function BapsCommandMenu({
  sections = [],
  visible = false,
  onVisibleChange,
  onSelectionChange,
  placeholder = 'Search',
  ariaLabel = 'Command menu',
  stacked = false,
  footer = true,
  emptyTitle = 'No results found',
  emptyDescription = 'Nothing matches your search. Try another word.',
  inline = false,
  shortcut = true,
  width = 'calc(var(--space-16) * 10)',
  preview,
  brand = 'mybky',
}: BapsCommandMenuProps): ReactElement {
  // useId gives ':r1:'-style ids, which are not valid in a CSS selector.
  const listId = 'baps-command-menu-' + useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState<string | undefined>();

  const visibleSections = filterCommandSections(sections, query);
  const enabled = visibleSections.flatMap((s) => s.items).filter((i) => !i.disabled);
  const active = enabled.find((i) => i.id === activeId) ?? enabled[0];
  const optionId = (item: BapsCommandMenuItem) => `${listId}-option-${item.id}`;

  // Opening clears the search and puts the caret in it. The dialog's own
  // effect (a child) has already called showModal by now.
  useEffect(() => {
    if (!visible || inline) return;
    setQuery('');
    setActiveId(undefined);
    inputRef.current?.focus();
  }, [visible, inline]);

  const latest = useRef({ visible, onVisibleChange });
  latest.current = { visible, onVisibleChange };
  useEffect(() => {
    if (!shortcut || inline) return;
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        latest.current.onVisibleChange?.(!latest.current.visible);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [shortcut, inline]);

  const select = (item: BapsCommandMenuItem) => {
    if (item.disabled) return;
    onSelectionChange?.(item);
    if (!inline) onVisibleChange?.(false);
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!enabled.length) return;
      const step = event.key === 'ArrowDown' ? 1 : -1;
      const at = active ? enabled.indexOf(active) : -1;
      const next = enabled[(at + step + enabled.length) % enabled.length];
      if (!next) return;
      setActiveId(next.id);
      event.currentTarget.ownerDocument
        .getElementById(optionId(next))
        ?.scrollIntoView?.({ block: 'nearest' });
    } else if (event.key === 'Enter' && active) {
      event.preventDefault();
      select(active);
    }
  };

  const key = (k: string) => (
    <kbd className="baps-command-menu__key">{k}</kbd>
  );

  const panel = (
    <div
      className={[
        'baps-command-menu__panel',
        inline && 'baps-command-menu__panel--inline',
        preview && 'baps-command-menu__panel--preview',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="baps-command-menu__search">
        <BapsIcon className="baps-command-menu__search-icon" name="search-2" size="md" />
        <input
          ref={inputRef}
          className="baps-command-menu__input"
          type="text"
          role="combobox"
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={active ? optionId(active) : undefined}
          aria-label={placeholder}
          placeholder={placeholder}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveId(undefined);
          }}
          onKeyDown={onKeyDown}
        />
      </div>
      <div className="baps-command-menu__body">
        <div className="baps-command-menu__list" role="listbox" id={listId} aria-label={ariaLabel}>
          {visibleSections.map((section) => (
            <div
              key={section.id}
              className="baps-command-menu__section"
              role="group"
              aria-labelledby={section.title ? `${listId}-${section.id}` : undefined}
            >
              {section.title && (
                <div className="baps-command-menu__section-title" role="presentation" id={`${listId}-${section.id}`}>
                  {section.title}
                </div>
              )}
              {section.items.map((item) => (
                <div
                  key={item.id}
                  className={[
                    'baps-command-menu__item',
                    item === active && 'is-active',
                    (item.stacked ?? stacked) && 'baps-command-menu__item--stacked',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  role="option"
                  id={optionId(item)}
                  aria-selected={item === active}
                  aria-disabled={item.disabled ? true : undefined}
                  onMouseMove={() => {
                    if (!item.disabled && item !== active) setActiveId(item.id);
                  }}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => select(item)}
                >
                  {item.icon ? (
                    <BapsIcon className="baps-command-menu__icon" name={item.icon} size="md" />
                  ) : item.imageUrl ? (
                    <img className="baps-command-menu__image" src={item.imageUrl} alt="" />
                  ) : item.avatarUrl ? (
                    <BapsAvatar className="baps-command-menu__avatar" size="xs" shape="circle" brand={brand} image={item.avatarUrl} imageAlt="" aria-hidden />
                  ) : item.avatarLabel ? (
                    <BapsAvatar className="baps-command-menu__avatar" size="xs" shape="circle" brand={brand} label={item.avatarLabel} aria-hidden />
                  ) : item.dot ? (
                    <span className={`baps-command-menu__dot baps-command-menu__dot--${item.dot}`} aria-hidden="true" />
                  ) : null}
                  <span className="baps-command-menu__text">
                    <span className="baps-command-menu__label">{item.label}</span>
                    {item.description && <span className="baps-command-menu__description">{item.description}</span>}
                  </span>
                  {!!item.shortcutKeys?.length && (
                    <span className="baps-command-menu__keys">
                      {item.shortcutKeys.map((k, i) => (
                        <kbd key={i} className="baps-command-menu__key">{k}</kbd>
                      ))}
                    </span>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
        {!visibleSections.length && (
          <div className="baps-command-menu__empty" role="status">
            <BapsFeaturedIcon icon="search-2" severity="grey" size="md" brand={brand} />
            <span className="baps-command-menu__empty-title">{emptyTitle}</span>
            <span className="baps-command-menu__empty-text">{emptyDescription}</span>
          </div>
        )}
        {preview && active && <div className="baps-command-menu__preview">{preview(active)}</div>}
      </div>
      {footer && (
        <div className="baps-command-menu__footer" aria-hidden="true">
          <span className="baps-command-menu__hint">{key('↑')}{key('↓')} Navigate</span>
          <span className="baps-command-menu__hint">{key('↵')} Select</span>
          <span className="baps-command-menu__hint">{key('Esc')} Close</span>
        </div>
      )}
    </div>
  );

  return createElement(
    'baps-command-menu',
    { className: brand === 'sampark' ? 'baps-sampark' : undefined },
    inline ? (
      panel
    ) : (
      <BapsDialog
        visible={visible}
        {...(onVisibleChange ? { onVisibleChange } : {})}
        aria-label={ariaLabel}
        showHeader={false}
        width={width}
        position="top"
        dismissableMask
        brand={brand}
        className="baps-command-menu-dialog"
      >
        {panel}
      </BapsDialog>
    ),
  );
}
