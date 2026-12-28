import {
  createElement,
  type MouseEvent as ReactMouseEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  forwardRef,
  type ReactNode,
  useImperativeHandle,
  useState,
  useRef,
  useEffect,
} from 'react';
import { createPortal } from 'react-dom';
import { BapsInputText } from '../form-field/input-text.js';
import { hasRichMenuRows, menuRowClass, MenuRowParts, type BapsMenuRowFields } from './menu-row.js';

export type { BapsMenuRowFields, BapsMenuSelectionIndicator } from './menu-row.js';

/**
 * A menu row. `shortcut`, `description`, `avatarUrl` and `imageUrl` are the
 * Untitled dropdown fields: a model that uses any of them is drawn with the
 * kit's rich row (menu-row styles), as baps-menu does. A rich row links with
 * `url` (or `routerLink`). Selection is not offered here, as in Angular:
 * use BapsMenuItem rows or BapsContextMenu.
 */
export interface MenuItem
  extends Pick<BapsMenuRowFields, 'shortcut' | 'description' | 'avatarUrl' | 'imageUrl'> {
  label?: string;
  url?: string;
  target?: string;
  visible?: boolean;
  icon?: string;
  styleClass?: string;
  routerLink?: string;
  items?: MenuItem[];
  command?: (event: {
    originalEvent: ReactMouseEvent<HTMLElement> | ReactKeyboardEvent<HTMLElement>;
    item: MenuItem;
  }) => void;
  disabled?: boolean;
  /** A hairline between groups, as baps-menu's `separator`. */
  separator?: boolean;
}

type BapsMenuToggleEvent = ReactMouseEvent<HTMLElement> | Event;

export interface BapsMenuRef {
  toggle: (event: BapsMenuToggleEvent) => void;
}

export interface BapsMenuProps {
  model?: MenuItem[];
  popup?: boolean;
  appendTo?: HTMLElement | 'body' | null;
  brand?: 'mybky' | 'sampark';
  styleClass?: string;
  /**
   * Row above the items (Untitled "_Dropdown list header"). A string renders
   * the plain heading; pass a node, e.g. <BapsAvatarLabelGroup />, for the
   * avatar header.
   */
  header?: ReactNode;
  /**
   * Untitled "Search" dropdown: a search field above the items that keeps
   * the rows whose label contains the text (case-insensitive). A submenu
   * group stays while any of its rows match. Arrow down moves into the list.
   */
  filter?: boolean;
  /** Placeholder and accessible name of the search field. */
  filterPlaceholder?: string;
  /** Accessible name of the list. */
  ariaLabel?: string;
}

/** Rows whose label contains `q` (already lower-cased); groups keep matching rows. */
export function filterMenuItems(items: MenuItem[], q: string): MenuItem[] {
  const out: MenuItem[] = [];
  for (const item of items) {
    if (item.separator) continue;
    if (item.items) {
      const kept = filterMenuItems(item.items, q);
      if (kept.length) out.push({ ...item, items: kept });
    } else if (item.label?.toLowerCase().includes(q)) {
      out.push(item);
    }
  }
  return out;
}

const joinClassNames = (
  ...names: Array<string | false | null | undefined>
): string => names.filter(Boolean).join(' ');

