import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  Output,
  ViewEncapsulation,
  forwardRef,
  inject,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';

/** hue: 0-360 degrees · alpha: 0-100 percent. */
export type BapsColorSliderChannel = 'hue' | 'alpha';

/**
 * baps-color-slider — Untitled UI "Hue slider" and "Transparency slider".
 *
 * A native <input type="range"> on a painted track, so arrow keys, Page
 * Up/Down, Home/End, touch and the screen-reader value all come from the
 * platform. `channel="hue"` runs 0-360 over the spectrum; `channel="alpha"`
 * runs 0-100 from transparent to `color` over a checkerboard.
 */
@Component({
  selector: 'baps-color-slider',
  template: `
    <input
      type="range"
      class="baps-color-slider__input"
      min="0"
      [max]="max"
      step="1"
      [value]="value"
      [disabled]="disabled"
      [attr.aria-label]="ariaLabel ?? (channel === 'hue' ? 'Hue' : 'Transparency')"
      [attr.aria-valuetext]="valueText"
      [style.--baps-color-slider-color]="color"
      (input)="onInput(field.valueAsNumber)"
      (change)="onTouched()"
      #field
    />
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/color-picker/_color-swatches.scss'],
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BapsColorSlider), multi: true }],
  host: {
    '[class.baps-sampark]': "brand === 'sampark'",
    '[class.baps-color-slider--hue]': "channel === 'hue'",
    '[class.baps-color-slider--alpha]': "channel === 'alpha'",
  },
})
export class BapsColorSlider implements ControlValueAccessor {
  private readonly cdr = inject(ChangeDetectorRef);

  @Input() channel: BapsColorSliderChannel = 'hue';
  /** Degrees for hue, percent for alpha. */
  @Input() value = 0;
  /** Alpha only: the opaque end of the track. Default the brand primary. */
  @Input() color?: string;
  /** Default "Hue" or "Transparency". */
  @Input() ariaLabel?: string;
  @Input() disabled = false;
  @Input() brand: BapsBrand = injectBapsBrand();

  @Output() readonly valueChange = new EventEmitter<number>();

  private onChange: (v: number) => void = () => undefined;
  protected onTouched: () => void = () => undefined;

  get max(): number {
    return this.channel === 'hue' ? 360 : 100;
  }

  get valueText(): string {
    return this.channel === 'hue' ? `${this.value} degrees` : `${this.value}% opacity`;
  }

  onInput(value: number): void {
    this.value = value;
    this.onChange(value);
    this.valueChange.emit(value);
  }

  writeValue(value: number | null): void {
    this.value = value ?? 0;
    this.cdr.markForCheck();
  }
  registerOnChange(fn: (v: number) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
    this.cdr.markForCheck();
  }
}
