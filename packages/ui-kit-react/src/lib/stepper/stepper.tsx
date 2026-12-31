import {
  type HTMLAttributes,
  type ReactNode,
  Children,
  createContext,
  createElement,
  forwardRef,
  useCallback,
  useContext,
  useId,
  useMemo,
  useState,
} from 'react';
import { BapsIcon, type BapsIconName } from '../icon/icon.js';
import { BapsOverlayBadge } from '../badge/overlay-badge.js';

/*
 * The kit's stepper skin (_stepper.scss) is keyed on the elements PrimeNG's
 * Angular stepper renders: `p-stepper`, `p-step-list`, `p-step`,
 * `p-stepper-separator`, `p-step-panels`, `p-step-panel`. This port renders
 * those same custom elements with the same classes and ARIA, so the one
 * stylesheet dresses both frameworks. With divs it rendered unstyled.
 */

export type StepperValue = string | number;

export interface BapsStepperContextValue {
  value: StepperValue;
  linear: boolean;
  onValueChange: (value: StepperValue) => void;
  brand: 'mybky' | 'sampark';
  railPosition: 'top' | 'bottom';
  id: string;
}

const BapsStepperContext = createContext<BapsStepperContextValue | null>(null);

/** Whether a step is the last in its list: PrimeNG draws no separator after it. */
const BapsStepLastContext = createContext(false);

function useStepperContext() {
  const context = useContext(BapsStepperContext);
  if (!context) {
    throw new Error('Stepper components must be rendered within a BapsStepper');
  }
  return context;
}

const joinClassNames = (
  ...names: Array<string | false | null | undefined>
): string => names.filter(Boolean).join(' ');

// --- Root ---

export interface BapsStepperProps
  extends Omit<HTMLAttributes<HTMLElement>, 'onChange' | 'defaultValue'> {
  value?: StepperValue;
  defaultValue?: StepperValue;
  onValueChange?: (value: StepperValue) => void;
  brand?: 'mybky' | 'sampark';
  /** Only the current step can be clicked: the same rule as PrimeNG's `linear`. */
  linear?: boolean;
  railPosition?: 'top' | 'bottom';
  children: ReactNode;
}

export const BapsStepper = forwardRef<HTMLElement, BapsStepperProps>(
  (
    {
      value,
      defaultValue,
      onValueChange,
      brand = 'mybky',
      linear = false,
      railPosition = 'top',
      id: providedId,
      className,
      children,
      ...nativeProps
    },
    ref
  ) => {
    const generatedId = useId();
    const id = providedId ?? `baps-stepper-${generatedId.replace(/:/g, '')}`;
    const [uncontrolledValue, setUncontrolledValue] = useState<StepperValue>(
      defaultValue ?? ''
    );

    const isControlled = value !== undefined;
    const currentValue = isControlled ? value : uncontrolledValue;

    const handleValueChange = useCallback(
      (newValue: StepperValue) => {
        if (!isControlled) setUncontrolledValue(newValue);
        onValueChange?.(newValue);
      },
      [isControlled, onValueChange]
    );

    const contextValue = useMemo(
      () => ({
        value: currentValue,
        linear,
        onValueChange: handleValueChange,
        brand,
        railPosition,
        id,
      }),
      [currentValue, linear, handleValueChange, brand, railPosition, id]
    );

    return (
      <BapsStepperContext.Provider value={contextValue}>
        {createElement(
          'p-stepper',
          {
            ...nativeProps,
            ref,
            id,
            // The tablist is the step list, which holds the tabs; the root also
            // holds the panels, which a tablist may not own.
            // Opts into the frame PrimeNG's preset gives Angular (_stepper.scss).
            'data-baps-framework': 'react',
            className: joinClassNames(
              'p-component p-stepper',
              brand === 'sampark' && 'baps-sampark',
              className
            ),
          },
          children
        )}
      </BapsStepperContext.Provider>
    );
  }
);
BapsStepper.displayName = 'BapsStepper';

// --- StepList ---

export interface BapsStepListProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
}

export const BapsStepList = forwardRef<HTMLElement, BapsStepListProps>(
  ({ className, children, ...nativeProps }, ref) => {
    const steps = Children.toArray(children);
    return createElement(
      'p-step-list',
      {
        ...nativeProps,
        ref,
        role: 'tablist',
        className: joinClassNames('p-steplist', className),
      },
      steps.map((step, i) => (
        <BapsStepLastContext.Provider
          key={i}
          value={i === steps.length - 1}
        >
          {step}
        </BapsStepLastContext.Provider>
      ))
    );
  }
);
BapsStepList.displayName = 'BapsStepList';

// --- Step ---

