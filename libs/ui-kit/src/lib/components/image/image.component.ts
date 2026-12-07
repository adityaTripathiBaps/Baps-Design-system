import {
  Component,
  ContentChildren,
  EventEmitter,
  Input,
  Output,
  QueryList,
  TemplateRef,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { PrimeTemplate, SharedModule } from 'primeng/api';
import { Image } from 'primeng/image';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';

/**
 * baps-image — an image that can open a full-screen preview with zoom and
 * rotate. Wraps PrimeNG Image (primeng.dev/image).
 *
 * Templates, as `pTemplate` inside the tag: `indicator` (the hover mask),
 * `image` (gets `errorCallback`), `preview` (gets `class`, `style`,
 * `previewCallback`) and the toolbar icons `rotaterighticon`,
 * `rotatelefticon`, `zoomouticon`, `zoominicon`, `closeicon`.
 * Defaults are PrimeNG's own (primeng-image.mjs).
 */
@Component({
  selector: 'baps-image',
  imports: [Image, SharedModule, NgTemplateOutlet],
  template: `
    <p-image
      [class.baps-sampark]="brand === 'sampark'"
      [src]="src"
      [srcSet]="srcSet"
      [sizes]="sizes"
      [previewImageSrc]="previewImageSrc"
      [previewImageSrcSet]="previewImageSrcSet"
      [previewImageSizes]="previewImageSizes"
      [alt]="alt"
      [width]="width"
      [height]="height"
      [loading]="loading"
      [preview]="preview"
      [imageClass]="imageClass!"
      [imageStyle]="imageStyle!"
      [styleClass]="styleClass!"
      [appendTo]="appendTo"
      (onShow)="shown.emit($event)"
      (onHide)="hidden.emit($event)"
      (onImageError)="imageError.emit($event)"
    >
      @if (tpl('image'); as t) {
        <ng-template pTemplate="image" let-errorCallback="errorCallback">
          <ng-container *ngTemplateOutlet="t; context: { errorCallback }" />
        </ng-template>
      }
      @if (tpl('preview'); as t) {
        <ng-template
          pTemplate="preview"
          let-class="class"
          let-style="style"
          let-previewCallback="previewCallback"
        >
          <ng-container
            *ngTemplateOutlet="
              t;
              context: { class: class, style, previewCallback }
            "
          />
        </ng-template>
      }
      @for (type of iconTypes; track type) {
        @if (tpl(type); as t) {
          <ng-template [pTemplate]="type"
            ><ng-container *ngTemplateOutlet="t"
          /></ng-template>
        }
      }
    </p-image>
  `,
  host: { style: 'display: inline-block' },
})
export class BapsImage {
  @Input() src?: string;
  @Input() srcSet?: string;
  @Input() sizes?: string;
  /** A larger image for the preview; falls back to `src`. */
  @Input() previewImageSrc?: string;
  @Input() previewImageSrcSet?: string;
  @Input() previewImageSizes?: string;
  /** Required for anything that is not decoration. */
  @Input() alt?: string;
  @Input() width?: string;
  @Input() height?: string;
  @Input() loading?: 'lazy' | 'eager';
  /** Hover mask and click open the full-screen preview. */
  @Input() preview = false;
  @Input() imageClass?: string;
  @Input() imageStyle?: Record<string, string | number>;
  @Input() styleClass?: string;
  @Input() appendTo?: HTMLElement | 'body' | 'self';
  @Input() brand: BapsBrand = injectBapsBrand();

  @Output() readonly shown = new EventEmitter<unknown>();
  @Output() readonly hidden = new EventEmitter<unknown>();
  @Output() readonly imageError = new EventEmitter<Event>();

  @ContentChildren(PrimeTemplate) templates?: QueryList<PrimeTemplate>;

  protected readonly iconTypes = [
    'indicator',
    'rotaterighticon',
    'rotatelefticon',
    'zoomouticon',
    'zoominicon',
    'closeicon',
  ];

  tpl(type: string): TemplateRef<unknown> | undefined {
    return this.templates?.find((t) => t.getType() === type)?.template;
  }
}
