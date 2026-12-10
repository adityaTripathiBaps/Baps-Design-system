import {
  Component,
  ContentChildren,
  EventEmitter,
  Input,
  Output,
  QueryList,
  TemplateRef,
  inject,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { PrimeTemplate, SharedModule } from 'primeng/api';
import type { ButtonProps } from 'primeng/types/button';
import { Carousel } from 'primeng/carousel';
import { PrimeNG } from 'primeng/config';
import type { CarouselResponsiveOptions } from 'primeng/types/carousel';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';

export type { CarouselResponsiveOptions };

/** PrimeNG's own arrow props. */
const NAV: ButtonProps = { severity: 'secondary', text: true, rounded: true };

/**
 * baps-carousel — shows a few items of a list at a time with arrows and
 * page dots to move through the rest. Wraps PrimeNG Carousel
 * (primeng.dev/carousel).
 *
 * Write `pTemplate="item"` (context: the item) to draw each item; `header`,
 * `footer`, `previousicon` and `nexticon` are forwarded too. `page` is
 * two-way. Defaults are PrimeNG's, including its text-style round arrows;
 * the arrows also get a name and lose PrimeNG's stray autofocus.
 *
 * PrimeNG 21.1.3 draws the header only from the `#header` ContentChild, so
 * a `pTemplate="header"` never showed; the wrapper re-declares it.
 */
@Component({
  selector: 'baps-carousel',
  imports: [Carousel, SharedModule, NgTemplateOutlet],
  template: `
    <p-carousel
      [class.baps-sampark]="brand === 'sampark'"
      [value]="value"
      [page]="page"
      [numVisible]="numVisible"
      [numScroll]="numScroll"
      [responsiveOptions]="responsiveOptions!"
      [orientation]="orientation"
      [verticalViewPortHeight]="verticalViewPortHeight"
      [circular]="circular"
      [autoplayInterval]="autoplayInterval"
      [showIndicators]="showIndicators"
      [showNavigators]="showNavigators"
      [prevButtonProps]="prevProps"
      [nextButtonProps]="nextProps"
      [contentClass]="contentClass"
      [indicatorsContentClass]="indicatorsContentClass"
      [indicatorStyleClass]="indicatorStyleClass"
      [styleClass]="styleClass!"
      (onPage)="onPage($event.page ?? 0)"
    >
      @if (tpl('item'); as t) {
        <ng-template pTemplate="item" let-item
          ><ng-container *ngTemplateOutlet="t; context: { $implicit: item }"
        /></ng-template>
      }
      @if (tpl('header'); as t) {
        <ng-template #header
          ><ng-container *ngTemplateOutlet="t"
        /></ng-template>
      }
      @for (type of passthrough; track type) {
        @if (tpl(type); as t) {
          <ng-template [pTemplate]="type"
            ><ng-container *ngTemplateOutlet="t"
          /></ng-template>
        }
      }
    </p-carousel>
  `,
})
export class BapsCarousel {
  /** The items; `pTemplate="item"` draws each one. */
  @Input() value: unknown[] = [];
  /** The page shown. Two-way bindable: `[(page)]`. */
  @Input() page = 0;
  @Output() readonly pageChange = new EventEmitter<number>();
  /** Items visible at once. */
  @Input() numVisible = 1;
  /** Items moved per step. */
  @Input() numScroll = 1;
  /** Different numVisible / numScroll below given widths. */
  @Input() responsiveOptions?: CarouselResponsiveOptions[];
  @Input() orientation: 'horizontal' | 'vertical' = 'horizontal';
  /** Height of the viewport when vertical. */
  @Input() verticalViewPortHeight = '300px';
  /** Wrap from the last page to the first. */
  @Input() circular = false;
  /** Advance every this many ms; 0 is off. Use with care: see the docs. */
  @Input() autoplayInterval = 0;
  @Input() showIndicators = true;
  @Input() showNavigators = true;
  /** Props for the previous arrow; PrimeNG's are secondary, text, rounded. */
  @Input() set prevButtonProps(props: ButtonProps) {
    this.prevProps = this.navProps(props, 'prevPageLabel');
  }
  /** Props for the next arrow; PrimeNG's are secondary, text, rounded. */
  @Input() set nextButtonProps(props: ButtonProps) {
    this.nextProps = this.navProps(props, 'nextPageLabel');
  }
  @Input() contentClass = '';
  @Input() indicatorsContentClass = '';
  @Input() indicatorStyleClass = '';
  @Input() styleClass?: string;
  @Input() brand: BapsBrand = injectBapsBrand();

  private readonly config = inject(PrimeNG);
  protected prevProps = this.navProps(NAV, 'prevPageLabel');
  protected nextProps = this.navProps(NAV, 'nextPageLabel');

  /** Templates forwarded as they are, without a context. */
  protected readonly passthrough = ['footer', 'previousicon', 'nexticon'];

  @ContentChildren(PrimeTemplate) templates?: QueryList<PrimeTemplate>;

  tpl(type: string): TemplateRef<unknown> | undefined {
    return this.templates?.find((t) => t.getType() === type)?.template;
  }

  /**
   * PrimeNG puts the arrow's label on the p-button host, not on the button
   * inside, so the icon-only button had no name; and with no
   * `buttonProps.autofocus` PrimeNG writes autofocus="true" on it (see
   * baps-button). Both are set here, under the caller's own props.
   */
  private navProps(
    props: ButtonProps,
    key: 'prevPageLabel' | 'nextPageLabel',
  ): ButtonProps {
    return {
      autofocus: false,
      ariaLabel: this.config.translation.aria?.[key],
      ...props,
    };
  }

  protected onPage(page: number): void {
    this.page = page;
    this.pageChange.emit(page);
  }
}
