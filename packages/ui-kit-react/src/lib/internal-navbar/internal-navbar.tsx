import {
  createElement,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
  type Ref,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { BapsIcon, type BapsIconName } from '../icon/icon.js';
import { BapsTooltip } from '../tooltip/tooltip.js';

export interface InternalNavItem {
  label: string;
  icon?: string;
  iconName?: BapsIconName;
  routerLink?: string | any[];
  command?: () => void;
  disabled?: boolean;
  separator?: boolean;
  /** A subheading row: the label as small muted text, not a button. Hidden in collapsed rails. */
  heading?: boolean;
  badge?: ReactNode;
  notification?: boolean;
  children?: InternalNavItem[];
}

export interface InternalNavRow {
  item: InternalNavItem;
  level: number;
}

export type BapsInternalNavbarBrand = 'mybky' | 'sampark';

export type BapsInternalNavbarProps = Omit<HTMLAttributes<HTMLElement>, 'title'> & {
  items?: InternalNavItem[];
  activeItem?: string;
  title?: ReactNode;
  collapsed?: boolean;
  /** Sampark rail only: the live SPM Portal geometry, an 80px rail (72px
   *  tile, 4px padding) that fills its column, instead of Figma's 104px frame. */
  compact?: boolean;
  /** Slim rail: label tooltips on the generic (MyBKY) icon-only rail. Opt-in. */
  tooltips?: boolean;
  /** Inside a mobile drawer: fill it and keep labels below 768px. Opt-in. */
  drawer?: boolean;
  ariaLabel?: string;
  brand?: BapsInternalNavbarBrand;
  onItemClick?: (item: InternalNavItem) => void;
  children?: ReactNode;
  ref?: Ref<HTMLElement>;
};

const joinClassNames = (
  ...names: Array<string | false | null | undefined>
): string => names.filter(Boolean).join(' ');

export function BapsInternalNavbar({
  items = [],
  activeItem,
  title,
  collapsed = false,
  compact = false,
  tooltips = false,
  drawer = false,
  ariaLabel,
  brand = 'mybky',
  onItemClick,
  children,
  className,
  ref,
  ...nativeProps
}: BapsInternalNavbarProps): ReactElement {
  const [expandedItems, setExpandedItems] = useState<Set<InternalNavItem>>(
    new Set(),
  );

  // Sampark collapsed rail: a parent's children open as a flyout panel beside
  // the tile, as on the live SPM Portal. Collapsed rails never nest inline.
  const usesFlyout = collapsed && brand === 'sampark';
  const [flyoutItem, setFlyoutItem] = useState<InternalNavItem | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!flyoutItem) return;
    const onDocClick = (e: MouseEvent) => {
      // composedPath, not contains(e.target): the click that opened the
      // flyout reaches this listener too, and by then its target (the icon
      // svg) has been re-rendered out of the DOM, so contains() said
      // "outside" and closed the flyout as it opened. The path is fixed at
      // dispatch time.
      const nav = navRef.current;
      if (nav && !e.composedPath().includes(nav)) setFlyoutItem(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFlyoutItem(null);
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [flyoutItem]);

  const handleFlyoutClick = (child: InternalNavItem) => {
    if (child.disabled) return;
    setFlyoutItem(null);
    if (child.command) child.command();
    if (onItemClick) onItemClick(child);
  };

  const hasChildren = useCallback((item: InternalNavItem): boolean => {
    return !!item.children?.length;
  }, []);

  const isExpanded = useCallback(
    (item: InternalNavItem): boolean => expandedItems.has(item),
    [expandedItems],
  );

  const hasNesting = useMemo(() => {
    return !collapsed && items.some((i) => !!i.children?.length);
  }, [collapsed, items]);

  const rows = useMemo(() => {
    const out: InternalNavRow[] = [];
    const walk = (list: InternalNavItem[], level: number): void => {
      for (const item of list) {
        out.push({ item, level });
        if (!collapsed && item.children?.length && expandedItems.has(item)) {
          walk(item.children, level + 1);
        }
      }
    };
    walk(items, 0);
    return out;
  }, [items, collapsed, expandedItems]);

  const handleItemClick = (item: InternalNavItem) => {
    if (item.disabled) return;

    if (usesFlyout && hasChildren(item)) {
      setFlyoutItem((open) => (open === item ? null : item));
      return;
    }

    if (hasChildren(item)) {
      setExpandedItems((prev) => {
        const next = new Set(prev);
        if (next.has(item)) next.delete(item);
        else next.add(item);
        return next;
      });
    }

    if (item.command) item.command();
    if (onItemClick) onItemClick(item);
  };

  const slimTooltips = tooltips && collapsed && brand !== 'sampark';
  const withTooltip = (label: string, button: ReactElement): ReactElement =>
    slimTooltips ? (
      <BapsTooltip content={label} tooltipPosition="right" brand={brand}>
        {button}
      </BapsTooltip>
    ) : (
      button
    );

  const content = (
    <nav
      className={joinClassNames(
        'baps-internal-nav',
        collapsed && 'baps-internal-nav--collapsed',
        className,
      )}
      aria-label={ariaLabel || 'Section navigation'}
      title={undefined}
      ref={navRef}
    >
      {title && (
        <div className="baps-internal-nav__header">
          <span className="baps-internal-nav__title">{title}</span>
        </div>
      )}
      <ul className="baps-internal-nav__list">
        {rows.map((row, index) => {
          const item = row.item;
          if (item.separator) {
            return <li key={`sep-${index}`} className="baps-internal-nav__separator" />;
          }
          if (item.heading) {
            return collapsed ? null : (
              <li key={`heading-${index}`} className="baps-internal-nav__heading">
                {item.label}
              </li>
            );
          }

          const key = item.label ? `${item.label}-${index}` : `item-${index}`;

          return (
            <li
              key={key}
              className={joinClassNames(
                'baps-internal-nav__item',
                activeItem === item.label && 'baps-internal-nav__item--active',
                item.disabled && 'baps-internal-nav__item--disabled',
                flyoutItem === item && 'baps-internal-nav__item--flyout-open',
              )}
              data-level={row.level || undefined}
              aria-level={hasNesting ? row.level + 1 : undefined}
            >
              {withTooltip(item.label,
              <button
                className="baps-internal-nav__link"
                disabled={item.disabled}
                onClick={() => handleItemClick(item)}
                aria-current={activeItem === item.label ? 'page' : undefined}
                aria-label={
                  !collapsed || brand === 'sampark' ? undefined : item.label
                }
                aria-expanded={
                  hasChildren(item)
                    ? usesFlyout
                      ? flyoutItem === item
                      : isExpanded(item)
                    : undefined
                }
                aria-haspopup={usesFlyout && hasChildren(item) ? 'menu' : undefined}
                type="button"
              >
                <span className="baps-internal-nav__bar" aria-hidden="true" />
                {hasNesting && (
                  <span
                    className={joinClassNames(
                      'baps-internal-nav__chevron',
                      isExpanded(item) && 'baps-internal-nav__chevron--open',
                      !hasChildren(item) && 'baps-internal-nav__chevron--empty',
                    )}
                    aria-hidden="true"
                  >
                    <svg
                      viewBox="0 0 10 10"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m3.5 1.5 3.5 3.5-3.5 3.5" />
                    </svg>
                  </span>
                )}
                
                {item.iconName ? (
                  <BapsIcon className="baps-internal-nav__icon" name={item.iconName} />
                ) : item.icon ? (
                  <i
                    className={joinClassNames('baps-internal-nav__icon pi', item.icon)}
                    aria-hidden="true"
                  />
                ) : null}

                {(!collapsed || brand === 'sampark') && (
                  <span className="baps-internal-nav__label">{item.label}</span>
                )}
                {item.badge && !collapsed && (
                  <span className="baps-internal-nav__badge">{item.badge}</span>
                )}
                {item.notification && collapsed && (
                  <span className="baps-internal-nav__status-dot" aria-hidden="true" />
                )}
              </button>)}
              {flyoutItem === item && (
                <ul className="baps-internal-nav__flyout" role="menu" aria-label={item.label}>
                  {item.children?.map((child, ci) => (
                    <li key={`${child.label}-${ci}`} role="none">
                      <button
                        type="button"
                        role="menuitem"
                        className={joinClassNames(
                          'baps-internal-nav__flyout-link',
                          activeItem === child.label && 'baps-internal-nav__flyout-link--active',
                        )}
                        aria-current={activeItem === child.label ? 'page' : undefined}
                        disabled={child.disabled}
                        onClick={() => handleFlyoutClick(child)}
                      >
                        {child.iconName ? (
                          <BapsIcon className="baps-internal-nav__flyout-icon" name={child.iconName} />
                        ) : child.icon ? (
                          <i
                            className={joinClassNames('baps-internal-nav__flyout-icon pi', child.icon)}
                            aria-hidden="true"
                          />
                        ) : null}
                        <span className="baps-internal-nav__flyout-label">{child.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
      <div className="baps-internal-nav__footer">{children}</div>
    </nav>
  );

  return createElement(
    'baps-internal-navbar',
    {
      ref,
      ...nativeProps,
      className: joinClassNames(
        brand === 'sampark' && 'baps-sampark',
        compact && 'baps-internal-navbar-compact',
        drawer && 'baps-internal-navbar-drawer',
      ),
    },
    content
  );
}

BapsInternalNavbar.displayName = 'BapsInternalNavbar';
