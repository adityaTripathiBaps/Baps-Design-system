'use client';

import {
  createElement,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactElement,
} from 'react';
import { createPortal } from 'react-dom';
import { type BapsPortalTarget, useAnchoredOverlay } from '../internal/overlay.js';

export interface BapsRgb {
  r: number;
  g: number;
  b: number;
}
export interface BapsHsb {
  h: number;
  s: number;
  b: number;
}
/** The value type of each `format`: hex is a '#rrggbb' string. */
export interface BapsColorFormats {
  hex: string;
  rgb: BapsRgb;
  hsb: BapsHsb;
}
export type BapsColorFormat = keyof BapsColorFormats;

export interface BapsColorPickerProps<F extends BapsColorFormat = 'hex'> {
  /** Value type: 'hex' (default), 'rgb' or 'hsb'. */
  format?: F;
  /** Controlled value. `null` shows `defaultColor`. */
  value?: BapsColorFormats[F] | null;
  defaultValue?: BapsColorFormats[F] | null;
  onChange?: (value: BapsColorFormats[F]) => void;
  /** Hex (with or without '#') the picker shows while there is no value. Default 'ff0000'. */
  defaultColor?: string;
  /** Show the picker in the page instead of a popup. */
  inline?: boolean;
  disabled?: boolean;
  inputId?: string;
  tabIndex?: number;
  autoFocus?: boolean;
  /** Name of the swatch button. Default "Select a color", as PrimeNG. */
  ariaLabel?: string;
  /** Where the popup is portalled. Default document.body. */
  appendTo?: BapsPortalTarget;
  onShow?: () => void;
  onHide?: () => void;
  className?: string;
  brand?: 'mybky' | 'sampark';
}

/* Colour maths: PrimeNG ColorPicker's, so React values match Angular's. */
const clamp = (n: number, max: number) => Math.min(max, Math.max(0, n));

export function hexToRgb(hex: string): BapsRgb {
  const n = parseInt(hex.replace('#', ''), 16) || 0;
  return { r: n >> 16, g: (n & 0x00ff00) >> 8, b: n & 0x0000ff };
}

export function rgbToHsb({ r, g, b }: BapsRgb): BapsHsb {
  const max = Math.max(r, g, b);
  const delta = max - Math.min(r, g, b);
  const s = max ? (255 * delta) / max : 0;
  let h = -1;
  if (s) h = r === max ? (g - b) / delta : g === max ? 2 + (b - r) / delta : 4 + (r - g) / delta;
  h *= 60;
  if (h < 0) h += 360;
  return { h, s: (s * 100) / 255, b: (max * 100) / 255 };
}

export function hsbToRgb(hsb: BapsHsb): BapsRgb {
  let h = hsb.h;
  const s = (hsb.s * 255) / 100;
  const v = (hsb.b * 255) / 100;
  let rgb: BapsRgb = { r: v, g: v, b: v };
  if (s) {
    const t1 = v;
    const t2 = ((255 - s) * v) / 255;
    const t3 = ((t1 - t2) * (h % 60)) / 60;
    if (h === 360) h = 0;
    if (h < 60) rgb = { r: t1, g: t2 + t3, b: t2 };
    else if (h < 120) rgb = { r: t1 - t3, g: t1, b: t2 };
    else if (h < 180) rgb = { r: t2, g: t1, b: t2 + t3 };
    else if (h < 240) rgb = { r: t2, g: t1 - t3, b: t1 };
    else if (h < 300) rgb = { r: t2 + t3, g: t2, b: t1 };
    else if (h < 360) rgb = { r: t1, g: t2, b: t1 - t3 };
    else rgb = { r: 0, g: 0, b: 0 };
  }
  return { r: Math.round(rgb.r), g: Math.round(rgb.g), b: Math.round(rgb.b) };
}

export function hsbToHex(hsb: BapsHsb): string {
  const { r, g, b } = hsbToRgb(hsb);
  return [r, g, b].map((c) => c.toString(16).padStart(2, '0')).join('');
}

function toHsb(value: BapsColorFormats[BapsColorFormat] | null | undefined, format: BapsColorFormat, fallback: string): BapsHsb {
  if (!value) return rgbToHsb(hexToRgb(fallback));
  if (format === 'hsb') return value as BapsHsb;
  return rgbToHsb(format === 'rgb' ? (value as BapsRgb) : hexToRgb(value as string));
}

function fromHsb<F extends BapsColorFormat>(hsb: BapsHsb, format: F): BapsColorFormats[F] {
  const out = format === 'hsb' ? hsb : format === 'rgb' ? hsbToRgb(hsb) : `#${hsbToHex(hsb)}`;
  return out as BapsColorFormats[F];
}

const SIZE = 150;

/**
 * PrimeNG ColorPicker's markup and behaviour: a swatch that opens a dark
 * panel with a saturation/brightness square and a hue strip, or the panel
 * inline. Drag either with a pointer; Space toggles the popup, Escape and Tab
 * close it. Styled by color-picker.css.
 */
