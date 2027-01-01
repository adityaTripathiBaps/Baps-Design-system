import {
  createElement,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactElement,
  type Ref,
} from 'react';

import { BapsColorPickerPanel } from '../color-picker/color-swatches.js';

export type BapsGradientPickerBrand = 'mybky' | 'sampark';

/** One colour stop: any CSS colour (a token reference stays one) at 0-100%. */
export interface BapsGradientStop {
  color: string;
  position: number;
}

/** The two stops a picker starts with: the brand accent fading to its palest step. */
export function bapsGradientDefaultStops(brand: BapsGradientPickerBrand): BapsGradientStop[] {
  return brand === 'sampark'
    ? [
        { color: 'var(--color-sampark-primary-80)', position: 0 },
        { color: 'var(--color-sampark-primary-10)', position: 100 },
      ]
    : [
        { color: 'var(--color-mybky-blue-700)', position: 0 },
        { color: 'var(--color-mybky-blue-100)', position: 100 },
      ];
}

/** Untitled's four gradient types. `angle` applies to linear and angular only. */
export type BapsGradientType = 'linear' | 'radial' | 'angular' | 'diamond';

export const BAPS_GRADIENT_TYPES: readonly BapsGradientType[] = ['linear', 'radial', 'angular', 'diamond'];

const DIAMOND_CORNERS = ['top left', 'top right', 'bottom left', 'bottom right'] as const;

const TYPE_LABELS: Record<BapsGradientType, string> = {
  linear: 'Linear',
  radial: 'Radial',
  angular: 'Angular',
  diamond: 'Diamond',
};

/**
 * The CSS for a set of stops, sorted by position: a value for the
 * `background` property. Diamond is four "to corner" linear gradients, one
 * per quadrant, because CSS has no diamond gradient. Same as Angular's.
 */
export function bapsGradientCss(
  stops: readonly BapsGradientStop[],
  angle = 90,
  type: BapsGradientType = 'linear',
): string {
  const list = [...stops]
    .sort((a, b) => a.position - b.position)
    .map((s) => `${s.color} ${Math.round(s.position)}%`)
    .join(', ');
  if (type === 'radial') return `radial-gradient(circle, ${list})`;
  if (type === 'angular') return `conic-gradient(from ${Math.round(angle)}deg, ${list})`;
  if (type === 'diamond') {
    return DIAMOND_CORNERS.map((c) => `linear-gradient(to ${c}, ${list}) ${c} / 50% 50% no-repeat`).join(', ');
  }
  return `linear-gradient(${Math.round(angle)}deg, ${list})`;
}

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

export interface BapsGradientPickerProps {
  stops?: BapsGradientStop[];
  defaultStops?: BapsGradientStop[];
  onStopsChange?: (stops: BapsGradientStop[]) => void;
  /** Degrees, 0-360. */
  angle?: number;
  defaultAngle?: number;
  onAngleChange?: (angle: number) => void;
  type?: BapsGradientType;
  defaultType?: BapsGradientType;
  onTypeChange?: (type: BapsGradientType) => void;
  /** Show the Linear / Radial / Angular / Diamond buttons. */
  showType?: boolean;
  /** The CSS string after every change. */
  onCssChange?: (css: string) => void;
  /** Colours offered for the selected stop. Empty: the minimal picker. */
  swatches?: readonly string[];
  /** Adds Add / Remove stop and click-to-add on the track. */
  multiStop?: boolean;
  showCss?: boolean;
  ariaLabel?: string;
  disabled?: boolean;
  className?: string;
  brand?: BapsGradientPickerBrand;
  ref?: Ref<HTMLElement>;
}

