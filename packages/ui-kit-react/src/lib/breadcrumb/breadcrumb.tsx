'use client';

import {
  createElement,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
  type Ref,
  Fragment,
  useRef,
  useState,
} from 'react';
import { BapsIcon } from '../icon/icon.js';
import { BapsMenu, type BapsMenuRef, type MenuItem } from '../menu/menu.js';
import { BAPS_ICON_NAMES, type BapsIconName } from '../generated/icon-set.js';

export interface BreadcrumbItem {
  label?: string;
  /**
   * A kit icon name (`'home'`), or a class list for an icon font the app
   * loads itself (`'pi pi-home'`; ui-kit-react does not ship PrimeIcons).
   */
  icon?: string;
  url?: string;
  command?: () => void;
  /** For Next.js/React Router link components */
  template?: ReactElement;
  /** Image URL drawn as a small round avatar before the label (decorative). */
  avatar?: string;
  /** Account switcher: the crumb becomes a button opening these in a menu. */
  accounts?: MenuItem[];
}

/** Untitled UI breadcrumb types. Unset keeps the existing BAPS skin. */
export type BapsBreadcrumbType = 'text' | 'text-line' | 'button';
export type BapsBreadcrumbDivider = 'chevron' | 'slash';

export interface BapsBreadcrumbProps extends HTMLAttributes<HTMLElement> {
  model?: BreadcrumbItem[];
  home?: BreadcrumbItem;
  brand?: 'mybky' | 'sampark';
  /** Accessible name for an icon-only home link. */
  homeAriaLabel?: string;
  /** Untitled UI type: text, text-line (rules above and below) or button. */
  type?: BapsBreadcrumbType;
  /** slash draws "/" between crumbs instead of the chevron. */
  divider?: BapsBreadcrumbDivider;
  /**
   * Past this many crumbs (home not counted) the middle ones fold into an
   * ellipsis button. The first crumb and the last maxVisibleItems - 1 stay.
   */
  maxVisibleItems?: number;
  /** Accessible name of the ellipsis button. */
  expandLabel?: string;
  ref?: Ref<HTMLElement>;
}


const joinClassNames = (
  ...names: Array<string | false | null | undefined>
): string => names.filter(Boolean).join(' ');

const isKitIcon = (icon: string): icon is BapsIconName =>
  (BAPS_ICON_NAMES as readonly string[]).includes(icon);

/* PrimeNG's own Home and ChevronRight glyphs (14px viewBox), so React draws
   what Angular's p-breadcrumb draws when no icon is given. */
const HOME_PATH =
  'M13.4175 6.79971C13.2874 6.80029 13.1608 6.75807 13.057 6.67955L12.4162 6.19913V12.6073C12.4141 12.7659 12.3502 12.9176 12.2379 13.0298C12.1257 13.142 11.9741 13.206 11.8154 13.208H8.61206C8.61179 13.208 8.61151 13.208 8.61123 13.2081C8.61095 13.208 8.61068 13.208 8.6104 13.208H5.41076C5.40952 13.208 5.40829 13.2081 5.40705 13.2081C5.40581 13.2081 5.40458 13.208 5.40334 13.208H2.20287C2.04418 13.206 1.89257 13.142 1.78035 13.0298C1.66813 12.9176 1.60416 12.7659 1.60209 12.6073V6.19914L0.961256 6.67955C0.833786 6.77515 0.673559 6.8162 0.515823 6.79367C0.358086 6.77114 0.215762 6.68686 0.120159 6.55939C0.0245566 6.43192 -0.0164931 6.2717 0.00604063 6.11396C0.0285744 5.95622 0.112846 5.8139 0.240316 5.7183L1.83796 4.52007L1.84689 4.51337L6.64868 0.912027C6.75267 0.834032 6.87915 0.79187 7.00915 0.79187C7.13914 0.79187 7.26562 0.834032 7.36962 0.912027L12.1719 4.51372L12.1799 4.51971L13.778 5.7183C13.8943 5.81278 13.9711 5.94732 13.9934 6.09553C14.0156 6.24373 13.9816 6.39489 13.8981 6.51934C13.8471 6.60184 13.7766 6.67054 13.6928 6.71942C13.609 6.76831 13.5144 6.79587 13.4175 6.79971ZM6.00783 12.0065H8.01045V7.60074H6.00783V12.0065ZM9.21201 12.0065V6.99995C9.20994 6.84126 9.14598 6.68965 9.03375 6.57743C8.92153 6.46521 8.76992 6.40124 8.61123 6.39917H5.40705C5.24836 6.40124 5.09675 6.46521 4.98453 6.57743C4.8723 6.68965 4.80834 6.84126 4.80627 6.99995V12.0065H2.80366V5.29836L7.00915 2.14564L11.2146 5.29836V12.0065H9.21201Z';
const CHEVRON_RIGHT_PATH =
  'M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z';

function PrimeIcon({ d, className, evenOdd }: { d: string; className: string; evenOdd?: boolean }) {
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d={d} fill="currentColor" fillRule={evenOdd ? 'evenodd' : undefined} clipRule={evenOdd ? 'evenodd' : undefined} />
    </svg>
  );
}

function itemIcon(item: BreadcrumbItem, isHome: boolean): ReactNode {
  if (item.avatar) {
    return (
      <span
        className="p-breadcrumb-item-icon baps-breadcrumb__avatar"
        style={{ backgroundImage: `url(${JSON.stringify(item.avatar)})` }}
      />
    );
  }
  if (item.icon) {
    return isKitIcon(item.icon) ? (
      <BapsIcon name={item.icon} size={14} className="p-breadcrumb-item-icon" />
    ) : (
      <span className={joinClassNames('p-breadcrumb-item-icon', item.icon)} aria-hidden="true" />
    );
  }
  return isHome ? <PrimeIcon d={HOME_PATH} className="p-icon p-breadcrumb-item-icon" evenOdd /> : null;
}