export const BapsMenu = forwardRef<BapsMenuRef, BapsMenuProps>(
  (
    {
      model = [],
      popup = false,
      appendTo = 'body',
      brand = 'mybky',
      styleClass,
      header,
      filter = false,
      filterPlaceholder = 'Search',
      ariaLabel = 'Menu',
    },
    ref,
  ) => {
    const [visible, setVisible] = useState(!popup);
    const [style, setStyle] = useState<{
      left: number;
      top: number;
    }>({ left: 0, top: 0 });
    const menuRef = useRef<HTMLDivElement>(null);
    const targetRef = useRef<HTMLElement | null>(null);
    const filterRef = useRef<HTMLInputElement>(null);
    const [query, setQuery] = useState('');

    const calculatePosition = (target: HTMLElement) => {
      const targetRect = target.getBoundingClientRect();
      const scrollLeft =
        window.pageXOffset || document.documentElement.scrollLeft;
      const scrollTop =
        window.pageYOffset || document.documentElement.scrollTop;

      return {
        left: targetRect.left + scrollLeft,
        top: targetRect.bottom + scrollTop,
      };
    };

    const show = (event: BapsMenuToggleEvent) => {
      const eventTarget = event.currentTarget ?? event.target;
      if (!(eventTarget instanceof HTMLElement)) return;

      const target = eventTarget;
      targetRef.current = target;

      setStyle(calculatePosition(target));

      setVisible(true);
    };

    const hide = () => {
      if (popup) {
        setVisible(false);
      }
      targetRef.current = null;
    };

    const toggle = (event: BapsMenuToggleEvent) => {
      if (visible && popup) {
        hide();
      } else {
        show(event);
      }
    };

    useImperativeHandle(ref, () => ({ toggle }));

    useEffect(() => {
      if (!popup || !visible) return;

      const handleClickOutside = (event: MouseEvent) => {
        if (
          menuRef.current &&
          !menuRef.current.contains(event.target as Node) &&
          targetRef.current &&
          !targetRef.current.contains(event.target as Node)
        ) {
          hide();
        }
      };

      const handleEscape = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          hide();
        }
      };

      const handleResize = () => {
        const target = targetRef.current;
        if (visible && target) {
          setStyle((prev) => ({
            ...prev,
            ...calculatePosition(target),
          }));
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
      window.addEventListener('resize', handleResize);
      window.addEventListener('scroll', handleResize, true);

      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
        document.removeEventListener('keydown', handleEscape);
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('scroll', handleResize, true);
      };
    }, [popup, visible]);

    useEffect(() => {
      if (filter && visible && popup) filterRef.current?.focus();
    }, [filter, visible, popup]);

    if (popup && !visible) return null;

    const rich = hasRichMenuRows(model);
    const q = query.trim().toLowerCase();
    const shown = q ? filterMenuItems(model, q) : model;

    const renderItems = (items: MenuItem[]) =>
      items
        .filter((item) => item.visible !== false)
        .map((item, idx) => {
          if (item.separator) {
            return <li key={`sep-${idx}`} className="p-menu-separator" role="separator" />;
          }
          if (item.items && item.items.length > 0) {
            return (
              <li key={`sub-${item.label || idx}`} role="none">
                <div className="p-menu-submenu-item" role="none">
                  <span className="p-menu-submenu-label">{item.label}</span>
                </div>
                <ul className="p-menu-list" role="none">
                  {renderItems(item.items)}
                </ul>
              </li>
            );
          }

          return (
            <li
              key={item.label || `item-${idx}`}
              className={joinClassNames(
                'p-menu-item',
                item.disabled && 'p-disabled',
                item.styleClass,
              )}
              role="none"
            >
              <div className="p-menu-item-content">
                <a
                  href={item.routerLink || item.url || '#'}
                  target={item.url && !item.routerLink ? item.target : undefined}
                  className={rich ? menuRowClass(item, 'p-menu') : 'p-menu-item-link'}
                  role="menuitem"
                  tabIndex={item.disabled ? -1 : 0}
                  aria-disabled={item.disabled ? true : undefined}
                  onClick={(e) => {
                    if (item.disabled) {
                      e.preventDefault();
                      return;
                    }
                    if (!item.routerLink && !item.url) {
                      e.preventDefault();
                    }
                    item.command?.({ originalEvent: e, item });
                    if (popup) {
                      hide();
                    }
                  }}
                >
                  {rich ? (
                    <MenuRowParts item={item} prefix="p-menu" />
                  ) : (
                    <>
                      {item.icon && (
                        <span
                          className={joinClassNames('p-menu-item-icon', item.icon)}
                          aria-hidden="true"
                        />
                      )}
                      <span className="p-menu-item-label">{item.label}</span>
                    </>
                  )}
                </a>
              </div>
            </li>
          );
        });

    const menuContent = (
      <div
        ref={menuRef}
        className={joinClassNames(
          'p-menu p-component baps-menu-panel',
          popup && 'p-menu-overlay',
          brand === 'sampark' && 'baps-menu-sampark',
          styleClass,
        )}
        style={{
          ...(popup ? { ...style, position: 'absolute' } : {}),
        }}
      >
        {((header != null && header !== false) || filter) && (
          <div className="p-menu-start">
            {typeof header === 'string' ? (
              <span className="baps-menu-header">{header}</span>
            ) : (
              header
            )}
            {filter && (
              <span className="baps-menu-search">
                <svg className="baps-menu-search__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                <BapsInputText
                  ref={filterRef}
                  type="search"
                  className={joinClassNames('baps-menu-search__input', brand === 'sampark' && 'baps-sampark')}
                  placeholder={filterPlaceholder}
                  aria-label={filterPlaceholder}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key !== 'ArrowDown') return;
                    e.preventDefault();
                    menuRef.current
                      ?.querySelector<HTMLElement>('[role="menuitem"]:not([aria-disabled])')
                      ?.focus();
                  }}
                />
              </span>
            )}
          </div>
        )}
        {/* role="menu" sits on the list, as in PrimeNG's Angular markup, so the
            header is not a stray child of the menu. */}
        <ul className="p-menu-list" role="menu" aria-label={ariaLabel}>
          {renderItems(shown)}
        </ul>
      </div>
    );

    if (!popup) {
      return createElement(
        'baps-menu',
        { className: joinClassNames(brand === 'sampark' && 'baps-ds-sampark') },
        menuContent,
      );
    }

    const targetElement =
      appendTo === 'body' ? document.body : appendTo || document.body;

    return createPortal(
      createElement(
        'baps-menu',
        { className: joinClassNames(brand === 'sampark' && 'baps-ds-sampark') },
        menuContent,
      ),
      targetElement,
    );
  },
);

BapsMenu.displayName = 'BapsMenu';
