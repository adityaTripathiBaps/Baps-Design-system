import { Component, Input, ViewEncapsulation } from '@angular/core';

import { BapsChartBase } from './chart-base';
import {
  type BapsChartSeries,
  type BapsLineLayout,
  categoryAt,
  chartSeriesClass,
  lineLayout,
} from './chart-math';

export * from './chart-math';
export { BapsChartBase } from './chart-base';

/** line: strokes only · area: each line over a ~12% wash of its colour. */
export type BapsLineChartType = 'line' | 'area';

/**
 * baps-line-chart — one or more series over ordered categories (months,
 * weeks, sabha dates). Pure SVG, no dependency.
 *
 * Anatomy after Untitled UI "Line and bar charts": horizontal hairline grid,
 * value ticks on the left, category labels below, optional axis titles, a
 * legend for two or more series, a crosshair and tooltip on hover or focus.
 * Colours are the shared chart palette (styles/components/chart/_chart.scss).
 *
 * ## Usage
 *   <baps-line-chart
 *     ariaLabel="Weekly sabha attendance"
 *     [labels]="['Jan', 'Feb', 'Mar']"
 *     [series]="[{ name: 'Attendance', data: [420, 480, 510] }]" />
 *
 * Accessibility: the plot is one tab stop named by `ariaLabel`; arrow keys
 * move between points and the tooltip plus a live region read each one. A
 * visually hidden table holds every value.
 */