export interface BapsStepProps
  extends Omit<HTMLAttributes<HTMLElement>, 'value'> {
  value: StepperValue;
  label?: string;
  /** With an icon the step renders the icon rail; without, PrimeNG's number and title. */
  icon?: BapsIconName;
  status?: 'completed' | 'in-progress' | 'invalid';
  /** The red dot on the icon slot. The numbered shape has none. */
  required?: boolean;
  locked?: boolean;
  disabled?: boolean;
  /** The number shown in the numbered shape. Defaults to `value`. */
  index?: number;
}

export const BapsStep = forwardRef<HTMLElement, BapsStepProps>(
  (
    {
      value,
      label,
      icon,
      status,
      required = false,
      locked = false,
      disabled = false,
      index,
      className,
      children,
      ...nativeProps
    },
    ref
  ) => {
    const { value: activeValue, linear, onValueChange, id } =
      useStepperContext();
    const isLast = useContext(BapsStepLastContext);

    const isActive = activeValue === value && !locked;
    // PrimeNG's isStepDisabled: every step but the open one, when linear.
    const isStepDisabled = !isActive && (linear || disabled);
    const stepId = `${id}_step_${value}`;
    const panelId = `${id}_steppanel_${value}`;
    const text = label ?? children;

    const activate = () => {
      if (!isStepDisabled) onValueChange(value);
    };

    const separator = isLast
      ? null
      : createElement('p-stepper-separator', {
          className: 'p-stepper-separator',
        });

    let body: ReactNode;
    if (icon) {
      // active > status; locked rides along. Same order as the Angular wrapper.
      const btnClass = joinClassNames(
        'baps-step__btn',
        isActive
          ? 'baps-step__btn--active'
          : status && `baps-step__btn--${status}`,
        locked && 'baps-step__btn--locked'
      );
      body = (
        <>
          <span className="baps-step__connector"></span>
          <span className="baps-step">
            <span className="baps-step__icon-wrap">
              <BapsOverlayBadge
                className="p-overlaybadge"
                severity="danger"
                badgeSize="small"
                badgeDisabled={!required}
              >
                <button
                  type="button"
                  role="tab"
                  className={btnClass}
                  disabled={locked}
                  id={stepId}
                  aria-controls={panelId}
                  aria-selected={isActive}
                  aria-label={label}
                  aria-current={isActive ? 'step' : undefined}
                  onClick={activate}
                >
                  <BapsIcon
                    className="baps-step__icon"
                    name={icon}
                    size={isActive ? 32 : 24}
                  />
                </button>
              </BapsOverlayBadge>
            </span>
            <span className="baps-step__label">{label}</span>
          </span>
          <span className="baps-step__connector"></span>
        </>
      );
    } else {
      body = (
        <button
          type="button"
          className="p-step-header"
          tabIndex={isStepDisabled ? -1 : 0}
          id={stepId}
          role="tab"
          aria-controls={panelId}
          aria-selected={isActive}
          aria-current={isActive ? 'step' : undefined}
          disabled={isStepDisabled}
          onClick={activate}
        >
          <span className="p-step-number">{index ?? value}</span>
          <span className="p-step-title">{text}</span>
        </button>
      );
    }

    return createElement(
      'p-step',
      {
        ...nativeProps,
        ref,
        // No role and no aria-current: either makes this a tablist child that
        // is not a tab. The tab button inside carries aria-current.
        'data-p-active': String(isActive),
        'data-p-disabled': String(isStepDisabled),
        className: joinClassNames(
          'p-step',
          isActive && 'p-step-active',
          isStepDisabled && 'p-disabled',
          className
        ),
      },
      body,
      separator
    );
  }
);
BapsStep.displayName = 'BapsStep';

// --- StepPanels ---

export interface BapsStepPanelsProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
}

export const BapsStepPanels = forwardRef<HTMLElement, BapsStepPanelsProps>(
  ({ className, children, ...nativeProps }, ref) =>
    createElement(
      'p-step-panels',
      {
        ...nativeProps,
        ref,
        className: joinClassNames('p-steppanels', className),
      },
      children
    )
);
BapsStepPanels.displayName = 'BapsStepPanels';

// --- StepPanel ---

export interface BapsStepPanelProps
  extends Omit<HTMLAttributes<HTMLElement>, 'value'> {
  value: StepperValue;
  children: ReactNode;
}

export const BapsStepPanel = forwardRef<HTMLElement, BapsStepPanelProps>(
  ({ value, className, children, ...nativeProps }, ref) => {
    const { value: activeValue, id } = useStepperContext();
    if (activeValue !== value) return null;

    return createElement(
      'p-step-panel',
      {
        ...nativeProps,
        ref,
        role: 'tabpanel',
        id: `${id}_steppanel_${value}`,
        'aria-controls': `${id}_step_${value}`,
        'data-p-active': 'true',
        className: joinClassNames('p-steppanel', className),
      },
      <div className="p-steppanel-content-wrapper">
        <div className="p-steppanel-content">{children}</div>
      </div>
    );
  }
);
BapsStepPanel.displayName = 'BapsStepPanel';
