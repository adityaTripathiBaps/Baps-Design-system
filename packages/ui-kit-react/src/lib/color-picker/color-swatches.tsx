'use client';

import {
  createElement,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactElement,
} from 'react';
import { type BapsHsb, type BapsRgb, hexToRgb, hsbToRgb, rgbToHsb } from './color-picker.js';

type Brand = 'mybky' | 'sampark';
const cx = (...names: Array<string | false | null | undefined>) => names.filter(Boolean).join(' ') || undefined;

/* ── Maths shared with Angular's color-math.ts ─────────────────────── */

export function rgbToHex({ r, g, b }: BapsRgb): string {
  return `#${[r, g, b].map((c) => Math.round(c).toString(16).padStart(2, '0')).join('')}`;
}

export type BapsColorPanelFormat = 'hex' | 'rgb' | 'hsl';

/** HSL: hue 0-360, saturation and lightness 0-100. */
export function rgbToHsl({ r, g, b }: BapsRgb): { h: number; s: number; l: number } {
  const [rr, gg, bb] = [r / 255, g / 255, b / 255];
  const max = Math.max(rr, gg, bb);
  const min = Math.min(rr, gg, bb);
  const l = (max + min) / 2;
  const d = max - min;
  if (!d) return { h: 0, s: 0, l: l * 100 };
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = max === rr ? ((gg - bb) / d) % 6 : max === gg ? (bb - rr) / d + 2 : (rr - gg) / d + 4;
  return { h: (h * 60 + 360) % 360, s: s * 100, l: l * 100 };
}

export function hslToRgb(h: number, s: number, l: number): BapsRgb {
  const k = (n: number) => (n + h / 30) % 12;
  const a = (s / 100) * Math.min(l / 100, 1 - l / 100);
  const f = (n: number) => Math.round(255 * (l / 100 - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1))));
  return { r: f(0), g: f(8), b: f(4) };
}

/** The text a format field shows for a hex colour. */
export function formatColor(hex: string, format: BapsColorPanelFormat): string {
  const rgb = hexToRgb(hex);
  if (format === 'rgb') return `${rgb.r}, ${rgb.g}, ${rgb.b}`;
  if (format === 'hsl') {
    const { h, s, l } = rgbToHsl(rgb);
    return `${Math.round(h)}, ${Math.round(s)}%, ${Math.round(l)}%`;
  }
  return hex.replace('#', '').toUpperCase();
}

/** A format field's text back to '#rrggbb', or null when it does not parse. */
export function parseColor(text: string, format: BapsColorPanelFormat): string | null {
  if (format === 'hex') {
    const hex = text.trim().replace('#', '');
    if (/^[0-9a-f]{3}$/i.test(hex)) return `#${hex.replace(/./g, '$&$&').toLowerCase()}`;
    return /^[0-9a-f]{6}$/i.test(hex) ? `#${hex.toLowerCase()}` : null;
  }
  const parts = text.replace(/%/g, '').split(/[\s,]+/).filter(Boolean).map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return null;
  const [a = 0, b = 0, c = 0] = parts;
  if (format === 'rgb') return [a, b, c].some((n) => n < 0 || n > 255) ? null : rgbToHex({ r: a, g: b, b: c });
  if (a < 0 || a > 360 || b < 0 || b > 100 || c < 0 || c > 100) return null;
  return rgbToHex(hslToRgb(a, b, c));
}

