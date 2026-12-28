import { ChangeDetectionStrategy, Component, Input, ViewEncapsulation } from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { encodeQr } from './qr-encoder';

/** md: 96px code, 8px frame padding · lg: 128px code, 12px frame padding. */
export type BapsQrCodeSize = 'md' | 'lg';
/** default: near-black modules · primary: modules in the brand primary. */
export type BapsQrCodeColor = 'default' | 'primary';

/**
 * baps-qr-code — a QR code drawn as SVG modules inside Untitled UI's corner
 * frame, with an optional gradient scan band and centre logo.
 *
 * Untitled UI "QR code": md 96px / lg 128px, p-2 / p-3, 12px corner handles
 * with a 2px brand border. The encoder is the kit's own (./qr-encoder.ts,
 * byte mode, level M, versions 1-10): no dependency.
 *
 * ## Usage
 *   <baps-qr-code value="https://www.baps.org/sabha" ariaLabel="QR code for the sabha page" />
 *   <baps-qr-code value="…" size="lg" [scan]="true" />
 *   <baps-qr-code value="…" color="primary"><img src="/logo.svg" alt="" /></baps-qr-code>
 *
 * Projected content sits in a white tile at the centre. Keep it under a fifth
 * of the code's width: level M recovers about 15% of the modules, and the
 * logo hides them.
 */
@Component({
  selector: 'baps-qr-code',
  template: `
    <svg
      class="baps-qr-code__svg"
      [attr.viewBox]="viewBox"
      shape-rendering="crispEdges"
      [attr.role]="ariaLabel ? 'img' : null"
      [attr.aria-label]="ariaLabel || null"
      [attr.aria-hidden]="ariaLabel ? null : 'true'"
      focusable="false"
    >
      <path class="baps-qr-code__modules" [attr.d]="path" />
    </svg>
    <span class="baps-qr-code__logo"><ng-content /></span>
    @if (scan) {
      <span class="baps-qr-code__scan" aria-hidden="true"></span>
    }
    <span class="baps-qr-code__handle baps-qr-code__handle--tl" aria-hidden="true"></span>
    <span class="baps-qr-code__handle baps-qr-code__handle--tr" aria-hidden="true"></span>
    <span class="baps-qr-code__handle baps-qr-code__handle--br" aria-hidden="true"></span>
    <span class="baps-qr-code__handle baps-qr-code__handle--bl" aria-hidden="true"></span>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/qr-code/_qr-code.scss'],
  host: {
    '[class]': 'hostClasses',
    '[class.baps-sampark]': "brand === 'sampark'",
  },
})
export class BapsQrCode {
  private _value = '';
  private _path = '';
  private _count = 21;

  /** The text or URL to encode. Up to 213 bytes (version 10, level M). */
  @Input({ required: true })
  set value(value: string) {
    this._value = value ?? '';
    const matrix = encodeQr(this._value);
    this._count = matrix.length;
    // One path, one 1x1 square per dark module.
    let d = '';
    matrix.forEach((row, r) =>
      row.forEach((dark, c) => {
        if (dark) d += `M${c} ${r}h1v1h-1z`;
      }),
    );
    this._path = d;
  }
  get value(): string {
    return this._value;
  }

  @Input() size: BapsQrCodeSize = 'md';
  @Input() color: BapsQrCodeColor = 'default';
  /** Untitled "gradient scan": a calm, static brand band over the bottom half. Decorative. */
  @Input() scan = false;
  /** What the code opens, e.g. "QR code for the sabha registration page". Unset = decorative (aria-hidden). */
  @Input() ariaLabel?: string;
  /** Visual skin. Defaults to the app's provided brand, else mybky. */
  @Input() brand: BapsBrand = injectBapsBrand();

  get path(): string {
    return this._path;
  }

  get viewBox(): string {
    return `0 0 ${this._count} ${this._count}`;
  }

  get hostClasses(): string {
    return `baps-qr-code--${this.size} baps-qr-code--${this.color}`;
  }
}
