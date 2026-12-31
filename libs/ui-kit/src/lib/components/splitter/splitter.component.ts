import { Component, ContentChildren, EventEmitter, Input, Output, QueryList, TemplateRef, ViewChild, afterNextRender } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { PrimeTemplate, SharedModule } from 'primeng/api';
import { Splitter } from 'primeng/splitter';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';

/**
 * baps-splitter — two or more panels side by side (or stacked) with a
 * draggable gutter between them. Wraps PrimeNG Splitter
 * (primeng.dev/splitter).
 *
 * Each panel is a template inside the tag: `<ng-template pTemplate="panel">`
 * or `<ng-template #panel>`, in order. `panelSizes` are percentages.
 * Defaults are PrimeNG's own (primeng-splitter.mjs).
 */
/**
 * PrimeNG 21.1.3 puts role="separator" on the outer gutter (tabindex -1, no
 * value) and aria-valuenow / aria-orientation on the inner handle, which is
 * the focusable part but has no role. axe: `aria-required-attr` on the
 * gutter and `aria-allowed-attr` on the handle, both critical. The role
 * moves to the handle so the thing that takes focus is the separator.
 * aria-orientation is the bar's own direction: a horizontal layout has a
 * vertical bar. PrimeNG binds the layout instead, so pt overrides it.
 */
const gutterPt = (orientation: 'horizontal' | 'vertical') => ({
  // Empty, but SplitterPassThroughOptions types `panel` as required (21.1.3).
  panel: {},
  gutter: { role: null },
  gutterHandle: { role: 'separator', 'aria-orientation': orientation },
});
const GUTTER_PT_HORIZONTAL_LAYOUT = gutterPt('vertical');
const GUTTER_PT_VERTICAL_LAYOUT = gutterPt('horizontal');

@Component({
  selector: 'baps-splitter',
  imports: [Splitter, SharedModule, NgTemplateOutlet],
  template: `
    <p-splitter
      [class.baps-sampark]="brand === 'sampark'"
      [layout]="layout"
      [gutterSize]="gutterSize"
      [step]="step"
      [panelSizes]="panelSizes"
      [minSizes]="minSizes"
      [stateKey]="stateKey!"
      [stateStorage]="stateStorage"
      [panelStyleClass]="panelStyleClass!"
      [panelStyle]="panelStyle"
      [styleClass]="styleClass!"
      [pt]="layout === 'vertical' ? gutterPtVertical : gutterPtHorizontal"
      (onResizeStart)="resizeStart.emit($event)"
      (onResizeEnd)="resizeEnd.emit($event)"
    >
      @for (t of panels; track $index) {
        <ng-template pTemplate="panel"><ng-container *ngTemplateOutlet="t" /></ng-template>
      }
    </p-splitter>
  `,
  host: { style: 'display: block' },
})
export class BapsSplitter {
  @Input() layout: 'horizontal' | 'vertical' = 'horizontal';
  /** Gutter thickness, px. */
  @Input() gutterSize = 4;
  /** Pixels per arrow-key press on the focused gutter (PrimeNG adds it to the panel width). */
  @Input() step = 5;
  /** Initial sizes in percent, one per panel, e.g. [25, 75]. */
  @Input() panelSizes: number[] = [];
  /** Minimum sizes in percent, one per panel. */
  @Input() minSizes: number[] = [];
  /** Remember the sizes under this key. */
  @Input() stateKey?: string | null;
  @Input() stateStorage: 'session' | 'local' = 'session';
  @Input() panelStyleClass?: string;
  @Input() panelStyle: any;
  @Input() styleClass?: string;
  @Input() brand: BapsBrand = injectBapsBrand();

  /**
   * PrimeNG computes the first panel size (the handle's aria-valuenow) in its
   * own afterViewInit but never marks its OnPush view, so the value stays
   * missing until the first drag. One mark after the first render shows it.
   */
  @ViewChild(Splitter) private splitter?: Splitter;
  constructor() {
    afterNextRender(() => this.splitter?.cd.markForCheck());
  }

  protected readonly gutterPtHorizontal = GUTTER_PT_HORIZONTAL_LAYOUT;
  protected readonly gutterPtVertical = GUTTER_PT_VERTICAL_LAYOUT;

  @Output() readonly resizeStart = new EventEmitter<any>();
  @Output() readonly resizeEnd = new EventEmitter<any>();

  @ContentChildren(PrimeTemplate) private templates?: QueryList<PrimeTemplate>;
  @ContentChildren('panel') private refs?: QueryList<TemplateRef<unknown>>;

  /** The consumer's panels in order: pTemplates, else #panel refs. */
  protected get panels(): TemplateRef<unknown>[] {
    const typed = this.templates?.map((t) => t.template) ?? [];
    return typed.length ? typed : (this.refs?.toArray() ?? []);
  }
}
