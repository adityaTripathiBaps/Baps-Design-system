import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  Output,
  ViewEncapsulation,
  inject,
} from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsColorPickerPanel } from '../color-picker/color-picker-panel.component';

/** One colour stop: any CSS colour (a token reference stays one) at 0-100%. */
export interface BapsGradientStop {
  color: string;
  position: number;
}

/** The two stops a picker starts with when none are given: the brand accent fading to its palest step. */
export function bapsGradientDefaultStops(brand: BapsBrand): BapsGradientStop[] {
  return brand === 'sampark'
    ? [
        { color: 'var(--color-sampark-primary-80)', position: 0 },
        { color: 'var(--color-sampark-primary-10)', position: 100 },
      ]
    : [
        { color: 'var(--color-mybky-blue-700)', position: 0 },
        { color: 'var(--color-mybky-blue-100)', position: 100 },
      ];
}

/** Untitled's four gradient types. `angle` applies to linear and angular only. */
export type BapsGradientType = 'linear' | 'radial' | 'angular' | 'diamond';

export const BAPS_GRADIENT_TYPES: readonly BapsGradientType[] = ['linear', 'radial', 'angular', 'diamond'];

const DIAMOND_CORNERS = ['top left', 'top right', 'bottom left', 'bottom right'] as const;

/**
 * The CSS for a set of stops, sorted by position. The result is a value for
 * the `background` property: linear, radial and angular are one gradient
 * image; diamond is four "to corner" linear gradients, one per quadrant,
 * each starting at the centre, because CSS has no diamond gradient.
 */
export function bapsGradientCss(
  stops: readonly BapsGradientStop[],
  angle = 90,
  type: BapsGradientType = 'linear',
): string {
  const list = [...stops]
    .sort((a, b) => a.position - b.position)
    .map((s) => `${s.color} ${Math.round(s.position)}%`)
    .join(', ');
  if (type === 'radial') return `radial-gradient(circle, ${list})`;
  if (type === 'angular') return `conic-gradient(from ${Math.round(angle)}deg, ${list})`;
  if (type === 'diamond') {
    return DIAMOND_CORNERS.map((c) => `linear-gradient(to ${c}, ${list}) ${c} / 50% 50% no-repeat`).join(', ');
  }
  return `linear-gradient(${Math.round(angle)}deg, ${list})`;
}

const TYPE_LABELS: Record<BapsGradientType, string> = {
  linear: 'Linear',
  radial: 'Radial',
  angular: 'Angular',
  diamond: 'Diamond',
};

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/**
 * baps-gradient-picker — a gradient editor: preview bar, a stop track
 * with draggable stops, the type (linear, radial, angular, diamond) when
 * `showType` is set, an angle field for linear and angular, the selected stop's colour through
 * baps-color-picker-panel, and the CSS string it produces.
 *
 * Two stops by default; `multiStop` adds "Add stop" and "Remove stop" and a
 * click on the track adds a stop there. Stops are role="slider": arrow keys
 * move one percent, Shift+arrow ten, Home/End to the ends, Delete removes
 * (multi-stop, never below two).
 *
 *   <baps-gradient-picker [swatches]="brandSwatches" [(stops)]="stops" [(angle)]="angle" (cssChange)="css = $event" />
 */
