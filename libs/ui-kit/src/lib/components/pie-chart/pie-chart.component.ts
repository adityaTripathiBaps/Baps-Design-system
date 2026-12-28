import { Component, Input, ViewEncapsulation } from '@angular/core';

import { BapsChartBase } from '../line-chart/chart-base';
import {
  BAPS_PIE_CHART_PX,
  type BapsChartDatum,
  type BapsPieChartSize,
  type BapsPieLayout,
  chartSeriesClass,
  pieLayout,
} from '../line-chart/chart-math';

/** Legend beside the chart (Untitled default), under it, or none. */
export type BapsPieChartLegend = 'right' | 'bottom' | 'none';

/**
 * baps-pie-chart — parts of one whole, as a pie or a donut, five sizes.
 * Pure SVG, no dependency.
 *
 * Anatomy after Untitled UI "Pie charts": xxs–lg sizes, donut by default with
 * an optional figure in the hole, a 2px surface gap between slices, a legend
 * with each share. Keep it to five slices or fewer; fold the rest into
 * "Other" (it takes the neutral colour from the sixth slice on).
 *
 * ## Usage
 *   <baps-pie-chart
 *     ariaLabel="Volunteers by seva"
 *     [data]="[{ label: 'Kitchen', value: 42 }, { label: 'Parking', value: 18 }]" />
 *
 * Accessibility: one tab stop named by `ariaLabel`; arrow keys move between
 * slices, the tooltip and a live region read each one, a hidden table holds
 * every value and share.
 */
@Component({
  selector: 'baps-pie-chart',
  template: `
    <div
      class="baps-chart__plot baps-pie-chart__plot"
      tabindex="0"
      role="group"
      [attr.aria-label]="ariaLabel"
      [attr.aria-describedby]="chartId + '-hint'"
      [style.width.px]="px"
      [style.height.px]="px"
      (keydown)="onKeydown($event)"
      (focus)="onFocus()"
      (blur)="onLeave()"
      (pointerleave)="onLeave()"
    >
      <svg [attr.width]="px" [attr.height]="px" [attr.viewBox]="'0 0 ' + px + ' ' + px" aria-hidden="true" focusable="false">
        @for (s of slices; track $index; let i = $index) {
          <path
            [attr.class]="'baps-chart__fill baps-chart__mark baps-pie-chart__slice ' + s.cls + (active >= 0 && i !== active ? ' baps-chart__mark--dim' : '')"
            [attr.d]="s.d"
            (pointerenter)="active = i"
          />
        }
      </svg>
      @if (donut && (centerValue || centerLabel) && size !== 'xxs') {
        <span class="baps-pie-chart__center">
          @if (centerLabel) {
            <span class="baps-pie-chart__center-label">{{ centerLabel }}</span>
          }
          @if (centerValue) {
            <span class="baps-pie-chart__center-value">{{ centerValue }}</span>
          }
        </span>
      }
      @if (activeSlice; as s) {
        <div class="baps-chart__tooltip" aria-hidden="true" [style.left.px]="s.tipX" [style.top.px]="s.tipY">
          <span class="baps-chart__tooltip-row {{ s.cls }}">
            <span class="baps-chart__swatch"></span><span>{{ data[active]?.label }}</span><span>{{ valueText(active) }}</span>
          </span>
        </div>
      }
    </div>
    @if (legend !== 'none') {
      <ul class="baps-chart__legend baps-pie-chart__legend">
        @for (d of data; track $index; let i = $index) {
          <li class="baps-chart__legend-item {{ seriesClass(i) }}">
            <span class="baps-chart__swatch"></span>{{ d.label }}
            @if (showShare) {
              <span class="baps-chart__legend-value">{{ slices[i]?.share }}</span>
            }
          </li>
        }
      </ul>
    }
    <span class="baps-chart__sr-only" [id]="chartId + '-hint'">Use the arrow keys to move between slices.</span>
    <span class="baps-chart__sr-only" aria-live="polite">{{ liveText }}</span>
    <table class="baps-chart__sr-only">
      <caption>{{ ariaLabel }}</caption>
      <thead>
        <tr><th scope="col">Part</th><th scope="col">Value</th><th scope="col">Share</th></tr>
      </thead>
      <tbody>
        @for (d of data; track $index; let i = $index) {
          <tr><th scope="row">{{ d.label }}</th><td>{{ format(d.value) }}</td><td>{{ slices[i]?.share }}</td></tr>
        }
      </tbody>
    </table>
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/pie-chart/_pie-chart.scss'],
  host: {
    '[class]': "'baps-chart baps-pie-chart baps-pie-chart--' + size + ' baps-pie-chart--legend-' + legend",
    '[class.baps-sampark]': "brand === 'sampark'",
  },
})
export class BapsPieChart extends BapsChartBase {
  /** The parts. Negative values count as 0. Up to five colours, then a neutral. */
  @Input() data: BapsChartDatum[] = [];
  /** xxs 64 · xs 160 · sm 200 · md 240 · lg 280 px. */
  @Input() size: BapsPieChartSize = 'sm';
  /** Ring with a hole (Untitled default) or a full pie. */
  @Input() donut = true;
  /** Where the legend goes. */
  @Input() legend: BapsPieChartLegend = 'right';
  /** Each part's share after its legend label. */
  @Input() showShare = true;
  /** Small caption in the donut hole, e.g. "Volunteers". Not drawn at xxs. */
  @Input() centerLabel?: string;
  /** Figure in the donut hole, e.g. "1,240". Not drawn at xxs. */
  @Input() centerValue?: string;

  slices: BapsPieLayout['slices'] = [];

  get px(): number {
    return BAPS_PIE_CHART_PX[this.size];
  }

  get activeSlice(): BapsPieLayout['slices'][number] | undefined {
    return this.slices[this.active];
  }

  get liveText(): string {
    const d = this.data[this.active];
    return d ? `${d.label}: ${this.valueText(this.active)}` : '';
  }

  protected get stepCount(): number {
    return this.data.length;
  }

  seriesClass(index: number): string {
    return chartSeriesClass(index);
  }

  valueText(index: number): string {
    const d = this.data[index];
    return d ? `${this.format(d.value)} (${this.slices[index]?.share ?? ''})` : '';
  }

  protected recompute(): void {
    this.slices = pieLayout(
      this.data.map((d) => d.value),
      this.px,
      this.donut,
    ).slices;
  }
}
