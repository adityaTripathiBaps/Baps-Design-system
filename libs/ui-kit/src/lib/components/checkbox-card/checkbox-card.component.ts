import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  ViewChild,
  ViewEncapsulation,
  forwardRef,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsFeaturedIcon } from '../featured-icon/featured-icon.component';
import type { BapsIconName } from '../icon/icon-set';

/**
 * baps-checkbox-card — a whole card that selects like a checkbox or a radio.
 *
 * Anatomy after Untitled UI "Checkbox group item" (types Checkbox, Radio
 * button, Icon simple, Avatar, Payment icon); values are BAPS tokens only (see
 * ../../styles/components/checkbox-card/_checkbox-card.scss).
 *
 * ## Usage
 *   <baps-checkbox-card label="Parking seva" hint="Gate 2, 4 to 8 PM" [(ngModel)]="parking" />
 *
 *   <!-- one choice: same name, one shared model -->
 *   <baps-checkbox-card type="radio" name="shift" value="am" label="Morning" [(ngModel)]="shift" />
 *   <baps-checkbox-card type="radio" name="shift" value="pm" label="Evening" [(ngModel)]="shift" />
 *
 *   <!-- media and a trailing check circle -->
 *   <baps-checkbox-card icon="users" indicator="trailing" label="Family pass" />
 *   <baps-checkbox-card indicator="trailing" label="Nilesh Patel">
 *     <baps-avatar bapsCardMedia … />
 *     <baps-tag value="Lead" />            <!-- default slot: under the hint -->
 *   </baps-checkbox-card>
 *
 * The control is a real <input type="checkbox|radio">, visually hidden, and the
 * whole card is its <label>, so click, Space and (radio) arrow keys are native.
 * Selected styling reads `:has(input:checked)`, so it is right even when the
 * browser unchecks a sibling radio that Angular has not written to.
 */
export type BapsCheckboxCardType = 'checkbox' | 'radio';
/** leading: the box or dot before the text · trailing: a check circle after it. */
export type BapsCheckboxCardIndicator = 'leading' | 'trailing';
/** sm 14px text, 16px control · md 16px text, 22px control (BAPS checkbox sizes). */
export type BapsCheckboxCardSize = 'sm' | 'md';
/**
 * auto: the type's own mark (box for checkbox, dot for radio) · checkbox: a
 * radio drawn with the checked box, Untitled's single-select checkbox group.
 */
export type BapsCheckboxCardControl = 'auto' | 'checkbox';

let nextCheckboxCardId = 0;

@Component({
  selector: 'baps-checkbox-card',
  imports: [BapsFeaturedIcon],
  template: `
    <label class="baps-checkbox-card__body" [for]="inputId">
      <input
        #input
        class="baps-checkbox-card__input"
        [type]="type"
        [id]="inputId"
        [attr.name]="name || null"
        [value]="type === 'radio' ? (value ?? '') : 'on'"
        [checked]="checked"
        [disabled]="disabled"
        [attr.aria-labelledby]="inputId + '-label'"
        [attr.aria-describedby]="hint ? inputId + '-hint' : null"
        (change)="onInputChange()"
        (blur)="onTouched()"
      />
      <span class="baps-checkbox-card__control" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"
             stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
      </span>
      @if (icon) {
        <baps-featured-icon class="baps-checkbox-card__media" [icon]="icon" size="sm" [brand]="brand" />
      }
      <ng-content select="[bapsCardMedia]"></ng-content>
      <span class="baps-checkbox-card__text">
        <!-- No whitespace around {{ label }}: the meta's gap is its margin. -->
        <span class="baps-checkbox-card__label" [id]="inputId + '-label'">{{ label }}@if (labelMeta) {<span class="baps-checkbox-card__meta">{{ labelMeta }}</span>}</span>
        @if (hint) {
          <span class="baps-checkbox-card__hint" [id]="inputId + '-hint'">{{ hint }}</span>
        }
        <ng-content></ng-content>
      </span>
    </label>
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/checkbox-card/_checkbox-card.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => BapsCheckboxCard),
      multi: true,
    },
  ],
  host: {
    '[class]': 'hostClasses',
    '[class.baps-sampark]': "brand === 'sampark'",
  },
})
export class BapsCheckboxCard implements ControlValueAccessor {
  /** checkbox: any number of cards on · radio: one per `name`. */
  @Input() type: BapsCheckboxCardType = 'checkbox';
  /** Card title. Also the input's accessible name. */
  @Input({ required: true }) label!: string;
  /** Regular-weight text after the title, e.g. a price or a time. */
  @Input() labelMeta?: string;
  /** Supporting line under the title; read after the name (aria-describedby). */
  @Input() hint?: string;
  /** BAPS icon in a small featured icon before the text. */
  @Input() icon?: BapsIconName;
  @Input() indicator: BapsCheckboxCardIndicator = 'leading';
  @Input() size: BapsCheckboxCardSize = 'sm';
  /** checkbox: a leading radio drawn as a box with a check. Still one choice, still a radio. */
  @Input() control: BapsCheckboxCardControl = 'auto';
  /** Radio only: the value the shared model takes when this card is chosen. */
  @Input() value?: unknown;
  /** Radio cards in one group share a name, so the browser keeps one checked. */
  @Input() name?: string;
  @Input() checked = false;
  @Input() disabled = false;
  @Input() inputId = `baps-checkbox-card-${nextCheckboxCardId++}`;
  /** Visual skin. Defaults to the app's provided brand, else mybky. */
  @Input() brand: BapsBrand = injectBapsBrand();

  /** Fires with the new checked state; use [(checked)] without forms. */
  @Output() checkedChange = new EventEmitter<boolean>();

  @ViewChild('input', { static: true }) private input?: ElementRef<HTMLInputElement>;

  private onChange: (value: unknown) => void = () => undefined;
  onTouched: () => void = () => undefined;

  get hostClasses(): string {
    return [
      `baps-checkbox-card--${this.type}`,
      `baps-checkbox-card--${this.indicator}`,
      `baps-checkbox-card--${this.size}`,
      this.control === 'checkbox' ? 'baps-checkbox-card--box' : '',
    ]
      .filter(Boolean)
      .join(' ');
  }

  onInputChange(): void {
    this.checked = this.input?.nativeElement.checked ?? !this.checked;
    this.checkedChange.emit(this.checked);
    if (this.type === 'radio') {
      if (this.checked) this.onChange(this.value);
    } else {
      this.onChange(this.checked);
    }
  }

  writeValue(model: unknown): void {
    this.checked = this.type === 'radio' ? model === this.value : !!model;
    // A sibling radio the browser unchecked still holds checked=true here, so
    // the [checked] binding would not see a change; write the DOM directly.
    if (this.input) this.input.nativeElement.checked = this.checked;
  }

  registerOnChange(fn: (value: unknown) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.disabled = disabled;
  }
}
