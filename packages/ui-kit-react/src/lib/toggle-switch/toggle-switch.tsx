import {
  createElement,
  type ChangeEvent,
  type InputHTMLAttributes,
  type MouseEvent,
  type ReactElement,
  type Ref,
} from 'react';

/** xl is Untitled UI's md toggle: 44x24, 20px thumb, 2px inset. */
export type BapsToggleSwitchSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type BapsToggleSwitchBrand = 'mybky' | 'sampark';

type BapsToggleSwitchNativeProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'id' | 'readOnly' | 'role' | 'size' | 'type'
>;
type BapsToggleSwitchLabelProps =
  | { label: string; id: string; hint?: string }
  | { label?: undefined; id?: string; hint?: undefined };

export type BapsToggleSwitchProps = BapsToggleSwitchNativeProps &
  BapsToggleSwitchLabelProps & {
    toggleSize?: BapsToggleSwitchSize;
    brand?: BapsToggleSwitchBrand;
    readOnly?: boolean;
    rootClassName?: string;
    ref?: Ref<HTMLInputElement>;
  };

/** Native checkbox switch using the shared BAPS track and thumb skin. */
export function BapsToggleSwitch({
  label,
  hint,
  toggleSize = 'md',
  brand = 'mybky',
  readOnly = false,
  rootClassName,
  className,
  id,
  disabled = false,
  onClick,
  onChange,
  ref,
  'aria-describedby': describedBy,
  ...nativeProps
}: BapsToggleSwitchProps): ReactElement {
  const hintId = label && hint ? `${id}-hint` : undefined;
  const handleClick = (event: MouseEvent<HTMLInputElement>) => {
    if (readOnly) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (!readOnly) onChange?.(event);
  };

  return createElement(
    'baps-toggleswitch',
    {
      // Host classes mirror Angular's, so the shared label and hint rules
      // in _switch.scss resolve the same brand and size for both.
      className:
        [
          brand === 'sampark' && 'baps-sampark',
          toggleSize === 'xl' && 'baps-switch-xl',
          rootClassName,
        ]
          .filter(Boolean)
          .join(' ') || undefined,
    },
    <span
      className={
        hintId ? 'baps-switch-wrapper baps-switch-has-hint' : 'baps-switch-wrapper'
      }
    >
      <span
        className={[
          'baps-toggle-switch',
          brand === 'sampark' && 'baps-sampark',
          toggleSize !== 'md' && `baps-toggle-switch--${toggleSize}`,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <input
          {...nativeProps}
          ref={ref}
          id={id}
          type="checkbox"
          role="switch"
          disabled={disabled}
          aria-readonly={readOnly || undefined}
          aria-describedby={
            [describedBy, hintId].filter(Boolean).join(' ') || undefined
          }
          className={['baps-toggle-switch__input', className]
            .filter(Boolean)
            .join(' ')}
          onClick={handleClick}
          onChange={handleChange}
        />
        <span className="baps-toggle-switch__track" aria-hidden="true">
          <span className="baps-toggle-switch__thumb" />
        </span>
      </span>
      {label && (
        <label
          htmlFor={id}
          className={
            disabled
              ? 'p-toggleswitch-label p-disabled'
              : 'p-toggleswitch-label'
          }
        >
          {label}
        </label>
      )}
      {hintId && (
        <span className="baps-switch-hint" id={hintId}>
          {hint}
        </span>
      )}
    </span>,
  );
}

BapsToggleSwitch.displayName = 'BapsToggleSwitch';
