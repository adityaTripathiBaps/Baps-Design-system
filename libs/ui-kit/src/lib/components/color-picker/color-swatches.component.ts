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

/** sm 24px · md 32px swatches. */
export type BapsColorSwatchesSize = 'sm' | 'md';

/** "var(--color-mybky-blue-600)" reads as "mybky blue 600". */
export function swatchName(color: string): string {
  const token = /^var\(--color-([\w-]+)/.exec(color.trim());
  return token ? token[1].replace(/-/g, ' ') : color;
}

/**
 * baps-color-swatches — a row or grid of colour swatches that selects one,
 * like a radio group: Untitled UI "Saved swatches" (sm / md, with Add),
 * "Brand swatches", "Gray swatches" and the grid of "Color swatch picker".
 *
 * `colors` are CSS colour values. Pass token references,
 * var(--color-…), so the swatches follow the brand and the dark scheme; the
 * value emitted is the string you passed.
 *
 * Arrow keys move and select, Home and End jump, as a radio group does. The
 * Add button emits `add`; saving the colour is the app's job.
 */
@Component({
  selector: 'baps-color-swatches',
  template: `
    <div class="baps-color-swatches__list" role="radiogroup" [attr.aria-label]="ariaLabel">
      @for (color of colors; track color; let i = $index) {
        <button
          type="button"
          role="radio"
          class="baps-color-swatches__swatch"
          [class.baps-color-swatches__swatch--selected]="color === value"
          [style.background-color]="color"
          [attr.aria-checked]="color === value"
          [attr.aria-label]="labels?.[i] ?? name(color)"
          [attr.tabindex]="i === focusIndex ? 0 : -1"
          [disabled]="disabled"
          (click)="select(color)"
          (keydown)="onKey($event, i)"
        ></button>
      }
      @if (addable) {
        <button
          type="button"
          class="baps-color-swatches__add"
          [attr.aria-label]="addLabel"
          [disabled]="disabled"
          (click)="add.emit()"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
      }
    </div>
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/color-picker/_color-swatches.scss'],
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BapsColorSwatches), multi: true }],
  host: {
    '[class.baps-sampark]': "brand === 'sampark'",
    '[class.baps-color-swatches--sm]': "size === 'sm'",
    '[class.baps-color-swatches--md]': "size === 'md'",
  },
})
export class BapsColorSwatches implements ControlValueAccessor {
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** CSS colour values; token references follow the brand and dark scheme. */
  @Input() colors: string[] = [];
  /** Accessible names, one per colour. Default: the token name. */
  @Input() labels?: string[];
  /** The selected colour, one of `colors`. */
  @Input() value: string | null = null;
  @Input() size: BapsColorSwatchesSize = 'md';
  /** Shows the Add button after the swatches. */
  @Input() addable = false;
  @Input() addLabel = 'Add colour';
  /** Names the group. */
  @Input() ariaLabel = 'Colours';
  @Input() disabled = false;
  @Input() brand: BapsBrand = injectBapsBrand();

  @Output() readonly valueChange = new EventEmitter<string>();
  /** The Add button was pressed. */
  @Output() readonly add = new EventEmitter<void>();

  private onChange: (v: string) => void = () => undefined;
  private onTouched: () => void = () => undefined;

  /** Roving tabindex: the selected swatch, else the first. */
  get focusIndex(): number {
    return Math.max(0, this.colors.indexOf(this.value ?? ''));
  }

  name(color: string): string {
    return swatchName(color);
  }

  select(color: string): void {
    this.value = color;
    this.onChange(color);
    this.onTouched();
    this.valueChange.emit(color);
  }

  onKey(event: KeyboardEvent, index: number): void {
    const last = this.colors.length - 1;
    const next =
      event.key === 'ArrowRight' || event.key === 'ArrowDown'
        ? index === last ? 0 : index + 1
        : event.key === 'ArrowLeft' || event.key === 'ArrowUp'
          ? index === 0 ? last : index - 1
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? last
              : -1;
    if (next < 0) return;
    event.preventDefault();
    this.select(this.colors[next]);
    this.cdr.markForCheck();
    // Focus follows selection once the tabindex has moved.
    queueMicrotask(() =>
      this.host.nativeElement.querySelectorAll<HTMLElement>('.baps-color-swatches__swatch')[next]?.focus(),
    );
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
