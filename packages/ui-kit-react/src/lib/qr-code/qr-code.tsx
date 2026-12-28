import { createElement, type HTMLAttributes, type ReactElement, type ReactNode, type Ref } from 'react';
import { encodeQr } from './qr-encoder.js';

export type BapsQrCodeSize = 'md' | 'lg';
export type BapsQrCodeColor = 'default' | 'primary';
export type BapsQrCodeBrand = 'mybky' | 'sampark';

export type BapsQrCodeProps = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
  /** The text or URL to encode. Up to 213 bytes (version 10, level M). */
  value: string;
  size?: BapsQrCodeSize;
  color?: BapsQrCodeColor;
  /** A calm, static brand band over the bottom half. Decorative. */
  scan?: boolean;
  /** Centre logo, on a white tile a fifth of the code wide. */
  children?: ReactNode;
  brand?: BapsQrCodeBrand;
  ref?: Ref<HTMLElement>;
};

/** Builds the single SVG path: one 1x1 square per dark module. */
export function getQrCodePath(value: string): { d: string; count: number } {
  const matrix = encodeQr(value);
  let d = '';
  matrix.forEach((row, r) =>
    row.forEach((dark, c) => {
      if (dark) d += `M${c} ${r}h1v1h-1z`;
    }),
  );
  return { d, count: matrix.length };
}

const HANDLES = ['tl', 'tr', 'br', 'bl'] as const;

/** QR code in Untitled's corner frame; same host contract and CSS as the Angular component. */
export function BapsQrCode({
  value,
  size = 'md',
  color = 'default',
  scan = false,
  children,
  brand = 'mybky',
  className,
  ref,
  'aria-label': ariaLabel,
  ...nativeProps
}: BapsQrCodeProps): ReactElement {
  const { d, count } = getQrCodePath(value ?? '');
  const hostClassName = [
    `baps-qr-code--${size}`,
    `baps-qr-code--${color}`,
    brand === 'sampark' && 'baps-sampark',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return createElement(
    'baps-qr-code',
    { ...nativeProps, ref, className: hostClassName },
    <svg
      key="svg"
      className="baps-qr-code__svg"
      viewBox={`0 0 ${count} ${count}`}
      shapeRendering="crispEdges"
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel || undefined}
      aria-hidden={ariaLabel ? undefined : 'true'}
      focusable="false"
    >
      <path className="baps-qr-code__modules" d={d} />
    </svg>,
    <span key="logo" className="baps-qr-code__logo">
      {children}
    </span>,
    scan ? <span key="scan" className="baps-qr-code__scan" aria-hidden="true" /> : null,
    ...HANDLES.map((h) => (
      <span key={h} className={`baps-qr-code__handle baps-qr-code__handle--${h}`} aria-hidden="true" />
    )),
  );
}

BapsQrCode.displayName = 'BapsQrCode';
