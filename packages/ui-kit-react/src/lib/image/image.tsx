'use client';

import {
  createElement,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
  type SyntheticEvent,
} from 'react';
import { createPortal } from 'react-dom';
import { IMAGE_GLYPHS, type ImageGlyph } from './glyphs.js';

export interface BapsImageLabels {
  zoomImage?: string;
  rotateRight?: string;
  rotateLeft?: string;
  zoomIn?: string;
  zoomOut?: string;
  close?: string;
}

export interface BapsImageProps {
  src?: string;
  srcSet?: string;
  sizes?: string;
  alt?: string;
  width?: string | number;
  height?: string | number;
  loading?: 'lazy' | 'eager';
  imageClassName?: string;
  imageStyle?: CSSProperties;
  /** Hover mask and a full-screen preview with rotate and zoom. */
  preview?: boolean;
  /** A larger original for the preview. Defaults to `src`. */
  previewImageSrc?: string;
  previewImageSrcSet?: string;
  previewImageSizes?: string;
  /** Replaces the eye glyph on the hover mask. */
  indicator?: ReactNode;
  /** Accessible names; PrimeNG's English defaults. */
  labels?: BapsImageLabels;
  onShow?: () => void;
  onHide?: () => void;
  onImageError?: (event: SyntheticEvent<HTMLImageElement>) => void;
  className?: string;
  brand?: 'mybky' | 'sampark';
}

const LABELS: Required<BapsImageLabels> = {
  zoomImage: 'Zoom Image',
  rotateRight: 'Rotate Right',
  rotateLeft: 'Rotate Left',
  zoomIn: 'Zoom In',
  zoomOut: 'Zoom Out',
  close: 'Close',
};

/** PrimeNG's zoomSettings. */
const ZOOM = { step: 0.1, min: 0.5, max: 1.5 };
/** PrimeNG's modal z-index layer. */
const MODAL_Z = 1100;

const Glyph = ({ name, className = 'p-icon' }: { name: ImageGlyph; className?: string }) => {
  const g = IMAGE_GLYPHS[name];
  return (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d={g.d}
        fill="currentColor"
        {...(g.evenOdd ? { fillRule: 'evenodd' as const, clipRule: 'evenodd' as const } : {})}
      />
    </svg>
  );
};

/**
 * An image with PrimeNG Image's optional preview: a hover mask, then a
 * full-screen original with rotate, zoom and close, focus kept in the
 * toolbar and Escape to leave. Same markup as the Angular wrapper, styled by
 * image.css. Without `preview` it is a plain <img>.
 */
export function BapsImage({
  src,
  srcSet,
  sizes,
  alt,
  width,
  height,
  loading,
  imageClassName,
  imageStyle,
  preview = false,
  previewImageSrc,
  previewImageSrcSet,
  previewImageSizes,
  indicator,
  labels,
  onShow,
  onHide,
  onImageError,
  className,
  brand = 'mybky',
}: BapsImageProps): ReactElement {
  const text = { ...LABELS, ...labels };
  const [open, setOpen] = useState(false);
  const [rotate, setRotate] = useState(0);
  const [scale, setScale] = useState(1);
  const previewButton = useRef<HTMLButtonElement>(null);
  const toolbar = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);
  // Latest callbacks, so the open/close effect runs once per change of `open`.
  const callbacks = useRef({ onShow, onHide });
  callbacks.current = { onShow, onHide };

  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) {
      if (wasOpen.current) {
        wasOpen.current = false;
        setRotate(0);
        setScale(1);
        callbacks.current.onHide?.();
      }
      return;
    }
    wasOpen.current = true;
    const body = document.body;
    const overflow = body.style.overflow;
    body.style.overflow = 'hidden';
    toolbar.current?.querySelector<HTMLButtonElement>('.p-image-close-button')?.focus();
    callbacks.current.onShow?.();
    return () => {
      body.style.overflow = overflow;
    };
  }, [open]);

  const onMaskKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      setTimeout(() => previewButton.current?.focus(), 25);
      return;
    }
    // Focus trap: Tab cycles through the toolbar's enabled buttons.
    if (event.key === 'Tab' && toolbar.current) {
      const buttons = [...toolbar.current.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')];
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  const zoomOutDisabled = scale - ZOOM.step <= ZOOM.min;
  const zoomInDisabled = scale + ZOOM.step >= ZOOM.max;
  const action = (
    kind: string,
    label: string,
    glyph: ImageGlyph,
    onClick: () => void,
    disabled = false,
  ) => (
    <button
      type="button"
      className={`p-image-action p-image-${kind}-button${disabled ? ' p-disabled' : ''}`}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
    >
      <Glyph name={glyph} />
    </button>
  );

  const mask =
    open && typeof document !== 'undefined'
      ? createPortal(
          <div
            className={[
              'p-image-mask p-overlay-mask p-overlay-mask-enter-active',
              brand === 'sampark' && 'baps-sampark',
            ]
              .filter(Boolean)
              .join(' ')}
            role="dialog"
            aria-modal="true"
            style={{ zIndex: MODAL_Z }}
            onClick={close}
            onKeyDown={onMaskKeyDown}
          >
            <div className="p-image-toolbar" ref={toolbar} onClick={(e) => e.stopPropagation()}>
              {action('rotate-right', text.rotateRight, 'rotateRight', () => setRotate((r) => r + 90))}
              {action('rotate-left', text.rotateLeft, 'rotateLeft', () => setRotate((r) => r - 90))}
              {action('zoom-out', text.zoomOut, 'zoomOut', () => setScale((s) => s - ZOOM.step), zoomOutDisabled)}
              {action('zoom-in', text.zoomIn, 'zoomIn', () => setScale((s) => s + ZOOM.step), zoomInDisabled)}
              {action('close', text.close, 'close', close)}
            </div>
            <img
              className="p-image-original p-image-original-enter-active"
              src={previewImageSrc ?? src}
              srcSet={previewImageSrcSet}
              sizes={previewImageSizes}
              alt={alt}
              style={{ transform: `rotate(${rotate}deg) scale(${scale})` }}
              onClick={(e) => e.stopPropagation()}
            />
          </div>,
          document.body,
        )
      : null;

  const dimension = (v: string | number | undefined) => (v === undefined ? undefined : `${v}px`);

  return createElement(
    'baps-image',
    {
      className: [brand === 'sampark' && 'baps-sampark', className].filter(Boolean).join(' ') || undefined,
    },
    <span className={preview ? 'p-image p-component p-image-preview' : 'p-image p-component'}>
      <img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        className={imageClassName}
        style={imageStyle}
        onError={onImageError}
      />
      {preview && (
        <button
          ref={previewButton}
          type="button"
          className="p-image-preview-mask"
          aria-label={text.zoomImage}
          style={{ width: dimension(width), height: dimension(height) }}
          onClick={() => setOpen(true)}
        >
          {indicator ?? <Glyph name="eye" className="p-image-preview-icon p-icon" />}
        </button>
      )}
      {mask}
    </span>,
  );
}

BapsImage.displayName = 'BapsImage';
