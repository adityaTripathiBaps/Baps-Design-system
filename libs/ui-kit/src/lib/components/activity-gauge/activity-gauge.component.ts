import { Component, Input, ViewEncapsulation } from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import {
  BAPS_ACTIVITY_GAUGE_GEOMETRY,
  type BapsActivityGaugeRing,
  type BapsActivityGaugeSize,
  type BapsChartDatum,
  activityGaugeRings,
  chartSeriesClass,
  formatChartNumber,
} from '../line-chart/chart-math';

/** Legend beside the gauge, under it (Untitled default), or none. */
export type BapsActivityGaugeLegend = 'right' | 'bottom' | 'none';

/**
 * baps-activity-gauge — progress of up to five measures toward their goal, as
 * concentric rings around one headline figure. Pure SVG.
 *
 * Anatomy after Untitled UI "Activity gauge": xs–lg, rings from the outside
 * in on a neutral track, rounded ends, a caption and value in the middle and
 * a legend with each measure's figure.
 *
 * ## Usage
 *   <baps-activity-gauge
 *     label="Seva goal" value="82%"
 *     ariaLabel="Seva progress this month"
 *     [data]="[{ label: 'Kitchen', value: 82 }, { label: 'Parking', value: 64 }]" />
 *
 * The figure is role="img" with every ring's value in its name; the legend
 * repeats them as text, so nothing is colour-only.
 */
@Component({
  selector: 'baps-activity-gauge',
  template: `
    <div class="baps-activity-gauge__figure" role="img" [attr.aria-label]="summary" [style.width.px]="geometry.px" [style.height.px]="geometry.px">
      <svg [attr.viewBox]="'0 0 ' + geometry.px + ' ' + geometry.px" [attr.width]="geometry.px" [attr.height]="geometry.px" aria-hidden="true" focusable="false">
        @for (ring of rings; track $index) {
          <g [attr.class]="ring.cls">
            <circle class="baps-activity-gauge__track" [attr.cx]="geometry.px / 2" [attr.cy]="geometry.px / 2" [attr.r]="ring.r" [attr.stroke-width]="geometry.stroke" />
            <circle
              class="baps-activity-gauge__fill"
              [attr.cx]="geometry.px / 2"
              [attr.cy]="geometry.px / 2"
              [attr.r]="ring.r"
              [attr.stroke-width]="geometry.stroke"
              pathLength="100"
              [attr.stroke-dasharray]="ring.dash"
              [attr.transform]="'rotate(-90 ' + geometry.px / 2 + ' ' + geometry.px / 2 + ')'"
            />
          </g>
        }
      </svg>
      @if (label || value) {
        <span class="baps-activity-gauge__center" aria-hidden="true">
          @if (label) {
            <span class="baps-activity-gauge__label">{{ label }}</span>
          }
          @if (value) {
            <span class="baps-activity-gauge__value">{{ value }}</span>
          }
        </span>
      }
    </div>
    @if (legend !== 'none') {
      <ul class="baps-chart__legend baps-activity-gauge__legend" aria-hidden="true">
        @for (d of data; track $index; let i = $index) {
          <li class="baps-chart__legend-item {{ seriesClass(i) }}">
            <span class="baps-chart__swatch"></span>{{ d.label }}
            <span class="baps-chart__legend-value">{{ valueText(d) }}</span>
          </li>
        }
      </ul>
    }
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/activity-gauge/_activity-gauge.scss'],
  host: {
    '[class]': "'baps-chart baps-activity-gauge baps-activity-gauge--' + size + ' baps-activity-gauge--legend-' + legend",
    '[class.baps-sampark]': "brand === 'sampark'",
  },
})
export class BapsActivityGauge {
  /** One ring per measure, outermost first. Up to five colours. */
  @Input() data: BapsChartDatum[] = [];
  /** The goal every `value` is measured against. */
  @Input() max = 100;
  /** xs 160 · sm 200 · md 240 · lg 280 px. */
  @Input() size: BapsActivityGaugeSize = 'md';
  /** Caption in the middle, e.g. "Seva goal". */
  @Input() label?: string;
  /** Figure in the middle, e.g. "82%". */
  @Input() value?: string;
  /** Where the legend goes. */
  @Input() legend: BapsActivityGaugeLegend = 'bottom';
  /** Accessible name. The ring values are appended to it. */
  @Input() ariaLabel?: string;
  /** Formats each measure in the legend and name. Default: a percentage of `max`. */
  @Input() valueFormatter?: (value: number) => string;
  /** Visual skin. Defaults to the app's provided brand, else mybky. */
  @Input() brand: BapsBrand = injectBapsBrand();

  get geometry(): { px: number; stroke: number } {
    return BAPS_ACTIVITY_GAUGE_GEOMETRY[this.size];
  }

  get rings(): BapsActivityGaugeRing[] {
    return activityGaugeRings(this.data, this.size, this.max);
  }

  get summary(): string {
    const head = [this.ariaLabel ?? this.label, this.value].filter(Boolean).join(' ');
    const parts = this.data.map((d) => `${d.label} ${this.valueText(d)}`).join(', ');
    return [head, parts].filter(Boolean).join(': ');
  }

  seriesClass(index: number): string {
    return chartSeriesClass(index);
  }

  valueText(d: BapsChartDatum): string {
    if (this.valueFormatter) return this.valueFormatter(d.value);
    return this.max === 100 ? `${formatChartNumber(d.value)}%` : `${formatChartNumber(d.value)} of ${formatChartNumber(this.max)}`;
  }
}
