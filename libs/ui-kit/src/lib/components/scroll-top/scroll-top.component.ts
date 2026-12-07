import {
  AfterViewInit,
  Component,
  ContentChildren,
  ElementRef,
  Input,
  QueryList,
  TemplateRef,
  ViewChild,
  inject,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { PrimeTemplate, SharedModule } from 'primeng/api';
import { ScrollTop } from 'primeng/scrolltop';
import type { ButtonProps } from 'primeng/types/button';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';

/**
 * baps-scroll-top — a round button that appears once the page (or its
 * parent) has scrolled past `threshold` and takes it back to the top.
 * Wraps PrimeNG ScrollTop (primeng.dev/scrolltop). The button is a
 * pButton, so it wears the kit button skin.
 *
 * Accessible name: PrimeNG 21.1.3 writes `buttonAriaLabel` onto the
 * `<p-button>` host, not the `<button>` inside, so the real button was
 * unnamed. The wrapper passes the name through `buttonProps.ariaLabel`,
 * which PrimeNG's Button does put on the `<button>`, defaulting to
 * "Scroll to top". Other defaults are PrimeNG's own.
 */
@Component({
  selector: 'baps-scroll-top, baps-scrolltop',
  imports: [ScrollTop, SharedModule, NgTemplateOutlet],
  template: `
    <p-scrolltop
      [class.baps-sampark]="brand === 'sampark'"
      [target]="target"
      [threshold]="threshold"
      [icon]="icon!"
      [behavior]="behavior"
      [styleClass]="styleClass!"
      [style]="style!"
      [buttonProps]="props"
    >
      @if (tpl('icon'); as t) {
        <ng-template pTemplate="icon" let-styleClass="styleClass">
          <ng-container *ngTemplateOutlet="t; context: { styleClass }" />
        </ng-template>
      }
    </p-scrolltop>
  `,
})
export class BapsScrollTop implements AfterViewInit {
  /** `window` (default) watches the page; `parent` watches the scrolling parent. */
  @Input() target: 'window' | 'parent' = 'window';
  /** Scroll distance in px after which the button shows. */
  @Input() threshold = 400;
  @Input() icon?: string;
  @Input() behavior: 'auto' | 'smooth' = 'smooth';
  @Input() styleClass?: string;
  @Input() style?: Record<string, string | number>;
  @Input() buttonAriaLabel = 'Scroll to top';
  @Input() buttonProps: ButtonProps = { rounded: true };
  @Input() brand: BapsBrand = injectBapsBrand();

  @ContentChildren(PrimeTemplate) templates?: QueryList<PrimeTemplate>;
  @ViewChild(ScrollTop, { read: ElementRef })
  private primeEl?: ElementRef<HTMLElement>;
  @ViewChild(ScrollTop) private prime?: ScrollTop;
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /**
   * `target="parent"`: PrimeNG listens to, and scrolls, its own
   * `parentElement`, which inside this wrapper is the `<baps-scroll-top>`
   * host rather than the box the consumer put it in. So the PrimeNG element
   * is moved next to the host, into that box, and its listener re-bound.
   * Angular removes it by reference on destroy, wherever it sits.
   */
  ngAfterViewInit(): void {
    const box = this.host.nativeElement.parentElement;
    const el = this.primeEl?.nativeElement;
    if (this.target !== 'parent' || !box || !el || !this.prime) return;
    box.insertBefore(el, this.host.nativeElement);
    this.prime.unbindParentScrollListener();
    this.prime.bindParentScrollListener();
  }

  protected get props(): ButtonProps {
    return { ...this.buttonProps, ariaLabel: this.buttonAriaLabel };
  }

  tpl(type: string): TemplateRef<unknown> | undefined {
    return this.templates?.find((t) => t.getType() === type)?.template;
  }
}
