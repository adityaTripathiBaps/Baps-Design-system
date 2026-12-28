import { ChangeDetectionStrategy, Component, Input, ViewEncapsulation } from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsIcon } from '../icon/icon.component';
import type { BapsIconName } from '../icon/icon-set';
import { BapsTooltip } from '../tooltip/tooltip.directive';

/** secondary: white tile, border and shadow · tertiary: icon only, tile on hover. */
export type BapsUtilityButtonColor = 'secondary' | 'tertiary';
/** xs: 16px icon (28px box) · sm: 20px icon (32px box). */
export type BapsUtilityButtonSize = 'xs' | 'sm';

/**
 * baps-utility-button — a small icon-only button for toolbars, table rows
 * and card corners: copy, edit, download, more.
 *
 * Untitled UI "Utility button": 6px padding, 6px radius, 16 or 20px icon.
 * The tooltip text is also the accessible name, so an icon-only button is
 * never unnamed. With `href` it renders a link.
 *
 * ## Usage
 *   <baps-utility-button icon="copy" tooltip="Copy receipt number" (click)="copy()" />
 *   <baps-utility-button icon="download" tooltip="Download sabha notes" href="/notes.pdf" color="tertiary" size="xs" />
 */
@Component({
  selector: 'baps-utility-button',
  imports: [BapsIcon, BapsTooltip],
  template: `
    @if (href && !disabled) {
      <a
        class="baps-utility-button__control"
        [href]="href"
        [attr.target]="target ?? null"
        [attr.aria-label]="tooltip"
        [bapsTooltip]="tooltip"
        [tooltipPosition]="tooltipPosition"
        [brand]="brand"
      >
        <baps-icon [name]="icon" [size]="size === 'xs' ? 16 : 20" />
      </a>
    } @else {
      <button
        type="button"
        class="baps-utility-button__control"
        [disabled]="disabled"
        [attr.aria-label]="tooltip"
        [bapsTooltip]="tooltip"
        [tooltipPosition]="tooltipPosition"
        [tooltipDisabled]="disabled"
        [brand]="brand"
      >
        <baps-icon [name]="icon" [size]="size === 'xs' ? 16 : 20" />
      </button>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/utility-button/_utility-button.scss'],
  host: {
    '[class]': "'baps-utility-button--' + color + ' baps-utility-button--' + size",
    '[class.baps-sampark]': "brand === 'sampark'",
    '[class.baps-utility-button--disabled]': 'disabled',
  },
})
export class BapsUtilityButton {
  @Input({ required: true }) icon!: BapsIconName;
  /** Tooltip text and the button's accessible name, e.g. "Copy receipt number". */
  @Input({ required: true }) tooltip!: string;
  @Input() tooltipPosition: 'top' | 'bottom' | 'left' | 'right' = 'top';
  @Input() color: BapsUtilityButtonColor = 'secondary';
  @Input() size: BapsUtilityButtonSize = 'sm';
  /** Renders an <a>. A disabled link renders a disabled <button> instead, since a link cannot be disabled. */
  @Input() href?: string;
  @Input() target?: string;
  @Input() disabled = false;
  /** Visual skin. Defaults to the app's provided brand, else mybky. */
  @Input() brand: BapsBrand = injectBapsBrand();
}