/*
 * Renders PrimeNG v21's breadcrumb markup (home item, separators, item
 * links) so the shared _breadcrumb.scss dresses React exactly as it dresses
 * Angular's p-breadcrumb.
 */
export function BapsBreadcrumb({
  model = [],
  home,
  brand = 'mybky',
  homeAriaLabel = 'Home',
  type,
  divider = 'chevron',
  maxVisibleItems,
  expandLabel = 'See all breadcrumb items',
  className,
  ref,
  'aria-label': ariaLabel = 'Breadcrumb',
  ...nativeProps
}: BapsBreadcrumbProps): ReactElement {
  const [expanded, setExpanded] = useState(false);
  const [openAccounts, setOpenAccounts] = useState<MenuItem[]>([]);
  const accountsMenu = useRef<BapsMenuRef>(null);
  const firstHidden = useRef<HTMLAnchorElement & HTMLSpanElement>(null);

  const max = maxVisibleItems ?? 0;
  const collapse = !expanded && max >= 2 && model.length > max;
  const shown: Array<BreadcrumbItem | null> = collapse
    ? [...model.slice(0, 1), null, ...model.slice(model.length - (max - 1))]
    : model;

  const allItems: Array<{ item: BreadcrumbItem | null; isHome: boolean }> = [];
  if (home) allItems.push({ item: home, isHome: true });
  allItems.push(...shown.map((item) => ({ item, isHome: false })));
  const hasAccounts = model.some((item) => item.accounts);

  const content = (
    <nav className={joinClassNames('p-breadcrumb p-component', className)} aria-label={ariaLabel}>
      <ol className="p-breadcrumb-list">
        {allItems.map(({ item, isHome }, index) => {
          const isLast = index === allItems.length - 1;
          const separator = !isLast && (
            <li className="p-breadcrumb-separator">
              <PrimeIcon d={CHEVRON_RIGHT_PATH} className="p-icon p-breadcrumb-separator-icon" />
            </li>
          );
          if (item === null) {
            // null marks the folded middle of a collapsed trail.
            return (
              <Fragment key="ellipsis">
                <li className="p-breadcrumb-item baps-breadcrumb__ellipsis">
                  <button
                    type="button"
                    className="p-breadcrumb-item-link"
                    aria-label={expandLabel}
                    onClick={() => {
                      setExpanded(true);
                      // The button goes away: focus the first crumb it hid.
                      requestAnimationFrame(() => firstHidden.current?.focus());
                    }}
                  >
                    <span className="p-breadcrumb-item-label">…</span>
                  </button>
                </li>
                {separator}
              </Fragment>
            );
          }
          // The crumb that followed the first one once the trail expands.
          const revealRef = !collapse && maxVisibleItems && index === (home ? 2 : 1) ? firstHidden : undefined;
          // aria-current="page" is what a screen reader reads for "you are
          // here". The last crumb IS the current page.
          const current = isLast ? 'page' : undefined;
          // PrimeNG names an icon-only home link with homeAriaLabel.
          const linkLabel = isHome && !item.label ? homeAriaLabel : undefined;
          const inner = (
            <>
              {itemIcon(item, isHome)}
              {item.label && <span className="p-breadcrumb-item-label">{item.label}</span>}
            </>
          );

          let itemContent: ReactNode;
          if (item.template) {
            itemContent = item.template;
          } else if (item.accounts) {
            const accounts = item.accounts;
            itemContent = (
              <button
                type="button"
                className="p-breadcrumb-item-link baps-breadcrumb__switcher"
                aria-haspopup="menu"
                aria-current={current}
                onClick={(e) => {
                  setOpenAccounts(accounts);
                  item.command?.();
                  accountsMenu.current?.toggle(e);
                }}
              >
                {inner}
              </button>
            );
          } else if (item.url || item.command) {
            itemContent = (
              <a
                ref={revealRef}
                className="p-breadcrumb-item-link"
                href={item.url}
                aria-label={linkLabel}
                aria-current={current}
                onClick={(e) => {
                  if (item.command) {
                    e.preventDefault();
                    item.command();
                  }
                }}
              >
                {inner}
              </a>
            );
          } else {
            itemContent = (
              <span ref={revealRef} className="p-breadcrumb-item-link" aria-label={linkLabel} aria-current={current}>
                {inner}
              </span>
            );
          }

          return (
            <Fragment key={index}>
              <li className={isHome ? 'p-breadcrumb-home-item' : 'p-breadcrumb-item'}>{itemContent}</li>
              {separator}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
  const accountsPopup = hasAccounts && (
    <BapsMenu ref={accountsMenu} popup model={openAccounts} brand={brand} />
  );

  return createElement(
    'baps-breadcrumb',
    {
      ref,
      ...nativeProps,
      className:
        joinClassNames(
          brand === 'sampark' && 'baps-sampark',
          type && 'baps-breadcrumb--untitled',
          type && `baps-breadcrumb--${type}`,
          divider === 'slash' && 'baps-breadcrumb--slash',
        ) || undefined,
      'data-baps-framework': 'react',
    },
    content,
    accountsPopup || null
  );
}

BapsBreadcrumb.displayName = 'BapsBreadcrumb';
