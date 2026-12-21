import {
  type HTMLAttributes,
  type ReactNode,
  createContext,
  useContext,
  useState,
  useMemo,
  useCallback,
  forwardRef,
  createElement,
  useId,
  type KeyboardEvent,
} from 'react';
import { BapsIcon } from '../icon/icon.js';

/*
 * BapsAccordion renders the custom elements PrimeNG's Angular Accordion does
 * (p-accordion > p-accordion-panel > p-accordion-header + p-accordion-content)
 * with the same classes, ids and ARIA. _accordion.scss keys on the
 * p-accordion element itself, so with divs React rendered unstyled.
 */

export type AccordionValue = string | number | (string | number)[];

export interface BapsAccordionContextValue {
  value: AccordionValue;
  multiple: boolean;
  onValueChange: (value: AccordionValue) => void;
  /** Root id; header and content ids derive from it, as in PrimeNG. */
  id: string;
}

const BapsAccordionContext = createContext<BapsAccordionContextValue | null>(null);

function useAccordionContext() {
  const context = useContext(BapsAccordionContext);
  if (!context) {
    throw new Error('Accordion components must be rendered within a BapsAccordion');
  }
  return context;
}

const joinClassNames = (
  ...names: Array<string | false | null | undefined>
): string => names.filter(Boolean).join(' ');

// --- Root ---

export interface BapsAccordionProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange' | 'defaultValue'> {
  value?: AccordionValue;
  defaultValue?: AccordionValue;
  onValueChange?: (value: AccordionValue) => void;
  brand?: 'mybky' | 'sampark';
  multiple?: boolean;
  children: ReactNode;
}

export const BapsAccordion = forwardRef<HTMLElement, BapsAccordionProps>(
  (
    {
      value,
      defaultValue,
      onValueChange,
      brand = 'mybky',
      multiple = false,
      className,
      id,
      children,
      ...nativeProps
    },
    ref
  ) => {
    const generatedId = useId();
    const rootId = id ?? generatedId;
    const initialValue = defaultValue ?? (multiple ? [] : '');
    const [uncontrolledValue, setUncontrolledValue] = useState(initialValue);
    
    const isControlled = value !== undefined;
    const currentValue = isControlled ? value : uncontrolledValue;

    const handleValueChange = useCallback(
      (newValue: AccordionValue) => {
        if (!isControlled) {
          setUncontrolledValue(newValue);
        }
        onValueChange?.(newValue);
      },
      [isControlled, onValueChange]
    );

    const contextValue = useMemo(
      () => ({ value: currentValue, multiple, onValueChange: handleValueChange, id: rootId }),
      [currentValue, multiple, handleValueChange, rootId]
    );

    return (
      <BapsAccordionContext.Provider value={contextValue}>
        {createElement(
          'p-accordion',
          {
            ...nativeProps,
            ref,
            id: rootId,
            className: joinClassNames(
              'p-accordion p-component',
              brand === 'sampark' && 'baps-sampark',
              className
            ),
            'data-pc-name': 'accordion',
            'data-pc-section': 'root',
          },
          children
        )}
      </BapsAccordionContext.Provider>
    );
  }
);
BapsAccordion.displayName = 'BapsAccordion';

// --- Panel ---

/* PrimeNG's own ChevronDown / ChevronUp glyphs (14px viewBox), so the
   header's .p-icon rules size them exactly as in Angular. */
const CHEVRON_DOWN =
  'M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z';
const CHEVRON_UP =
  'M12.2097 10.4113C12.1057 10.4118 12.0027 10.3915 11.9067 10.3516C11.8107 10.3118 11.7237 10.2532 11.6506 10.1792L6.93602 5.46461L2.22139 10.1476C2.07272 10.244 1.89599 10.2877 1.71953 10.2717C1.54307 10.2556 1.3771 10.1808 1.24822 10.0593C1.11933 9.93766 1.035 9.77633 1.00874 9.6011C0.982477 9.42587 1.0158 9.2469 1.10338 9.09287L6.37701 3.81923C6.52533 3.6711 6.72639 3.58789 6.93602 3.58789C7.14565 3.58789 7.3467 3.6711 7.49502 3.81923L12.7687 9.09287C12.9168 9.24119 13 9.44225 13 9.65187C13 9.8615 12.9168 10.0626 12.7687 10.2109C12.616 10.3487 12.4151 10.4207 12.2097 10.4113Z';
/* The Sampark clear glyph the Angular panel draws (SPM dev). */
const CLEAR_SAMPARK =
  'M11.625 7.12503L9.74998 9.00002M9.74998 9.00002L7.87498 10.875M9.74998 9.00002L7.87497 7.12502M9.74998 9.00002L11.625 10.875M2.61736 11.385L3.12796 12.18C4.01338 13.5586 4.45608 14.2479 5.15336 14.6239C5.85063 15 6.68593 15 8.35653 15H10.3342C13.2408 15 14.6941 15 15.597 14.1213C16.5 13.2426 16.5 11.8284 16.5 9C16.5 6.17157 16.5 4.75736 15.597 3.87868C14.6941 3 13.2408 3 10.3342 3L8.35653 3C6.68593 3 5.85063 3 5.15336 3.37607C4.45608 3.75215 4.01337 4.44143 3.12796 5.82001L2.61736 6.61501C1.87245 7.77481 1.5 8.35471 1.5 9C1.5 9.64529 1.87245 10.2252 2.61736 11.385Z';

