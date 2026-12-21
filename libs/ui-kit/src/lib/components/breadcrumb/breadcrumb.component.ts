import {
  AfterViewChecked,
  Component,
  ElementRef,
  Input,
  ViewEncapsulation,
  inject,
} from '@angular/core';
import { Breadcrumb } from 'primeng/breadcrumb';
// `import type` is required: Storybook's webpack build runs with
// emitDecoratorMetadata + isolatedModules, and a value import referenced by a
// decorated signature (`@Input() home?: MenuItem`) is TS1272 there.
import type { MenuItem } from 'primeng/api';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';

/**
 * baps-breadcrumb — navigation breadcrumb trail.
 *
 * Wraps PrimeNG Breadcrumb. Sampark skin: chevron separator, 12px muted
 * text, maroon active link, no background.
 */
@Component({
  selector: 'baps-breadcrumb',
  imports: [Breadcrumb],
  template: `
    <p-breadcrumb
      [model]="model"
      [home]="home"
      [style]="style"
      [styleClass]="styleClass"
      [homeAriaLabel]="homeAriaLabel"
      [pt]="{ root: { 'aria-label': ariaLabel } }"
    ></p-breadcrumb>
  `,
  encapsulation: ViewEncapsulation.None,
  // CSS lives in ../../styles/components/breadcrumb/_breadcrumb.scss so the
  // same rules ship to React through @org/ui-kit/styles; inline styles here
  // never reached a React consumer.
  styleUrls: ['../../styles/components/breadcrumb/_breadcrumb.scss'],
  host: {
    '[class.baps-sampark]': "brand === 'sampark'",
  },
})
export class BapsBreadcrumb implements AfterViewChecked {
  /** Array of MenuItem objects defining the breadcrumb trail. */
  @Input() model: MenuItem[] = [];
  /** Home/root item (typically with icon: 'pi pi-home'). */
  @Input() home?: MenuItem;
  @Input() style?: Record<string, string | number>;
  @Input() styleClass?: string;
  @Input() brand: BapsBrand = injectBapsBrand();
  /**
   * Accessible name for the home link. PrimeNG's default home item is an
   * icon with no text, so without this the first link was announced as an
   * unnamed link.
   */
  @Input() homeAriaLabel = 'Home';
  /** Accessible name for the nav landmark, so it is told apart from other navs. */
  @Input() ariaLabel = 'Breadcrumb';

  private readonly host = inject(ElementRef<HTMLElement>);

  /** The link currently carrying the mark, so the common case costs nothing. */
  private marked?: Element;

  /**
   * Mark the last crumb `aria-current="page"`.
   *
   * The last crumb IS the page you are on. Without this a screen reader
   * reads the trail as a row of ordinary links and never says which one is
   * here — the Sampark skin makes it obvious to a sighted reader (bold, dark,
   * pointer-events: none) and carries nothing for anyone else. React's
   * BapsBreadcrumb has always set it; this is Angular catching up.
   *
   * Done from the DOM rather than from a template, because PrimeNG offers no
   * hook that knows which item is last: `itemTemplate`'s context is
   * `{ $implicit: MenuItem }` with no index, and a `pt.itemLink` function
   * receives only `{ instance, parent }`. Supplying a full `itemTemplate`
   * would mean re-implementing PrimeNG's own routerLink/url/icon/label
   * rendering AND would override any template the consumer passes — a much
   * larger change than one attribute is worth.
   */
  ngAfterViewChecked(): void {
    const links = this.host.nativeElement.querySelectorAll(
      '.p-breadcrumb-item-link',
    );
    const last = links.item(links.length - 1) ?? undefined;
    if (last === this.marked) return;

    this.marked?.removeAttribute('aria-current');
    last?.setAttribute('aria-current', 'page');
    this.marked = last;
  }
}
