'use client';

import {
  createElement,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactElement,
  type Ref,
} from 'react';

export interface BapsStepItem {
  label?: string;
  id?: string;
  url?: string;
  target?: string;
  visible?: boolean;
  disabled?: boolean;
  style?: CSSProperties;
  styleClass?: string;
  command?: (event: {
    originalEvent: ReactMouseEvent<HTMLElement> | ReactKeyboardEvent<HTMLElement>;
    item: BapsStepItem;
    index: number;
  }) => void;
}

export interface BapsStepsProps {
  model?: BapsStepItem[];
  /** Controlled active step. */
  activeIndex?: number;
  defaultActiveIndex?: number;
  onActiveIndexChange?: (index: number) => void;
  /** Default true: steps show progress only and cannot be clicked. */
  readonly?: boolean;
  className?: string;
  style?: CSSProperties;
  brand?: 'mybky' | 'sampark';
  'aria-label'?: string;
  ref?: Ref<HTMLElement>;
}

/**
 * A row of numbered steps showing where someone is in a multi-step process.
 * Same markup as PrimeNG Steps inside baps-steps, styled by steps.css.
 * Arrow keys, Home and End move focus; Enter and Space select when not
 * readonly. routerLink items are Angular-only: pass url instead.
 */
export function BapsSteps({
  model = [],
  activeIndex,
  defaultActiveIndex = 0,
  onActiveIndexChange,
  readonly = true,
  className,
  style,
  brand = 'mybky',
  'aria-label': ariaLabel,
  ref,
}: BapsStepsProps): ReactElement {
  const [inner, setInner] = useState(defaultActiveIndex);
  const active = activeIndex ?? inner;
  const listRef = useRef<HTMLUListElement>(null);

  const select = (
    event: ReactMouseEvent<HTMLElement> | ReactKeyboardEvent<HTMLElement>,
    item: BapsStepItem,
    i: number,
  ) => {
    if (readonly || item.disabled) {
      event.preventDefault();
      return;
    }
    setInner(i);
    onActiveIndexChange?.(i);
    if (!item.url) event.preventDefault();
    item.command?.({ originalEvent: event, item, index: i });
  };

  // PrimeNG's roving tabindex: move focus link to link, the old one drops out.
  const moveFocus = (from: HTMLElement, to: Element | null | undefined) => {
    const link = to?.firstElementChild as HTMLElement | null | undefined;
    if (!link) return;
    from.tabIndex = -1;
    link.tabIndex = 0;
    link.focus();
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLElement>, item: BapsStepItem, i: number) => {
    const target = event.currentTarget;
    const li = target.parentElement;
    const items = listRef.current?.children;
    switch (event.code) {
      case 'ArrowRight':
        moveFocus(target, li?.nextElementSibling);
        break;
      case 'ArrowLeft':
        moveFocus(target, li?.previousElementSibling);
        break;
      case 'Home':
        moveFocus(target, items?.[0]);
        break;
      case 'End':
        moveFocus(target, items?.[items.length - 1]);
        break;
      case 'Enter':
      case 'Space':
        select(event, item, i);
        break;
      default:
        return;
    }
    event.preventDefault();
  };

  return createElement(
    'baps-steps',
    { className: brand === 'sampark' ? 'baps-sampark' : undefined },
    <nav
      ref={ref}
      aria-label={ariaLabel}
      style={style}
      className={['p-steps p-component', readonly && 'p-readonly', className]
        .filter(Boolean)
        .join(' ')}
    >
      <ul ref={listRef} className="p-steps-list">
        {model.map((item, i) => {
          if (item.visible === false) return null;
          const isActive = i === active;
          const disabled = item.disabled || (readonly && !isActive);
          return (
            <li
              key={item.label ?? i}
              id={item.id}
              style={item.style}
              aria-current={isActive ? 'step' : undefined}
              className={[
                'p-steps-item',
                isActive && 'p-steps-item-active',
                disabled && 'p-disabled',
                item.styleClass,
              ]
                .filter(Boolean)
                .join(' ')}
            >
              <a
                role="link"
                href={item.url}
                target={item.target}
                className="p-steps-item-link"
                tabIndex={item.disabled ? -1 : isActive ? 0 : -1}
                aria-disabled={disabled}
                onClick={(e) => select(e, item, i)}
                onKeyDown={(e) => onKeyDown(e, item, i)}
              >
                <span className="p-steps-item-number">{i + 1}</span>
                <span className="p-steps-item-label">{item.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>,
  );
}
