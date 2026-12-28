import { Directive, Input, OnChanges, inject } from '@angular/core';
import { Tooltip } from 'primeng/tooltip';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';

/**
 * bapsTooltip — informational tooltip on hover/focus.
 *
 * Host directive wrapping PrimeNG Tooltip. Two content modes:
 * - Plain text: `[bapsTooltip]="'Save changes'"` — same as bare pTooltip.
 * - Rich card (Sampark Portal "Tooltips", Figma node 13197:90046): set
 *   `tooltipTitle` (+ optionally `tooltipLinkLabel`) alongside `bapsTooltip`,
 *   which then renders as the card's supporting text. Title/body are
 *   HTML-escaped before insertion; only the fixed link-arrow markup is raw.
 *
 * Tooltip's `content`/`escape`/`tooltipStyleClass` inputs are pushed onto
 * the injected host-directive instance via its public `setOption()` rather
 * than forwarded via `hostDirectives.inputs` — content here is a *computed*
 * string (title + text + link markup), not a passthrough of a single
 * bapsTooltip value, so there is no single source input to alias.
 * setOption() (not a plain property write) matters: Tooltip's `content`
 * field is only ever read inside its own `ngOnChanges`, which copies it
 * into an internal `_tooltipOptions.tooltipLabel` that `show()` actually
 * checks — that copy only runs when Angular's change-detection fires
 * Tooltip's *own* ngOnChanges (i.e. a real template binding on `[pTooltip]`
 * changed). Setting `tooltip.content = …` directly never triggers that, so
 * `tooltipLabel` stays null and `show()` silently no-ops on every hover.
 *
 * Usage:
 *   <button bapsTooltip="Save changes" tooltipPosition="top">Save</button>
 *
 *   <button
 *     bapsTooltip="Supporting text explaining the action."
 *     tooltipTitle="Tooltip title"
 *     tooltipLinkLabel="Learn more"
 *     brand="sampark"
 *   >Info</button>
 */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

@Directive({
  selector: '[bapsTooltip]',
  hostDirectives: [
    {
      directive: Tooltip,
      // `autoHide` is forwarded specifically to make tooltips usable on touch.
      // PrimeNG does bind touchstart/touchend, but with the default
      // autoHide: true both the touchend handler and the click listener call
      // deactivate() — so a tap shows the tooltip and tears it down twice in
      // the same gesture, making it unreadable on a phone. `[autoHide]="false"`
      // is the documented escape hatch and was previously unreachable through
      // this wrapper.
      // tooltipDisabled is a plain PrimeNG input used by SPM. appendTo is
      // declared below instead: PrimeNG copies any bound value, undefined
      // included, over its 'body' default, and the tooltip then fails to
      // attach ("Cannot append ... to undefined").
      // escape stays private to this directive because the rich-card path
      // deliberately switches it only after escaping every consumer string.
      inputs: [
        'tooltipPosition',
        'tooltipEvent',
        'showDelay',
        'hideDelay',
        'life',
        'autoHide',
        'tooltipDisabled',
      ],
    },
  ],
})
export class BapsTooltip implements OnChanges {
  private readonly tooltip = inject(Tooltip, { self: true });

  /** Plain tooltip text, or the card's supporting text when tooltipTitle is set. */
  @Input() bapsTooltip?: string;
  /** Card title — presence of this input switches to the rich card layout. */
  @Input() tooltipTitle?: string;
  /** Optional trailing link text (rendered with a "→" arrow, Sampark clay color). */
  @Input() tooltipLinkLabel?: string;
  @Input() tooltipStyleClass?: string;
  @Input() brand: BapsBrand = injectBapsBrand();
  /** Overlay container, as PrimeNG's appendTo; unset or null means 'body'. */
  @Input() appendTo?: unknown;
  /**
   * Where the arrow sits along the tooltip's edge. This gives the twelve
   * Figma beak types ("🟢 Component Library" 653:7324): four sides from
   * tooltipPosition, times start, center or end from this input.
   * - `center` (default): PrimeNG's centred tooltip.
   * - `start`: the arrow sits 12px from the left (top/bottom) or top
   *   (left/right) edge, and the tooltip extends past the host toward the
   *   end side.
   * - `end`: the mirror image.
   * The arrow still points at the host's centre. The shift is CSS only
   * (_tooltip-sampark.scss), so it works with any tooltip width.
   */
  @Input() tooltipAlign: 'start' | 'center' | 'end' = 'center';
  /**
   * `false` hides the arrow: Untitled UI "Arrow=None" (Figma
   * zXcpCj6tGToI8RVYKsSZll 1052:489). The tooltip keeps its position and gap.
   */
  @Input() tooltipArrow = true;
  /**
   * `light` is Untitled UI's light tooltip for short plain text: a white card
   * with 12/18 semibold secondary text, 8px radius and a large drop shadow.
   * `dark` (default) is the kit's existing bubble. The Sampark rich card
   * (tooltipTitle + brand="sampark") is already light and ignores this.
   */
  @Input() tooltipTheme: 'dark' | 'light' = 'dark';

  private get isRich(): boolean {
    return !!this.tooltipTitle;
  }

  ngOnChanges(): void {
    this.tooltip.setOption({
      tooltipLabel: this.computedContent,
      escape: !this.isRich,
      tooltipStyleClass: this.computedStyleClass,
      appendTo: this.appendTo ?? 'body',
    });
  }

  private get computedContent(): string {
    if (!this.isRich) {
      return this.bapsTooltip ?? '';
    }
    const title = `<span class="baps-tooltip-title">${escapeHtml(this.tooltipTitle ?? '')}</span>`;
    const text = this.bapsTooltip
      ? `<span class="baps-tooltip-text">${escapeHtml(this.bapsTooltip)}</span>`
      : '';
    const link = this.tooltipLinkLabel
      ? `<span class="baps-tooltip-link">${escapeHtml(this.tooltipLinkLabel)} <span class="baps-tooltip-link-arrow">&#8594;</span></span>`
      : '';
    return `${title}${text}${link}`;
  }

  private get computedStyleClass(): string {
    // Rich-card layout only has a Sampark spec today (Figma node
    // 13197:90046) — no MyBKY design exists, so the class is gated on
    // both isRich and brand rather than added unconditionally.
    const classes = [
      this.tooltipStyleClass,
      this.isRich && this.brand === 'sampark' ? 'baps-tooltip-sampark' : '',
      // The overlay is appended to <body>, outside any .baps-ds-sampark page
      // scope, so a per-instance Sampark tooltip carries its own brand class
      // for _tooltip.scss to key the bubble colours on.
      this.brand === 'sampark' ? 'baps-sampark' : '',
      this.tooltipAlign !== 'center' ? `baps-tooltip-align-${this.tooltipAlign}` : '',
      this.tooltipArrow ? '' : 'baps-tooltip-no-arrow',
      this.tooltipTheme === 'light' ? 'baps-tooltip-light' : '',
      // Title + supporting text: Untitled widens the tooltip to 320px.
      this.isRich && this.bapsTooltip ? 'baps-tooltip-rich' : '',
    ];
    return classes.filter(Boolean).join(' ');
  }
}
