import {
  AfterViewInit,
  ChangeDetectorRef,
  Directive,
  ElementRef,
  Input,
  OnChanges,
  OnDestroy,
  inject,
} from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { chartKeyStep, formatChartNumber, observeChartWidth } from './chart-math';

let nextChartId = 0;

/**
 * What the four axis/arc charts share: brand, accessible name, width
 * tracking, the active point and the single keyboard tab stop.
 *
 * Keyboard model: the plot is ONE tab stop (role="group", named by
 * `ariaLabel`). Arrow keys move the active point, Home/End jump, Escape
 * clears. The tooltip shows the active point and a polite live region reads
 * it out. Every value is also in a visually hidden table, so nothing is
 * pointer-only or colour-only.
 */
@Directive()
export abstract class BapsChartBase implements OnChanges, AfterViewInit, OnDestroy {
  /** Visual skin. Defaults to the app's provided brand, else mybky. */
  @Input() brand: BapsBrand = injectBapsBrand();
  /** Accessible name of the chart: what it shows, e.g. "Sabha attendance, 2026". Also the table caption. */
  @Input() ariaLabel = 'Chart';
  /** Formats values in ticks, tooltip, legend and table. Default: en-IN grouping. */
  @Input() valueFormatter?: (value: number) => string;

  readonly chartId = `baps-chart-${nextChartId++}`;
  /** Measured width in px; 560 until the first measurement (and in tests). */
  width = 560;
  /** Index of the active point, slice or axis; -1 when none. */
  active = -1;

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly cdr = inject(ChangeDetectorRef);
  private disconnect?: () => void;

  /** How many points the keyboard steps through. */
  protected abstract get stepCount(): number;
  /** Rebuild geometry from inputs and width. */
  protected abstract recompute(): void;
  /** What the live region reads for the active point. */
  abstract get liveText(): string;

  ngOnChanges(): void {
    if (this.active >= this.stepCount) this.active = -1;
    this.recompute();
  }

  ngAfterViewInit(): void {
    this.disconnect = observeChartWidth(this.host.nativeElement, (width) => {
      if (width === this.width) return;
      this.width = width;
      this.recompute();
      this.cdr.markForCheck();
    });
  }

  ngOnDestroy(): void {
    this.disconnect?.();
  }

  format(value: number): string {
    return this.valueFormatter ? this.valueFormatter(value) : formatChartNumber(value);
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.active = -1;
      return;
    }
    const next = chartKeyStep(event.key, this.active, this.stepCount);
    if (next === null) return;
    event.preventDefault();
    this.active = next;
  }

  onFocus(): void {
    if (this.active < 0 && this.stepCount > 0) this.active = 0;
  }

  onLeave(): void {
    this.active = -1;
  }
}
