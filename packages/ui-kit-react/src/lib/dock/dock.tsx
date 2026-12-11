'use client';

import {
  useId,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent as ReactFocusEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactElement,
  type ReactNode,
} from 'react';
import { useBreakpoint } from '../tiered-menu/tiered-menu.js';

export interface BapsDockItem {
  /** Names the item for screen readers. */
  label?: string;
  /** An icon class, or whatever the `item` render prop reads (an image URL). */
  icon?: string;
  url?: string;
  target?: string;
  title?: string;
  id?: string;
  disabled?: boolean;
  visible?: boolean;
  badge?: string;
  style?: CSSProperties;
  styleClass?: string;
  command?: (event: { originalEvent: ReactMouseEvent<HTMLElement>; item: BapsDockItem }) => void;
}

export interface BapsDockProps {
  model?: BapsDockItem[];
  /** The edge of the container the dock sits on. */
  position?: 'bottom' | 'top' | 'left' | 'right';
  /** Below this width the list scrolls instead of growing. */
  breakpoint?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  className?: string;
  style?: CSSProperties;
  brand?: 'mybky' | 'sampark';
  /** Draws each item, for example an image. */
  item?: (item: BapsDockItem) => ReactNode;
  onFocus?: (event: ReactFocusEvent<HTMLUListElement>) => void;
  onBlur?: (event: ReactFocusEvent<HTMLUListElement>) => void;
}

/**
 * A row (or column) of icons pinned to one edge of its container, like a
 * desktop dock. The dock is positioned absolutely, so its container needs
 * `position: relative` and a size. Same markup and keyboard model as
 * PrimeNG Dock inside baps-dock, styled by dock.css.
 */
export function BapsDock({
  model = [],
  position = 'bottom',
  breakpoint = '960px',
  ariaLabel,
  ariaLabelledBy,
  className,
  style,
  brand = 'mybky',
  item: renderItem,
  onFocus,
  onBlur,
}: BapsDockProps): ReactElement {
  const listId = 'baps_' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const mobile = useBreakpoint(breakpoint);
  const listRef = useRef<HTMLUListElement>(null);
  // The focused item's id, as PrimeNG tracks it (null when the list is blurred).
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const horizontal = position === 'top' || position === 'bottom';
  const itemId = (it: BapsDockItem, i: number) => it.id ?? `${listId}_${i}`;

  const enabled = () => [...(listRef.current?.querySelectorAll<HTMLElement>('li[data-p-disabled="false"]') ?? [])];
  const focusAt = (order: number) => {
    const items = enabled();
    const at = order >= items.length ? items.length - 1 : order < 0 ? 0 : order;
    setFocusedId(items[at]?.id ?? null);
  };
  const step = (by: 1 | -1) => {
    const at = enabled().findIndex((li) => li.id === focusedId);
    focusAt(at > -1 ? at + by : 0);
  };

  const onKeyDown = (e: ReactKeyboardEvent<HTMLUListElement>) => {
    switch (e.code) {
      case 'ArrowDown':
        if (!horizontal) step(1);
        e.preventDefault();
        break;
      case 'ArrowUp':
        if (!horizontal) step(-1);
        e.preventDefault();
        break;
      case 'ArrowRight':
        if (horizontal) step(1);
        e.preventDefault();
        break;
      case 'ArrowLeft':
        if (horizontal) step(-1);
        e.preventDefault();
        break;
      case 'Home':
        focusAt(0);
        e.preventDefault();
        break;
      case 'End':
        focusAt(enabled().length - 1);
        e.preventDefault();
        break;
      case 'Enter':
      case 'NumpadEnter':
      case 'Space': {
        const li = focusedId ? listRef.current?.querySelector<HTMLElement>(`li[id="${focusedId}"]`) : null;
        (li?.querySelector<HTMLElement>('a,button') ?? li)?.click();
        e.preventDefault();
        break;
      }
    }
  };

  return (
    <div
      style={style}
      className={['p-dock p-component', `p-dock-${position}`, mobile && 'p-dock-mobile', brand === 'sampark' && 'baps-sampark', className]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="p-dock-list-container">
        <ul
          ref={listRef}
          id={listId}
          className="p-dock-list"
          role="menu"
          aria-orientation={horizontal ? 'horizontal' : 'vertical'}
          aria-activedescendant={focusedId ?? undefined}
          tabIndex={0}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          onFocus={(e) => {
            if (e.target !== e.currentTarget) return;
            focusAt(0);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            if (e.target !== e.currentTarget) return;
            setFocusedId(null);
            onBlur?.(e);
          }}
          onKeyDown={onKeyDown}
        >
          {model.map((it, i) => {
            if (it.visible === false) return null;
            const id = itemId(it, i);
            const disabled = !!it.disabled;
            return (
              <li
                key={id}
                id={id}
                role="menuitem"
                aria-label={it.label}
                aria-disabled={disabled}
                data-p-disabled={disabled}
                data-p-focused={focusedId === id}
                style={it.style}
                className={['p-dock-item', focusedId === id && 'p-focus', disabled && 'p-disabled', it.styleClass].filter(Boolean).join(' ')}
                onClick={(e) => it.command?.({ originalEvent: e, item: it })}
              >
                <div className="p-dock-item-content">
                  <a
                    href={it.url}
                    target={it.target}
                    title={it.title}
                    className="p-dock-item-link"
                    tabIndex={disabled ? undefined : -1}
                    aria-hidden="true"
                  >
                    {renderItem ? renderItem(it) : it.icon && <span className={`p-dock-item-icon ${it.icon}`} />}
                    {it.badge && <span className="p-badge p-component">{it.badge}</span>}
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
