import {
  Component,
  Input,
  ViewEncapsulation,
  forwardRef,
  ChangeDetectorRef,
  inject,
} from '@angular/core';
import {
  ControlValueAccessor,
  FormsModule,
  NG_VALUE_ACCESSOR,
} from '@angular/forms';
import { Slider } from 'primeng/slider';
import { SAMPARK_SLIDER_TOKENS } from '../../theme/sampark.theme';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';

@Component({
  selector: 'baps-slider',
  imports: [Slider, FormsModule],
  template: `
    <p-slider
      [(ngModel)]="value"
      [min]="min"
      [max]="max"
      [step]="step"
      [range]="range"
      [orientation]="orientation"
      [disabled]="disabled"
      [style]="style"
      [styleClass]="styleClass"
      [ariaLabel]="ariaLabel"
      [ariaLabelledBy]="ariaLabelledBy"
      [dt]="dt"
      (onChange)="onSliderChange($event)"
    ></p-slider>
    @for (v of tooltipValues; track $index) {
      <span
        class="baps-slider-tooltip"
        [style.left.%]="percent(v)"
        aria-hidden="true"
        >{{ format(v) }}</span
      >
    }
    @for (v of labelValues; track $index) {
      <span
        class="baps-slider-label"
        [style.left.%]="percent(v)"
        aria-hidden="true"
        >{{ format(v) }}</span
      >
    }
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/slider/_slider.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => BapsSlider),
      multi: true,
    },
  ],
  host: {
    '[class.baps-sampark]': "brand === 'sampark'",
    '[class.baps-slider-has-tooltip]': 'tooltipValues.length > 0',
    '[class.baps-slider--label-bottom]': "labelValues.length > 0 && labelLayout === 'bottom'",
    '[class.baps-slider--label-bottom-floating]':
      "labelValues.length > 0 && labelLayout === 'bottom-floating'",
    '[class.baps-slider--lg]': "size === 'lg'",
  },
})
export class BapsSlider implements ControlValueAccessor {
  /** A value written from code has no template event behind it to schedule a render. */
  private readonly cdr = inject(ChangeDetectorRef);
  @Input() min = 0;
  @Input() max = 100;
  @Input() step = 1;
  @Input() range = false;
  @Input() orientation: 'horizontal' | 'vertical' = 'horizontal';
  @Input() disabled = false;
  @Input() style?: Record<string, string | number>;
  @Input() styleClass?: string;
  @Input() brand: BapsBrand = injectBapsBrand();
  @Input() ariaLabel?: string;
  @Input() ariaLabelledBy?: string;
  @Input() showValueTooltip = false;
  /**
   * Value text under each handle, from Untitled UI Slider
   * (zXcpCj6tGToI8RVYKsSZll 1086:534):
   * - `bottom`: plain 16px text 8px under the handle (Label=Bottom).
   * - `bottom-floating`: a small bubble 4px under the handle, its arrow
   *   pointing up (Label=Bottom floating).
   * The host reserves the label's height below the track. Horizontal only.
   * `showValueTooltip` is the bubble above the handle and is unchanged.
   */
  @Input() labelLayout?: 'bottom' | 'bottom-floating';
  /**
   * Turns a value into the text the tooltip and labels show, e.g.
   * `(v) => v + '%'`. Unset shows the number. Visual only: screen readers
   * still hear the number from aria-valuenow.
   */
  @Input() valueFormatter?: (value: number) => string;
  /**
   * `lg` is Untitled UI's geometry: an 8px track and a 24px white handle with
   * a 1px accent border. Unset keeps the BAPS slider (MyBKY 4px track and
   * 18px handle, Sampark 3px track and 20px handle).
   */
  @Input() size?: 'md' | 'lg';

  value: any = 0;

  get tooltipValues(): number[] {
    if (!this.showValueTooltip || this.orientation !== 'horizontal') return [];
    return this.range ? (this.value ?? []) : [this.value ?? this.min];
  }

  get labelValues(): number[] {
    if (!this.labelLayout || this.orientation !== 'horizontal') return [];
    return this.range ? (this.value ?? []) : [this.value ?? this.min];
  }

  format(value: number): string {
    return this.valueFormatter ? this.valueFormatter(value) : String(value);
  }

  percent(value: number): number {
    const span = this.max - this.min;
    if (span <= 0) return 0;
    return Math.min(100, Math.max(0, ((value - this.min) / span) * 100));
  }

  get dt(): object | undefined {
    return this.brand === 'sampark' ? SAMPARK_SLIDER_TOKENS : undefined;
  }

  private onChange: (value: any) => void = () => undefined;
  private onTouched: () => void = () => undefined;

  onSliderChange(event: { value?: number; values?: number[] }): void {
    this.value = this.range ? event.values : event.value;
    this.onChange(this.value);
    this.onTouched();
  }

  writeValue(value: any): void {
    this.cdr.markForCheck();
    this.value = value ?? (this.range ? [this.min, this.max] : this.min);
  }

  registerOnChange(fn: (value: any) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.cdr.markForCheck();
    this.disabled = isDisabled;
  }
}
