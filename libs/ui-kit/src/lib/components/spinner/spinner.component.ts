import { Component, Input, ViewEncapsulation } from '@angular/core';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';

/** Circumference of the r=14 ring in the 32-unit viewBox. */
const CIRCUMFERENCE = 2 * Math.PI * 14;

/** Untitled "Loading indicator" types; only the indeterminate spinner has them. */
export type BapsSpinnerType = 'line-simple' | 'line-spinner' | 'dot-circle';
/**
 * small 24 / large 32 are the BAPS Figma steps. sm 32 / md 48 / lg 56 / xl 64
 * are Untitled's "Loading indicator" sizes, added under their own names.
 */
export type BapsSpinnerSize = 'small' | 'large' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Untitled dot-circle (loading-indicator.tsx, 36-unit viewBox): two dotted
 * half rings, r=16, dash "0.1 8" with round 4-unit caps (= r 2 dots every 8.1
 * units, centred 0.05 in), faded by two linear gradients. Resolved here to the 12 dots and the
 * gradient's opacity at each, as [cx, cy, opacity], so the drawing needs no
 * per-instance gradient id.
 */
const DOTS: readonly (readonly [number, number, number])[] = [
  [34, 17.95, 1],
  [31.97, 10.2, 0.97],
  [26.43, 4.4, 0.88],
  [18.78, 2.02, 0.76],
  [10.94, 3.64, 0.64],
  [4.86, 8.87, 0.54],
  [2.08, 16.39, 0.5],
  [3.24, 24.17, 0.48],
  [8.08, 30.55, 0.4],
  [15.41, 33.79, 0.28],
  [23.39, 33.06, 0.16],
  [30.02, 28.56, 0.05],
];

/**
 * baps-spinner — circular loading indicator, indeterminate or determinate.
 *
 * Leave `value` unset for the spinning quarter-arc (Figma "Regular Spinner",
 * 17512:84149). Set `value` (0–100) for the ring that fills clockwise from
 * 12 o'clock (Figma "Animated loader - linear", 17512:84516 — the name says
 * linear, the render is a circle).
 *
 * Hand-rolled rather than wrapping primeng/progressspinner: that component's
 * whole token surface is progressspinner.color.{one,two,three,four} — the
 * four hues of its rainbow dash cycle. It has no token for size, stroke
 * width or a track ring, renders a single <circle> so there is nowhere for a
 * track to live, and has no determinate mode at all. Nothing in this design
 * is reachable through it.
 *
 * Geometry is straight off the Figma vectors: outer r=16, inner r=12, so a
 * 4-unit stroke on an r=14 ring. Both size steps keep stroke/diameter at
 * 1/8, so scaling the fixed 0 0 32 32 viewBox is the whole size mechanism.
 */
@Component({
  selector: 'baps-spinner',
  template: `
    @if (!isDeterminate && type === 'line-spinner') {
      <!-- Untitled line-spinner: a 60-unit arc, no track (dash 100, offset 40). -->
      <svg
        class="baps-spinner-svg"
        viewBox="0 0 32 32"
        aria-hidden="true"
        focusable="false"
      >
        <circle
          class="baps-spinner-arc"
          cx="16"
          cy="16"
          r="14"
          stroke-dasharray="100"
          stroke-dashoffset="40"
        />
      </svg>
    } @else if (!isDeterminate && type === 'dot-circle') {
      <!-- Untitled dot-circle: a ring of dots fading round from the head. -->
      <svg
        class="baps-spinner-svg baps-spinner-dots"
        viewBox="0 0 36 36"
        aria-hidden="true"
        focusable="false"
      >
        @for (dot of dots; track $index) {
          <circle
            [attr.cx]="dot[0]"
            [attr.cy]="dot[1]"
            r="2"
            [attr.opacity]="dot[2]"
          />
        }
      </svg>
    } @else {
      <svg
        class="baps-spinner-svg"
        viewBox="0 0 32 32"
        aria-hidden="true"
        focusable="false"
      >
        <circle class="baps-spinner-track" cx="16" cy="16" r="14" />
        <circle
          class="baps-spinner-arc"
          cx="16"
          cy="16"
          r="14"
          [attr.stroke-dasharray]="dashArray"
          [attr.stroke-dashoffset]="dashOffset"
        />
      </svg>
    }
    @if (label) {
      <span class="baps-spinner__label" aria-hidden="true">{{ label }}</span>
    }
  `,
  encapsulation: ViewEncapsulation.None,
  // CSS lives in ../../styles/components/spinner/_spinner.scss so the same rules
  // can style raw markup that Angular never rendered — see the header comment
  // there. styleUrls keeps it shipping with the component.
  styleUrls: ['../../styles/components/spinner/_spinner.scss'],
  host: {
    '[class.baps-sampark]': "brand === 'sampark'",
    '[class.baps-spinner-small]': "size === 'small'",
    '[class.baps-spinner-sm]': "size === 'sm'",
    '[class.baps-spinner-md]': "size === 'md'",
    '[class.baps-spinner-lg]': "size === 'lg'",
    '[class.baps-spinner-xl]': "size === 'xl'",
    '[class.baps-spinner--labelled]': '!!label',
    '[class.baps-spinner-indeterminate]': '!isDeterminate',
    '[attr.role]': "isDeterminate ? 'progressbar' : 'status'",
    '[attr.aria-label]': 'label || ariaLabel',
    '[attr.aria-valuenow]': 'isDeterminate ? clampedValue : null',
    '[attr.aria-valuemin]': 'isDeterminate ? 0 : null',
    '[attr.aria-valuemax]': 'isDeterminate ? 100 : null',
  },
})
export class BapsSpinner {
  /**
   * Progress 0–100. Unset (the default) is the indeterminate spinner —
   * these are one component because they are one drawing: same ring, same
   * stroke ratio, same track, same arc colour, differing only in whether
   * the arc length is a clock or a measurement.
   */
  @Input() value?: number;
  /**
   * small = 24px ring, large = 32px ring (BAPS Figma). sm 32 / md 48 /
   * lg 56 / xl 64 are Untitled's loading indicator sizes.
   */
  @Input() size: BapsSpinnerSize = 'large';
  /**
   * Indeterminate drawing (Untitled "Loading indicators"): line-simple is the
   * arc over a track (the BAPS spinner), line-spinner a longer arc with no
   * track, dot-circle a fading ring of dots. Ignored when `value` is set.
   */
  @Input() type: BapsSpinnerType = 'line-simple';
  /** Visible text under the spinner. When set it is also the accessible name. */
  @Input() label?: string;
  /** Accessible name announced in place of the graphic, when there is no `label`. */
  @Input() ariaLabel = 'Loading';
  @Input() brand: BapsBrand = injectBapsBrand();

  protected readonly dots = DOTS;

  get isDeterminate(): boolean {
    return this.value != null && !Number.isNaN(this.value);
  }

  /** Guards the arc geometry against out-of-range input from callers. */
  get clampedValue(): number {
    return Math.min(100, Math.max(0, this.value ?? 0));
  }

  get dashArray(): string {
    return this.isDeterminate
      ? `${CIRCUMFERENCE}`
      : `${CIRCUMFERENCE / 4} ${CIRCUMFERENCE}`;
  }

  get dashOffset(): number {
    return this.isDeterminate
      ? (CIRCUMFERENCE * (100 - this.clampedValue)) / 100
      : 0;
  }
}
