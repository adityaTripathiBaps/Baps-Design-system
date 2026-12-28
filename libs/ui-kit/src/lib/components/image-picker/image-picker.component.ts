import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  Output,
  ViewEncapsulation,
  inject,
} from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsButton } from '../button/button.component';
import { BapsFileUpload, bapsFileMatchesAccept } from '../file-upload/file-upload.component';
import { bapsReadableFileSize } from '../file-upload/file-upload-item.component';

/** circle: an avatar · square: a logo, on the brand radius. */
export type BapsImagePickerShape = 'circle' | 'square';
/** md 64px · lg 96px preview. */
export type BapsImagePickerSize = 'md' | 'lg';
/** dropzone: preview beside the file-upload drop zone · buttons: preview with Replace / Remove. */
export type BapsImagePickerVariant = 'dropzone' | 'buttons';

export const BAPS_IMAGE_PICKER_ACCEPT = 'image/png,image/jpeg,image/gif,image/svg+xml';

/** "PNG, JPG, GIF or SVG" from an accept string. */
export function bapsAcceptLabel(accept: string): string {
  const names = accept
    .split(',')
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean)
    .map((t) => {
      const raw = t.startsWith('.') ? t.slice(1) : t.endsWith('/*') ? t.slice(0, -2) : t.split('/')[1] ?? t;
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

/**
 * baps-image-picker — an avatar or logo upload with a live preview.
 *
 * After Untitled UI "File upload" (avatar beside the drop zone) and the
 * account settings avatar row (Delete / Update links): a 64 or 96px preview,
 * then either baps-file-upload as the drop zone or Replace / Remove
 * buttons. A refused file (type outside `accept`, or over `maxFileSize`)
 * shows a message in the hint line, read out by a polite live region, and
 * the current image stays.
 *
 * The preview of a picked file is an object URL this component creates and
 * revokes. `src` is the saved image from your server.
 *
 *   <baps-image-picker label="Profile photo" [(src)]="photo" [maxFileSize]="2097152" (fileChange)="upload($event)" />
 */
@Component({
  selector: 'baps-image-picker',
  imports: [BapsFileUpload, BapsButton],
  template: `
    <div class="baps-image-picker__body" role="group" [attr.aria-labelledby]="label ? labelId : null" [attr.aria-describedby]="messageId">
      @if (label) {
        <span class="baps-image-picker__label" [id]="labelId">{{ label }}</span>
      }
      <div class="baps-image-picker__row">
        <span class="baps-image-picker__preview">
          @if (src) {
            <img [src]="src" [alt]="alt" />
          } @else {
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
              @if (shape === 'circle') {
                <path d="M20 21a8 8 0 0 0-16 0" /><circle cx="12" cy="8" r="4" />
              } @else {
                <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21" />
              }
            </svg>
          }
        </span>
        @if (variant === 'dropzone') {
          <baps-file-upload
            class="baps-image-picker__zone"
            [accept]="accept"
            [maxFileSize]="maxFileSize"
            [disabled]="disabled"
            [invalid]="!!error"
            [brand]="brand"
            [buttonLabel]="src ? 'Replace image' : 'Upload image'"
            [description]="description"
            (filesSelected)="pick($event[0])"
            (filesRejected)="pick($event[0])"
          />
        } @else {
          <div class="baps-image-picker__actions">
            <input #fileInput type="file" hidden [accept]="accept" [disabled]="disabled" (change)="inputChange(fileInput)" />
            @if (src) {
              <baps-button [link]="true" severity="secondary" label="Remove" [brand]="brand" [disabled]="disabled" (click)="remove()" />
            }
            <baps-button [link]="true" [label]="src ? 'Replace' : 'Upload'" [brand]="brand" [disabled]="disabled" (click)="fileInput.click()" />
          </div>
        }
      </div>
      <p class="baps-image-picker__message" [class.baps-image-picker__message--error]="!!error" [id]="messageId" aria-live="polite">{{ error || (variant === 'buttons' ? description : hint) }}</p>
      @if (variant === 'dropzone' && src) {
        <baps-button class="baps-image-picker__remove" [link]="true" severity="secondary" label="Remove image" [brand]="brand" [disabled]="disabled" (click)="remove()" />
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/image-picker/_image-picker.scss'],
  host: {
    '[class]': "'baps-image-picker--' + shape + ' baps-image-picker--' + size",
    '[class.baps-sampark]': "brand === 'sampark'",
    '[class.baps-image-picker--disabled]': 'disabled',
  },
})
export class BapsImagePicker implements OnDestroy {
  private static nextId = 0;
  private readonly cdr = inject(ChangeDetectorRef);

  /** The image shown: your saved URL, or the preview of a picked file. */
  @Input() src: string | null = null;
  @Input() shape: BapsImagePickerShape = 'circle';
  @Input() size: BapsImagePickerSize = 'md';
  @Input() variant: BapsImagePickerVariant = 'dropzone';
  /** Visible group label, e.g. "Profile photo". */
  @Input() label?: string;
  /** Alt text for the preview image. */
  @Input() alt = '';
  /** Native accept filter. Default PNG, JPG, GIF and SVG. */
  @Input() accept = BAPS_IMAGE_PICKER_ACCEPT;
  /** Largest file in bytes. Unset: no limit. */
  @Input() maxFileSize?: number;
  /** Line under the drop zone (dropzone) or under the buttons (buttons). Default: the types and limit. */
  @Input() set description(value: string | undefined) {
    this._description = value;
  }
  get description(): string {
    if (this._description !== undefined) return this._description;
    const types = bapsAcceptLabel(this.accept);
    return this.maxFileSize !== undefined ? `${types}, up to ${bapsReadableFileSize(this.maxFileSize)}` : types;
  }
  /** Hint under the row in the dropzone variant. */
  @Input() hint = '';
  @Input() disabled = false;
  @Input() brand: BapsBrand = injectBapsBrand();

  @Output() readonly srcChange = new EventEmitter<string | null>();
  /** The accepted file, or null on Remove. Upload it yourself. */
  @Output() readonly fileChange = new EventEmitter<File | null>();
  /** The message for a refused file. */
  @Output() readonly rejected = new EventEmitter<string>();

  readonly labelId = `baps-image-picker-label-${BapsImagePicker.nextId}`;
  readonly messageId = `baps-image-picker-message-${BapsImagePicker.nextId++}`;
  error: string | null = null;
  private _description?: string;
  private objectUrl: string | null = null;

  pick(file: File | undefined): void {
    if (!file) return;
    this.error = bapsImagePickerError(file, this.accept, this.maxFileSize);
    if (this.error) {
      this.rejected.emit(this.error);
    } else {
      this.setSrc(typeof URL.createObjectURL === 'function' ? URL.createObjectURL(file) : null, true);
      this.fileChange.emit(file);
    }
    this.cdr.markForCheck();
  }

  inputChange(input: HTMLInputElement): void {
    this.pick(input.files?.[0]);
    input.value = '';
  }

  remove(): void {
    this.error = null;
    this.setSrc(null, false);
    this.fileChange.emit(null);
    this.cdr.markForCheck();
  }

  ngOnDestroy(): void {
    this.revoke();
  }

  private setSrc(src: string | null, owned: boolean): void {
    this.revoke();
    if (owned) this.objectUrl = src;
    this.src = src;
    this.srcChange.emit(src);
  }

  private revoke(): void {
    if (this.objectUrl) URL.revokeObjectURL?.(this.objectUrl);
    this.objectUrl = null;
  }
}
