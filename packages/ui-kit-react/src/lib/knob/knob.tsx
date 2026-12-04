'use client';

import {
  createElement,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type PointerEvent,
  type ReactElement,
  type Ref,
} from 'react';

export type BapsKnobBrand = 'mybky' | 'sampark';

type NativeProps = Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'>;

export type BapsKnobProps = NativeProps & {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Diameter in px. */
  size?: number;
  strokeWidth?: number;
  showValue?: boolean;
  /** Text in the middle; `{value}` is replaced, e.g. `{value}%`. */
  valueTemplate?: string;
  valueColor?: string;
  rangeColor?: string;
  textColor?: string;
  readOnly?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  brand?: BapsKnobBrand;
  ref?: Ref<HTMLDivElement>;
};

/* Geometry and value mapping ported from PrimeNG Knob (primeng-knob.mjs). */
const RADIUS = 40;
const MID = 50;
const MIN_RAD = (4 * Math.PI) / 3;
const MAX_RAD = -Math.PI / 3;

const mapRange = (x: number, inMin: number, inMax: number, outMin: number, outMax: number) =>
  ((x - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;

const point = (rad: number) => [MID + Math.cos(rad) * RADIUS, MID - Math.sin(rad) * RADIUS] as const;

/** The two SVG arcs for a value, exactly as PrimeNG draws them. */
export function knobPaths(value: number, min: number, max: number): { range: string; value: string } {
  const zero = mapRange(min > 0 && max > 0 ? min : 0, min, max, MIN_RAD, MAX_RAD);
  const val = mapRange(value, min, max, MIN_RAD, MAX_RAD);
  const [minX, minY] = point(MIN_RAD);
  const [maxX, maxY] = point(MAX_RAD);
  const [zx, zy] = point(zero);
  const [vx, vy] = point(val);
  const largeArc = Math.abs(zero - val) < Math.PI ? 0 : 1;
  const sweep = val > zero ? 0 : 1;
  return {
    range: `M ${minX} ${minY} A ${RADIUS} ${RADIUS} 0 1 1 ${maxX} ${maxY}`,
    value: `M ${zx} ${zy} A ${RADIUS} ${RADIUS} 0 ${largeArc} ${sweep} ${vx} ${vy}`,
  };
}

/** Round dial for a number in a range, using the shared p-knob markup and BAPS skin. */
export function BapsKnob({
  value: controlled,
  defaultValue,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  size = 100,
  strokeWidth = 14,
  showValue = true,
  valueTemplate = '{value}',
  valueColor = 'var(--p-knob-value-background, var(--baps-knob-value))',
  rangeColor = 'var(--p-knob-range-background, var(--baps-knob-range))',
  textColor = 'var(--p-knob-text-color, var(--baps-knob-text))',
  readOnly = false,
  disabled = false,
  ariaLabel,
  ariaLabelledBy,
  brand = 'mybky',
  className,
  ref,
  ...nativeProps
}: BapsKnobProps): ReactElement {
  const [uncontrolled, setUncontrolled] = useState<number | undefined>(defaultValue);
  const current = controlled ?? uncontrolled ?? min;
  const dragging = useRef(false);
  const locked = disabled || readOnly;

  const commit = (next: number) => {
    const clamped = Math.min(max, Math.max(min, next));
    if (controlled === undefined) setUncontrolled(clamped);
    onValueChange?.(clamped);
  };

  // Same angle → value rule as PrimeNG's updateValue/updateModel.
  const fromPointer = (event: PointerEvent<SVGSVGElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const angle = Math.atan2(size / 2 - (event.clientY - box.top), event.clientX - box.left - size / 2);
    const start = -Math.PI / 2 - Math.PI / 6;
    let mapped: number;
    if (angle > MAX_RAD) mapped = mapRange(angle, MIN_RAD, MAX_RAD, min, max);
    else if (angle < start) mapped = mapRange(angle + 2 * Math.PI, MIN_RAD, MAX_RAD, min, max);
    else return;
    commit(Math.round((mapped - min) / step) * step + min);
  };

  const onKeyDown = (event: KeyboardEvent<SVGSVGElement>) => {
    if (locked) return;
    const moves: Record<string, number> = {
      ArrowRight: current + 1,
      ArrowUp: current + 1,
      ArrowLeft: current - 1,
      ArrowDown: current - 1,
      Home: min,
      End: max,
      PageUp: current + 10,
      PageDown: current - 10,
    };
    const next = moves[event.code];
    if (next !== undefined) {
      event.preventDefault();
      commit(next);
    }
  };

  const paths = knobPaths(current, min, max);

  return createElement(
    'baps-knob',
    { className: brand === 'sampark' ? 'baps-sampark' : undefined },
    <div
      {...nativeProps}
      ref={ref}
      className={['p-component p-knob', disabled && 'p-disabled', className].filter(Boolean).join(' ')}
    >
      <svg
        viewBox="0 0 100 100"
        role="slider"
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={current}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-readonly={readOnly || undefined}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : 0}
        style={{ width: size, height: size }}
        onKeyDown={onKeyDown}
        onPointerDown={(event) => {
          if (locked) return;
          dragging.current = true;
          event.currentTarget.setPointerCapture?.(event.pointerId);
          fromPointer(event);
        }}
        onPointerMove={(event) => {
          if (dragging.current) fromPointer(event);
        }}
        onPointerUp={() => {
          dragging.current = false;
        }}
      >
        <path className="p-knob-range" d={paths.range} strokeWidth={strokeWidth} stroke={rangeColor} />
        <path className="p-knob-value" d={paths.value} strokeWidth={strokeWidth} stroke={valueColor} />
        {showValue && (
          <text textAnchor="middle" className="p-knob-text" x="50" y="57" fill={textColor}>
            {valueTemplate.replace('{value}', String(current))}
          </text>
        )}
      </svg>
    </div>,
  );
}
