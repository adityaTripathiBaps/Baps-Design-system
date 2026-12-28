import { ChangeDetectionStrategy, Component, Input, ViewEncapsulation } from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsIcon } from '../icon/icon.component';

/** light: for light surfaces · dark: for dark surfaces and imagery. */
export type BapsCloseButtonTheme = 'light' | 'dark';
/** xs 28px (16px icon) · sm 36px (20) · md 40px (20) · lg 44px (24). */
export type BapsCloseButtonSize = 'xs' | 'sm' | 'md' | 'lg';

/**
 * baps-close-button — the X that dismisses a dialog, drawer, banner or card.
 *
 * Untitled UI "Close X": 8px radius, sizes 28/36/40/44 with 16/20/20/24
 * icons, light and dark themes. A native button; listen with (click).
 *
 * ## Usage
 *   <baps-close-button (click)="closeDialog()" />
 *   <baps-close-button theme="dark" size="lg" label="Close video" />
 */
@Component({
  selector: 'baps-close-button',
  imports: [BapsIcon],
  template: `
    <button type="button" class="baps-close-button__control" [attr.aria-label]="label" [disabled]="disabled">
      <baps-icon name="x" [size]="iconSize" />
    </button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/utility-button/_utility-button.scss'],
  host: {
    '[class]': "'baps-close-button--' + theme + ' baps-close-button--' + size",
    '[class.baps-sampark]': "brand === 'sampark'",
  },
})
export class BapsCloseButton {
  @Input() theme: BapsCloseButtonTheme = 'light';
  @Input() size: BapsCloseButtonSize = 'sm';
  /** Accessible name. Name what closes when it is not obvious: "Close volunteer form". */
  @Input() label = 'Close';
  @Input() disabled = false;
  /** Visual skin. Defaults to the app's provided brand, else mybky. */
  @Input() brand: BapsBrand = injectBapsBrand();

  get iconSize(): number {
    return { xs: 16, sm: 20, md: 20, lg: 24 }[this.size];
  }
}
