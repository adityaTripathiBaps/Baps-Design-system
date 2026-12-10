import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import type { MenuItem } from 'primeng/api';
import { Steps } from 'primeng/steps';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';

/**
 * baps-steps — a row of numbered steps showing where someone is in a
 * multi-step process. Wraps PrimeNG Steps (primeng.dev/steps).
 *
 * Steps only shows progress; for steps that hold their own panels use
 * `baps-stepper`. `readonly` (default) keeps the steps from being clicked.
 *
 * PrimeNG Steps injects ActivatedRoute, which only exists under
 * provideRouter(), so an app without a router got NG0201. The wrapper uses
 * the app's ActivatedRoute when there is one and otherwise the root
 * Router's root route; routerLink items still need a real router.
 */
@Component({
  selector: 'baps-steps',
  imports: [Steps],
  providers: [
    {
      provide: ActivatedRoute,
      useFactory: () =>
        inject(ActivatedRoute, { optional: true, skipSelf: true }) ??
        inject(Router).routerState.root,
    },
  ],
  template: `
    <p-steps
      [class.baps-sampark]="brand === 'sampark'"
      [model]="model"
      [activeIndex]="activeIndex"
      (activeIndexChange)="onActiveIndexChange($event)"
      [readonly]="readonly"
      [exact]="exact"
      [styleClass]="styleClass"
    />
  `,
})
export class BapsSteps {
  @Input() model: MenuItem[] = [];
  @Input() activeIndex = 0;
  @Output() readonly activeIndexChange = new EventEmitter<number>();
  @Input() readonly = true;
  @Input() exact = true;
  @Input() styleClass?: string;
  @Input() brand: BapsBrand = injectBapsBrand();

  protected onActiveIndexChange(index: number): void {
    this.activeIndex = index;
    this.activeIndexChange.emit(index);
  }
}
