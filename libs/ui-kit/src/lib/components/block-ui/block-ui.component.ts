import { Component, Input } from '@angular/core';
import { BlockUI } from 'primeng/blockui';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';

/** Anything PrimeNG can block: an element, or a component exposing its element. */
export type BapsBlockTarget =
  HTMLElement | { getBlockableElement(): HTMLElement };

/**
 * baps-block-ui — lays a mask over an element (or the whole page) so it
 * cannot be used while something runs. Wraps PrimeNG BlockUI
 * (primeng.dev/blockui).
 *
 * `target` takes a plain element (`#box` on a div) as well as a component
 * with `getBlockableElement()`; PrimeNG itself only takes the latter, so a
 * plain element is adapted here. No target blocks the page. Content inside
 * the tag shows centred on the mask. The mask colour is the preset's
 * overlay mask, so it follows the brand. Defaults are PrimeNG's own.
 */
@Component({
  selector: 'baps-block-ui, baps-blockui',
  imports: [BlockUI],
  template: `
    <p-blockui
      [class.baps-sampark]="brand === 'sampark'"
      [blocked]="blocked"
      [target]="blockable"
      [autoZIndex]="autoZIndex"
      [baseZIndex]="baseZIndex"
      [styleClass]="styleClass!"
    >
      <ng-content />
    </p-blockui>
  `,
})
export class BapsBlockUI {
  @Input() blocked = false;
  @Input() set target(value: BapsBlockTarget | null | undefined) {
    this.blockable =
      value instanceof HTMLElement
        ? { getBlockableElement: () => value }
        : (value ?? undefined);
  }
  @Input() autoZIndex = true;
  @Input() baseZIndex = 0;
  @Input() styleClass?: string;
  @Input() brand: BapsBrand = injectBapsBrand();

  protected blockable?: { getBlockableElement(): HTMLElement };
}
