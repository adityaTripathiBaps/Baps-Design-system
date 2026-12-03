'use client';

import {
  createElement,
  useId,
  useState,
  type HTMLAttributes,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { BapsButton } from '../button/button.js';

export type BapsPanelBrand = 'mybky' | 'sampark';

type NativeProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'>;

export type BapsPanelProps = NativeProps & {
  /** Title text, or any node (PrimeNG's `header` template). */
  header?: ReactNode;
  /** Header actions, placed before the toggle (PrimeNG's `icons` template). */
  icons?: ReactNode;
  footer?: ReactNode;
  toggleable?: boolean;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean, event: MouseEvent<HTMLElement>) => void;
  /** What folds the panel: the toggle icon or the whole header. */
  toggler?: 'icon' | 'header';
  iconPos?: 'start' | 'end' | 'center';
  showHeader?: boolean;
  brand?: BapsPanelBrand;
  ref?: Ref<HTMLDivElement>;
};

/* PrimeNG MinusIcon / PlusIcon path data (primeng/icons). */
const MINUS = 'M13.2222 7.77778H0.777778C0.571498 7.77778 0.373667 7.69584 0.227806 7.54998C0.0819442 7.40412 0 7.20629 0 7.00001C0 6.79373 0.0819442 6.5959 0.227806 6.45003C0.373667 6.30417 0.571498 6.22223 0.777778 6.22223H13.2222C13.4285 6.22223 13.6263 6.30417 13.7722 6.45003C13.9181 6.5959 14 6.79373 14 7.00001C14 7.20629 13.9181 7.40412 13.7722 7.54998C13.6263 7.69584 13.4285 7.77778 13.2222 7.77778Z';
const PLUS = 'M7.67742 6.32258V0.677419C7.67742 0.497757 7.60605 0.325452 7.47901 0.198411C7.35197 0.0713707 7.17966 0 7 0C6.82034 0 6.64803 0.0713707 6.52099 0.198411C6.39395 0.325452 6.32258 0.497757 6.32258 0.677419V6.32258H0.677419C0.497757 6.32258 0.325452 6.39395 0.198411 6.52099C0.0713707 6.64803 0 6.82034 0 7C0 7.17966 0.0713707 7.35197 0.198411 7.47901C0.325452 7.60605 0.497757 7.67742 0.677419 7.67742H6.32258V13.3226C6.32492 13.5015 6.39704 13.6725 6.52358 13.799C6.65012 13.9255 6.82106 13.9977 7 14C7.17966 14 7.35197 13.9286 7.47901 13.8016C7.60605 13.6745 7.67742 13.5022 7.67742 13.3226V7.67742H13.3226C13.5022 7.67742 13.6745 7.60605 13.8016 7.47901C13.9286 7.35197 14 7.17966 14 7C13.9977 6.82106 13.9255 6.65012 13.799 6.52358C13.6725 6.39704 13.5015 6.32492 13.3226 6.32258H7.67742Z';

/** Titled card whose body can fold away, using the shared p-panel markup. */
export function BapsPanel({
  header,
  icons,
  footer,
  toggleable = false,
  collapsed: controlled,
  defaultCollapsed = false,
  onCollapsedChange,
  toggler = 'icon',
  iconPos = 'end',
  showHeader = true,
  brand = 'mybky',
  className,
  children,
  ref,
  ...nativeProps
}: BapsPanelProps): ReactElement {
  const id = useId();
  const [uncontrolled, setUncontrolled] = useState(defaultCollapsed);
  const collapsed = toggleable && (controlled ?? uncontrolled);

  const toggle = (event: MouseEvent<HTMLElement>) => {
    const next = !collapsed;
    if (controlled === undefined) setUncontrolled(next);
    onCollapsedChange?.(next, event);
  };

  const toggleAppearance =
    brand === 'sampark'
      ? ({ brand: 'sampark', variant: 'ghost', severity: 'secondary' } as const)
      : ({ variant: 'ghost', severity: 'secondary' } as const);

  const icon = (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="p-icon">
      <path d={collapsed ? PLUS : MINUS} fill="currentColor" />
    </svg>
  );

  return createElement(
    'baps-panel',
    { className: brand === 'sampark' ? 'baps-sampark' : undefined },
    <div
      {...nativeProps}
      ref={ref}
      className={[
        'p-component p-panel',
        collapsed ? 'p-panel-collapsed' : 'p-panel-expanded',
        toggleable && 'p-panel-toggleable',
        brand === 'sampark' && 'baps-sampark',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {showHeader && (
        <div
          className="p-panel-header"
          id={`${id}-titlebar`}
          onClick={toggleable && toggler === 'header' ? toggle : undefined}
        >
          {typeof header === 'string' ? (
            <span className="p-panel-title" id={`${id}-header`}>
              {header}
            </span>
          ) : (
            header
          )}
          <div className={`p-panel-header-actions p-panel-icons-${iconPos}`}>
            {icons}
            {toggleable && (
              <BapsButton
                className="p-panel-toggle-button"
                {...toggleAppearance}
                icon={icon}
                aria-label={typeof header === 'string' ? header : 'Toggle'}
                aria-controls={`${id}-content`}
                aria-expanded={!collapsed}
                onClick={(event) => {
                  // A header toggler already handles the click it bubbles into.
                  if (toggler !== 'header') toggle(event);
                }}
              />
            )}
          </div>
        </div>
      )}
      <div
        className="p-panel-content-container"
        id={`${id}-content`}
        role="region"
        aria-labelledby={typeof header === 'string' ? `${id}-header` : undefined}
        hidden={collapsed}
      >
        <div className="p-panel-content-wrapper">
          <div className="p-panel-content">{children}</div>
          {footer != null && <div className="p-panel-footer">{footer}</div>}
        </div>
      </div>
    </div>,
  );
}
