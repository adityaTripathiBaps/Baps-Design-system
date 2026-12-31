import {
  Component,
  EventEmitter,
  Input,
  Output,
  forwardRef,
  ChangeDetectorRef,
  ElementRef,
  inject,
  AfterViewInit,
  OnChanges,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormsModule } from '@angular/forms';
import { ToggleSwitch } from 'primeng/toggleswitch';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';

// Deterministic per-instance id, matching baps-checkbox — Math.random() here
// would break SSR hydration, and `label [for]` needs an id that actually
// exists, so `inputId` can no longer be left undefined.
let nextSwitchId = 0;

@Component({
  selector: 'baps-toggleswitch',
  imports: [ToggleSwitch, FormsModule],
  template: `
    <div class="baps-switch-wrapper" [class.baps-switch-has-hint]="label && hint">
      <p-toggleswitch
        [(ngModel)]="value"
        [disabled]="disabled"
        [readonly]="readonly"
        [inputId]="inputId"
        [ariaLabel]="ariaLabel"
        (onChange)="onUserChange($event.checked)"
      ></p-toggleswitch>
      @if (label) {
        <label [for]="inputId" class="p-toggleswitch-label" [class.p-disabled]="disabled">{{ label }}</label>
        @if (hint) {
          <span class="baps-switch-hint" [id]="inputId + '-hint'">{{ hint }}</span>
        }
      }
    </div>
  `,
  // Size/brand geometry lives in the global skins keyed off the host classes
  // below: _switch.scss (MyBKY sm/lg) and _switch-sampark.scss (Sampark).
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => BapsToggleSwitch),
      multi: true,
    },
  ],
  host: {
    '[class.baps-switch-xs]': "size === 'xs'",
    '[class.baps-switch-sm]': "size === 'sm'",
    '[class.baps-switch-lg]': "size === 'lg'",
    '[class.baps-switch-xl]': "size === 'xl'",
    '[class.baps-sampark]': "brand === 'sampark'",
  },
})
export class BapsToggleSwitch implements ControlValueAccessor, AfterViewInit, OnChanges {
  /** A value written from code has no template event behind it to schedule a render. */
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  /**
   * Trailing text. Every variant in Figma node 13197:89115 "Switch" is
   * `track + "Placeholder Text"`, so the label is the norm, not the
   * exception. Mirrors `baps-checkbox`: real `<label [for]>` bound to the
   * rendered input, so clicking the text toggles and screen readers get a
   * name. Omit it and the DOM is a bare switch as before.
   */
  @Input() label?: string;
  /**
   * Supporting text under the label (Untitled UI Toggle, Supporting text=True).
   * Needs a label; wired to the input as aria-describedby. With a hint the
   * label takes the medium weight, as in Figma.
   */
  @Input() hint?: string;
  /**
   * Accessible name for a switch with no visible `label`, such as one in a
   * menu row or a table cell. Lands on the input as aria-label. With a
   * `label` it is not needed: the <label for> already names the input.
   */
  @Input() ariaLabel?: string;
  @Input() disabled = false;
  @Input() readonly = false;
  @Input() inputId = `baps-switch-${nextSwitchId++}`;
  /**
   * MyBKY (events-ui --switch-*): sm 28×16 / md 36×20 (default) / lg 40×24;
   * xs renders the sm box. Sampark (spm-ui switchsize): xs 28×16 / sm 32×20 /
   * md 36×22 (default) / lg 40×24.
   *
   * xl is Untitled UI's md toggle, 44×24 with a 20px thumb and 2px inset,
   * in both brands (Sampark keeps its square radius). Untitled's sm (36×20)
   * is the BAPS MyBKY md. A hint next to xl uses the 16/24 text step and a
   * 12px gap; every other size uses 14/20 and 8px.
   */
  @Input() size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md';
  /**
   * Sampark renders spm-ui's square switch (_switch-sampark.scss): 3–4px track
   * radius, inset track shadow. Also applied page-wide by .baps-ds-sampark.
   */
  @Input() brand: BapsBrand = injectBapsBrand();
  /**
   * The new state, emitted only when the USER toggles. A value written by the
   * form (setValue / patchValue) does not emit, so a handler that patches the
   * form from here cannot loop the way `valueChanges` does.
   */
  @Output() valueChange = new EventEmitter<boolean>();

  value = false;

  onModelChange: any = () => { /* empty */ };
  onModelTouched: any = () => { /* empty */ };

  ngAfterViewInit(): void {
    this.syncHint();
  }

  ngOnChanges(): void {
    this.syncHint();
  }

  /** PrimeNG's ToggleSwitch has no aria-describedby input, so it is set here. */
  private syncHint(): void {
    const input = this.host.nativeElement.querySelector('input');
    if (!input) return;
    if (this.label && this.hint) input.setAttribute('aria-describedby', `${this.inputId}-hint`);
    else input.removeAttribute('aria-describedby');
  }

  onUserChange(checked: boolean): void {
    this.onModelChange(checked);
    // A user toggle is the touch: without it, validation gated on `touched`
    // never showed.
    this.onModelTouched();
    this.valueChange.emit(checked);
  }

  writeValue(value: any): void {
    this.cdr.markForCheck();
    this.value = !!value;
  }
  registerOnChange(fn: any): void {
    this.onModelChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onModelTouched = fn;
  }
  setDisabledState(isDisabled: boolean): void {
    this.cdr.markForCheck();
    this.disabled = isDisabled;
  }
}