/** Resolve a var(--token) against `el` to the hex the page paints. */
export function resolveCssColor(value: string, el: Element | null): string {
  const token = /^var\((--[\w-]+)/.exec(value.trim());
  if (!token?.[1] || !el || typeof getComputedStyle !== 'function') return value;
  return getComputedStyle(el).getPropertyValue(token[1]).trim() || value;
}

/** "var(--color-mybky-blue-600)" reads as "mybky blue 600". */
export function swatchName(color: string): string {
  const token = /^var\(--color-([\w-]+)/.exec(color.trim());
  return token?.[1] ? token[1].replace(/-/g, ' ') : color;
}

/* ── Swatches ──────────────────────────────────────────────────────── */

export interface BapsColorSwatchesProps {
  /** CSS colour values; token references follow the brand and dark scheme. */
  colors: readonly string[];
  /** Accessible names, one per colour. Default: the token name. */
  labels?: readonly string[];
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string) => void;
  /** sm 24px · md 32px. */
  size?: 'sm' | 'md';
  /** Shows the Add button after the swatches; it calls onAdd. */
  addable?: boolean;
  addLabel?: string;
  onAdd?: () => void;
  ariaLabel?: string;
  disabled?: boolean;
  className?: string;
  brand?: Brand;
}

/**
 * Untitled UI saved / brand / gray swatches: a radio group of colour
 * swatches. Same markup as Angular's baps-color-swatches; color-picker.css.
 */
export function BapsColorSwatches({
  colors,
  labels,
  value,
  defaultValue = null,
  onChange,
  size = 'md',
  addable = false,
  addLabel = 'Add colour',
  onAdd,
  ariaLabel = 'Colours',
  disabled = false,
  className,
  brand = 'mybky',
}: BapsColorSwatchesProps): ReactElement {
  const [own, setOwn] = useState(defaultValue);
  const selected = value !== undefined ? value : own;
  const listRef = useRef<HTMLDivElement>(null);
  const focusIndex = Math.max(0, colors.indexOf(selected ?? ''));

  const select = (color: string) => {
    setOwn(color);
    onChange?.(color);
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = colors.length - 1;
    const keys: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowDown: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    const next = keys[event.key];
    const color = next === undefined ? undefined : colors[next];
    if (next === undefined || color === undefined) return;
    event.preventDefault();
    select(color);
    listRef.current?.querySelectorAll<HTMLElement>('.baps-color-swatches__swatch')[next]?.focus();
  };

  return createElement(
    'baps-color-swatches',
    { className: cx(brand === 'sampark' && 'baps-sampark', `baps-color-swatches--${size}`, className) },
    <div ref={listRef} className="baps-color-swatches__list" role="radiogroup" aria-label={ariaLabel}>
      {colors.map((color, i) => (
        <button
          key={color}
          type="button"
          role="radio"
          className={cx('baps-color-swatches__swatch', color === selected && 'baps-color-swatches__swatch--selected')}
          style={{ backgroundColor: color }}
          aria-checked={color === selected}
          aria-label={labels?.[i] ?? swatchName(color)}
          tabIndex={i === focusIndex ? 0 : -1}
          disabled={disabled}
          onClick={() => select(color)}
          onKeyDown={(e) => onKeyDown(e, i)}
        />
      ))}
      {addable && (
        <button type="button" className="baps-color-swatches__add" aria-label={addLabel} disabled={disabled} onClick={onAdd}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
      )}
    </div>,
  );
}
BapsColorSwatches.displayName = 'BapsColorSwatches';

/* ── Slider ────────────────────────────────────────────────────────── */

export interface BapsColorSliderProps {
  /** hue 0-360 degrees · alpha 0-100 percent. */
  channel?: 'hue' | 'alpha';
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  /** Alpha only: the opaque end of the track. Default the brand primary. */
  color?: string;
  /** Default "Hue" or "Transparency". */
  ariaLabel?: string;
  disabled?: boolean;
  className?: string;
  brand?: Brand;
}

/** Untitled UI hue / transparency slider: a native range input on a painted track. */
export function BapsColorSlider({
  channel = 'hue',
  value,
  defaultValue = 0,
  onChange,
  color,
  ariaLabel,
  disabled = false,
  className,
  brand = 'mybky',
}: BapsColorSliderProps): ReactElement {
  const [own, setOwn] = useState(defaultValue);
  const current = value ?? own;
  const style = color ? ({ '--baps-color-slider-color': color } as Record<string, string>) : undefined;
  return createElement(
    'baps-color-slider',
    { className: cx(brand === 'sampark' && 'baps-sampark', `baps-color-slider--${channel}`, className) },
    <input
      type="range"
      className="baps-color-slider__input"
      min={0}
      max={channel === 'hue' ? 360 : 100}
      step={1}
      value={current}
      disabled={disabled}
      aria-label={ariaLabel ?? (channel === 'hue' ? 'Hue' : 'Transparency')}
      aria-valuetext={channel === 'hue' ? `${current} degrees` : `${current}% opacity`}
      style={style}
      onChange={(e) => {
        const next = e.target.valueAsNumber;
        setOwn(next);
        onChange?.(next);
      }}
    />,
  );
}
BapsColorSlider.displayName = 'BapsColorSlider';

/* ── Panel ─────────────────────────────────────────────────────────── */

interface EyeDropperLike {
  open(): Promise<{ sRGBHex: string }>;
}
type EyeDropperCtor = new () => EyeDropperLike;
const eyeDropper = (): EyeDropperCtor | undefined =>
  typeof window === 'undefined' ? undefined : (window as unknown as { EyeDropper?: EyeDropperCtor }).EyeDropper;

export interface BapsColorPickerPanelProps {
  /** swatch: grid + preview + hex field · minimal: sliders + format field. */
  mode?: 'swatch' | 'minimal';
  /** Swatch mode: the colours in the grid. */
  swatches?: readonly string[];
  /** '#rrggbb', or one of `swatches`. */
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string) => void;
  /** Opacity, 0-100 (minimal mode). */
  alpha?: number;
  defaultAlpha?: number;
  onAlphaChange?: (alpha: number) => void;
  defaultFormat?: BapsColorPanelFormat;
  ariaLabel?: string;
  disabled?: boolean;
  className?: string;
  brand?: Brand;
}

