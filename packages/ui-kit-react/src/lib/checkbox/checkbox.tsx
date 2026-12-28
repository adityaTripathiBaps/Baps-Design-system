import {
  createElement,
  type ChangeEvent,
  type InputHTMLAttributes,
  type MouseEvent,
  type ReactElement,
  type Ref,
} from 'react';
import { BapsIcon } from '../icon/icon.js';

export type BapsCheckboxSize = 'small' | 'large';
export type BapsCheckboxBrand = 'mybky' | 'sampark';
export type BapsCheckboxVariant = 'outlined' | 'filled';
/** circle: Untitled UI "Check circle", filled accent with a white tick when checked. */
export type BapsCheckboxShape = 'square' | 'circle';

type BapsCheckboxNativeProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'id' | 'size' | 'type'
>;

type BapsCheckboxLabelProps =
  | { label: string; id: string; hint?: string }
  | { label?: undefined; id?: string; hint?: undefined };

export type BapsCheckboxProps = BapsCheckboxNativeProps &
  BapsCheckboxLabelProps & {
    checkboxSize?: BapsCheckboxSize;
    shape?: BapsCheckboxShape;
    brand?: BapsCheckboxBrand;
    variant?: BapsCheckboxVariant;
    indeterminate?: boolean;
    readOnly?: boolean;
    rootClassName?: string;
    ref?: Ref<HTMLInputElement>;
  };

/** Native checkbox input with BAPS visual states and mixed-state semantics. */
export function BapsCheckbox({
  label,
  hint,
  checkboxSize = 'small',
  shape = 'square',
  brand = 'mybky',
  variant,
  indeterminate = false,
  readOnly = false,
  rootClassName,
  className,
  id,
  checked,
  defaultChecked,
  disabled = false,
  onChange,
  onClick,
  ref,
  'aria-describedby': describedBy,
  ...nativeProps
}: BapsCheckboxProps): ReactElement {
  const hintId = label && hint ? `${id}-hint` : undefined;
  const initiallyChecked = checked ?? defaultChecked ?? false;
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

  const content = (
    <span
      className={
        hintId
          ? 'baps-checkbox-wrapper baps-checkbox-has-hint'
          : 'baps-checkbox-wrapper'
      }
    >
      <span
        className={[
          'p-checkbox',
          'p-component',
          initiallyChecked && 'p-checkbox-checked',
          indeterminate && 'p-checkbox-indeterminate',
          disabled && 'p-disabled',
          variant === 'filled' && 'p-variant-filled',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <input
          {...nativeProps}
          ref={ref}
          id={id}
          type="checkbox"
          checked={checked}
          defaultChecked={defaultChecked}
          disabled={disabled}
          readOnly={readOnly}
          aria-checked={indeterminate ? 'mixed' : checked}
          aria-readonly={readOnly || undefined}
          aria-describedby={
            [describedBy, hintId].filter(Boolean).join(' ') || undefined
          }
          onClick={handleClick}
          onChange={handleChange}
          className={['p-checkbox-input', className].filter(Boolean).join(' ')}
        />
        <span className="p-checkbox-box" aria-hidden="true">
          <BapsIcon
            name="check"
            size="inherit"
            className="p-checkbox-icon p-checkbox-icon-check"
          />
          <BapsIcon
            name="minus"
            size="inherit"
            className="p-checkbox-icon p-checkbox-icon-minus"
          />
        </span>
      </span>
      {label && (
        <label
          htmlFor={id}
          className={
            disabled ? 'p-checkbox-label p-disabled' : 'p-checkbox-label'
          }
        >
          {label}
        </label>
      )}
      {hintId && (
        <span className="baps-checkbox-hint" id={hintId}>
          {hint}
        </span>
      )}
    </span>
  );

  return createElement(
    'baps-checkbox',
    {
      className: [
        brand === 'sampark' && 'baps-sampark',
        checkboxSize === 'large' && 'baps-checkbox-lg',
        shape === 'circle' && 'baps-checkbox-circle',
        rootClassName,
      ]
        .filter(Boolean)
        .join(' '),
    },
    content,
  );
}

BapsCheckbox.displayName = 'BapsCheckbox';