export function BapsColorPicker<F extends BapsColorFormat = 'hex'>({
  format = 'hex' as F,
  value,
  defaultValue,
  onChange,
  defaultColor = 'ff0000',
  inline = false,
  disabled = false,
  inputId,
  tabIndex,
  autoFocus,
  ariaLabel = 'Select a color',
  appendTo = 'body',
  onShow,
  onHide,
  className,
  brand = 'mybky',
}: BapsColorPickerProps<F>): ReactElement {
  const initial = value !== undefined ? value : defaultValue;
  const [hsb, setHsb] = useState(() => toHsb(initial, format, defaultColor));
  const [open, setOpen] = useState(false);
  const [dragging, setDragging] = useState<'color' | 'hue' | null>(null);
  const lastKey = useRef(JSON.stringify(initial ?? null));
  const triggerRef = useRef<HTMLInputElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const overlay = useAnchoredOverlay({
    open,
    setOpen,
    triggerRef,
    overlayRef,
    appendTo,
    onOpenChange: () => onHide?.(),
  });

  // A controlled value from outside resets the picker; our own echo does not,
  // so dragging through grey keeps its hue (PrimeNG keeps it the same way).
  const key = JSON.stringify(value ?? null);
  useEffect(() => {
    if (value === undefined || key === lastKey.current) return;
    lastKey.current = key;
    setHsb(toHsb(value, format, defaultColor));
  }, [key, value, format, defaultColor]);

  const commit = (next: BapsHsb) => {
    const v = { h: clamp(next.h, 360), s: clamp(next.s, 100), b: clamp(next.b, 100) };
    setHsb(v);
    const out = fromHsb(v, format);
    lastKey.current = JSON.stringify(out);
    onChange?.(out);
  };

  const pick = (kind: 'color' | 'hue', e: ReactPointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const y = clamp(e.clientY - rect.top, SIZE);
    if (kind === 'hue') commit({ ...hsb, h: Math.floor((360 * (SIZE - y)) / SIZE) });
    else commit({ ...hsb, s: Math.floor((100 * clamp(e.clientX - rect.left, SIZE)) / SIZE), b: Math.floor((100 * (SIZE - y)) / SIZE) });
  };

  const dragProps = (kind: 'color' | 'hue') => ({
    onPointerDown: (e: ReactPointerEvent<HTMLDivElement>) => {
      if (disabled) return;
      e.currentTarget.setPointerCapture?.(e.pointerId);
      setDragging(kind);
      pick(kind, e);
    },
    onPointerMove: (e: ReactPointerEvent<HTMLDivElement>) => dragging === kind && pick(kind, e),
    onPointerUp: () => setDragging(null),
    onPointerCancel: () => setDragging(null),
  });

  const toggle = (next = !open) => {
    if (next === open) return;
    setOpen(next);
    if (next) onShow?.();
    else onHide?.();
  };

  const onKeyDown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.code === 'Space') {
      toggle();
      e.preventDefault();
    } else if (e.code === 'Escape' || e.code === 'Tab') toggle(false);
  };

  const panel = (
    <div className={['p-colorpicker-panel', inline && 'p-colorpicker-panel-inline', disabled && 'p-disabled', !inline && brand === 'sampark' && 'baps-ds-sampark'].filter(Boolean).join(' ')}>
      <div className="p-colorpicker-content">
        <div
          className="p-colorpicker-color-selector"
          style={{ backgroundColor: `#${hsbToHex({ h: hsb.h, s: 100, b: 100 })}` }}
          {...dragProps('color')}
        >
          <div className="p-colorpicker-color-background">
            <div
              className="p-colorpicker-color-handle"
              style={{ left: Math.floor((SIZE * hsb.s) / 100), top: Math.floor((SIZE * (100 - hsb.b)) / 100) }}
            />
          </div>
        </div>
        <div className="p-colorpicker-hue" {...dragProps('hue')}>
          <div className="p-colorpicker-hue-handle" style={{ top: Math.floor(SIZE - (SIZE * hsb.h) / 360) }} />
        </div>
      </div>
    </div>
  );

  const popup =
    !inline && open && overlay.portalTarget
      ? createPortal(
          <div
            ref={overlayRef}
            className="p-overlay p-component"
            style={{ ...overlay.positionStyle, zIndex: 1001 }}
          >
            <div className="p-overlay-content">{panel}</div>
          </div>,
          overlay.portalTarget,
        )
      : null;

  return createElement(
    'baps-color-picker',
    { className: [brand === 'sampark' && 'baps-sampark', className].filter(Boolean).join(' ') || undefined },
    <div
      className={['p-colorpicker p-component', !inline && 'p-colorpicker-overlay', dragging && 'p-colorpicker-dragging']
        .filter(Boolean)
        .join(' ')}
    >
      {inline ? (
        panel
      ) : (
        <input
          ref={triggerRef}
          type="text"
          readOnly
          id={inputId}
          tabIndex={tabIndex}
          disabled={disabled}
          autoFocus={autoFocus}
          aria-label={ariaLabel}
          className={disabled ? 'p-colorpicker-preview p-disabled' : 'p-colorpicker-preview'}
          style={{ backgroundColor: `#${hsbToHex(hsb)}` }}
          onClick={() => toggle()}
          onKeyDown={onKeyDown}
        />
      )}
    </div>,
    popup,
  );
}
