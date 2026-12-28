import { createElement, useEffect, useId, useRef, useState, type ReactElement, type Ref } from 'react';

import { BapsButton } from '../button/button.js';
import { BapsFileUpload, bapsFileMatchesAccept } from '../file-upload/file-upload.js';
import { bapsReadableFileSize } from '../file-upload/file-upload-item.js';

export type BapsImagePickerBrand = 'mybky' | 'sampark';
export type BapsImagePickerShape = 'circle' | 'square';
export type BapsImagePickerSize = 'md' | 'lg';
export type BapsImagePickerVariant = 'dropzone' | 'buttons';

export const BAPS_IMAGE_PICKER_ACCEPT = 'image/png,image/jpeg,image/gif,image/svg+xml';

/** "PNG, JPG, GIF or SVG" from an accept string. */
export function bapsAcceptLabel(accept: string): string {
  const names = accept
    .split(',')
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean)
    .map((t) => {
      const raw = t.startsWith('.') ? t.slice(1) : t.endsWith('/*') ? t.slice(0, -2) : (t.split('/')[1] ?? t);
      const name = raw.replace('+xml', '');
      return (name === 'jpeg' ? 'jpg' : name).toUpperCase();
    })
    .filter((n, i, all) => all.indexOf(n) === i);
  return names.length > 1 ? `${names.slice(0, -1).join(', ')} or ${names[names.length - 1]}` : (names[0] ?? '');
}

/** The message for a refused file, or null when it is fine. */
export function bapsImagePickerError(file: File, accept = BAPS_IMAGE_PICKER_ACCEPT, maxFileSize?: number): string | null {
  if (!bapsFileMatchesAccept(file, accept)) return `${file.name} is not a supported image. Use ${bapsAcceptLabel(accept)}.`;
  if (maxFileSize !== undefined && file.size > maxFileSize) {
    return `${file.name} is ${bapsReadableFileSize(file.size)}. Choose an image under ${bapsReadableFileSize(maxFileSize)}.`;
  }
  return null;
}

export interface BapsImagePickerProps {
  /** Controlled image URL; leave undefined to let the picker own it. */
  src?: string | null;
  defaultSrc?: string | null;
  onSrcChange?: (src: string | null) => void;
  /** The accepted file, or null on Remove. Upload it yourself. */
  onFileChange?: (file: File | null) => void;
  /** The message for a refused file. */
  onRejected?: (message: string) => void;
  shape?: BapsImagePickerShape;
  size?: BapsImagePickerSize;
  variant?: BapsImagePickerVariant;
  label?: string;
  alt?: string;
  accept?: string;
  maxFileSize?: number;
  description?: string;
  hint?: string;
  disabled?: boolean;
  className?: string;
  brand?: BapsImagePickerBrand;
  ref?: Ref<HTMLElement>;
}

/** Avatar / logo upload with a live preview; same markup and CSS as Angular's baps-image-picker. */
export function BapsImagePicker({
  src,
  defaultSrc = null,
  onSrcChange,
  onFileChange,
  onRejected,
  shape = 'circle',
  size = 'md',
  variant = 'dropzone',
  label,
  alt = '',
  accept = BAPS_IMAGE_PICKER_ACCEPT,
  maxFileSize,
  description,
  hint = '',
  disabled = false,
  className,
  brand = 'mybky',
  ref,
}: BapsImagePickerProps): ReactElement {
  const id = useId();
  const labelId = `${id}-label`;
  const messageId = `${id}-message`;
  const [own, setOwn] = useState<string | null>(defaultSrc);
  const [error, setError] = useState<string | null>(null);
  const objectUrl = useRef<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const current = src !== undefined ? src : own;
  const types = bapsAcceptLabel(accept);
  const text = description ?? (maxFileSize !== undefined ? `${types}, up to ${bapsReadableFileSize(maxFileSize)}` : types);

  const revoke = () => {
    if (objectUrl.current) URL.revokeObjectURL(objectUrl.current);
    objectUrl.current = null;
  };
  useEffect(() => revoke, []);

  const setSrc = (next: string | null, owned: boolean) => {
    revoke();
    if (owned) objectUrl.current = next;
    setOwn(next);
    onSrcChange?.(next);
  };
  const pick = (file: File | undefined) => {
    if (!file) return;
    const message = bapsImagePickerError(file, accept, maxFileSize);
    setError(message);
    if (message) {
      onRejected?.(message);
      return;
    }
    setSrc(URL.createObjectURL(file), true);
    onFileChange?.(file);
  };
  const remove = () => {
    setError(null);
    setSrc(null, false);
    onFileChange?.(null);
  };

  const hostClass = [
    `baps-image-picker--${shape}`,
    `baps-image-picker--${size}`,
    brand === 'sampark' && 'baps-sampark',
    disabled && 'baps-image-picker--disabled',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return createElement(
    'baps-image-picker',
    { ref, className: hostClass },
    <div className="baps-image-picker__body" role="group" aria-labelledby={label ? labelId : undefined} aria-describedby={messageId}>
      {label && (
        <span className="baps-image-picker__label" id={labelId}>
          {label}
        </span>
      )}
      <div className="baps-image-picker__row">
        <span className="baps-image-picker__preview">
          {current ? (
            <img src={current} alt={alt} />
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              {shape === 'circle' ? (
                <>
                  <path d="M20 21a8 8 0 0 0-16 0" />
                  <circle cx="12" cy="8" r="4" />
                </>
              ) : (
                <>
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="9" cy="9" r="2" />
                  <path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21" />
                </>
              )}
            </svg>
          )}
        </span>
        {variant === 'dropzone' ? (
          <BapsFileUpload
            className="baps-image-picker__zone"
            accept={accept}
            {...(maxFileSize !== undefined ? { maxFileSize } : {})}
            disabled={disabled}
            invalid={!!error}
            brand={brand}
            buttonLabel={current ? 'Replace image' : 'Upload image'}
            description={text}
            onFilesSelected={(files) => pick(files[0])}
            onFilesRejected={(files) => pick(files[0])}
          />
        ) : (
          <div className="baps-image-picker__actions">
            <input
              ref={inputRef}
              type="file"
              hidden
              accept={accept}
              disabled={disabled}
              onChange={(e) => {
                pick(e.currentTarget.files?.[0]);
                e.currentTarget.value = '';
              }}
            />
            {current && (
              <BapsButton variant="link" severity="secondary" label="Remove" brand={brand} disabled={disabled} onClick={remove} />
            )}
            <BapsButton
              variant="link"
              label={current ? 'Replace' : 'Upload'}
              brand={brand}
              disabled={disabled}
              onClick={() => inputRef.current?.click()}
            />
          </div>
        )}
      </div>
      <p
        className={['baps-image-picker__message', error && 'baps-image-picker__message--error'].filter(Boolean).join(' ')}
        id={messageId}
        aria-live="polite"
      >
        {error || (variant === 'buttons' ? text : hint)}
      </p>
      {variant === 'dropzone' && current && (
        <BapsButton
          className="baps-image-picker__remove"
          variant="link"
          severity="secondary"
          label="Remove image"
          brand={brand}
          disabled={disabled}
          onClick={remove}
        />
      )}
    </div>,
  );
}

BapsImagePicker.displayName = 'BapsImagePicker';
