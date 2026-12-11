'use client';

import {
  createElement,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent as ReactFocusEvent,
  type ReactElement,
  type ReactNode,
} from 'react';
import { ANGLE_DOWN, MenuSub, useMenuTree, type BapsMenuTreeItem } from '../internal/menu-tree.js';
import { useBreakpoint } from '../tiered-menu/tiered-menu.js';

const BARS =
  'M13.3226 3.6129H0.677419C0.497757 3.6129 0.325452 3.54152 0.198411 3.41448C0.0713707 3.28744 0 3.11514 0 2.93548C0 2.75581 0.0713707 2.58351 0.198411 2.45647C0.325452 2.32943 0.497757 2.25806 0.677419 2.25806H13.3226C13.5022 2.25806 13.6745 2.32943 13.8016 2.45647C13.9286 2.58351 14 2.75581 14 2.93548C14 3.11514 13.9286 3.28744 13.8016 3.41448C13.6745 3.54152 13.5022 3.6129 13.3226 3.6129ZM13.3226 7.67741H0.677419C0.497757 7.67741 0.325452 7.60604 0.198411 7.479C0.0713707 7.35196 0 7.17965 0 6.99999C0 6.82033 0.0713707 6.64802 0.198411 6.52098C0.325452 6.39394 0.497757 6.32257 0.677419 6.32257H13.3226C13.5022 6.32257 13.6745 6.39394 13.8016 6.52098C13.9286 6.64802 14 6.82033 14 6.99999C14 7.17965 13.9286 7.35196 13.8016 7.479C13.6745 7.60604 13.5022 7.67741 13.3226 7.67741ZM0.677419 11.7419H13.3226C13.5022 11.7419 13.6745 11.6706 13.8016 11.5435C13.9286 11.4165 14 11.2442 14 11.0645C14 10.8848 13.9286 10.7125 13.8016 10.5855C13.6745 10.4585 13.5022 10.3871 13.3226 10.3871H0.677419C0.497757 10.3871 0.325452 10.4585 0.198411 10.5855C0.0713707 10.7125 0 10.8848 0 11.0645C0 11.2442 0.0713707 11.4165 0.198411 11.5435C0.325452 11.6706 0.497757 11.7419 0.677419 11.7419Z';

export interface BapsMenubarProps {
  model?: BapsMenuTreeItem[];
  /** Close an open submenu when the pointer leaves the bar. */
  autoHide?: boolean;
  /** Delay, in ms, before `autoHide` closes the submenu. */
  autoHideDelay?: number;
  /** Below this width the bar collapses into a menu button. */
  breakpoint?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  /** Accessible name of the collapsed-bar menu button. */
  menuButtonLabel?: string;
  className?: string;
  style?: CSSProperties;
  brand?: 'mybky' | 'sampark';
  /** Rendered before the items (a logo, say). */
  start?: ReactNode;
  /** Rendered after the items, pushed to the far end (search, avatar). */
  end?: ReactNode;
  item?: (item: BapsMenuTreeItem, context: { hasSubmenu: boolean }) => ReactNode;
  /** Replaces the collapsed-bar hamburger icon. */
  menuIcon?: ReactNode;
  submenuIcon?: ReactNode;
  onFocus?: (event: ReactFocusEvent<HTMLElement>) => void;
  onBlur?: (event: ReactFocusEvent<HTMLElement>) => void;
}

/**
 * A horizontal bar of menu items whose groups drop down submenus; below
 * `breakpoint` it collapses into a menu button. Same markup and keyboard
 * model as PrimeNG Menubar inside baps-menubar, styled by menubar.css.
 */
export function BapsMenubar({
  model = [],
  autoHide = false,
  autoHideDelay = 100,
  breakpoint = '960px',
  ariaLabel,
  ariaLabelledBy,
  menuButtonLabel = 'Navigation',
  className,
  style,
  brand = 'mybky',
  start,
  end,
  item,
  menuIcon,
  submenuIcon,
  onFocus,
  onBlur,
}: BapsMenubarProps): ReactElement {
  const mobile = useBreakpoint(breakpoint);
  const [mobileActive, setMobileActive] = useState(false);
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const tree = useMenuTree({
    model,
    horizontalRoot: !mobile,
    stacked: mobile,
    onHide: () => setMobileActive(false),
  });
  const hideTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // A breakpoint change closes the collapsed menu, as PrimeNG's media listener.
  useEffect(() => setMobileActive(false), [mobile]);

  // Outside click closes the collapsed menu too (the tree closes submenus).
  useEffect(() => {
    if (!mobileActive) return;
    const onDoc = (e: MouseEvent) => {
      const n = e.target instanceof Node ? e.target : null;
      if (n && !tree.containerRef.current?.contains(n)) setMobileActive(false);
    };
    document.addEventListener('click', onDoc);
    return () => document.removeEventListener('click', onDoc);
  }, [mobileActive]);

  const toggle = (e: { preventDefault: () => void }) => {
    e.preventDefault();
    if (mobileActive) {
      tree.hide(false);
      setMobileActive(false);
    } else {
      setMobileActive(true);
      setTimeout(() => tree.rootListRef.current?.focus(), 0);
    }
  };

  return createElement(
    'baps-menubar',
    { className: brand === 'sampark' ? 'baps-sampark' : undefined },
    <div
      ref={tree.containerRef}
      style={style}
      className={[
        'p-menubar p-component',
        mobile && 'p-menubar-mobile',
        mobileActive && 'p-menubar-mobile-active',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {start != null && <div className="p-menubar-start">{start}</div>}
      {model.length > 0 && (
        <a
          ref={buttonRef}
          tabIndex={0}
          role="button"
          className="p-menubar-button"
          aria-haspopup="true"
          aria-expanded={mobileActive}
          aria-controls={`${tree.menuId}_list`}
          aria-label={menuButtonLabel}
          onClick={toggle}
          onKeyDown={(e) => (e.code === 'Enter' || e.code === 'Space') && toggle(e)}
        >
          {menuIcon ?? (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="p-icon" aria-hidden="true">
              <path fillRule="evenodd" clipRule="evenodd" d={BARS} fill="currentColor" />
            </svg>
          )}
        </a>
      )}
      <div
        style={{ display: 'contents' }}
        onMouseLeave={() => {
          if (autoHide) hideTimer.current = setTimeout(() => tree.hide(false), autoHideDelay);
        }}
        onMouseEnter={() => clearTimeout(hideTimer.current)}
        onFocus={(e) => (e.target as Node) === tree.rootListRef.current && onFocus?.(e)}
        onBlur={(e) => (e.target as Node) === tree.rootListRef.current && onBlur?.(e)}
      >
        <MenuSub
          tree={tree}
          prefix="menubar"
          items={tree.processed}
          root
          rootRole="menubar"
          orientation={mobile ? 'vertical' : 'horizontal'}
          ariaLabel={ariaLabel}
          ariaLabelledBy={ariaLabelledBy}
          rootSubmenuIcon={ANGLE_DOWN}
          renderItem={item}
          submenuIcon={submenuIcon}
        />
      </div>
      {end != null && <div className="p-menubar-end">{end}</div>}
    </div>,
  );
}