/** Gradient editor (linear, radial, angular, diamond); same markup and CSS as Angular's baps-gradient-picker. */
export function BapsGradientPicker({
  stops,
  defaultStops,
  onStopsChange,
  angle,
  defaultAngle = 90,
  onAngleChange,
  type,
  defaultType = 'linear',
  onTypeChange,
  showType = false,
  onCssChange,
  swatches = [],
  multiStop = false,
  showCss = true,
  ariaLabel = 'Gradient',
  disabled = false,
  className,
  brand = 'mybky',
  ref,
}: BapsGradientPickerProps): ReactElement {
  const [ownStops, setOwnStops] = useState<BapsGradientStop[]>(defaultStops ?? []);
  const [ownAngle, setOwnAngle] = useState(defaultAngle);
  const [ownType, setOwnType] = useState<BapsGradientType>(defaultType);
  const [selected, setSelected] = useState(0);
  const [copied, setCopied] = useState(false);
  const dragging = useRef(false);
  const angleId = `${useId()}-angle`;

  const given = stops ?? ownStops;
  const current = given.length ? given : bapsGradientDefaultStops(brand);
  const deg = angle ?? ownAngle;
  const kind = type ?? ownType;
  const css = bapsGradientCss(current, deg, kind);

  const update = (next: BapsGradientStop[]) => {
    setOwnStops(next);
    setCopied(false);
    onStopsChange?.(next);
    onCssChange?.(bapsGradientCss(next, deg, kind));
  };
  const setType = (next: BapsGradientType) => {
    setOwnType(next);
    setCopied(false);
    onTypeChange?.(next);
    onCssChange?.(bapsGradientCss(current, deg, next));
  };
  const setPosition = (i: number, position: number) => {
    const p = clamp(Math.round(position), 0, 100);
    update(current.map((s, j) => (j === i ? { ...s, position: p } : s)));
  };
  const setAngle = (value: number) => {
    if (Number.isNaN(value)) return;
    const next = clamp(Math.round(value), 0, 360);
    setOwnAngle(next);
    onAngleChange?.(next);
    onCssChange?.(bapsGradientCss(current, next, kind));
  };
  const addStop = (position?: number) => {
    const from = current[selected] ?? current[0];
    if (!from) return;
    let p = position;
    if (p === undefined) {
      const right = current.filter((s) => s.position > from.position).sort((a, b) => a.position - b.position)[0];
      p = right ? (from.position + right.position) / 2 : (from.position + 100) / 2;
    }
    update([...current, { color: from.color, position: clamp(Math.round(p), 0, 100) }]);
    setSelected(current.length);
  };
  const removeStop = (i: number) => {
    if (current.length <= 2) return;
    update(current.filter((_, j) => j !== i));
    setSelected((s) => Math.max(0, Math.min(s, current.length - 2)));
  };
  const positionAt = (clientX: number, track: Element) => {
    const r = track.getBoundingClientRect();
    return r.width ? ((clientX - r.left) / r.width) * 100 : 0;
  };
  const stopKey = (event: ReactKeyboardEvent<HTMLButtonElement>, i: number) => {
    const stop = current[i];
    if (!stop) return;
    const pos = stop.position;
    const step = event.shiftKey ? 10 : 1;
    const next: Record<string, number> = {
      ArrowLeft: pos - step,
      ArrowDown: pos - step,
      ArrowRight: pos + step,
      ArrowUp: pos + step,
      Home: 0,
      End: 100,
    };
    const target = next[event.key];
    if (target !== undefined) {
      event.preventDefault();
      setSelected(i);
      setPosition(i, target);
    } else if ((event.key === 'Delete' || event.key === 'Backspace') && multiStop) {
      event.preventDefault();
      removeStop(i);
    }
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(css);
      setCopied(true);
    } catch {
      /* No clipboard permission: the CSS stays selectable in the output. */
    }
  };

  return createElement(
    'baps-gradient-picker',
    { ref, className: [brand === 'sampark' && 'baps-sampark', className].filter(Boolean).join(' ') || undefined },
    <div className="baps-gradient-picker__card" role="group" aria-label={ariaLabel}>
      <div className="baps-gradient-picker__preview" style={{ background: css }} aria-hidden="true" />
      <div className="baps-gradient-picker__track-row">
        <div
          className="baps-gradient-picker__track"
          style={{ backgroundImage: bapsGradientCss(current, 90) }}
          onClick={(e) => {
            if (multiStop && !disabled) addStop(positionAt(e.clientX, e.currentTarget));
          }}
        >
          {current.map((stop, i) => (
            <button
              key={i}
              type="button"
              role="slider"
              className={['baps-gradient-picker__stop', i === selected && 'baps-gradient-picker__stop--selected']
                .filter(Boolean)
                .join(' ')}
              style={{ left: `${stop.position}%` }}
              aria-label={`Stop ${i + 1} position`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={stop.position}
              aria-valuetext={`${stop.position}%`}
              disabled={disabled}
              onClick={(e) => {
                e.stopPropagation();
                setSelected(i);
              }}
              onKeyDown={(e) => stopKey(e, i)}
              onPointerDown={(e: ReactPointerEvent<HTMLButtonElement>) => {
                if (disabled) return;
                setSelected(i);
                dragging.current = true;
                e.currentTarget.setPointerCapture?.(e.pointerId);
              }}
              onPointerMove={(e) => {
                const track = e.currentTarget.parentElement;
                if (dragging.current && track) setPosition(i, positionAt(e.clientX, track));
              }}
              onPointerUp={() => {
                dragging.current = false;
              }}
            >
              <span style={{ background: stop.color }} />
            </button>
          ))}
        </div>
      </div>
      {showType && (
        <div className="baps-gradient-picker__row" role="group" aria-label="Gradient type">
          {BAPS_GRADIENT_TYPES.map((t) => (
            <button
              key={t}
              type="button"
              className="baps-gradient-picker__action"
              aria-pressed={t === kind}
              disabled={disabled}
              onClick={() => setType(t)}
            >
              {TYPE_LABELS[t]}
            </button>
          ))}
        </div>
      )}
      {(kind === 'linear' || kind === 'angular') && (
      <div className="baps-gradient-picker__row">
        <label className="baps-gradient-picker__label" htmlFor={angleId}>
          Angle
        </label>
        <input
          className="baps-gradient-picker__range"
          type="range"
          min={0}
          max={360}
          aria-label="Angle, degrees"
          disabled={disabled}
          value={deg}
          onChange={(e) => setAngle(e.currentTarget.valueAsNumber)}
        />
        <span className="baps-gradient-picker__field baps-gradient-picker__angle">
          <input
            type="number"
            min={0}
            max={360}
            id={angleId}
            disabled={disabled}
            value={deg}
            onChange={(e) => setAngle(e.currentTarget.valueAsNumber)}
          />
          <span aria-hidden="true">°</span>
        </span>
      </div>
      )}
      {multiStop && (
        <div className="baps-gradient-picker__row">
          <button type="button" className="baps-gradient-picker__action" disabled={disabled} onClick={() => addStop()}>
            Add stop
          </button>
          <button
            type="button"
            className="baps-gradient-picker__action"
            disabled={disabled || current.length <= 2}
            onClick={() => removeStop(selected)}
          >
            Remove stop
          </button>
        </div>
      )}
      <BapsColorPickerPanel
        mode={swatches.length ? 'swatch' : 'minimal'}
        swatches={swatches}
        value={current[selected]?.color ?? null}
        brand={brand}
        disabled={disabled}
        ariaLabel={`Stop ${selected + 1} colour`}
        onChange={(color) => update(current.map((s, i) => (i === selected ? { ...s, color } : s)))}
      />
      {showCss && (
        <div className="baps-gradient-picker__output">
          <output className="baps-gradient-picker__css" aria-label="Gradient CSS">
            {css}
          </output>
          <button type="button" className="baps-gradient-picker__action" onClick={copy}>
            {copied ? 'Copied' : 'Copy CSS'}
          </button>
        </div>
      )}
    </div>,
  );
}

BapsGradientPicker.displayName = 'BapsGradientPicker';