/**
 * Untitled UI "Color swatch picker" and "Minimal picker" in pure code; same
 * markup as Angular's baps-color-picker-panel. The eye dropper renders only
 * where the browser has the EyeDropper API.
 */
export function BapsColorPickerPanel({
  mode = 'swatch',
  swatches = [],
  value,
  defaultValue = null,
  onChange,
  alpha,
  defaultAlpha = 100,
  onAlphaChange,
  defaultFormat = 'hex',
  ariaLabel = 'Colour picker',
  disabled = false,
  className,
  brand = 'mybky',
}: BapsColorPickerPanelProps): ReactElement {
  const hostRef = useRef<HTMLElement>(null);
  const [own, setOwn] = useState(defaultValue);
  const [ownAlpha, setOwnAlpha] = useState(defaultAlpha);
  const [format, setFormat] = useState<BapsColorPanelFormat>(defaultFormat);
  const [invalid, setInvalid] = useState(false);
  const [hsb, setHsb] = useState<BapsHsb | null>(null);
  const [canDrop] = useState(() => !!eyeDropper());
  // A token value resolves against the host, which exists after the first render.
  const [, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const current = value !== undefined ? value : own;
  const opacity = alpha ?? ownAlpha;

  const resolved = resolveCssColor(current ?? '', hostRef.current);
  const hex = /^#[0-9a-f]{6}$/i.test(resolved) ? resolved.toLowerCase() : '#000000';
  const base = hsb ?? rgbToHsb(hexToRgb(hex));

  const commit = (next: string, keepHsb: BapsHsb | null = null) => {
    setOwn(next);
    setHsb(keepHsb);
    setInvalid(false);
    onChange?.(next);
  };
  const commitAlpha = (next: number) => {
    if (Number.isNaN(next)) return;
    const clamped = Math.min(100, Math.max(0, Math.round(next)));
    setOwnAlpha(clamped);
    onAlphaChange?.(clamped);
  };
  const drop = async () => {
    const Ctor = eyeDropper();
    if (!Ctor) return;
    try {
      commit((await new Ctor().open()).sRGBHex);
    } catch {
      /* Escape cancels the eye dropper; keep the current colour. */
    }
  };

  return createElement(
    'baps-color-picker-panel',
    { ref: hostRef, className: cx(brand === 'sampark' && 'baps-sampark', `baps-color-picker-panel--${mode}`, className) },
    <div className="baps-color-picker-panel__card" role="group" aria-label={ariaLabel}>
      {mode === 'swatch' ? (
        <BapsColorSwatches
          colors={swatches}
          value={current}
          onChange={(c) => commit(c)}
          size="sm"
          ariaLabel="Swatches"
          disabled={disabled}
          brand={brand}
        />
      ) : (
        <>
          <div className="baps-color-picker-panel__row">
            <span className="baps-color-picker-panel__preview baps-color-picker-panel__preview--lg" aria-hidden="true">
              <span style={{ backgroundColor: current ?? undefined, opacity: opacity / 100 }} />
            </span>
            {canDrop && (
              <button
                type="button"
                className="baps-color-picker-panel__dropper"
                aria-label="Pick a colour from the screen"
                disabled={disabled}
                onClick={drop}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m2 22 1-1h3l9-9M3 21v-3l9-9m3 6 4.3-4.3a2.1 2.1 0 1 0-3-3L12 9m3 6-6-6" />
                </svg>
              </button>
            )}
          </div>
          <BapsColorSlider
            channel="hue"
            value={Math.round(base.h)}
            disabled={disabled}
            brand={brand}
            onChange={(h) => {
              const next = { ...base, h };
              commit(rgbToHex(hsbToRgb(next)), next);
            }}
          />
          <BapsColorSlider
            channel="alpha"
            value={opacity}
            {...(typeof current === 'string' ? { color: current } : {})}
            disabled={disabled}
            brand={brand}
            onChange={commitAlpha}
          />
        </>
      )}
      <div className="baps-color-picker-panel__row baps-color-picker-panel__fields">
        {mode === 'swatch' ? (
          <span className="baps-color-picker-panel__preview" aria-hidden="true">
            <span style={{ backgroundColor: current ?? undefined }} />
          </span>
        ) : (
          <select
            className="baps-color-picker-panel__field baps-color-picker-panel__format"
            aria-label="Colour format"
            disabled={disabled}
            value={format}
            onChange={(e) => {
              const f = e.target.value;
              if (f === 'hex' || f === 'rgb' || f === 'hsl') setFormat(f);
              setInvalid(false);
            }}
          >
            <option value="hex">Hex</option>
            <option value="rgb">RGB</option>
            <option value="hsl">HSL</option>
          </select>
        )}
        <label className="baps-color-picker-panel__field baps-color-picker-panel__text">
          {format === 'hex' && (
            <span className="baps-color-picker-panel__prefix" aria-hidden="true">
              #
            </span>
          )}
          <input
            key={`${format}${hex}`}
            type="text"
            spellCheck={false}
            autoComplete="off"
            aria-label={format === 'hex' ? 'Hex colour' : format === 'rgb' ? 'RGB colour' : 'HSL colour'}
            aria-invalid={invalid || undefined}
            disabled={disabled}
            defaultValue={formatColor(hex, format)}
            onBlur={(e) => {
              const parsed = parseColor(e.target.value, format);
              if (parsed) commit(parsed);
              else setInvalid(true);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') e.currentTarget.blur();
            }}
          />
        </label>
        {mode === 'minimal' && (
          <label className="baps-color-picker-panel__field baps-color-picker-panel__alpha">
            <input
              type="number"
              min={0}
              max={100}
              aria-label="Opacity, percent"
              disabled={disabled}
              value={opacity}
              onChange={(e) => commitAlpha(e.target.valueAsNumber)}
            />
            <span className="baps-color-picker-panel__suffix" aria-hidden="true">
              %
            </span>
          </label>
        )}
      </div>
    </div>,
  );
}
BapsColorPickerPanel.displayName = 'BapsColorPickerPanel';
