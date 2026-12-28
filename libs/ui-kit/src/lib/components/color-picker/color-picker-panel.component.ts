import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  ViewEncapsulation,
  forwardRef,
  inject,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import {
  BapsHsb,
  formatColor,
  hexToRgb,
  hsbToHex,
  parseColor,
  resolveCssColor,
  rgbToHsb,
} from './color-math';
import { BapsColorSlider } from './color-slider.component';
import { BapsColorSwatches } from './color-swatches.component';

/** swatch: a swatch grid with a preview and hex field · minimal: sliders and a format field. */
export type BapsColorPickerPanelMode = 'swatch' | 'minimal';
export type BapsColorPickerPanelFormat = 'hex' | 'rgb' | 'hsl';

interface EyeDropperLike {
  open(): Promise<{ sRGBHex: string }>;
}
type EyeDropperCtor = new () => EyeDropperLike;

/** The browser's EyeDropper constructor (Chromium), or undefined. */
export function eyeDropper(): EyeDropperCtor | undefined {
  return typeof window === 'undefined'
    ? undefined
    : (window as unknown as { EyeDropper?: EyeDropperCtor }).EyeDropper;
}

/**
 * baps-color-picker-panel — pure-code colour pickers after Untitled UI:
 *
 * - mode="swatch" ("Color swatch picker"): a grid of `swatches`, a preview
 *   and a hex field.
 * - mode="minimal" ("Minimal picker"): preview, an eye dropper where the
 *   browser has the EyeDropper API, hue and transparency sliders, and a
 *   format select with its value and opacity fields.
 *
 * The value is a colour string: '#rrggbb', or the swatch string picked
 * (a token reference stays a token reference). Opacity is separate, 0-100,
 * through `[(alpha)]`. No dependency: the sliders are native range inputs.
 */
