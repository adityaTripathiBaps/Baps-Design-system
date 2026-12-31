import { Component, Input, ViewEncapsulation } from '@angular/core';
import { Button } from 'primeng/button';
import { BapsIcon, type BapsIconSize } from '../icon/icon.component';
import { BAPS_ICONS } from '../icon/icon-set';
// Sampark button skin lives in the theme layer so the same token block drives
// both the whole-preview Sampark preset and this per-instance dt scoping.
import { SAMPARK_BUTTON_TOKENS } from '../../theme/sampark.theme';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';

const PRESSED_PT = { root: { 'aria-pressed': 'true' } };
const NOT_PRESSED_PT = { root: { 'aria-pressed': 'false' } };

@Component({
  selector: 'baps-button',
  imports: [Button, BapsIcon],
  template: `
    <p-button
      [type]="type"
      [label]="label"
      [icon]="primeIcon"
      [iconPos]="iconPos"
      [loading]="loading"
      [loadingIcon]="loadingIcon"
      [severity]="severity"
      [styleClass]="styleClass"
      [raised]="raised"
      [rounded]="rounded"
      [text]="text"
      [outlined]="outlined"
      [link]="link"
      [size]="primeSize"
      [plain]="plain"
      [fluid]="fluid"
      [disabled]="disabled"
      [autofocus]="autofocus"
      [buttonProps]="noAutofocusProps"
      [ariaLabel]="ariaLabel"
      [dt]="dt"
      [pt]="pressedPt"
    >
      @if (isBapsIcon) {
        <ng-template #icon let-iconClass="class">
          <baps-icon
            [name]="$any(bapsIconName)"
            [size]="iconSize"
            [class]="iconClass"
          />
        </ng-template>
      }
      <ng-content></ng-content>
    </p-button>
  `,
  // Encapsulation is off so the size/disabled rules below can reach the
  // projected .p-button element; every selector is anchored to the baps-button
  // host tag plus a Sampark scope class (.baps-sampark on the host or
  // .baps-ds-sampark on an ancestor), so nothing leaks to the default (MyBKY)
  // skin or to raw p-button usage.
  encapsulation: ViewEncapsulation.None,
  styles: `
    /* MyBKY XL — Figma's 42px/16px mobile step (node 22465:93605). PrimeNG's
       size input stops at 'large', so like Sampark's xl this rides the
       .baps-button-xl host class; the :not() keeps it out of both Sampark
       scopes, whose own xl rules below carry the Sampark height (also 42px —
       both brands specify 42 at XL, they just reach it via different tokens). */
    baps-button.baps-button-xl:not(.baps-sampark, .baps-ds-sampark baps-button) .p-button:not(.p-button-vertical) {
      height: var(--button-mybky-height-xl, 2.625rem);
      font-size: 16px;
    }

    /* MyBKY heights, the same way Sampark does it below. Stacked buttons
       (iconPos top/bottom, PrimeNG class .p-button-vertical) are excluded: they
       lay their icon over their label in a column, so a one-row height clips
       them — measured scrollHeight 37 inside a 36px box. The tokens always
       existed — 32 / 36 / 36 / 42 — but only XL applied them. The other three
       steps fell out of paddingY plus the font's line box and measured
       33 / 35 / 37, so a button was a pixel or two off its own token and an
       icon-only button could never be square: measured 40x33, 48x35, 56x37,
       with xlarge coming out NARROWER than large because it has no PrimeNG
       size of its own and fell through to the root width. */
    baps-button:not(.baps-sampark, .baps-ds-sampark baps-button) .p-button:not(.p-button-vertical) {
      height: var(--button-mybky-height-m, 2.25rem);
      padding-top: 0;
      padding-bottom: 0;
    }
    baps-button:not(.baps-sampark, .baps-ds-sampark baps-button) .p-button-sm:not(.p-button-vertical) {
      height: var(--button-mybky-height-s, 2rem);
    }
    baps-button:not(.baps-sampark, .baps-ds-sampark baps-button) .p-button-lg:not(.p-button-vertical) {
      height: var(--button-mybky-height-l, 2.25rem);
    }

    /* Icon-only is a square: width equals height. sm / default / lg widths come
       from the preset's iconOnlyWidth (baps.theme.ts); XL needs CSS because
       primeSize returns undefined for it, so the preset's root value applies
       instead of an xl one. */
    baps-button.baps-button-xl:not(.baps-sampark, .baps-ds-sampark baps-button) .p-button-icon-only {
      width: var(--button-mybky-height-xl, 2.625rem);
    }

    /* PrimeNG zeroes the inline padding on .p-button-icon-only, but its own
       size classes set padding-inline again and win on order, so sm and lg kept
       16px either side. That padding is the button's min-content width, which
       is why small measured 34px against a 32px width token — the box could not
       shrink to the value it was given. */
    baps-button:not(.baps-sampark, .baps-ds-sampark baps-button) .p-button-icon-only {
      padding-inline: 0;
    }

    /* Every rule below matches under either Sampark scope: a single instance
       opted in via brand="sampark" (host .baps-sampark class), or the whole
       page switched to the Sampark design system (.baps-ds-sampark ancestor
       class, set by the Storybook "Design system" toolbar). */

    /* Sampark sizes an explicit height per step (28/32/36/42) instead of
       deriving it from paddingY like the MyBKY preset — heights come from
       the --button-sampark-height-* CSS variables (libs/tokens build/css). */
    :is(baps-button.baps-sampark, .baps-ds-sampark baps-button) .p-button:not(.p-button-vertical) {
      height: var(--button-sampark-height-default, 2rem);
      padding-top: 0;
      padding-bottom: 0;
    }
    :is(baps-button.baps-sampark, .baps-ds-sampark baps-button) .p-button-sm:not(.p-button-vertical) {
      height: var(--button-sampark-height-sm, 1.75rem);
    }
    :is(baps-button.baps-sampark, .baps-ds-sampark baps-button) .p-button-lg:not(.p-button-vertical) {
      height: var(--button-sampark-height-lg, 2.25rem);
    }
    :is(baps-button.baps-sampark, .baps-ds-sampark baps-button).baps-button-xl .p-button:not(.p-button-vertical) {
      height: var(--button-sampark-height-xl, 2.625rem);
    }

    /* Icon-only buttons are square on the same scale. sm/default/lg widths
       flow through PrimeNG's iconOnlyWidth tokens (sampark.theme.ts); only
       the xl step needs CSS since the token surface stops at lg. */
    :is(baps-button.baps-sampark, .baps-ds-sampark baps-button).baps-button-xl .p-button-icon-only {
      width: var(--button-sampark-height-xl, 2.625rem);
    }

    /* Sampark's disabled state is a distinct fill, not PrimeNG's generic
       opacity dim (see button.mapping.mdx). Ghost/link stay transparent. */
    :is(baps-button.baps-sampark, .baps-ds-sampark baps-button) .p-button:disabled:not(.p-button-text):not(.p-button-link) {
      background: var(--button-sampark-disabled-background, #f3eaea);
      border-color: var(--button-sampark-disabled-border, #e1e0e0);
      color: var(--button-sampark-disabled-text, #bcb9b9);
      opacity: 1;
    }

    /* SPM dev: a disabled outlined button keeps its white fill (AT-050). Same
       :not() chain as the disabled-fill rule above plus .p-button-outlined,
       so it outranks that rule instead of losing to it. */
    :is(baps-button.baps-sampark, .baps-ds-sampark baps-button) .p-button.p-button-outlined:disabled:not(.p-button-text):not(.p-button-link) {
      background: var(--color-sampark-mono-0, #ffffff);
    }

    /* SPM dev's default-size label is 14px. PrimeNG hard-codes
       .p-button { font-size: 1rem }, so it followed the host's root size
       (16px in spm-ui). sm/lg keep their preset font sizes. */
    :is(baps-button.baps-sampark, .baps-ds-sampark baps-button) .p-button:not(.p-button-sm):not(.p-button-lg) {
      font-size: var(--font-size-sm, 0.875rem);
    }

    /* A button label never wraps. The height is fixed by the size step, so a
       second line either overflows the box or pushes the glyph off-centre —
       "Ad-hoc" broke at its hyphen and "Button Text" at its space whenever the
       container was narrower than the text. PrimeNG leaves white-space at its
       initial "normal", so this has to be stated. Long labels now overflow
       visibly, which is the honest failure: the fix is a shorter label, not a
       taller control. */
    baps-button .p-button-label {
      white-space: nowrap;
    }
    :is(baps-button.baps-sampark, .baps-ds-sampark baps-button) .p-button:disabled:not(.p-button-text):not(.p-button-link) .p-button-label,
    :is(baps-button.baps-sampark, .baps-ds-sampark baps-button) .p-button:disabled:not(.p-button-text):not(.p-button-link) .p-button-icon {
      color: var(--button-sampark-disabled-text, #bcb9b9);
    }

    /* Ghost and link disabled. The rule above deliberately EXCLUDES them so
       they never gain a fill — but that also left them on PrimeNG's generic
       opacity dim instead of the Mono/40 disabled ink Figma specifies
       (node 13197:92178, "Primary Ghost / Disable"). Background stays
       transparent; only the ink dims. */
    :is(baps-button.baps-sampark, .baps-ds-sampark baps-button) .p-button:disabled:is(.p-button-text, .p-button-link),
    :is(baps-button.baps-sampark, .baps-ds-sampark baps-button) .p-button:disabled:is(.p-button-text, .p-button-link) .p-button-label,
    :is(baps-button.baps-sampark, .baps-ds-sampark baps-button) .p-button:disabled:is(.p-button-text, .p-button-link) .p-button-icon {
      color: var(--button-sampark-disabled-text, #bcb9b9);
      opacity: 1;
    }

    /* SPM dev row actions (Templates edit/delete, owner-table trash): a
       disabled icon-only secondary ghost button is its normal glyph at 0.6,
       PrimeNG 17's .p-disabled dim, not Figma's Mono/40 at full strength.
       Pixel-measured 2026-11-19 on a 28px button, total glyph ink: dev 5770;
       Mono/40 at 1 drew 4346, Mono/80 at 0.6 drew 4346, Mono/100 at 0.6 drew
       5719. Mono/100 because the kit glyph's stroke is finer than dev's svg:
       its enabled Mono/100 already matches dev's enabled weight (8939 vs
       9010). Only this one shape; labelled and primary ghosts keep Mono/40. */
    :is(baps-button.baps-sampark, .baps-ds-sampark baps-button) .p-button.p-button-icon-only.p-button-secondary.p-button-text:disabled,
    :is(baps-button.baps-sampark, .baps-ds-sampark baps-button) .p-button.p-button-icon-only.p-button-secondary.p-button-text:disabled .p-button-icon {
      color: var(--color-sampark-mono-100, #151414);
    }
    :is(baps-button.baps-sampark, .baps-ds-sampark baps-button) .p-button.p-button-icon-only.p-button-secondary.p-button-text:disabled {
      opacity: var(--toggle-switch-sampark-disabled-opacity, 0.6);
    }

    /* spm-ui's p-button-link underlines on hover. */
    :is(baps-button.baps-sampark, .baps-ds-sampark baps-button) .p-button-link:not(:disabled):hover .p-button-label {
      text-decoration: underline;
    }

    /* Untitled UI "Icon=Dot" (zXcpCj6tGToI8RVYKsSZll, _Dot 1046:12310 inside
       Button 1038:34411): a status dot before the label. Untitled draws it at
       10px for every button size, an 8px disc inset 1px, Success/500 on the
       outlined and ghost hierarchies and white on the filled Primary. Here the
       disc is the brand's success colour, and on a filled severity it takes
       the label's own ink (currentColor), which is white on primary/danger and
       Mono/100 on Sampark warn. The button's height and gap stay BAPS. */
    baps-button.baps-button-dot .p-button::before {
      content: '';
      flex: none;
      order: -1;
      box-sizing: content-box;
      width: 0.5rem;
      height: 0.5rem;
      margin: 1px;
      border-radius: 50%;
      background: var(--color-mybky-success-400, #40bf84);
    }
    :is(baps-button.baps-sampark, .baps-ds-sampark baps-button).baps-button-dot .p-button::before {
      background: var(--color-sampark-success-60, #17b56c);
    }
    baps-button.baps-button-dot .p-button:not(.p-button-outlined, .p-button-text, .p-button-link, .p-button-secondary, :disabled)::before {
      background: currentColor;
    }
    baps-button.baps-button-dot .p-button:disabled::before {
      opacity: 0.5;
    }

    /* Untitled "Link gray" and destructive links. PrimeNG's .p-button-link
       paints button.link.color whatever the severity, so severity="secondary"
       and severity="danger" links rendered in the primary colour. Untitled
       Link gray is Gray/600, Gray/700 on hover; destructive is Error/700 and
       Error/800. The brand text aliases flip in dark on their own; the error
       ink steps up to its lighter shade on a dark ground. :not(:disabled)
       keeps the Sampark disabled ink in charge. */
    baps-button .p-button-link.p-button-secondary:not(:disabled) {
      color: var(--color-mybky-text-secondary, #2b2f32);
    }
    baps-button .p-button-link.p-button-secondary:not(:disabled):hover {
      color: var(--color-mybky-text-primary, #181b1d);
    }
    :is(baps-button.baps-sampark, .baps-ds-sampark baps-button) .p-button-link.p-button-secondary:not(:disabled) {
      color: var(--color-sampark-text-secondary, #595656);
    }
    :is(baps-button.baps-sampark, .baps-ds-sampark baps-button) .p-button-link.p-button-secondary:not(:disabled):hover {
      color: var(--color-sampark-text-primary, #151414);
    }
    baps-button .p-button-link.p-button-danger:not(:disabled),
    baps-button .p-button-link.p-button-danger:not(:disabled):hover {
      color: var(--color-mybky-error-100, #c32226);
    }
    :is(baps-button.baps-sampark, .baps-ds-sampark baps-button) .p-button-link.p-button-danger:not(:disabled),
    :is(baps-button.baps-sampark, .baps-ds-sampark baps-button) .p-button-link.p-button-danger:not(:disabled):hover {
      color: var(--color-sampark-error-100, #cc0005);
    }
    .baps-dark baps-button .p-button-link.p-button-danger:not(:disabled),
    .baps-dark baps-button .p-button-link.p-button-danger:not(:disabled):hover {
      color: var(--color-mybky-error-tint, #ec9394);
    }
    .baps-dark :is(baps-button.baps-sampark, .baps-ds-sampark baps-button) .p-button-link.p-button-danger:not(:disabled),
    .baps-dark :is(baps-button.baps-sampark, .baps-ds-sampark baps-button) .p-button-link.p-button-danger:not(:disabled):hover {
      color: var(--color-sampark-error-40, #f9b9ba);
    }

    /* Icon positioning and alignment */
    baps-button .p-button-icon-right,
    baps-button .p-button-icon-bottom {
      order: 2;
    }
    baps-button .p-button-icon-left,
    baps-button .p-button-icon-top {
      order: 0;
    }
    baps-button baps-icon.p-button-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      line-height: 1;
    }
  `,
  host: {
    '[class.baps-sampark]': "brand === 'sampark'",
    '[class.baps-button-xl]': "size === 'xlarge'",
    '[class.baps-button-dot]': 'dot',
  },
})
export class BapsButton {
  /**
   * PrimeNG 21 binds `[pAutoFocus]="autofocus || buttonProps?.autofocus"`. With
   * no buttonProps that is `false || undefined` = undefined, and AutoFocus only
   * removes the attribute for `=== false`, so EVERY button got a DOM
   * `autofocus="true"`. The browser then focuses the first one on a page it
   * inserts, which flashed a focus ring on the Templates filter button on each
   * visit (spm, not on SPM dev). An explicit false makes the expression false;
   * `autofocus = true` still wins through the `||`. Every other buttonProps
   * field is read by PrimeNG as a `||` fallback, so nothing else changes.
   */
  protected readonly noAutofocusProps = { autofocus: false };