@Component({
  selector: 'baps-gradient-picker',
  imports: [BapsColorPickerPanel],
  template: `
    <div class="baps-gradient-picker__card" role="group" [attr.aria-label]="ariaLabel">
      <div class="baps-gradient-picker__preview" [style.background]="css" aria-hidden="true"></div>

      <div class="baps-gradient-picker__track-row">
        <div
          class="baps-gradient-picker__track"
          [style.background-image]="trackCss"
          tabindex="-1"
          (click)="trackClick($event)"
          (keydown.enter)="trackKey($event)"
        >
          @for (stop of current; track $index; let i = $index) {
            <button
              type="button"
              role="slider"
              class="baps-gradient-picker__stop"
              [class.baps-gradient-picker__stop--selected]="i === selected"
              [style.left.%]="stop.position"
              [attr.aria-label]="'Stop ' + (i + 1) + ' position'"
              aria-valuemin="0"
              aria-valuemax="100"
              [attr.aria-valuenow]="stop.position"
              [attr.aria-valuetext]="stop.position + '%'"
              [disabled]="disabled"
              (click)="$event.stopPropagation(); select(i)"
              (keydown)="stopKey($event, i)"
              (pointerdown)="dragStart($event, i)"
              (pointermove)="dragMove($event, i)"
              (pointerup)="dragging = false"
            >
              <span [style.background]="stop.color"></span>
            </button>
          }
        </div>
      </div>

      @if (showType) {
        <div class="baps-gradient-picker__row" role="group" aria-label="Gradient type">
          @for (t of types; track t) {
            <button
              type="button"
              class="baps-gradient-picker__action"
              [attr.aria-pressed]="t === type"
              [disabled]="disabled"
              (click)="setType(t)"
            >
              {{ typeLabels[t] }}
            </button>
          }
        </div>
      }

      @if (type === 'linear' || type === 'angular') {
      <div class="baps-gradient-picker__row">
        <label class="baps-gradient-picker__label" [attr.for]="angleId">Angle</label>
        <input
          class="baps-gradient-picker__range"
          type="range"
          min="0"
          max="360"
          aria-label="Angle, degrees"
          [disabled]="disabled"
          [value]="angle"
          #angleRange
          (input)="setAngle(angleRange.valueAsNumber)"
        />
        <span class="baps-gradient-picker__field baps-gradient-picker__angle">
          <input
            type="number"
            min="0"
            max="360"
            [id]="angleId"
            [disabled]="disabled"
            [value]="angle"
            #angleField
            (change)="setAngle(angleField.valueAsNumber)"
          />
          <span aria-hidden="true">°</span>
        </span>
      </div>
      }

      @if (multiStop) {
        <div class="baps-gradient-picker__row">
          <button type="button" class="baps-gradient-picker__action" [disabled]="disabled" (click)="addStop()">Add stop</button>
          <button
            type="button"
            class="baps-gradient-picker__action"
            [disabled]="disabled || current.length <= 2"
            (click)="removeStop(selected)"
          >
            Remove stop
          </button>
        </div>
      }

      <baps-color-picker-panel
        [mode]="swatches.length ? 'swatch' : 'minimal'"
        [swatches]="swatches"
        [value]="current[selected]?.color ?? null"
        [brand]="brand"
        [disabled]="disabled"
        [ariaLabel]="'Stop ' + (selected + 1) + ' colour'"
        (valueChange)="setColor($event)"
      />

      @if (showCss) {
        <div class="baps-gradient-picker__output">
          <output class="baps-gradient-picker__css" aria-label="Gradient CSS">{{ css }}</output>
          <button type="button" class="baps-gradient-picker__action" (click)="copy()">{{ copied ? 'Copied' : 'Copy CSS' }}</button>
        </div>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/gradient-picker/_gradient-picker.scss'],
  host: {
    '[class.baps-sampark]': "brand === 'sampark'",
  },
})
export class BapsGradientPicker {
  private static nextId = 0;
  private readonly cdr = inject(ChangeDetectorRef);

  /** The stops. Empty: the brand accent fading to its palest step. */
  @Input() stops: BapsGradientStop[] = [];
  /** Degrees, 0-360. Linear and angular only. */
  @Input() angle = 90;
  @Input() type: BapsGradientType = 'linear';
  /** Show the Linear / Radial / Angular / Diamond buttons. */
  @Input() showType = false;
  /** Colours offered for the selected stop. Empty: the minimal picker (hue, opacity, hex). */
  @Input() swatches: string[] = [];
  /** Adds Add / Remove stop and click-to-add on the track. */
  @Input() multiStop = false;
  /** Show the CSS string with a copy button. */
  @Input() showCss = true;
  @Input() ariaLabel = 'Gradient';
  @Input() disabled = false;
  @Input() brand: BapsBrand = injectBapsBrand();

  @Output() readonly stopsChange = new EventEmitter<BapsGradientStop[]>();
  @Output() readonly angleChange = new EventEmitter<number>();
  @Output() readonly typeChange = new EventEmitter<BapsGradientType>();
  /** The CSS string, after every change. */
  @Output() readonly cssChange = new EventEmitter<string>();

  readonly angleId = `baps-gradient-angle-${BapsGradientPicker.nextId++}`;
  readonly types = BAPS_GRADIENT_TYPES;
  readonly typeLabels = TYPE_LABELS;
  selected = 0;
  dragging = false;
  copied = false;

  get current(): BapsGradientStop[] {
    return this.stops.length ? this.stops : bapsGradientDefaultStops(this.brand);
  }

  get css(): string {
    return bapsGradientCss(this.current, this.angle, this.type);
  }

  /** The track always reads left to right. */
  get trackCss(): string {
    return bapsGradientCss(this.current, 90);
  }

  select(i: number): void {
    this.selected = i;
  }

  setColor(color: string): void {
    this.update(this.current.map((s, i) => (i === this.selected ? { ...s, color } : s)));
  }

  setPosition(i: number, position: number): void {
    const p = clamp(Math.round(position), 0, 100);
    this.update(this.current.map((s, j) => (j === i ? { ...s, position: p } : s)));
  }

  setType(type: BapsGradientType): void {
    this.type = type;
    this.copied = false;
    this.typeChange.emit(type);
    this.cssChange.emit(this.css);
  }

  setAngle(angle: number): void {
    if (Number.isNaN(angle)) return;
    this.angle = clamp(Math.round(angle), 0, 360);
    this.angleChange.emit(this.angle);
    this.cssChange.emit(this.css);
  }

  /** New stop at `position` (default: midway between the selected stop and its right neighbour), coloured like the selected stop. */
  addStop(position?: number): void {
    const list = this.current;
    const from = list[this.selected] ?? list[0];
    let p = position;
    if (p === undefined) {
      const right = list.filter((s) => s.position > from.position).sort((a, b) => a.position - b.position)[0];
      p = right ? (from.position + right.position) / 2 : (from.position + 100) / 2;
    }
    this.update([...list, { color: from.color, position: clamp(Math.round(p), 0, 100) }]);
    this.selected = list.length;
  }

  removeStop(i: number): void {
    const list = this.current;
    if (list.length <= 2) return;
    this.update(list.filter((_, j) => j !== i));
    this.selected = Math.max(0, Math.min(this.selected, list.length - 2));
  }

  /** Enter on the focused track itself (not a stop inside it) adds a stop, as Add stop does. */
  trackKey(event: Event): void {
    if (event.target !== event.currentTarget || !this.multiStop || this.disabled) return;
    this.addStop();
  }

  trackClick(event: MouseEvent): void {
    if (!this.multiStop || this.disabled) return;
    this.addStop(this.positionAt(event.clientX, event.currentTarget as HTMLElement));
  }

  stopKey(event: KeyboardEvent, i: number): void {
    const pos = this.current[i].position;
    const step = event.shiftKey ? 10 : 1;
    const next: Record<string, number> = {
      ArrowLeft: pos - step,
      ArrowDown: pos - step,
      ArrowRight: pos + step,
      ArrowUp: pos + step,
      Home: 0,
      End: 100,
    };
    if (event.key in next) {
      event.preventDefault();
      this.selected = i;
      this.setPosition(i, next[event.key]);
    } else if ((event.key === 'Delete' || event.key === 'Backspace') && this.multiStop) {
      event.preventDefault();
      this.removeStop(i);
    }
  }

  dragStart(event: PointerEvent, i: number): void {
    if (this.disabled) return;
    this.selected = i;
    this.dragging = true;
    (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
  }

  dragMove(event: PointerEvent, i: number): void {
    if (!this.dragging) return;
    const track = (event.currentTarget as HTMLElement).parentElement;
    if (track) this.setPosition(i, this.positionAt(event.clientX, track));
  }

  async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.css);
      this.copied = true;
    } catch {
      /* No clipboard permission: the CSS stays selectable in the output. */
    }
    this.cdr.markForCheck();
  }

  private positionAt(clientX: number, track: HTMLElement): number {
    const r = track.getBoundingClientRect();
    return r.width ? ((clientX - r.left) / r.width) * 100 : 0;
  }

  private update(stops: BapsGradientStop[]): void {
    this.stops = stops;
    this.copied = false;
    this.stopsChange.emit(stops);
    this.cssChange.emit(this.css);
    this.cdr.markForCheck();
  }
}
