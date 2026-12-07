import {
  AfterViewChecked,
  Component,
  ContentChildren,
  ElementRef,
  Input,
  QueryList,
  TemplateRef,
  inject,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { PrimeTemplate, SharedModule } from 'primeng/api';
import { ImageCompare } from 'primeng/imagecompare';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';

/**
 * baps-image-compare — two images stacked with a slider that reveals one
 * over the other (before/after). Wraps PrimeNG ImageCompare
 * (primeng.dev/imagecompare). Put the images in `pTemplate="left"` and
 * `pTemplate="right"`.
 *
 * Accessible name: PrimeNG 21.1.3 binds `ariaLabel` / `ariaLabelledby` to
 * its root `<div>`, which has no role (axe: aria-prohibited-attr), and
 * leaves the `<input type="range">` people actually operate unnamed. The
 * wrapper writes the name on the range input instead; default "Compare
 * images".
 */
@Component({
  selector: 'baps-image-compare, baps-imagecompare',
  imports: [ImageCompare, SharedModule, NgTemplateOutlet],
  template: `
    <p-imagecompare
      [class.baps-sampark]="brand === 'sampark'"
      [tabindex]="tabindex!"
    >
      @if (tpl('left'); as t) {
        <ng-template pTemplate="left"
          ><ng-container *ngTemplateOutlet="t"
        /></ng-template>
      }
      @if (tpl('right'); as t) {
        <ng-template pTemplate="right"
          ><ng-container *ngTemplateOutlet="t"
        /></ng-template>
      }
    </p-imagecompare>
  `,
  host: { style: 'display: block' },
})
export class BapsImageCompare implements AfterViewChecked {
  @Input() tabindex?: number;
  /** Name of the slider. Ignored when `ariaLabelledby` is set. */
  @Input() ariaLabel = 'Compare images';
  @Input() ariaLabelledby?: string;
  @Input() brand: BapsBrand = injectBapsBrand();

  @ContentChildren(PrimeTemplate) templates?: QueryList<PrimeTemplate>;
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  tpl(type: string): TemplateRef<unknown> | undefined {
    return this.templates?.find((t) => t.getType() === type)?.template;
  }

  ngAfterViewChecked(): void {
    const range = this.host.nativeElement.querySelector<HTMLInputElement>(
      'input[type="range"]',
    );
    if (!range) return;
    if (this.ariaLabelledby) {
      range.setAttribute('aria-labelledby', this.ariaLabelledby);
      range.removeAttribute('aria-label');
    } else {
      range.setAttribute('aria-label', this.ariaLabel);
      range.removeAttribute('aria-labelledby');
    }
  }
}