  @Input() label?: string;
  @Input() icon?: string;
  @Input() iconPos: 'left' | 'right' | 'top' | 'bottom' = 'left';
  @Input() loading = false;
  @Input() loadingIcon?: string;
  @Input() severity?: 'primary' | 'secondary' | 'success' | 'info' | 'warn' | 'help' | 'danger' | 'contrast';
  @Input() raised = false;
  @Input() rounded = false;
  @Input() text = false;
  @Input() outlined = false;
  @Input() link = false;
  /**
   * PrimeNG's size input stops at 'large', so 'xlarge' is implemented as a
   * host class instead of being forwarded — MyBKY renders it 42px/16px font
   * (node 22465:93605), Sampark 42px (node 13197:91897, whose XL symbols are
   * named "Size=XL (42) (Mob)" and measure height=42). This previously read
   * "Sampark 40px" and cited the same node, which the node contradicts.
   */
  @Input() size?: 'small' | 'large' | 'xlarge';
  @Input() plain = false;
  @Input() fluid = false;
  /** Classes on the inner .p-button, PrimeNG pass-through. */
  @Input() styleClass?: string;
  /** Native button type; 'submit' submits the enclosing form. Default 'button'. */
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() disabled = false;
  @Input() autofocus = false;
  /**
   * Untitled UI "Icon=Dot": a small status dot before the label (success
   * colour; the label's ink on a filled button). Decorative: say the status
   * in the label too.
   */
  @Input() dot = false;
  /**
   * Toggle state, rendered as aria-pressed on the native button. Unset (the
   * default) renders no aria-pressed, so a plain button stays a plain button.
   * In baps-button-group a pressed button wears Untitled's "Current" style.
   */
  @Input() pressed?: boolean;
  /** Required on icon-only buttons — without it screen readers announce nothing. */
  @Input() ariaLabel?: string;
  /**
   * Visual skin: 'mybky' (default) renders the global MyBky preset — pill
   * radius, gradient fills. 'sampark' applies the flat Sampark Portal
   * language (4px radius, flat #b44141 primary) via scoped design tokens.
   */
  @Input() brand: BapsBrand = injectBapsBrand();

