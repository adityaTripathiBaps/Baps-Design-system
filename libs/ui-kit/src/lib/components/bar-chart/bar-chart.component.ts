import { Component, Input, ViewEncapsulation } from '@angular/core';

import { BapsChartBase } from '../line-chart/chart-base';
import {
  type BapsBarLayout,
  type BapsChartSeries,
  barLayout,
  categoryAt,
  chartSeriesClass,
} from '../line-chart/chart-math';

/** vertical columns, or horizontal bars growing from the left. */
export type BapsBarChartOrientation = 'vertical' | 'horizontal';

/**
 * baps-bar-chart — values per category as columns or bars, grouped side by
 * side or stacked. Pure SVG, no dependency.
 *
 * Anatomy after Untitled UI "Bar charts" (vertical, stacked, horizontal):
 * hairline grid on the value axis, 4px rounded data end and a square
 * baseline end, a 2px surface gap between touching marks, legend for two or
 * more series, tooltip per category on hover or focus.
 *
 * ## Usage
 *   <baps-bar-chart
 *     ariaLabel="Seva hours by month"
 *     [labels]="['Jan', 'Feb', 'Mar']"
 *     [series]="[{ name: 'Seva hours', data: [320, 410, 380] }]" />
 *
 * Accessibility: one tab stop named by `ariaLabel`; arrow keys move between
 * categories, the tooltip and a live region read each, a hidden table holds
 * every value.
 */
