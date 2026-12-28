import { Component, Input, ViewEncapsulation } from '@angular/core';

import { BapsChartBase } from '../line-chart/chart-base';
import {
  type BapsChartSeries,
  type BapsRadarLayout,
  chartSeriesClass,
  radarLayout,
} from '../line-chart/chart-math';

/**
 * baps-radar-chart — several series compared across the same set of
 * measures, on spokes from one centre. Pure SVG, no dependency.
 *
 * Anatomy after Untitled UI "Radar charts": concentric polygon grid, one
 * spoke per measure with its label outside, each series a 2px outline over a
 * ~12% wash, legend for two or more series. Best with 3 to 8 measures and no
 * more than three series; beyond that the shapes overlap into noise.
 *
 * ## Usage
 *   <baps-radar-chart
 *     ariaLabel="Mandir readiness by area"
 *     [labels]="['Kitchen', 'Parking', 'Seating', 'Sound', 'Security']"
 *     [series]="[{ name: 'This week', data: [8, 6, 9, 7, 5] }]" />
 *
 * Accessibility: one tab stop named by `ariaLabel`; arrow keys move between
 * measures, the tooltip and a live region read every series on that measure,
 * a hidden table holds every value.
 */
@Component({
  selector: 'baps-radar-chart',
  template: `
    @if (legendVisible) {
      <ul class="baps-chart__legend baps-radar-chart__legend">
        @for (s of series; track $index) {
          <li class="baps-chart__legend-item {{ seriesClass($index) }}">
            <span class="baps-chart__swatch"></span>{{ s.name }}
          </li>
        }
      </ul>
    }
    <div
      class="baps-chart__plot baps-radar-chart__plot"
      tabindex="0"
      role="group"
      [attr.aria-label]="ariaLabel"
      [attr.aria-describedby]="chartId + '-hint'"
      (keydown)="onKeydown($event)"
      (focus)="onFocus()"
      (blur)="onLeave()"
      (pointerleave)="onLeave()"
    >
      <svg [attr.width]="width" [attr.height]="height" aria-hidden="true" focusable="false">
        @for (ring of layout.rings; track $index) {
          <path class="baps-chart__grid baps-radar-chart__ring" [attr.d]="ring" />
        }
        @for (a of layout.axes; track $index; let i = $index) {
          <line class="baps-chart__grid" [attr.x1]="layout.cx" [attr.y1]="layout.cy" [attr.x2]="a.x" [attr.y2]="a.y" />
          <text
            class="baps-chart__tick baps-radar-chart__label"
            [class.baps-radar-chart__label--active]="i === active"
            [attr.x]="a.lx"
            [attr.y]="a.ly"
            [attr.text-anchor]="a.anchor"
            dominant-baseline="middle"
            (pointerenter)="active = i"
          >{{ labels[i] }}</text>
        }
        @for (s of layout.series; track $index) {
          <g [attr.class]="'baps-chart__mark ' + s.cls">
            <path class="baps-chart__area" [attr.d]="s.d" />
            <path class="baps-chart__line" [attr.d]="s.d" />
          </g>
        }
        @if (active >= 0) {
          @for (s of layout.series; track $index) {
            @if (s.points[active]; as p) {
              <circle [attr.class]="'baps-chart__dot ' + s.cls" [attr.cx]="p[0]" [attr.cy]="p[1]" r="5" />
            }
          }
        }
      </svg>
      @if (active >= 0 && layout.axes[active]; as a) {
        <div class="baps-chart__tooltip" aria-hidden="true" [style.left.px]="a.x" [style.top.px]="a.y">
          <span class="baps-chart__tooltip-title">{{ labels[active] }}</span>
          @for (s of series; track $index) {
            <span class="baps-chart__tooltip-row {{ seriesClass($index) }}">
              <span class="baps-chart__swatch"></span><span>{{ s.name }}</span><span>{{ valueAt(s, active) }}</span>
            </span>
          }
        </div>
      }
    </div>
    <span class="baps-chart__sr-only" [id]="chartId + '-hint'">Use the arrow keys to move between measures.</span>
    <span class="baps-chart__sr-only" aria-live="polite">{{ liveText }}</span>
    <table class="baps-chart__sr-only">
      <caption>{{ ariaLabel }}</caption>
      <thead>
        <tr>
          <th scope="col">Measure</th>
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
  styleUrls: ['../../styles/components/radar-chart/_radar-chart.scss'],
  host: {
    class: 'baps-chart baps-radar-chart',
    '[class.baps-sampark]': "brand === 'sampark'",
  },
})
export class BapsRadarChart extends BapsChartBase {
  /** One label per spoke (measure). */
  @Input() labels: string[] = [];
  /** One or more series; each `data` has one value per label. */
  @Input() series: BapsChartSeries[] = [];
  /** Chart height in px; the web is centred in the measured width. */
  @Input() height = 300;
  /** Top of the scale. Deliberately unset by default: then a round number above the largest value. */
  @Input() max?: number;
  /** Grid rings. */
  @Input() levels = 4;
  /** Legend. Deliberately unset by default: shown only for two or more series. */
  @Input() showLegend?: boolean;

  /** Replaced on every input change and resize; this first value only covers a chart with no inputs bound. */
  layout: BapsRadarLayout = radarLayout({ width: 560, height: 300, labels: [], series: [], levels: 4 });

  get legendVisible(): boolean {
    return this.showLegend ?? this.series.length > 1;
  }

  get liveText(): string {
    if (this.active < 0) return '';
    return `${this.labels[this.active] ?? ''}: ${this.series.map((s) => `${s.name} ${this.valueAt(s, this.active)}`).join(', ')}`;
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

  protected recompute(): void {
    this.layout = radarLayout({
      width: this.width,
      height: this.height,
      labels: this.labels,
      series: this.series,
      max: this.max,
      levels: this.levels,
    });
  }
}
