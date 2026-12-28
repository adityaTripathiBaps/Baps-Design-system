import {
  createElement,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
  type RefObject,
  type MouseEvent as ReactMouseEvent,
  type FocusEvent as ReactFocusEvent,
  forwardRef,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  cloneElement,
  isValidElement,
} from 'react';
import { createPortal } from 'react-dom';

export interface BapsTooltipProps extends HTMLAttributes<HTMLDivElement> {
  content?: string;
  tooltipTitle?: string;
  tooltipLinkLabel?: string;
  tooltipPosition?: 'top' | 'bottom' | 'left' | 'right';
  /** Where the arrow sits on its edge, as bapsTooltip's tooltipAlign. */
  tooltipAlign?: 'start' | 'center' | 'end';
  /** false hides the arrow (Untitled Arrow=None), as bapsTooltip's tooltipArrow. */
  tooltipArrow?: boolean;
  /** 'light': Untitled's white tooltip for short text, as bapsTooltip's tooltipTheme. */
  tooltipTheme?: 'dark' | 'light';
  brand?: 'mybky' | 'sampark';
  children: ReactNode;
}

const joinClassNames = (
  ...names: Array<string | false | null | undefined>
): string => names.filter(Boolean).join(' ');

/** Props the tooltip adds to a single-element trigger. */
interface TriggerProps {
  ref?: Ref<HTMLElement>;
  onMouseEnter?: (event: ReactMouseEvent<HTMLElement>) => void;
  onMouseLeave?: (event: ReactMouseEvent<HTMLElement>) => void;
  onFocus?: (event: ReactFocusEvent<HTMLElement>) => void;
  onBlur?: (event: ReactFocusEvent<HTMLElement>) => void;
  'aria-describedby'?: string | undefined;
}

const assignRef = <T,>(ref: Ref<T> | undefined, value: T | null) => {
  if (typeof ref === 'function') ref(value);
  else if (ref) (ref as RefObject<T | null>).current = value;
};

/*
 * Placement follows PrimeNG's Tooltip: the overlay sits flush against the
 * host and its own gutter padding makes the gap (_tooltip.scss); the arrow
 * is placed by CSS. Classes match what bapsTooltip passes PrimeNG, so the
 * same partials dress both frameworks: .baps-tooltip-sampark for the rich
 * Sampark card, .baps-sampark for the Sampark bubble, and
 * .baps-tooltip-align-* for the arrow.
 */
export const BapsTooltip = forwardRef<HTMLDivElement, BapsTooltipProps>(
  (
    {
      content,
      tooltipTitle,
      tooltipLinkLabel,
      tooltipPosition = 'top',
      tooltipAlign = 'center',
      tooltipArrow = true,
      tooltipTheme = 'dark',
      brand = 'mybky',
      className,
      id,
      children,
      ...nativeProps
    },
    ref
  ) => {
    const [visible, setVisible] = useState(false);
    const [coords, setCoords] = useState({ left: -999, top: -999 });
    const targetRef = useRef<HTMLElement | null>(null);
    const tooltipRef = useRef<HTMLDivElement | null>(null);
    const generatedId = useId();
    const tooltipId = id ?? `${generatedId}-tooltip`;

    const isRich = !!tooltipTitle;

    useLayoutEffect(() => {
      const target = targetRef.current;
      const tip = tooltipRef.current;
      if (!visible || !target || !tip) return;
      const host = target.getBoundingClientRect();
      const width = tip.offsetWidth;
      const height = tip.offsetHeight;
      const left = host.left + window.scrollX;
      const top = host.top + window.scrollY;
      switch (tooltipPosition) {
        case 'top':
          setCoords({ left: left + (host.width - width) / 2, top: top - height });
          break;
        case 'bottom':
          setCoords({ left: left + (host.width - width) / 2, top: top + host.height });
          break;
        case 'left':
          setCoords({ left: left - width, top: top + (host.height - height) / 2 });
          break;
        case 'right':
          setCoords({ left: left + host.width, top: top + (host.height - height) / 2 });
          break;
      }
    }, [visible, tooltipPosition, content, tooltipTitle, tooltipLinkLabel]);

    // WCAG 1.4.13: dismissable without moving the pointer, as PrimeNG's
    // hideOnEscape does.
    useEffect(() => {
      if (!visible) return;
      const onKey = (event: KeyboardEvent) => {
        if (event.key === 'Escape') setVisible(false);
      };
      document.addEventListener('keydown', onKey);
      return () => document.removeEventListener('keydown', onKey);
    }, [visible]);

    const show = () => setVisible(true);
    const hide = () => setVisible(false);

    let triggerElement: ReactNode;
    if (isValidElement<TriggerProps>(children)) {
      const own = children.props;
      // React 19 passes ref as a prop.
      const ownRef = own.ref;
      triggerElement = cloneElement(children, {
        ref: (node: HTMLElement | null) => {
          targetRef.current = node;
          assignRef(ownRef, node);
        },
        onMouseEnter: (event) => {
          own.onMouseEnter?.(event);
          show();
        },
        onMouseLeave: (event) => {
          own.onMouseLeave?.(event);
          hide();
        },
        onFocus: (event) => {
          own.onFocus?.(event);
          show();
        },
        onBlur: (event) => {
          own.onBlur?.(event);
          hide();
        },
        'aria-describedby': joinClassNames(own['aria-describedby'], visible && tooltipId) || undefined,
      });
    } else {
      triggerElement = (
        <span
          ref={(node) => {
            targetRef.current = node;
          }}
          onMouseEnter={show}
          onMouseLeave={hide}
          onFocus={show}
          onBlur={hide}
          aria-describedby={visible ? tooltipId : undefined}
          style={{ display: 'inline-block' }}
        >
          {children}
        </span>
      );
    }

    const tooltipContent = (
      <div
        {...nativeProps}
        ref={(node) => {
          tooltipRef.current = node;
          assignRef(ref, node);
        }}
        id={tooltipId}
        className={joinClassNames(
          'p-tooltip p-component',
          `p-tooltip-${tooltipPosition}`,
          isRich && brand === 'sampark' && 'baps-tooltip-sampark',
          brand === 'sampark' && 'baps-sampark',
          tooltipAlign !== 'center' && `baps-tooltip-align-${tooltipAlign}`,
          !tooltipArrow && 'baps-tooltip-no-arrow',
          tooltipTheme === 'light' && 'baps-tooltip-light',
          isRich && content && 'baps-tooltip-rich',
          className
        )}
        style={{ ...nativeProps.style, left: coords.left, top: coords.top, zIndex: 1100 }}
        role="tooltip"
        data-pc-section="root"
        data-baps-framework="react"
      >
        <div className="p-tooltip-arrow" data-pc-section="arrow" />
        <div className="p-tooltip-text" data-pc-section="text">
          {isRich ? (
            <>
              <span className="baps-tooltip-title">{tooltipTitle}</span>
              {content && <span className="baps-tooltip-text">{content}</span>}
              {tooltipLinkLabel && (
                <span className="baps-tooltip-link">
                  {tooltipLinkLabel} <span className="baps-tooltip-link-arrow">&#8594;</span>
                </span>
              )}
            </>
          ) : (
            content
          )}
        </div>
      </div>
    );

    return (
      <>
        {triggerElement}
        {visible &&
          createPortal(
            createElement(
              'baps-tooltip',
              { className: joinClassNames(brand === 'sampark' && 'baps-ds-sampark') || undefined },
              tooltipContent
            ),
            document.body
          )}
      </>
    );
  }
);
BapsTooltip.displayName = 'BapsTooltip';