@Component({
  selector: 'baps-bar-chart',
  template: `
    @if (legendVisible) {
      <ul class="baps-chart__legend baps-bar-chart__legend">
        @for (s of series; track $index) {
          <li class="baps-chart__legend-item {{ seriesClass($index) }}">
            <span class="baps-chart__swatch"></span>{{ s.name }}
          </li>
        }
      </ul>
    }
    <div
      class="baps-chart__plot baps-bar-chart__plot"
      tabindex="0"
      role="group"
      [attr.aria-label]="ariaLabel"
      [attr.aria-describedby]="chartId + '-hint'"
      (keydown)="onKeydown($event)"
      (focus)="onFocus()"
      (blur)="onLeave()"
      (pointermove)="onPointer($event)"
      (pointerleave)="onLeave()"
    >
      <svg [attr.width]="width" [attr.height]="height" aria-hidden="true" focusable="false">
        @for (t of layout.valueTicks; track t.value) {
          @if (showGrid) {
            @if (horizontal) {
              <line class="baps-chart__grid" [attr.x1]="t.pos" [attr.x2]="t.pos" [attr.y1]="frame.top" [attr.y2]="frame.top + frame.plotH" />
            } @else {
              <line class="baps-chart__grid" [attr.x1]="frame.left" [attr.x2]="width - frame.right" [attr.y1]="t.pos" [attr.y2]="t.pos" />
            }
          }
          @if (showValueAxis) {
            @if (horizontal) {
              <text class="baps-chart__tick" [attr.x]="t.pos" [attr.y]="frame.top + frame.plotH + 20" text-anchor="middle">{{ t.label }}</text>
            } @else {
              <text class="baps-chart__tick" [attr.x]="frame.left - 8" [attr.y]="t.pos" text-anchor="end" dominant-baseline="middle">{{ t.label }}</text>
            }
          }
        }
        @if (showCategoryAxis) {
          @for (c of layout.categoryTicks; track c.index) {
            @if (horizontal) {
              <text class="baps-chart__tick" [attr.x]="frame.left - 8" [attr.y]="c.pos" text-anchor="end" dominant-baseline="middle">{{ c.label }}</text>
            } @else {
              <text class="baps-chart__tick" [attr.x]="c.pos" [attr.y]="frame.top + frame.plotH + 20" text-anchor="middle">{{ c.label }}</text>
            }
          }
        }
        @if (valueAxisTitle) {
          @if (horizontal) {
            <text class="baps-chart__axis-title" [attr.x]="frame.left + frame.plotW / 2" [attr.y]="height - 4" text-anchor="middle">{{ valueAxisTitle }}</text>
          } @else {
            <text class="baps-chart__axis-title" [attr.transform]="'translate(10 ' + (frame.top + frame.plotH / 2) + ') rotate(-90)'" text-anchor="middle">{{ valueAxisTitle }}</text>
          }
        }
        @if (categoryAxisTitle) {
          @if (horizontal) {
            <text class="baps-chart__axis-title" [attr.transform]="'translate(10 ' + (frame.top + frame.plotH / 2) + ') rotate(-90)'" text-anchor="middle">{{ categoryAxisTitle }}</text>
          } @else {
            <text class="baps-chart__axis-title" [attr.x]="frame.left + frame.plotW / 2" [attr.y]="height - 4" text-anchor="middle">{{ categoryAxisTitle }}</text>
          }
        }
        @for (b of layout.bars; track $index) {
          <path
            [attr.class]="'baps-chart__fill baps-chart__mark ' + b.cls + (active >= 0 && b.category !== active ? ' baps-chart__mark--dim' : '')"
            [attr.d]="b.d"
          />
        }
      </svg>
      @if (active >= 0) {
        <div class="baps-chart__tooltip" aria-hidden="true" [style.left.px]="tooltip.x" [style.top.px]="tooltip.y">
          <span class="baps-chart__tooltip-title">{{ labels[active] }}</span>
          @for (s of series; track $index) {
            <span class="baps-chart__tooltip-row {{ seriesClass($index) }}">
              <span class="baps-chart__swatch"></span><span>{{ s.name }}</span><span>{{ valueAt(s, active) }}</span>
            </span>
          }
        </div>
      }
    </div>
    <span class="baps-chart__sr-only" [id]="chartId + '-hint'">Use the arrow keys to move between categories.</span>
    <span class="baps-chart__sr-only" aria-live="polite">{{ liveText }}</span>
    <table class="baps-chart__sr-only">
      <caption>{{ ariaLabel }}</caption>
      <thead>
        <tr>
          <th scope="col">{{ categoryAxisTitle || 'Category' }}</th>
          @for (s of series; track $index) {
            <th scope="col">{{ s.name }}</th>
          }
        </tr>
      </thead>
      <tbody>
        @for (label of labels; track $index; let i = $index) {
          <tr>
            <th scope="row">{{ label }}</th>
            @for (s of series; track $index) {
              <td>{{ valueAt(s, i) }}</td>
            }
          </tr>
        }
      </tbody>
    </table>
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/bar-chart/_bar-chart.scss'],
  host: {
    class: 'baps-chart baps-bar-chart',
    '[class.baps-sampark]': "brand === 'sampark'",
    '[class.baps-bar-chart--legend-bottom]': "legendPosition === 'bottom'",
  },
})
export class BapsBarChart extends BapsChartBase {
  /** Category labels, one per value. */
  @Input() labels: string[] = [];
  /** One or more series; each `data` has one value per label. Negative values are drawn as 0 when stacked. */
  @Input() series: BapsChartSeries[] = [];
  /** vertical columns or horizontal bars. */
  @Input() orientation: BapsBarChartOrientation = 'vertical';
  /** Stack the series in one bar per category instead of side by side. */
  @Input() stacked = false;
  /** Chart height in px, axes included. */
  @Input() height = 240;
  /** Hairline grid at each value tick. */
  @Input() showGrid = true;
  /** Value ticks (left when vertical, below when horizontal). */
  @Input() showValueAxis = true;
  /** Category labels (below when vertical, left when horizontal). */
  @Input() showCategoryAxis = true;
  /** Value axis title, e.g. "Hours". */
  @Input() valueAxisTitle?: string;
  /** Category axis title, e.g. "Month". Also the table's first column header. */
  @Input() categoryAxisTitle?: string;
  /** Legend. Deliberately unset by default: shown only for two or more series. */
  @Input() showLegend?: boolean;
  /** Legend above (Untitled default) or below the plot. */
  @Input() legendPosition: 'top' | 'bottom' = 'top';

  /** Replaced on every input change and resize; this first value only covers a chart with no inputs bound. */
  layout: BapsBarLayout = barLayout({
    width: 560,
    height: 240,
    labels: [],
    series: [],
    horizontal: false,
    stacked: false,
    showValueAxis: true,
    showCategoryAxis: true,
    valueTitle: false,
    categoryTitle: false,
    format: String,
  });

  get frame(): BapsBarLayout['frame'] {
    return this.layout.frame;
  }

  get tooltip(): { x: number; y: number } {
    const tip = this.layout.tips[this.active] ?? { x: 0, y: 0 };
    return { x: Math.min(Math.max(tip.x, 64), Math.max(64, this.width - 64)), y: Math.max(0, tip.y) };
  }

  get horizontal(): boolean {
    return this.orientation === 'horizontal';
  }

  get legendVisible(): boolean {
    return this.showLegend ?? this.series.length > 1;
  }

  get liveText(): string {
    if (this.active < 0) return '';
    const label = this.labels[this.active] ?? '';
    return `${label}: ${this.series.map((s) => `${s.name} ${this.valueAt(s, this.active)}`).join(', ')}`;
  }

  protected get stepCount(): number {
    return this.labels.length;
  }

  seriesClass(index: number): string {
    return chartSeriesClass(index);
  }

  valueAt(series: BapsChartSeries, index: number): string {
    const v = series.data[index];
    return v === undefined || Number.isNaN(v) ? '–' : this.format(v);
  }

  onPointer(event: PointerEvent): void {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    this.active = this.horizontal
      ? categoryAt(event.clientY - rect.top - this.frame.top, this.frame.plotH, this.labels.length, false)
      : categoryAt(event.clientX - rect.left - this.frame.left, this.frame.plotW, this.labels.length, false);
  }

  protected recompute(): void {
    this.layout = barLayout({
      width: this.width,
      height: this.height,
      labels: this.labels,
      series: this.series,
      horizontal: this.horizontal,
      stacked: this.stacked,
      showValueAxis: this.showValueAxis,
      showCategoryAxis: this.showCategoryAxis,
      valueTitle: !!this.valueAxisTitle,
      categoryTitle: !!this.categoryAxisTitle,
      format: (v) => this.format(v),
    });
  }
}