@Component({
  selector: 'baps-color-picker-panel',
  imports: [BapsColorSwatches, BapsColorSlider],
  template: `
    <div class="baps-color-picker-panel__card" role="group" [attr.aria-label]="ariaLabel">
      @if (mode === 'swatch') {
        <baps-color-swatches
          [colors]="swatches"
          [value]="value"
          [brand]="brand"
          [disabled]="disabled"
          size="sm"
          ariaLabel="Swatches"
          (valueChange)="setValue($event)"
        />
      } @else {
        <div class="baps-color-picker-panel__row">
          <span class="baps-color-picker-panel__preview baps-color-picker-panel__preview--lg" aria-hidden="true">
            <span [style.background-color]="value" [style.opacity]="alpha / 100"></span>
          </span>
          @if (canDrop) {
            <button
              type="button"
              class="baps-color-picker-panel__dropper"
              aria-label="Pick a colour from the screen"
              [disabled]="disabled"
              (click)="drop()"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="m2 22 1-1h3l9-9M3 21v-3l9-9m3 6 4.3-4.3a2.1 2.1 0 1 0-3-3L12 9m3 6-6-6" />
              </svg>
            </button>
          }
        </div>
        <baps-color-slider channel="hue" [value]="hueValue" [brand]="brand" [disabled]="disabled" (valueChange)="setHue($event)" />
        <baps-color-slider
          channel="alpha"
          [value]="alpha"
          [color]="value ?? undefined"
          [brand]="brand"
          [disabled]="disabled"
          (valueChange)="setAlpha($event)"
        />
      }
      <div class="baps-color-picker-panel__row baps-color-picker-panel__fields">
        @if (mode === 'swatch') {
          <span class="baps-color-picker-panel__preview" aria-hidden="true">
            <span [style.background-color]="value"></span>
          </span>
        } @else {
          <select
            class="baps-color-picker-panel__field baps-color-picker-panel__format"
            aria-label="Colour format"
            [disabled]="disabled"
            #formatField
            (change)="setFormat(formatField.value)"
          >
            <option value="hex" [selected]="format === 'hex'">Hex</option>
            <option value="rgb" [selected]="format === 'rgb'">RGB</option>
            <option value="hsl" [selected]="format === 'hsl'">HSL</option>
          </select>
        }
        <label class="baps-color-picker-panel__field baps-color-picker-panel__text">
          @if (format === 'hex') {
            <span class="baps-color-picker-panel__prefix" aria-hidden="true">#</span>
          }
          <input
            type="text"
            spellcheck="false"
            autocomplete="off"
            [attr.aria-label]="format === 'hex' ? 'Hex colour' : format === 'rgb' ? 'RGB colour' : 'HSL colour'"
            [attr.aria-invalid]="invalidText || null"
            [disabled]="disabled"
            [value]="text"
            #textField
            (change)="typeText(textField.value)"
          />
        </label>
        @if (mode === 'minimal') {
          <label class="baps-color-picker-panel__field baps-color-picker-panel__alpha">
            <input
              type="number"
              min="0"
              max="100"
              aria-label="Opacity, percent"
              [disabled]="disabled"
              [value]="alpha"
              #alphaField
              (change)="setAlpha(alphaField.valueAsNumber)"
            />
            <span class="baps-color-picker-panel__suffix" aria-hidden="true">%</span>
          </label>
        }
      </div>
    </div>
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/color-picker/_color-swatches.scss'],
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BapsColorPickerPanel), multi: true }],
  host: {
    '[class.baps-sampark]': "brand === 'sampark'",
    '[class.baps-color-picker-panel--swatch]': "mode === 'swatch'",
    '[class.baps-color-picker-panel--minimal]': "mode === 'minimal'",
  },
})
export class BapsColorPickerPanel implements ControlValueAccessor {
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  @Input() mode: BapsColorPickerPanelMode = 'swatch';
  /** Swatch mode: the colours in the grid. Token references follow the brand. */
  @Input() swatches: string[] = [];
  /** '#rrggbb', or one of `swatches`. */
  @Input() set value(value: string | null) {
    this._value = value;
    this.hsb = null;
  }
  get value(): string | null {
    return this._value;
  }
  /** Opacity, 0-100. Minimal mode edits it; swatch mode ignores it. */
  @Input() alpha = 100;
  /** Minimal mode: how the value field reads. */
  @Input() format: BapsColorPickerPanelFormat = 'hex';
  @Input() ariaLabel = 'Colour picker';
  @Input() disabled = false;
  @Input() brand: BapsBrand = injectBapsBrand();

  @Output() readonly valueChange = new EventEmitter<string>();
  @Output() readonly alphaChange = new EventEmitter<number>();

  /** The browser has the EyeDropper API. */
  readonly canDrop = !!eyeDropper();
  invalidText = false;
  private _value: string | null = null;
  /** Kept while sliding so a grey keeps its hue, as PrimeNG keeps it. */
  private hsb: BapsHsb | null = null;
  private onChange: (v: string) => void = () => undefined;
  private onTouched: () => void = () => undefined;

  /** The value as '#rrggbb', a token reference resolved against the host. */
  get hex(): string {
    const resolved = resolveCssColor(this._value ?? '', this.host.nativeElement);
    return /^#[0-9a-f]{6}$/i.test(resolved) ? resolved.toLowerCase() : '#000000';
  }

  get text(): string {
    return formatColor(this.hex, this.format);
  }

  get hueValue(): number {
    return Math.round((this.hsb ?? rgbToHsb(hexToRgb(this.hex))).h);
  }

  setValue(value: string): void {
    this._value = value;
    this.invalidText = false;
    this.onChange(value);
    this.onTouched();
    this.valueChange.emit(value);
  }

  setHue(h: number): void {
    const next = { ...(this.hsb ?? rgbToHsb(hexToRgb(this.hex))), h };
    this.setValue(`#${hsbToHex(next)}`);
    this.hsb = next;
  }

  setFormat(format: string): void {
    if (format === 'hex' || format === 'rgb' || format === 'hsl') this.format = format;
    this.invalidText = false;
  }

  setAlpha(alpha: number): void {
    if (Number.isNaN(alpha)) return;
    this.alpha = Math.min(100, Math.max(0, Math.round(alpha)));
    this.alphaChange.emit(this.alpha);
  }

  typeText(text: string): void {
    const parsed = parseColor(text, this.format);
    this.invalidText = !parsed;
    if (parsed) {
      this.hsb = null;
      this.setValue(parsed);
    }
  }

  async drop(): Promise<void> {
    const Ctor = eyeDropper();
    if (!Ctor) return;
    try {
      const { sRGBHex } = await new Ctor().open();
      this.hsb = null;
      this.setValue(sRGBHex);
      this.cdr.markForCheck();
    } catch {
      /* Escape cancels the eye dropper; keep the current colour. */
    }
  }

  writeValue(value: string | null): void {
    this.value = value;
    this.cdr.markForCheck();
  }
  registerOnChange(fn: (v: string) => void): void {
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
