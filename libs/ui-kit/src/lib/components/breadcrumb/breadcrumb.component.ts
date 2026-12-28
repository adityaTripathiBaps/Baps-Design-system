import {
  AfterViewChecked,
  Component,
  ElementRef,
  Input,
  OnChanges,
  ViewChild,
  ViewEncapsulation,
  inject,
} from '@angular/core';
import { Breadcrumb } from 'primeng/breadcrumb';
// `import type` is required: Storybook's webpack build runs with
// emitDecoratorMetadata + isolatedModules, and a value import referenced by a
// decorated signature (`@Input() home?: MenuItem`) is TS1272 there.
import type { MenuItem } from 'primeng/api';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsMenu } from '../menu/menu.component';

/**
 * Untitled UI breadcrumb types. Unset keeps the existing BAPS skin.
 *   text       14/20 semibold links, current page in the brand colour
 *   text-line  text, with a rule above and below the trail
 *   button     padded items with a hover fill; the current page is filled
 */
export type BapsBreadcrumbType = 'text' | 'text-line' | 'button';
/** Separator glyph between crumbs. */
export type BapsBreadcrumbDivider = 'chevron' | 'slash';

/**
 * A breadcrumb item. PrimeNG's MenuItem plus two kit fields:
 *   avatar    image URL drawn as a small round avatar before the label
 *             (Untitled workspace item). Decorative: the label names it.
 *   accounts  items of an account switcher; the crumb becomes a button
 *             that opens them in a baps-menu popup.
 */
export interface BapsBreadcrumbItem extends MenuItem {
  avatar?: string;
  accounts?: MenuItem[];
}

/**
 * baps-breadcrumb — navigation breadcrumb trail.
 *
 * Wraps PrimeNG Breadcrumb. Sampark skin: chevron separator, 12px muted
 * text, maroon active link, no background.
 */
@Component({
  selector: 'baps-breadcrumb',
  imports: [Breadcrumb, BapsMenu],
  template: `
    <p-breadcrumb
      [model]="displayModel"
      [home]="home"
      [style]="style"
      [styleClass]="styleClass"
      [homeAriaLabel]="homeAriaLabel"
      [pt]="pt"
    ></p-breadcrumb>
    @if (hasAccounts) {
      <baps-menu #accountsMenu [popup]="true" [model]="openAccounts" [brand]="brand" />
    }
  `,
  encapsulation: ViewEncapsulation.None,
  // CSS lives in ../../styles/components/breadcrumb/_breadcrumb.scss so the
  // same rules ship to React through @org/ui-kit/styles; inline styles here
  // never reached a React consumer.
  styleUrls: ['../../styles/components/breadcrumb/_breadcrumb.scss'],
  host: {
    '[class.baps-sampark]': "brand === 'sampark'",
    '[class.baps-breadcrumb--untitled]': '!!type',
    '[class.baps-breadcrumb--text]': "type === 'text'",
    '[class.baps-breadcrumb--text-line]': "type === 'text-line'",
    '[class.baps-breadcrumb--button]': "type === 'button'",
    '[class.baps-breadcrumb--slash]': "divider === 'slash'",
  },
})
export class BapsBreadcrumb implements AfterViewChecked, OnChanges {
  /** Array of MenuItem objects defining the breadcrumb trail. */
  @Input() model: BapsBreadcrumbItem[] = [];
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
  /** Untitled UI type. Unset keeps the existing BAPS look. */
  @Input() type?: BapsBreadcrumbType;
  /** `slash` draws "/" between crumbs instead of the chevron. */
  @Input() divider: BapsBreadcrumbDivider = 'chevron';
  /**
   * Collapse long trails: past this many crumbs (home not counted) the
   * middle ones fold into an ellipsis button that shows them all. The first
   * crumb and the last `maxVisibleItems - 1` stay. Values under 2 are ignored.
   */
  @Input() maxVisibleItems?: number;
  /** Accessible name of the ellipsis button. */
  @Input() expandLabel = 'See all breadcrumb items';

  @ViewChild('accountsMenu') private readonly accountsMenu?: BapsMenu;

  /** What p-breadcrumb renders: the model, decorated and maybe collapsed. */
  protected displayModel: MenuItem[] = [];
  protected openAccounts: MenuItem[] = [];
  protected pt: object = {};
  private expanded = false;
  private focusAfterExpand = false;

  protected get hasAccounts(): boolean {
    return this.model.some((item) => !!item.accounts);
  }

  ngOnChanges(): void {
    this.update();
  }

  private update(): void {
    const max = this.maxVisibleItems ?? 0;
    const collapse = !this.expanded && max >= 2 && this.model.length > max;
    const decorate = collapse || this.model.some((item) => item.avatar || item.accounts);
    // Nothing to add: hand PrimeNG the consumer's own array, as before.
    const items = decorate ? this.model.map((item) => this.decorate(item)) : this.model;
    this.displayModel = collapse
      ? [items[0], this.ellipsisItem(), ...items.slice(items.length - (max - 1))]
      : items;
    // A new object, so OnPush p-breadcrumb re-reads the per-link attributes.
    this.pt = {
      root: { 'aria-label': this.ariaLabel },
      itemLink: ({ context }: { context?: { item?: MenuItem } }) =>
        this.linkAttrs(context?.item),
    };
  }

  /** avatar -> a background-image icon span; accounts -> a menu button. */
  private decorate(item: BapsBreadcrumbItem): MenuItem {
    const { avatar, accounts, ...rest } = item;
    const out: MenuItem = { ...rest };
    if (avatar) {
      out.icon = 'baps-breadcrumb__avatar';
      out.iconStyle = { 'background-image': `url(${JSON.stringify(avatar)})` };
    }
    if (accounts) {
      out['bapsAccounts'] = accounts;
      out.linkClass = [rest.linkClass, 'baps-breadcrumb__switcher'].filter(Boolean).join(' ');
      out.command = (event) => {
        this.openAccounts = accounts;
        rest.command?.(event);
        if (event.originalEvent) this.accountsMenu?.toggle(event.originalEvent);
      };
    }
    return out;
  }

  private ellipsisItem(): MenuItem {
    return {
      label: '…',
      styleClass: 'baps-breadcrumb__ellipsis',
      bapsEllipsis: true,
      command: () => {
        this.expanded = true;
        this.focusAfterExpand = true;
        this.update();
      },
    };
  }

  /**
   * PrimeNG renders a command-only crumb as an <a> with no href, which is
   * not a button to a screen reader and ignores Enter. The ellipsis and the
   * account switcher act, so they get role="button", a name and keys.
   */
  private linkAttrs(item?: MenuItem): Record<string, unknown> {
    if (!item?.['bapsEllipsis'] && !item?.['bapsAccounts']) return {};
    return {
      role: 'button',
      'aria-label': item['bapsEllipsis'] ? this.expandLabel : undefined,
      'aria-haspopup': item['bapsAccounts'] ? 'menu' : undefined,
      onKeydown: (event: KeyboardEvent) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        (event.currentTarget as HTMLElement).click();
      },
    };
  }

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
    if (this.focusAfterExpand) {
      // The ellipsis is gone: focus the first crumb it was hiding.
      this.focusAfterExpand = false;
      const offset = this.home ? 2 : 1;
      (links.item(offset) as HTMLElement | null)?.focus();
    }
    if (last === this.marked) return;

    this.marked?.removeAttribute('aria-current');
    last?.setAttribute('aria-current', 'page');
    this.marked = last;
  }
}
