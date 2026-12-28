import { Component, EventEmitter, Input, Output, ViewEncapsulation } from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsIcon } from '../icon/icon.component';
import { BapsProgressBar } from '../progress-bar/progress-bar.component';

/**
 * baps-file-upload-item — one file in an upload list (Untitled UI
 * FileListItemProgressBar / FileListItemProgressFill).
 *
 *   <div role="list" class="baps-file-upload-list">
 *     <baps-file-upload-item name="Shibir-poster.jpg" [size]="720000" [progress]="40" />
 *     <baps-file-upload-item name="Sabha-notes.pdf" [size]="1200000" [failed]="true" (retried)="…" />
 *   </div>
 *
 * `variant="bar"` puts a progress bar under the name and says "Complete" at
 * 100 or "Failed" with a Try again action; `variant="fill"` fills the item's
 * background instead and shows the percentage, a check at 100, and the
 * failure message in place of the size. The host is a listitem: place it in
 * a role="list" container.
 *
 * Styles: ../../styles/components/file-upload/_file-upload-item.scss.
 */
@Component({
  selector: 'baps-file-upload-item',
  imports: [BapsIcon, BapsProgressBar],
  template: `
    @if (variant === 'fill' && !failed) {
      <span
        class="baps-file-upload-item__fill"
        role="progressbar"
        aria-valuemin="0"
        aria-valuemax="100"
        [attr.aria-valuenow]="value"
        [attr.aria-label]="name"
        [style.transform]="'translateX(-' + (100 - value) + '%)'"
      ></span>
    }
    <span class="baps-file-upload-item__file" aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none">
        <path class="baps-file-upload-item__page" d="M7.75 4A3.25 3.25 0 0 1 11 .75h16c.121 0 .238.048.323.134l10.793 10.793a.457.457 0 0 1 .134.323V36A3.25 3.25 0 0 1 35 39.25H11A3.25 3.25 0 0 1 7.75 36V4Z" />
        <path class="baps-file-upload-item__page" d="M27 .5V8a4 4 0 0 0 4 4h7.5" />
        <rect class="baps-file-upload-item__badge" x="1" y="18" width="27" height="16" rx="2" />
        <text class="baps-file-upload-item__ext" x="14.5" y="29" text-anchor="middle">{{ extension }}</text>
      </svg>
    </span>
    <div class="baps-file-upload-item__body">
      <div class="baps-file-upload-item__row">
        <div class="baps-file-upload-item__info">
          <p class="baps-file-upload-item__name">{{ name }}</p>
          <div class="baps-file-upload-item__meta">
            @if (variant === 'fill' && failed) {
              <span class="baps-file-upload-item__size">{{ failedMessage }}</span>
            } @else {
              <span class="baps-file-upload-item__size">{{ readableSize }}</span>
              <span class="baps-file-upload-item__divider" aria-hidden="true"></span>
              @if (variant === 'fill') {
                <span class="baps-file-upload-item__status">
                  <baps-icon [name]="complete ? 'check-circle' : 'cloud-upload'" [size]="16"
                    [class.baps-file-upload-item__ok]="complete" />
                  {{ value }}%
                </span>
              } @else if (failed) {
                <span class="baps-file-upload-item__status baps-file-upload-item__status--error">
                  <baps-icon name="close-circle" [size]="16" /> Failed
                </span>
              } @else if (complete) {
                <span class="baps-file-upload-item__status baps-file-upload-item__status--success">
                  <baps-icon name="check-circle" [size]="16" /> Complete
                </span>
              } @else {
                <span class="baps-file-upload-item__status">
                  <baps-icon name="cloud-upload" [size]="16" /> Uploading...
                </span>
              }
            }
          </div>
        </div>
        <button type="button" class="baps-file-upload-item__delete" [attr.aria-label]="deleteLabel + ' ' + name" (click)="deleted.emit()">
          <baps-icon name="trash" [size]="16" />
        </button>
      </div>
      @if (variant === 'bar' && !failed) {
        <baps-progressbar class="baps-file-upload-item__bar" [value]="value" labelLayout="compact" [ariaLabel]="name" [brand]="brand" />
      }
      @if (failed) {
        <button type="button" class="baps-file-upload-item__retry" (click)="retried.emit()">{{ retryLabel }}</button>
      }
    </div>
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/file-upload/_file-upload-item.scss'],
  host: {
    role: 'listitem',
    '[class]': "'baps-file-upload-item--' + variant",
    '[class.baps-file-upload-item--failed]': 'failed',
    '[class.baps-file-upload-item--complete]': 'complete',
    '[class.baps-sampark]': "brand === 'sampark'",
  },
})
export class BapsFileUploadItem {
  @Input({ required: true }) name = '';
  /** Bytes. Shown as "720 KB". */
  @Input() size = 0;
  /** 0–100. */
  @Input() progress = 0;
  @Input() failed = false;
  /** `bar`: progress bar under the name. `fill`: the item's background fills. */
  @Input() variant: 'bar' | 'fill' = 'bar';
  @Input() deleteLabel = 'Delete';
  @Input() retryLabel = 'Try again';
  /** Replaces the size in the fill variant when the upload fails. */
  @Input() failedMessage = 'Upload failed, please try again';
  @Input() brand: BapsBrand = injectBapsBrand();

  @Output() deleted = new EventEmitter<void>();
  @Output() retried = new EventEmitter<void>();

  get value(): number {
    const n = Number(this.progress);
    return Number.isFinite(n) ? Math.round(Math.min(100, Math.max(0, n))) : 0;
  }

  get complete(): boolean {
    return !this.failed && this.value === 100;
  }

  get extension(): string {
    const dot = this.name.lastIndexOf('.');
    return dot > 0 ? this.name.slice(dot + 1, dot + 5).toUpperCase() : 'FILE';
  }

  get readableSize(): string {
    return bapsReadableFileSize(this.size);
  }
}

/** Untitled UI getReadableFileSize: whole units, 1024 steps. */
export function bapsReadableFileSize(bytes: number): string {
  if (!bytes || bytes < 0) return '0 KB';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
  return `${Math.floor(bytes / Math.pow(1024, i))} ${units[i]}`;
}
