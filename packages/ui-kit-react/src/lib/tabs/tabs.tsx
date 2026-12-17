import {
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  createContext,
  createElement,
  forwardRef,
  useCallback,
  useContext,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

/*
 * BapsTabs renders the same custom elements PrimeNG's Angular Tabs does
 * (p-tabs > p-tablist > p-tab, p-tabpanels > p-tabpanel), with the same
 * classes, ids, roles and data attributes. The kit stylesheet keys on those
 * elements (_tabs.scss, _tabs-sampark.scss), so with divs React rendered
 * unstyled. data-baps-framework="react" opts the root into the frame that
 * stands in for PrimeNG's own base CSS, which React does not load.
 */

export interface BapsTabsContextValue {
  value: string;
  onValueChange: (value: string) => void;
  /** Root id; tab and panel ids derive from it, as in PrimeNG. */
  id: string;
}

const BapsTabsContext = createContext<BapsTabsContextValue | null>(null);

function useTabsContext() {
  const context = useContext(BapsTabsContext);
  if (!context) {
    throw new Error('Tabs components must be rendered within a BapsTabs');
  }
  return context;
}

const joinClassNames = (
  ...names: Array<string | false | null | undefined>
): string => names.filter(Boolean).join(' ');

// --- Root ---

export interface BapsTabsProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  brand?: 'mybky' | 'sampark';
  size?: 'small' | 'medium' | 'large';
  children: ReactNode;
}

export const BapsTabs = forwardRef<HTMLElement, BapsTabsProps>(
  (
    {
      value,
      defaultValue,
      onValueChange,
      brand = 'mybky',
      size,
      className,
      id,
      children,
      ...nativeProps
    },
    ref
  ) => {
    const generatedId = useId();
    const rootId = id ?? generatedId;
    const [uncontrolledValue, setUncontrolledValue] = useState(
      defaultValue ?? ''
    );
    const isControlled = value !== undefined;
    const currentValue = isControlled ? value : uncontrolledValue;

    const handleValueChange = useCallback(
      (newValue: string) => {
        if (!isControlled) {
          setUncontrolledValue(newValue);
        }
        onValueChange?.(newValue);
      },
      [isControlled, onValueChange]
    );

    const contextValue = useMemo(
      () => ({ value: currentValue, onValueChange: handleValueChange, id: rootId }),
      [currentValue, handleValueChange, rootId]
    );

    return (
      <BapsTabsContext.Provider value={contextValue}>
        {createElement(
          'p-tabs',
          {
            ...nativeProps,
            ref,
            id: rootId,
            className: joinClassNames(
              'p-component p-tabs',
              brand === 'sampark' && 'baps-sampark',
              size === 'small' && 'baps-tabs-sm',
              size === 'medium' && 'baps-tabs-md',
              size === 'large' && 'baps-tabs-lg',
              className
            ),
            'data-pc-name': 'tabs',
            'data-pc-section': 'root',
            'data-baps-framework': 'react',
          },
          children
        )}
      </BapsTabsContext.Provider>
    );
  }
);
BapsTabs.displayName = 'BapsTabs';

// --- TabList ---

export interface BapsTabListProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
}

export const BapsTabList = forwardRef<HTMLElement, BapsTabListProps>(
  ({ className, children, ...nativeProps }, ref) => {
    const { value: activeValue } = useTabsContext();
    const listRef = useRef<HTMLDivElement>(null);
    const barRef = useRef<HTMLSpanElement>(null);

    // PrimeNG's ink bar: sized and placed under the active tab after layout.
    useLayoutEffect(() => {
      const list = listRef.current;
      const bar = barRef.current;
      if (!list || !bar) return;
      const place = () => {
        const active = list.querySelector<HTMLElement>('[data-p-active="true"]');
        bar.style.width = active ? `${active.offsetWidth}px` : '0px';
        bar.style.left = active ? `${active.offsetLeft}px` : '0px';
      };
      place();
      const observer = new ResizeObserver(place);
      observer.observe(list);
      return () => observer.disconnect();
    }, [activeValue]);

    return createElement(
      'p-tablist',
      {
        ...nativeProps,
        ref,
        className: joinClassNames('p-tablist', className),
        'data-pc-name': 'tablist',
        'data-pc-section': 'root',
      },
      <div className="p-tablist-content p-tablist-viewport" data-pc-section="content">
        <div
          ref={listRef}
          role="tablist"
          className="p-tablist-tab-list"
          data-pc-section="tablist"
        >
          {children}
          <span
            ref={barRef}
            role="presentation"
            className="p-tablist-active-bar"
            data-pc-section="activebar"
          />
        </div>
      </div>
    );
  }
);
BapsTabList.displayName = 'BapsTabList';

