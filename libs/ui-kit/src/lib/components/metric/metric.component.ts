import { Component, EventEmitter, Input, Output, ViewEncapsulation } from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsButton } from '../button/button.component';
import { BapsFeaturedIcon } from '../featured-icon/featured-icon.component';
import { BapsIcon } from '../icon/icon.component';
import type { BapsIconName } from '../icon/icon-set';
import { metricSparkline } from '../line-chart/chart-math';

/**
 * Untitled UI "Metrics" layouts:
 *   simple   label, value, change
 *   icon-01  modern featured icon above the label
 *   icon-02  large featured icon beside the figures
 *   icon-03  small featured icon inline before the label
 *   icon-04  solid featured icon top-right, opposite the label
 *   chart-01 area sparkline beside the figures
 *   chart-02 area sparkline full width under the figures
 *   chart-03 line sparkline beside the figures
 *   chart-04 mini columns beside the figures
 */
export type BapsMetricLayout =
  | 'simple'
  | 'icon-01'
  | 'icon-02'
  | 'icon-03'
  | 'icon-04'
  | 'chart-01'
  | 'chart-02'
  | 'chart-03'
  | 'chart-04';

/** Direction of the change; colours it success (up), error (down) or neutral. */
export type BapsMetricTrend = 'up' | 'down' | 'neutral';

/**
 * baps-metric — one headline figure with its change, on a card: the KPI tile
 * of a dashboard.
 *
 * Anatomy after Untitled UI "Metrics" (simple, icon 01–04, chart 01–04, with a
 * menu or a footer action). The change says its direction in words for
 * screen readers; the arrow and colour repeat it. The sparkline is
 * decorative: the value and change already carry the meaning.
 *
 * ## Usage
 *   <baps-metric label="Active volunteers" value="2,420" change="12%" trend="up" changeLabel="vs last month" />
 *   <baps-metric layout="chart-01" label="Sabha attendance" value="1,284" change="4%" trend="down"
 *                [chartData]="[1320, 1310, 1350, 1290, 1300, 1284]" />
 */
@Component({
  selector: 'baps-metric',
  imports: [BapsButton, BapsFeaturedIcon, BapsIcon],
  template: `
    <div class="baps-metric__body">
      @if (layout === 'icon-01' && icon) {
        <baps-featured-icon class="baps-metric__icon" [icon]="icon" theme="modern" size="lg" severity="grey" [brand]="brand" />
      }
      <div class="baps-metric__header">
        @if (layout === 'icon-03' && icon) {
          <baps-featured-icon class="baps-metric__icon" [icon]="icon" size="sm" [brand]="brand" />
        }
        <span class="baps-metric__label">{{ label }}</span>
        @if (layout === 'icon-04' && icon) {
          <baps-featured-icon class="baps-metric__icon baps-metric__icon--end" [icon]="icon" theme="dark" size="md" [brand]="brand" />
        }
        @if (menu) {
          <button type="button" class="baps-metric__menu" [attr.aria-label]="menuLabel + ', ' + label" (click)="menuClick.emit($event)">
            <baps-icon name="more" size="md" />
          </button>
        }
      </div>
      <div class="baps-metric__main">
        @if (layout === 'icon-02' && icon) {
          <baps-featured-icon class="baps-metric__icon" [icon]="icon" size="xl" [brand]="brand" />
        }
        <div class="baps-metric__figures">
          <span class="baps-metric__value">{{ value }}</span>
          @if (change) {
            <span class="baps-metric__change baps-metric__change--{{ trend }}">
              @if (trend !== 'neutral') {
                <baps-icon [name]="trend === 'up' ? 'trend-up' : 'trend-down'" size="sm" />
              }
              <span class="baps-chart__sr-only">{{ trendWord }}</span>
              <span class="baps-metric__change-value">{{ change }}</span>
              @if (changeLabel) {
                <span class="baps-metric__change-label">{{ changeLabel }}</span>
              }
            </span>
          }
        </div>
        @if (sideChart) {
          <svg class="baps-metric__chart" viewBox="0 0 120 48" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            @if (layout === 'chart-04') {
              @for (d of spark.bars; track $index) {
                <path class="baps-metric__bar" [attr.d]="d" />
              }
            } @else {
              @if (layout === 'chart-01') {
                <path class="baps-metric__area" [attr.d]="spark.area" />
              }
              <path class="baps-metric__line" [attr.d]="spark.line" />
            }
          </svg>
        }
      </div>
      @if (layout === 'chart-02' && spark.line) {
        <svg class="baps-metric__chart baps-metric__chart--wide" viewBox="0 0 120 48" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path class="baps-metric__area" [attr.d]="spark.area" />
          <path class="baps-metric__line" [attr.d]="spark.line" />
        </svg>
      }
    </div>
    @if (actionLabel) {
      <div class="baps-metric__footer">
        <baps-button [label]="actionLabel" severity="secondary" [outlined]="true" size="small" [brand]="brand" (click)="actionClick.emit($event)" />
      </div>
    }
  `,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/metric/_metric.scss'],
  host: {
    '[class]': "'baps-chart baps-metric baps-metric--' + layout + ' baps-metric--trend-' + trend",
    '[class.baps-sampark]': "brand === 'sampark'",
  },
})
export class BapsMetric {
  /** What is counted, e.g. "Active volunteers". */
  @Input() label = '';
  /** The figure, already formatted, e.g. "2,420" or "₹ 4,10,000". */
  @Input() value = '';
  /** The change, already formatted, e.g. "12%". Leave unset for no change line. */
  @Input() change?: string;
  /** Direction of the change. */
  @Input() trend: BapsMetricTrend = 'up';
  /** Period the change compares with, e.g. "vs last month". */
  @Input() changeLabel?: string;
  /** Layout; see BapsMetricLayout. */
  @Input() layout: BapsMetricLayout = 'simple';
  /** Glyph for the icon layouts. */
  @Input() icon?: BapsIconName;
  /** Values for the chart layouts, oldest first; two or more. */
  @Input() chartData: number[] = [];
  /** A more-options button in the header. Wire `menuClick` to open a baps-menu. */
  @Input() menu = false;
  /** Accessible name of the menu button; the label is appended. */
  @Input() menuLabel = 'More options';
  /** A footer button, e.g. "View report". */
  @Input() actionLabel?: string;
  /** Visual skin. Defaults to the app's provided brand, else mybky. */
  @Input() brand: BapsBrand = injectBapsBrand();

  /** The menu button was pressed; the event's target anchors a popup menu. */
  @Output() menuClick = new EventEmitter<MouseEvent>();
  /** The footer button was pressed. */
  @Output() actionClick = new EventEmitter<MouseEvent>();

  get sideChart(): boolean {
    return (this.layout === 'chart-01' || this.layout === 'chart-03' || this.layout === 'chart-04') && this.chartData.length > 1;
  }

  get spark(): ReturnType<typeof metricSparkline> {
    return metricSparkline(this.chartData);
  }

  get trendWord(): string {
    return this.trend === 'up' ? 'Up' : this.trend === 'down' ? 'Down' : 'Change';
  }
}