function ChevronIcon({ d, className }: { d: string; className: string }) {
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d={d} fill="currentColor" />
    </svg>
  );
}

export interface BapsAccordionPanelProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  value: string | number;
  label: ReactNode;
  count?: ReactNode;
  disabled?: boolean;
  clearable?: boolean;
  divider?: boolean;
  onClear?: () => void;
  children?: ReactNode;
}

export const BapsAccordionPanel = forwardRef<HTMLElement, BapsAccordionPanelProps>(
  (
    {
      value,
      label,
      count,
      disabled = false,
      clearable = false,
      divider = true,
      onClear,
      className,
      children,
      ...nativeProps
    },
    ref
  ) => {
    const { value: activeValue, multiple, onValueChange, id } = useAccordionContext();
    
    const isActive = multiple 
      ? Array.isArray(activeValue) && activeValue.includes(value)
      : activeValue === value;

    const toggle = () => {
      if (disabled) return;
      
      if (multiple) {
        const arr = Array.isArray(activeValue) ? [...activeValue] : (activeValue ? [activeValue] : []);
        const index = arr.indexOf(value);
        if (index > -1) {
          arr.splice(index, 1);
        } else {
          arr.push(value);
        }
        onValueChange(arr);
      } else {
        onValueChange(isActive ? '' : value);
      }
    };

    const hasCount = count !== undefined && count !== null;
    const showClear = clearable && hasCount && Number(count) > 0;
    const headerId = `${id}_accordionheader_${value}`;
    const contentId = `${id}_accordioncontent_${value}`;

    // PrimeNG's header keyboard map: Enter / Space toggle; ArrowDown / ArrowUp
    // move to the next / previous enabled header (wrapping), Home / End to
    // the first / last.
    const onHeaderKeyDown = (event: KeyboardEvent<HTMLElement>) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggle();
        return;
      }
      const root = event.currentTarget.closest('p-accordion');
      const headers = root
        ? Array.from(
            root.querySelectorAll<HTMLElement>(
              ':scope > p-accordion-panel:not([data-p-disabled="true"]) > p-accordion-header'
            )
          )
        : [];
      const index = headers.indexOf(event.currentTarget);
      let target: HTMLElement | undefined;
      if (event.key === 'ArrowDown') target = headers[(index + 1) % headers.length];
      else if (event.key === 'ArrowUp') target = headers[(index - 1 + headers.length) % headers.length];
      else if (event.key === 'Home') target = headers[0];
      else if (event.key === 'End') target = headers[headers.length - 1];
      else return;
      event.preventDefault();
      target?.focus();
    };

    return createElement(
      'p-accordion-panel',
      {
        ...nativeProps,
        ref,
        className: joinClassNames(
          'p-accordionpanel',
          isActive && 'p-accordionpanel-active',
          disabled && 'p-disabled',
          className
        ),
        'data-p-active': String(isActive),
        'data-p-disabled': String(disabled),
        'data-pc-name': 'accordionpanel',
      },
      createElement(
        'p-accordion-header',
        {
          id: headerId,
          className: 'p-accordionheader',
          role: 'button',
          tabindex: disabled ? '-1' : '0',
          'aria-expanded': String(isActive),
          'aria-controls': contentId,
          'aria-disabled': String(disabled),
          'data-p-active': String(isActive),
          'data-p-disabled': String(disabled),
          'data-pc-name': 'accordionheader',
          style: { userSelect: 'none' },
          onClick: toggle,
          onKeyDown: onHeaderKeyDown,
        },
        hasCount && (
          <span
            className={joinClassNames(
              'baps-accordion-count',
              Number(count) === 0 && 'baps-accordion-count--zero'
            )}
            aria-hidden="true"
          >
            {count}
          </span>
        ),
        <span className="baps-accordion-label">{label}</span>,
        showClear && <span className="baps-accordion-clear-slot" aria-hidden="true" />,
        isActive ? (
          <ChevronIcon d={CHEVRON_UP} className="p-icon p-accordionheader-toggle-icon" />
        ) : (
          <ChevronIcon d={CHEVRON_DOWN} className="p-icon" />
        )
      ),
      // Outside the header: the header is role="button", and a button inside
      // it is a nested interactive control assistive tech cannot reach.
      showClear && (
        <button
          type="button"
          className="baps-accordion-clear"
          aria-label={`Clear ${typeof label === 'string' ? label : ''}`.trim()}
          onClick={() => onClear?.()}
        >
          <BapsIcon name="close-circle" size={16} className="baps-accordion-clear__mybky" />
          <svg className="baps-accordion-clear__sampark" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d={CLEAR_SAMPARK} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      ),
      // Kept mounted (hidden when closed) so aria-controls always resolves.
      createElement(
        'p-accordion-content',
        {
          id: contentId,
          className: 'p-accordioncontent',
          role: 'region',
          'aria-labelledby': headerId,
          'data-p-active': String(isActive),
          hidden: !isActive,
        },
        <div className="p-accordioncontent-wrapper">
          <div className="p-accordioncontent-content">
            {isActive && (
              <div className="baps-accordion-body">
                {divider && <span className="baps-accordion-divider" />}
                {children}
              </div>
            )}
          </div>
        </div>
      )
    );
  }
);
BapsAccordionPanel.displayName = 'BapsAccordionPanel';