  get isBapsIcon(): boolean {
    if (!this.icon) return false;
    // PrimeIcons classes start with 'pi ' or 'pi-'
    if (this.icon.startsWith('pi ') || this.icon.startsWith('pi-')) {
      return false;
    }
    return this.icon in BAPS_ICONS || !this.icon.includes(' ');
  }

  get bapsIconName(): string | undefined {
    return this.icon;
  }

  get primeIcon(): string | undefined {
    return this.isBapsIcon ? undefined : this.icon;
  }

  private iconSizeOverride?: BapsIconSize | number;

  /**
   * The Figma icon ramp, identical in both brands: S 16 / M 18 / L 20 / XL 24
   * (MyBKY node 22465:93605, Sampark node 151:361). Only the button heights
   * differ between the brands, not the icons, so one ramp serves both.
   *
   * This used to return sm / sm / 18 / md — 16 / 16 / 18 / 20 — which left
   * `small` and the default step drawing the same icon and every step from M
   * upwards one size short. 18 and 24 are not steps on the icon scale
   * (xs 12 · sm 16 · md 20 · lg 24 · xl 32), and that is fine: the scale is the
   * artwork's own ramp, while these are the sizes the button frames specify.
   */
  /**
   * Explicit glyph size, overriding the ramp below. For a toolbar that draws a
   * bigger icon than its button step, e.g. SPM dev's Filter/Sort 32px buttons
   * draw a 20px glyph (T-02, user approved 2026-11-24). Unset = the ramp.
   */
  @Input() set iconSize(value: BapsIconSize | number | undefined) {
    this.iconSizeOverride = value ?? undefined;
  }
  get iconSize(): BapsIconSize | number {
    if (this.iconSizeOverride != null) return this.iconSizeOverride;
    // SPM dev's 28px row-action buttons (Templates list edit/delete, owner
    // table trash) draw an 18px icon, the M step; the S step's 16 read small
    // against them. Only the Sampark icon-only small button: a labelled small
    // button keeps the ramp's 16 (measured 2026-11-19, user approved).
    if (this.size === 'small' && this.brand === 'sampark' && !this.label) return 18;
    if (this.size === 'small') return 16;
    if (this.size === 'large') return 20;
    if (this.size === 'xlarge') return 24;
    return 18;
  }

  /**
   * PrimeNG's Button has no aria-pressed input and binds pt.root onto its
   * native <button> (pBind), so the pass-through is the only way to reach it.
   * Module constants: a fresh object every change detection would re-bind.
   */
  get pressedPt(): object | undefined {
    if (this.pressed === undefined || this.pressed === null) return undefined;
    return this.pressed ? PRESSED_PT : NOT_PRESSED_PT;
  }

  get primeSize(): 'small' | 'large' | undefined {
    return this.size === 'xlarge' ? undefined : this.size;
  }

  get dt(): object | undefined {
    return this.brand === 'sampark' ? SAMPARK_BUTTON_TOKENS : undefined;
  }
}
