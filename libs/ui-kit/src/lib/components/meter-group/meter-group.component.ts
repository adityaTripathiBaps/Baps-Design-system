import {
  AfterViewInit,
  Component,
  ContentChildren,
  ElementRef,
  Input,
  QueryList,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { PrimeTemplate, SharedModule } from 'primeng/api';
import { MeterGroup } from 'primeng/metergroup';
import type { MeterItem } from 'primeng/types/metergroup';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';

export type { MeterItem };

/**
 * baps-meter-group — several values shown as segments of one bar, with a
 * legend. Wraps PrimeNG MeterGroup (primeng.dev/metergroup). Each item is
 * `{ label, value, color, icon }`; give `color` a kit token such as
 * `var(--baps-meter-group-primary)`.
 *
 * Templates: `label`, `meter`, `start`, `end`, `icon`, written as
 * `pTemplate` inside the tag. They are re-declared under PrimeNG's `#name`
 * refs, because PrimeNG 21.1.3 renders the label slot from its `#label`
 * ContentChild only (`labelTemplate || labelTemplate`), never from pTemplate.
 * Defaults are PrimeNG's own (primeng-metergroup.mjs).
 */
@Component({
  selector: 'baps-meter-group, baps-metergroup',
  imports: [MeterGroup, SharedModule, NgTemplateOutlet],
  template: `
    <p-metergroup
      [class.baps-sampark]="brand === 'sampark'"
      [value]="value"
      [min]="min"
      [max]="max"
      [orientation]="orientation"
      [labelPosition]="labelPosition"
      [labelOrientation]="labelOrientation"
      [styleClass]="styleClass!"
      [attr.aria-label]="ariaLabel"
      [attr.aria-labelledby]="ariaLabelledBy"
    >
      @if (tpl('label'); as t) {
        <ng-template
          #label
          let-value
          let-totalPercent="totalPercent"
          let-percentages="percentages"
        >
          <ng-container
            *ngTemplateOutlet="
              t;
              context: { $implicit: value, totalPercent, percentages }
            "
          />
        </ng-template>
      }
      @if (tpl('start'); as t) {
        <ng-template
          #start
          let-value
          let-totalPercent="totalPercent"
          let-percentages="percentages"
        >
          <ng-container
            *ngTemplateOutlet="
              t;
              context: { $implicit: value, totalPercent, percentages }
            "
          />
        </ng-template>
      }
      @if (tpl('end'); as t) {
        <ng-template
          #end
          let-value
          let-totalPercent="totalPercent"
          let-percentages="percentages"
        >
          <ng-container
            *ngTemplateOutlet="
              t;
              context: { $implicit: value, totalPercent, percentages }
            "
          />
        </ng-template>
      }
      @if (tpl('meter'); as t) {
        <ng-template
          #meter
          let-item
          let-index="index"
          let-orientation="orientation"
          let-class="class"
          let-size="size"
          let-totalPercent="totalPercent"
        >
          <ng-container
            *ngTemplateOutlet="
              t;
              context: {
                $implicit: item,
                index,
                orientation,
                class: class,
                size,
                totalPercent,
              }
            "
          />
        </ng-template>
      }
      @if (tpl('icon'); as t) {
        <ng-template #icon let-item let-icon="icon">
          <ng-container
            *ngTemplateOutlet="t; context: { $implicit: item, icon }"
          />
        </ng-template>
      }
    </p-metergroup>
  `,
  host: {
    style: 'display: block',
    '[class.baps-sampark]': "brand === 'sampark'",
  },
})
export class BapsMeterGroup implements AfterViewInit {
  @Input() value: MeterItem[] = [];
  @Input() min = 0;
  @Input() max = 100;
  @Input() orientation: 'horizontal' | 'vertical' = 'horizontal';
  @Input() labelPosition: 'start' | 'end' = 'end';
  @Input() labelOrientation: 'horizontal' | 'vertical' = 'horizontal';
  @Input() styleClass?: string;
  /**
   * Name of the meter. PrimeNG renders role="meter" on the root but offers no
   * way to name it (axe aria-meter-name, serious), so the kit binds it.
   */
  @Input() ariaLabel?: string;
  /** Id of an element that names the meter, instead of `ariaLabel`. */
  @Input() ariaLabelledBy?: string;
  @Input() brand: BapsBrand = injectBapsBrand();

  @ContentChildren(PrimeTemplate) templates?: QueryList<PrimeTemplate>;

  @ViewChild(MeterGroup, { read: ElementRef })
  private readonly root?: ElementRef<HTMLElement>;

  /**
   * PrimeNG 21.1.3 pins a vertical meter's root to its height at first render,
   * taken before the icon font loads, so the legend overflows by a line-gap.
   * meter-group.css stretches the bar instead, so the pin is dropped.
   */
  ngAfterViewInit(): void {
    if (this.root) this.root.nativeElement.style.height = '';
  }

  tpl(type: string): TemplateRef<unknown> | undefined {
    return this.templates?.find((t) => t.getType() === type)?.template;
  }
}