// --- Tab ---

export interface BapsTabProps extends HTMLAttributes<HTMLElement> {
  value: string;
  disabled?: boolean;
  children: ReactNode;
}

const enabledTabs = (list: Element | null): HTMLElement[] =>
  list
    ? Array.from(list.querySelectorAll<HTMLElement>('[role="tab"]')).filter(
        (tab) => tab.getAttribute('data-p-disabled') !== 'true'
      )
    : [];

export const BapsTab = forwardRef<HTMLElement, BapsTabProps>(
  ({ value, disabled = false, className, children, onClick, onKeyDown, ...nativeProps }, ref) => {
    const { value: activeValue, onValueChange, id } = useTabsContext();
    const isActive = activeValue === value;

    // PrimeNG Tab keyboard map: arrows / Home / End move focus (wrapping),
    // Enter / Space select. Focus alone does not select (selectOnFocus off).
    const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
      onKeyDown?.(event);
      if (event.defaultPrevented) return;
      const tabs = enabledTabs(event.currentTarget.closest('[role="tablist"]'));
      const index = tabs.indexOf(event.currentTarget);
      let target: HTMLElement | undefined;
      switch (event.key) {
        case 'ArrowRight':
          target = tabs[(index + 1) % tabs.length];
          break;
        case 'ArrowLeft':
          target = tabs[(index - 1 + tabs.length) % tabs.length];
          break;
        case 'Home':
          target = tabs[0];
          break;
        case 'End':
          target = tabs[tabs.length - 1];
          break;
        case 'Enter':
        case ' ':
          event.preventDefault();
          if (!disabled) onValueChange(value);
          return;
        default:
          return;
      }
      event.preventDefault();
      target?.focus();
      target?.scrollIntoView?.({ block: 'nearest' });
    };

    return createElement(
      'p-tab',
      {
        ...nativeProps,
        ref,
        id: `${id}_tab_${value}`,
        className: joinClassNames(
          'p-tab',
          isActive && 'p-tab-active',
          disabled && 'p-disabled',
          className
        ),
        role: 'tab',
        'aria-controls': `${id}_tabpanel_${value}`,
        'aria-selected': String(isActive),
        'aria-disabled': String(disabled),
        tabindex: !disabled && isActive ? '0' : '-1',
        'data-pc-name': 'tab',
        'data-pc-section': 'root',
        'data-p-active': String(isActive),
        'data-p-disabled': String(disabled),
        // Consumer handlers run, then select: spreading nativeProps last used
        // to replace this onClick, so a tab with an onClick never selected.
        onClick: (event: MouseEvent<HTMLElement>) => {
          onClick?.(event);
          if (!disabled && !event.defaultPrevented) onValueChange(value);
        },
        onKeyDown: handleKeyDown,
      },
      children
    );
  }
);
BapsTab.displayName = 'BapsTab';

// --- TabPanels ---

export interface BapsTabPanelsProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
}

export const BapsTabPanels = forwardRef<HTMLElement, BapsTabPanelsProps>(
  ({ className, children, ...nativeProps }, ref) =>
    createElement(
      'p-tabpanels',
      {
        ...nativeProps,
        ref,
        role: 'presentation',
        className: joinClassNames('p-tabpanels', className),
        'data-pc-name': 'tabpanels',
        'data-pc-section': 'root',
      },
      children
    )
);
BapsTabPanels.displayName = 'BapsTabPanels';

// --- TabPanel ---

export interface BapsTabPanelProps extends HTMLAttributes<HTMLElement> {
  value: string;
  children: ReactNode;
}

export const BapsTabPanel = forwardRef<HTMLElement, BapsTabPanelProps>(
  ({ value, className, children, ...nativeProps }, ref) => {
    const { value: activeValue, id } = useTabsContext();
    const isActive = activeValue === value;

    // Inactive panels stay mounted but hidden, as in PrimeNG, so every tab's
    // aria-controls points at an element that exists.
    return createElement(
      'p-tabpanel',
      {
        ...nativeProps,
        ref,
        id: `${id}_tabpanel_${value}`,
        role: 'tabpanel',
        'aria-labelledby': `${id}_tab_${value}`,
        hidden: !isActive,
        className: joinClassNames('p-tabpanel', isActive && 'p-tabpanel-active', className),
        'data-pc-name': 'tabpanel',
        'data-pc-section': 'root',
        'data-p-active': String(isActive),
      },
      isActive ? children : null
    );
  }
);
BapsTabPanel.displayName = 'BapsTabPanel';