@Component({
  selector: 'baps-line-chart',
  template: `
    @if (legendVisible) {
      <ul class="baps-chart__legend baps-line-chart__legend">
        @for (s of series; track $index) {
          <li class="baps-chart__legend-item {{ seriesClass($index) }}">
            <span class="baps-chart__swatch"></span>{{ s.name }}
          </li>
        }
      </ul>
    }
    <div
      class="baps-chart__plot baps-line-chart__plot"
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
            <line class="baps-chart__grid" [attr.x1]="frame.left" [attr.x2]="width - frame.right" [attr.y1]="t.pos" [attr.y2]="t.pos" />
          }
          @if (showYAxis) {
            <text class="baps-chart__tick" [attr.x]="frame.left - 8" [attr.y]="t.pos" text-anchor="end" dominant-baseline="middle">{{ t.label }}</text>
          }
        }
        @if (showXAxis) {
          @for (x of layout.categoryTicks; track x.index) {
            <text class="baps-chart__tick" [attr.x]="x.pos" [attr.y]="frame.top + frame.plotH + 20" text-anchor="middle">{{ x.label }}</text>
          }
        }
        @if (yAxisTitle) {
          <text class="baps-chart__axis-title" [attr.transform]="'translate(10 ' + (frame.top + frame.plotH / 2) + ') rotate(-90)'" text-anchor="middle">{{ yAxisTitle }}</text>
        }
        @if (xAxisTitle) {
          <text class="baps-chart__axis-title" [attr.x]="frame.left + frame.plotW / 2" [attr.y]="height - 4" text-anchor="middle">{{ xAxisTitle }}</text>
        }
        @for (s of layout.series; track $index) {
          <g [attr.class]="'baps-chart__mark ' + s.cls">
            @if (type === 'area') {
              <path class="baps-chart__area" [attr.d]="s.area" />
            }
            <path class="baps-chart__line" [attr.d]="s.line" />
          </g>
        }
        @if (active >= 0) {
          <line class="baps-chart__crosshair" [attr.x1]="activeX" [attr.x2]="activeX" [attr.y1]="frame.top" [attr.y2]="frame.top + frame.plotH" />
          @for (s of layout.series; track $index) {
            @if (s.points[active]; as p) {
              <circle [attr.class]="'baps-chart__dot ' + s.cls" [attr.cx]="p[0]" [attr.cy]="p[1]" r="5" />
            }
          }
        }
      </svg>
      @if (active >= 0) {
        <div class="baps-chart__tooltip" aria-hidden="true" [style.left.px]="tooltipX" [style.top.px]="tooltipY">
          <span class="baps-chart__tooltip-title">{{ labels[active] }}</span>
          @for (s of series; track $index) {
            <span class="baps-chart__tooltip-row {{ seriesClass($index) }}">
              <span class="baps-chart__swatch"></span><span>{{ s.name }}</span><span>{{ valueAt(s, active) }}</span>
            </span>
          }
        </div>
      }
    </div>
    <span class="baps-chart__sr-only" [id]="chartId + '-hint'">Use the arrow keys to move between points.</span>
    <span class="baps-chart__sr-only" aria-live="polite">{{ liveText }}</span>
    <table class="baps-chart__sr-only">
      <caption>{{ ariaLabel }}</caption>
      <thead>
        <tr>
          <th scope="col">{{ xAxisTitle || 'Category' }}</th>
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
  styleUrls: ['../../styles/components/line-chart/_line-chart.scss'],
  host: {
    class: 'baps-chart baps-line-chart',
    '[class.baps-sampark]': "brand === 'sampark'",
    '[class.baps-line-chart--legend-bottom]': "legendPosition === 'bottom'",
  },
})
export class BapsLineChart extends BapsChartBase {
  /** Category labels along the x axis, one per value. */
  @Input() labels: string[] = [];
  /** One or more series; each `data` has one value per label. Up to five colours, then a neutral. */
  @Input() series: BapsChartSeries[] = [];
  /** line or area. */
  @Input() type: BapsLineChartType = 'line';
  /** Smooth monotone curve (never overshoots the data) or straight segments. */
  @Input() curved = true;
  /** Chart height in px, axes included. */
  @Input() height = 240;
  /** Horizontal hairline grid at each value tick. */
  @Input() showGrid = true;
  /** Value ticks on the left. */
  @Input() showYAxis = true;
  /** Category labels below. */
  @Input() showXAxis = true;
  /** Category axis title, e.g. "Month". Also the table's first column header. */
  @Input() xAxisTitle?: string;
  /** Value axis title, e.g. "Volunteers". */
  @Input() yAxisTitle?: string;
  /**
   * Legend. Deliberately unset by default: it then shows only for two or
   * more series, because a single series is named by the chart's title.
   */
  @Input() showLegend?: boolean;
  /** Legend above (Untitled default) or below the plot. */
  @Input() legendPosition: 'top' | 'bottom' = 'top';

  /** Replaced on every input change and resize; this first value only covers a chart with no inputs bound. */
  layout: BapsLineLayout = lineLayout({
    width: 560,
    height: 240,
    labels: [],
    series: [],
    curved: true,
    showValueAxis: true,
    showCategoryAxis: true,
    valueTitle: false,
    categoryTitle: false,
    format: String,
  });

  get frame(): BapsLineLayout['frame'] {
    return this.layout.frame;
  }

  get legendVisible(): boolean {
    return this.showLegend ?? this.series.length > 1;
  }

  get activeX(): number {
    return this.layout.xs[this.active] ?? 0;
  }

  get tooltipX(): number {
    return Math.min(Math.max(this.activeX, 64), Math.max(64, this.width - 64));
  }

  get tooltipY(): number {
    const ys = this.layout.series.map((s) => s.points[this.active]?.[1] ?? this.frame.top);
    return Math.max(0, Math.min(...ys));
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
    const x = event.clientX - (event.currentTarget as HTMLElement).getBoundingClientRect().left;
    this.active = categoryAt(x - this.frame.left, this.frame.plotW, this.labels.length, true);
  }

  protected recompute(): void {
    this.layout = lineLayout({
      width: this.width,
      height: this.height,
      labels: this.labels,
      series: this.series,
      curved: this.curved,
      showValueAxis: this.showYAxis,
      showCategoryAxis: this.showXAxis,
      valueTitle: !!this.yAxisTitle,
      categoryTitle: !!this.xAxisTitle,
      format: (v) => this.format(v),
    });
  }
}
