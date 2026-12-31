import { Component, Input, ViewEncapsulation } from '@angular/core';
import { Avatar } from 'primeng/avatar';
// Sampark avatar skin lives in the theme layer so the same token block drives
// both the whole-preview Sampark preset and this per-instance dt scoping.
import { SAMPARK_AVATAR_TOKENS } from '../../theme/sampark.theme';
import { BapsBrand, injectBapsBrand } from '../../theme/brand';

/** Figma steps (xs…2xl) plus PrimeNG's own size names, kept for compatibility. */
export type BapsAvatarSize =
  | 'xs'
  | 's'
  | 'm'
  | 'l'
  | 'xl'
  | '2xl'
  | 'profile-md'
  | 'profile-lg'
  | 'normal'
  | 'large'
  | 'xlarge';

/**
 * `true` is the legacy presence dot: top-right under Sampark (spm-ui
 * `statusdot`), and the Untitled online indicator under MyBKY, where it used to
 * render nothing. `'online'` / `'offline'` are the Untitled indicator in both
 * brands, and add a screen-reader status.
 */
export type BapsAvatarStatus = boolean | 'online' | 'offline';

/**
 * Avatar — initials, icon, or image. MyBKY renders full circles on the
 * MyBky preset; Sampark (Portal Figma node 13197:90187, mirrored in spm-ui's
 * _avatar.scss) renders bordered squares with three type variants
 * (primary / secondary / warning), hover border darkening, a status dot and
 * an icon badge — reached per-instance via `brand="sampark"` or page-wide
 * via the Storybook "Design system" toolbar.
 *
 * Figma defines 6 sizes (xs 24 / s 32 / m 36 / l 48 / xl 60 / 2xl 80px);
 * PrimeNG's size input stops at normal/large/xlarge, so m/l/xl flow through
 * the preset and xs/s/2xl are host-class CSS rules below.
 *
 * ## Icon content
 * The icon slot takes projected content, not a string. PrimeNG's own `icon`
 * input only applies a CSS class to a `<span>` — built for icon-font glyphs
 * (PrimeIcons), not inline SVG. CLAUDE.md's iconography rule is Lucide
 * stroke icons (`stroke-width: 1.75`) everywhere in product UI, so a
 * PrimeIcons class string can't satisfy it: project an SVG instead —
 *
 *   <baps-avatar variant="secondary">
 *     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
 *          stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
 *       <circle cx="12" cy="8" r="5" /><path d="M20 21a8 8 0 0 0-16 0" />
 *     </svg>
 *   </baps-avatar>
 *
 * The projected element is boxed and sized identically to the old
 * `.p-avatar-icon` glyph slot (see the CSS below) — same per-size scale,
 * same `.p-avatar-icon` class, only the rendering technology changed.
 *
 * BREAKING vs the prior `@Input() icon: string` (a `pi pi-*` class name):
 * every call site must switch to projected SVG. Known call sites already
 * migrated: `avatar.stories.ts`, `table.stories.ts`, `menu-item.component.ts`.
 */
@Component({
  selector: 'baps-avatar',
  imports: [Avatar],
  template: `
    <p-avatar
      [label]="label"
      [image]="image"
      [pt]="imagePt"
      [shape]="computedShape"
      [size]="primeSize"
      [style]="style"
      [styleClass]="styleClass"
      [dt]="dt"
    >
      @if (!label && !image) {
        <span class="p-avatar-icon" aria-hidden="true">
          <ng-content></ng-content>
          <!-- Untitled "Placeholder=True": the BAPS user glyph. CSS hides it
               as soon as anything is projected (a custom placeholder icon). -->
          <svg class="baps-avatar__placeholder" viewBox="0 0 24 24" fill="none" focusable="false">
            <g transform="translate(-115.000 -3019.000) scale(3.427979)" stroke-width="0.291717" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
              <path d="M38.2149 882.445C38.2149 883.089 37.6925 883.611 37.0481 883.611C36.4036 883.611 35.8812 883.089 35.8812 882.445C35.8812 881.8 36.4036 881.278 37.0481 881.278C37.6925 881.278 38.2149 881.8 38.2149 882.445Z" />
              <path d="M39.3818 885.799C39.3818 886.524 39.3818 887.112 37.0481 887.112C34.7143 887.112 34.7143 886.524 34.7143 885.799C34.7143 885.074 35.7592 884.487 37.0481 884.487C38.337 884.487 39.3818 885.074 39.3818 885.799Z" />
            </g>
          </svg>
        </span>
      }
    </p-avatar>
    @if (showVerified) {
      <!-- Untitled verified tick: a scalloped badge with a check, bottom-right. -->
      <svg class="baps-avatar__verified" viewBox="0 0 10 10" focusable="false" aria-hidden="true">
        <path class="baps-avatar__verified-badge" d="M5.00 0.00L5.48 0.14L5.90 0.49L6.25 0.87L6.61 1.12L7.04 1.19L7.56 1.18L8.10 1.23L8.54 1.46L8.77 1.90L8.82 2.44L8.81 2.96L8.88 3.39L9.13 3.75L9.51 4.10L9.86 4.52L10.00 5.00L9.86 5.48L9.51 5.90L9.13 6.25L8.88 6.61L8.81 7.04L8.82 7.56L8.77 8.10L8.54 8.54L8.10 8.77L7.56 8.82L7.04 8.81L6.61 8.88L6.25 9.13L5.90 9.51L5.48 9.86L5.00 10.00L4.52 9.86L4.10 9.51L3.75 9.13L3.39 8.88L2.96 8.81L2.44 8.82L1.90 8.77L1.46 8.54L1.23 8.10L1.18 7.56L1.19 7.04L1.12 6.61L0.87 6.25L0.49 5.90L0.14 5.48L0.00 5.00L0.14 4.52L0.49 4.10L0.87 3.75L1.12 3.39L1.19 2.96L1.18 2.44L1.23 1.90L1.46 1.46L1.90 1.23L2.44 1.18L2.96 1.19L3.39 1.12L3.75 0.87L4.10 0.49L4.52 0.14Z" />
        <path class="baps-avatar__verified-tick" d="M3.1 5.1L4.4 6.4L6.9 3.8" fill="none" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    }
    @if (showVerified) {
      <span class="baps-avatar__sr">{{ verifiedLabel }}</span>
    }
    @if (companyImage && !showVerified) {
      <img class="baps-avatar__company" [src]="companyImage" [alt]="companyAlt" />
    }
    @if (statusText) {
      <span class="baps-avatar__sr">{{ statusText }}</span>
    }
  `,
  // Encapsulation is off so the size/border rules below can reach the
  // projected .p-avatar element; every selector is anchored to the
  // baps-avatar host tag (plus a Sampark scope class where applicable),
  // so nothing leaks to raw p-avatar usage.
  encapsulation: ViewEncapsulation.None,
  styles: `
    /* Anchor for the status-dot/icon-badge pseudo-elements. */
    baps-avatar {
      position: relative;
      display: inline-flex;
      /* An avatar is a fixed-size box: never let a flex row squeeze it.
         Without this, an avatar sitting in a display:flex row beside a long
         text label shrinks — the host AND the .p-avatar inside it both
         default to flex-shrink: 1 — so the box renders narrower than its
         size step and the icon looks mis-scaled. Seen in table lead cells. */
      flex: none;
    }

    /* Square shape: MyBKY's default preset is circle (99px), so shape="square"
       must override .p-avatar's pill radius to crisp 4/6/8px corners. */
    baps-avatar .p-avatar:not(.p-avatar-circle) {
      border-radius: var(--avatar-mybky-radius-square, 4px);
    }
    baps-avatar.baps-avatar-xl .p-avatar:not(.p-avatar-circle),
    baps-avatar .p-avatar.p-avatar-xl:not(.p-avatar-circle) {
      border-radius: var(--avatar-mybky-radius-xl-square, 6px);
    }
    baps-avatar.baps-avatar-2xl .p-avatar:not(.p-avatar-circle) {
      border-radius: var(--avatar-mybky-radius-2xl-square, 8px);
    }

    /* PrimeUIX hard-codes .p-avatar-icon's box to avatar.icon.size while every
       per-size rule below only re-states font-size — a larger glyph then
       overflows the stale box and renders off-centre. Size the box from the
       glyph instead, so one rule covers every size and both brands. */
    baps-avatar .p-avatar-icon {
      width: 1em;
      height: 1em;
      line-height: 1;
    }

    /* The projected SVG fills the same box the old PrimeIcons font glyph
       filled — width/height:100% overrides any viewBox-derived intrinsic
       size the consumer's <svg> carries, so it always matches this slot,
       not its own markup. Colour rides stroke="currentColor" on the
       consumer's SVG, same convention as baps-menu-item / baps-file-upload. */
    baps-avatar .p-avatar-icon svg {
      width: 100%;
      height: 100%;
      display: block;
    }

    /* Photo avatars must crop, not distort. PrimeNG's base rule is only
       width/height 100%, so without object-fit a non-square portrait is
       squashed to fit the circle. cover fills the box and crops the overflow,
       preserving the subject's aspect ratio — correct for the photographic
       avatars MyBKY uses. (Sampark deliberately uses contain further down
       instead: its avatars are pictogram/logo images sized into a fixed icon
       slot, where cropping would clip the glyph.) */
    baps-avatar .p-avatar.p-avatar-image img {
      object-fit: cover;
    }
    /* The photo covers the box, so drop the preset-driven fill. The img
       follows the box radius, so shape="square" stays square. */
    baps-avatar .p-avatar.p-avatar-image {
      background: transparent;
    }
    baps-avatar .p-avatar.p-avatar-image img {
      border-radius: inherit;
    }

    /* xs / s / 2xl — Figma steps beyond PrimeNG's size input. Both brands
       share the same box scale; the sampark-scoped overrides further down
       re-state them from the sampark tokens (fonts differ per brand). */
    baps-avatar.baps-avatar-xs .p-avatar {
      width: var(--avatar-mybky-size-xs, 1.5rem);
      height: var(--avatar-mybky-size-xs, 1.5rem);
      font-size: var(--avatar-mybky-font-size-xs, 0.625rem);
    }
    baps-avatar.baps-avatar-s .p-avatar {
      width: var(--avatar-mybky-size-s, 2rem);
      height: var(--avatar-mybky-size-s, 2rem);
      font-size: var(--avatar-mybky-font-size-s, 0.75rem);
    }
    baps-avatar.baps-avatar-2xl .p-avatar {
      width: var(--avatar-mybky-size-2xl, 5rem);
      height: var(--avatar-mybky-size-2xl, 5rem);
      font-size: var(--avatar-mybky-font-size-2xl, 1.75rem);
    }

    /* ── MyBKY status variants — Figma 22465:97983 ────────────────────────
       The sheet crosses six statuses with three content types and six sizes.
       Content and size were already implemented; the STATUS axis was not, so
       every MyBKY avatar rendered the same blue whatever the variant said.

       One pattern throughout: fill = <status>/10, border = <status>/60,
       content = <status>/80, and hover darkens the border only — the same
       hover rule the Sampark scope uses further down.

       These rules are unscoped on purpose. MyBKY is the default brand, so a
       .baps-mybky-style scope would have to be added to every consumer; the
       Sampark block below simply overrides what it needs. ── */

    baps-avatar .p-avatar {
      font-weight: 500;
      --baps-avatar-border-hover: var(--color-mybky-blue-400);
      transition: border-color 150ms ease;
    }
    baps-avatar.baps-avatar-2xl .p-avatar {
      font-weight: 400;
    }
    baps-avatar:hover .p-avatar {
      border-color: var(--baps-avatar-border-hover) !important;
    }

    baps-avatar.baps-avatar-primary .p-avatar {
      background: var(--avatar-mybky-background, var(--color-mybky-blue-50, #f4f7fe));
      border: 1px solid var(--color-mybky-blue-400);
      color: var(--avatar-mybky-text, var(--color-mybky-mono-900, #181b1d));
      --baps-avatar-border-hover: var(--color-mybky-blue-600);
    }
    baps-avatar.baps-avatar-primary:hover .p-avatar {
      box-shadow: 0 1px 4px 0 rgba(16, 24, 40, 0.12), 0 2px 4px 0 rgba(16, 24, 40, 0.06);
    }
    baps-avatar.baps-avatar-secondary .p-avatar {
      background: var(--color-mybky-mono-50, #f8fafb);
      border: 1px solid var(--color-mybky-mono-450, #8d9ba5);
      color: var(--avatar-mybky-text, var(--color-mybky-mono-900, #181b1d));
      --baps-avatar-border-hover: var(--color-mybky-mono-500, #6f777d);
    }
    baps-avatar.baps-avatar-success .p-avatar {
      background: var(--color-mybky-success-surface, #ebfff5);
      border: 1px solid var(--color-mybky-success-tint, #93ecbb);
      color: var(--avatar-mybky-text, var(--color-mybky-mono-900, #181b1d));
      --baps-avatar-border-hover: var(--color-mybky-success-400, #40bf84);
    }
    baps-avatar.baps-avatar-error .p-avatar {
      background: var(--color-mybky-error-surface, #ffebeb);
      border: 1px solid var(--color-mybky-error-tint, #ec9394);
      color: var(--avatar-mybky-text, var(--color-mybky-mono-900, #181b1d));
      --baps-avatar-border-hover: var(--color-mybky-error-80, #e05255);
    }
    baps-avatar.baps-avatar-warning .p-avatar {
      background: var(--color-mybky-warning-surface, #fff6eb);
      border: 1px solid var(--color-mybky-warning-tint, #ecc893);
      /* warning-60 is the sheet's Warning/80 — the repo ramp is one step
         offset from the Figma labels, see the tint tokens' own comments. */
      color: var(--avatar-mybky-text, var(--color-mybky-mono-900, #181b1d));
      --baps-avatar-border-hover: var(--color-mybky-warning-60, #e0a652);
    }
    baps-avatar.baps-avatar-info .p-avatar {
      background: var(--color-mybky-info-surface, #ebf3ff);
      border: 1px solid var(--color-mybky-info-tint, #93b7ec);
      /* info-60 is the sheet's Info/80 — same one-step offset as warning. */
      color: var(--avatar-mybky-text, var(--color-mybky-mono-900, #181b1d));
      --baps-avatar-border-hover: var(--color-mybky-info-60, #528de0);
    }

    /* Image avatars render as clean photos — the status fill and
       border only make sense on initial / icon content. The six named variants
       add a border, so we strip both background AND border for the image content type. */
    baps-avatar:is(.baps-avatar-primary, .baps-avatar-secondary, .baps-avatar-success, .baps-avatar-error, .baps-avatar-warning, .baps-avatar-info) .p-avatar.p-avatar-image {
      background: transparent;
      border: none;
    }
    /* A photo has no border in either brand, only a box-shadow: the lift
       shadow at rest (it also separates photos stacked in a group), plus a
       neutral grey lift on hover. No 1px spread ring, which read
       as a border. Shadows take no space, so the box never moves. */
    baps-avatar .p-avatar.p-avatar-image {
      box-shadow:
        0 1px 4px 0 rgba(16, 24, 40, 0.12),
        0 2px 4px 0 rgba(16, 24, 40, 0.06) !important;
      transition: box-shadow 150ms ease;
    }
    /* Hover lifts in neutral grey, never the status colour: a coloured glow
       round a photo read as a dark primary halo (user ruling 2026-12-25). */
    baps-avatar:hover .p-avatar.p-avatar-image {
      box-shadow: var(--shadow-mybky-tooltip) !important;
    }

    /* ── Dark, for the five variants above ──
       Each light variant is a pale SURFACE with mid-tone ink (success/10 fill,
       success/400 text). On a dark page that is a bright disc, and the sweep
       measured the neutral one at #f8fafb — the brightest thing on screen.

       Same relationship, read the other way: the fill becomes the hue at 16%
       over whatever is behind it, the border stays the tint step, and the ink
       moves UP to that tint so it clears 4.5:1 on its own fill (the same swap
       the dark message severities make — see dark.scheme.ts).

       Placed before the Sampark scope so that block still wins for Sampark. */
    .baps-dark baps-avatar.baps-avatar-secondary .p-avatar {
      background: var(--color-mybky-dark-surface-hover, #3d4144);
      border-color: var(--color-mybky-dark-border-control, #6f777d);
      color: var(--color-mybky-dark-text-primary, #f8fafb);
      --baps-avatar-border-hover: var(--color-mybky-dark-text-muted, #b6b6af);
    }
    .baps-dark baps-avatar.baps-avatar-success .p-avatar {
      background: color-mix(in srgb, var(--color-mybky-success-400, #40bf84), transparent 84%);
      border-color: color-mix(in srgb, var(--color-mybky-success-tint, #93ecbb), transparent 84%);
      color: var(--color-mybky-success-tint, #93ecbb);
      --baps-avatar-border-hover: var(--color-mybky-success-400, #40bf84);
    }
    .baps-dark baps-avatar.baps-avatar-error .p-avatar {
      background: color-mix(in srgb, var(--color-mybky-error-80, #e05255), transparent 84%);
      border-color: color-mix(in srgb, var(--color-mybky-error-tint, #ec9394), transparent 84%);
      color: var(--color-mybky-error-tint, #ec9394);
      --baps-avatar-border-hover: var(--color-mybky-error-80, #e05255);
    }
    .baps-dark baps-avatar.baps-avatar-warning .p-avatar {
      background: color-mix(in srgb, var(--color-mybky-warning-60, #e0a652), transparent 84%);
      border-color: color-mix(in srgb, var(--color-mybky-warning-tint, #ecc893), transparent 84%);
      color: var(--color-mybky-warning-tint, #ecc893);
      --baps-avatar-border-hover: var(--color-mybky-warning-60, #e0a652);
    }
    .baps-dark baps-avatar.baps-avatar-info .p-avatar {
      background: color-mix(in srgb, var(--color-mybky-info-60, #528de0), transparent 84%);
      border-color: color-mix(in srgb, var(--color-mybky-info-tint, #93b7ec), transparent 84%);
      color: var(--color-mybky-info-tint, #93b7ec);
      --baps-avatar-border-hover: var(--color-mybky-info-60, #528de0);
    }
    /* Same reset in dark — image avatars stay borderless there too. */
    .baps-dark baps-avatar:is(.baps-avatar-secondary, .baps-avatar-success, .baps-avatar-error, .baps-avatar-warning, .baps-avatar-info) .p-avatar.p-avatar-image {
      background: transparent;
      border: none;
    }

    /* ── Online indicator, company badge, focus, profile sizes ─────────────
       Untitled UI "Avatar" (file zXcpCj6tGToI8RVYKsSZll, page 18:1350):
       _Avatar online indicator 19:1038, _Avatar company icon 1036:4,
       State=Focused 1198:101936, Avatar profile photo 1217:108477.
       Geometry is Untitled's; every colour is a BAPS token. Untitled steps by
       NAME (xs…2xl), so a 36px BAPS m takes Untitled md's 10px dot.

       Sizes ride custom properties on the host, so one ::after rule serves
       every step and the legacy Sampark dot further down is left alone. */
    baps-avatar {
      --baps-avatar-online-size: var(--space-2-5, 0.625rem);
      --baps-avatar-company-size: var(--space-3-5, 0.875rem);
      --baps-avatar-online-color: var(--color-mybky-success-400, #40bf84);
      --baps-avatar-offline-color: var(--color-mybky-border-default, #e4ecf1);
      /* The ring separates the marker from the avatar: the page surface. */
      --baps-avatar-ring: var(--color-mybky-surface-card, #ffffff);
      --baps-avatar-focus-ring: var(--color-mybky-blue-100, #d5dbee);
    }
    baps-avatar.baps-avatar-xs {
      --baps-avatar-online-size: var(--space-1-5, 0.375rem);
      --baps-avatar-company-size: var(--space-2-5, 0.625rem);
    }
    baps-avatar.baps-avatar-s {
      --baps-avatar-online-size: var(--space-2, 0.5rem);
      --baps-avatar-company-size: var(--space-3, 0.75rem);
    }
    baps-avatar.baps-avatar-l {
      --baps-avatar-online-size: var(--space-3, 0.75rem);
      --baps-avatar-company-size: var(--space-4, 1rem);
    }
    baps-avatar.baps-avatar-xl {
      --baps-avatar-online-size: var(--space-3-5, 0.875rem);
      /* 18px: no spacing token. */
      --baps-avatar-company-size: 1.125rem;
    }
    baps-avatar:is(.baps-avatar-2xl, .baps-avatar-profile) {
      --baps-avatar-online-size: var(--space-4, 1rem);
      --baps-avatar-company-size: var(--space-5, 1.25rem);
    }
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar) {
      --baps-avatar-online-color: var(--color-sampark-success-60, #17b56c);
      --baps-avatar-offline-color: var(--color-sampark-border-default, #e1e0e0);
      --baps-avatar-ring: var(--color-sampark-surface-card, #ffffff);
      --baps-avatar-focus-ring: var(--color-sampark-primary-10, #f8ecec);
    }
    .baps-dark baps-avatar {
      --baps-avatar-focus-ring: var(--color-mybky-dark-border-control, #6f777d);
    }
    .baps-dark :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar) {
      --baps-avatar-focus-ring: var(--color-sampark-dark-border-control, #94928f);
    }

    /* Online indicator: bottom-right, flush with the box, 1.5px ring inside
       the stated size (Untitled draws it border-box). */
    baps-avatar:is(.baps-avatar-dot, .baps-avatar-online, .baps-avatar-offline)::after {
      content: '';
      position: absolute;
      right: 0;
      bottom: 0;
      box-sizing: border-box;
      width: var(--baps-avatar-online-size);
      height: var(--baps-avatar-online-size);
      border-radius: 50%;
      border: 1.5px solid var(--baps-avatar-ring);
      background: var(--baps-avatar-online-color);
      z-index: 2;
    }
    baps-avatar.baps-avatar-offline::after {
      background: var(--baps-avatar-offline-color);
    }

    /* Company badge: a logo in a ringed circle, 2px past the corner. */
    baps-avatar .baps-avatar__company {
      position: absolute;
      right: calc(-1 * var(--space-0-5, 0.125rem));
      bottom: calc(-1 * var(--space-0-5, 0.125rem));
      box-sizing: border-box;
      width: var(--baps-avatar-company-size);
      height: var(--baps-avatar-company-size);
      border-radius: 50%;
      border: 1.5px solid var(--baps-avatar-ring);
      background: var(--baps-avatar-ring);
      object-fit: cover;
      z-index: 2;
    }

    /* Verified tick (Untitled avatar "verified"): bottom-right, flush, the
       company-badge size step (10–20px), brand fill, inverse tick. */
    baps-avatar .baps-avatar__verified {
      position: absolute;
      right: 0;
      bottom: 0;
      width: var(--baps-avatar-company-size);
      height: var(--baps-avatar-company-size);
      z-index: 2;
    }
    baps-avatar .baps-avatar__verified-badge {
      fill: var(--color-mybky-primary-default, #5f78b8);
    }
    baps-avatar .baps-avatar__verified-tick {
      stroke: var(--color-mybky-text-inverse, #ffffff);
    }
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar) .baps-avatar__verified-badge {
      fill: var(--color-sampark-primary-default, #c96868);
    }
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar) .baps-avatar__verified-tick {
      stroke: var(--color-sampark-text-inverse, #ffffff);
    }

    .baps-dark baps-avatar .baps-avatar__verified-badge {
      fill: var(--color-mybky-dark-primary-default, #9fadd9);
    }
    .baps-dark baps-avatar .baps-avatar__verified-tick {
      stroke: var(--color-mybky-dark-text-inverse, #181b1d);
    }
    .baps-dark :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar) .baps-avatar__verified-badge {
      fill: var(--color-sampark-dark-primary-default, #d48787);
    }
    .baps-dark :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar) .baps-avatar__verified-tick {
      stroke: var(--color-sampark-dark-text-inverse, #1d1c1b);
    }

    /* Placeholder glyph: only while nothing else is projected into the slot.
       ponytail: projected bare text (no element) does not hide it; the slot
       is documented for SVG, so an element is always there. */
    baps-avatar .p-avatar-icon:has(> :not(.baps-avatar__placeholder)) .baps-avatar__placeholder {
      display: none;
    }

    /* Untitled placeholder glyph per size step (xs 16, s 20, m 24, l 28,
       xl / 2xl 32), MyBKY only; Sampark keeps its own icon scale. Only the
       built-in placeholder: projected icons keep the BAPS icon scale. */
    baps-avatar:not(.baps-sampark, .baps-ds-sampark *, .baps-avatar-profile) .p-avatar-icon:has(> .baps-avatar__placeholder:only-child) {
      font-size: var(--space-6, 1.5rem);
    }
    baps-avatar.baps-avatar-xs:not(.baps-sampark, .baps-ds-sampark *) .p-avatar-icon:has(> .baps-avatar__placeholder:only-child) {
      font-size: var(--space-4, 1rem);
    }
    baps-avatar.baps-avatar-s:not(.baps-sampark, .baps-ds-sampark *) .p-avatar-icon:has(> .baps-avatar__placeholder:only-child) {
      font-size: var(--space-5, 1.25rem);
    }
    baps-avatar.baps-avatar-l:not(.baps-sampark, .baps-ds-sampark *) .p-avatar-icon:has(> .baps-avatar__placeholder:only-child) {
      font-size: var(--space-7, 1.75rem);
    }
    baps-avatar:is(.baps-avatar-xl, .baps-avatar-2xl):not(.baps-sampark, .baps-ds-sampark *) .p-avatar-icon:has(> .baps-avatar__placeholder:only-child) {
      font-size: var(--space-8, 2rem);
    }

    /* Border ring (Untitled avatar group): the page surface, 1.5px up to m,
       2px from l, inside the box so the size step is unchanged. Profile
       sizes already carry their own 4px ring. */
    baps-avatar.baps-avatar-border:not(.baps-avatar-profile) .p-avatar.p-avatar,
    baps-avatar.baps-avatar-border:not(.baps-avatar-profile):hover .p-avatar.p-avatar {
      box-sizing: border-box;
      border: 1.5px solid var(--baps-avatar-ring) !important;
    }
    baps-avatar.baps-avatar-border:is(.baps-avatar-l, .baps-avatar-xl, .baps-avatar-2xl) .p-avatar.p-avatar,
    baps-avatar.baps-avatar-border:is(.baps-avatar-l, .baps-avatar-xl, .baps-avatar-2xl):hover .p-avatar.p-avatar {
      border-width: var(--border-width-2, 2px) !important;
    }

    /* Status text for screen readers; the dot alone is colour only. */
    baps-avatar .baps-avatar__sr {
      position: absolute;
      width: 1px;
      height: 1px;
      margin: -1px;
      padding: 0;
      overflow: hidden;
      clip: rect(0 0 0 0);
      white-space: nowrap;
      border: 0;
    }

    /* Focused — only when the avatar sits in something focusable (a link, a
       button, a menu trigger). A static avatar never takes focus. Untitled's
       "Focus ring/4px primary-100"; the !important beats the photo lift. */
    :is(a, button, [role='button'], [role='link']):focus-visible baps-avatar .p-avatar,
    baps-avatar[tabindex]:focus-visible .p-avatar {
      box-shadow: 0 0 0 4px var(--baps-avatar-focus-ring) !important;
    }

    /* ── Sampark scope — single instance opted in via brand="sampark" (host
       .baps-sampark class) or the whole page via .baps-ds-sampark. Spec:
       spm-ui _avatar.scss + variables.css --avatar-* (Figma 13197:90187). ── */

    /* Base (type=primary, size=m): 1px border, hover darkens the border only,
       Inter 500 initials. bg/text/radius/box flow from SAMPARK_AVATAR_TOKENS. 
       Note: We override border-radius here with !important to defeat .p-avatar-circle
       which gets added by computedShape defaulting to 'circle'. If the user EXPLICITLY
       requested a circle, .baps-avatar-explicit-circle will prevent this override. */
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar):not(.baps-avatar-explicit-circle) .p-avatar {
      border-radius: var(--avatar-sampark-radius, 4px) !important;
    }

    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar) .p-avatar {
      box-sizing: border-box;
      /* Background MUST be restated here — same reason as color below: the
         MyBKY variant rules (.baps-avatar-primary etc.) set background via
         CSS declarations, which beat PrimeNG dt-token-derived values. Without
         this, a Sampark avatar with variant="primary" kept MyBKY's blue-50
         fill (#f4f7fe) instead of Sampark's maroon-tinted #fbf4f4. The
         Sampark type variants (secondary/warning/…) further down override
         this with their own fills. */
      background: var(--avatar-sampark-background, #fbf4f4);
      border: var(--avatar-sampark-border-width, 1px) solid var(--avatar-sampark-border, #e9c3c3);
      --baps-avatar-border-hover: var(--avatar-sampark-border-hover, #d48787);
      font-weight: var(--avatar-sampark-font-weight, 500);
      /* Restated here, not left to the preset: the MyBKY status rules above
         set a color, and a CSS declaration beats a dt token, so without this
         a Sampark avatar picked up MyBKY's mono-900 text. Sampark keeps one
         text colour across every variant — the border and fill carry the
         status, the initials never do. */
      color: var(--avatar-sampark-text, #595656);
      transition: border-color 150ms ease;
    }
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar):hover .p-avatar {
      border-color: var(--baps-avatar-border-hover);
    }

    /* ── Dark, Sampark ──
       The base fill is a token on root, outside any colorScheme, so it stayed
       #fbf4f4 in dark; the sweep caught the worst case at 1.02:1 — #f8fafb
       initials on a #f8f7f7 disc. Re-pointing the VARIABLES rather than
       restating the rules keeps the type variants (secondary/warning/success)
       working off the same block they already read.

       The fill goes to a 16% wash of the dark maroon and the initials to the
       hover step (#e9c3c3), which Sampark keeps as one colour across variants —
       the border carries the status, not the ink. */
    .baps-dark :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar) .p-avatar {
      background: color-mix(in srgb, var(--color-sampark-dark-primary-default, #d48787), transparent 84%);
      color: var(--color-sampark-dark-primary-hover, #e9c3c3);
    }
    .baps-dark :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar) {
      --avatar-sampark-border: color-mix(in srgb, var(--color-sampark-dark-primary-default, #d48787), transparent 64%);
      --avatar-sampark-secondary-background: var(--color-sampark-dark-surface-hover, #4a4947);
      --avatar-sampark-secondary-border: var(--color-sampark-dark-border-control, #94928f);
      --avatar-sampark-warning-background: color-mix(in srgb, var(--color-sampark-warning-60, #faab38), transparent 84%);
      --avatar-sampark-warning-border: var(--color-sampark-warning-40, #fcca83);
      --avatar-sampark-success-background: color-mix(in srgb, var(--color-sampark-success-60, #17b56c), transparent 84%);
      --avatar-sampark-success-border: var(--color-sampark-success-40, #82e3af);
    }

    /* Type variants — border + fill change; text stays mono.80 everywhere. */
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar).baps-avatar-secondary .p-avatar {
      background: var(--avatar-sampark-secondary-background, #f8f7f7);
      border-color: var(--avatar-sampark-secondary-border, #bcb9b9);
      --baps-avatar-border-hover: var(--avatar-sampark-secondary-border-hover, #9f9c9c);
    }
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar).baps-avatar-warning .p-avatar {
      background: var(--avatar-sampark-warning-background, #fef4e6);
      border-color: var(--avatar-sampark-warning-border, #fcca83);
      --baps-avatar-border-hover: var(--avatar-sampark-warning-border-hover, #e08705);
    }
    /* Icon Success / Icon Error — Figma node 13197:90187 rows 5 and 6. Both
       were missing entirely; only primary, secondary and warning existed.
       (Warning itself does NOT appear in that frame — see the variant doc.) */
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar).baps-avatar-success .p-avatar {
      background: var(--avatar-sampark-success-background, #e8fcf0);
      border-color: var(--avatar-sampark-success-border, #82e3af);
      --baps-avatar-border-hover: var(--avatar-sampark-success-border-hover, #17b56c);
    }
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar).baps-avatar-error .p-avatar {
      background: var(--avatar-sampark-error-background, #fde8e8);
      border-color: var(--avatar-sampark-error-border, #f27376);
      --baps-avatar-border-hover: var(--avatar-sampark-error-border-hover, #ea151a);
    }
    /* Info has no row in the Sampark avatar frame, but the variant exists on
       the component because MyBKY defines it. Rendered from Sampark's own info
       ramp rather than inheriting MyBKY blue, and rather than falling back to
       primary — a maroon "info" avatar would be silently wrong. The steps
       (10 / 40 / 60) are chosen for the same lightness relationship the
       success and error rows above use, not the same step numbers: the
       Sampark info ramp starts at 5, so its 20 is mid-blue where success's 20
       is near-white. */
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar).baps-avatar-info .p-avatar {
      background: var(--avatar-sampark-info-background, #e6f0fe);
      border-color: var(--avatar-sampark-info-border, #83b5fc);
      --baps-avatar-border-hover: var(--avatar-sampark-info-border-hover, #3889fa);
    }

    /* Icon / image slot — fixed per-size (18/20/24/32/36/48), image contained
       to the slot like spm-ui's pictogram avatars, not stretched to the box. */
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar) .p-avatar .p-avatar-icon {
      font-size: var(--avatar-sampark-icon-size-m, 1.5rem);
    }
    /* Sizes. m/l/xl boxes+fonts flow from the dt tokens; the border weight
       step (1.5px from l up), the xl/2xl radius bumps and the icon slots are
       CSS-only. Circle avatars keep PrimeNG's 50% radius. */
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar).baps-avatar-xs .p-avatar {
      width: var(--avatar-sampark-size-xs, 1.5rem);
      height: var(--avatar-sampark-size-xs, 1.5rem);
      font-size: var(--avatar-sampark-font-size-xs, 0.75rem);
    }
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar).baps-avatar-xs .p-avatar .p-avatar-icon {
      font-size: var(--avatar-sampark-icon-size-xs, 1.125rem);
    }
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar).baps-avatar-s .p-avatar {
      width: var(--avatar-sampark-size-s, 2rem);
      height: var(--avatar-sampark-size-s, 2rem);
      font-size: var(--avatar-sampark-font-size-s, 0.875rem);
    }
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar).baps-avatar-s .p-avatar .p-avatar-icon {
      font-size: var(--avatar-sampark-icon-size-s, 1.25rem);
    }
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar) .p-avatar.p-avatar-lg {
      border-width: var(--avatar-sampark-border-width-l, 1.5px);
    }
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar) .p-avatar.p-avatar-lg .p-avatar-icon {
      font-size: var(--avatar-sampark-icon-size-l, 2rem);
    }
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar) .p-avatar.p-avatar-xl {
      border-width: var(--avatar-sampark-border-width-l, 1.5px);
    }
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar):not(.baps-avatar-explicit-circle) .p-avatar.p-avatar-xl {
      border-radius: var(--avatar-sampark-radius-xl, 0.375rem) !important;
    }
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar) .p-avatar.p-avatar-xl .p-avatar-icon {
      font-size: var(--avatar-sampark-icon-size-xl, 2.25rem);
    }
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar).baps-avatar-2xl .p-avatar {
      width: var(--avatar-sampark-size-2xl, 5rem);
      height: var(--avatar-sampark-size-2xl, 5rem);
      font-size: var(--avatar-sampark-font-size-2xl, 2.25rem);
      font-weight: var(--avatar-sampark-font-weight2xl, 400);
      border-width: var(--avatar-sampark-border-width-l, 1.5px);
    }
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar):not(.baps-avatar-explicit-circle).baps-avatar-2xl .p-avatar {
      border-radius: var(--avatar-sampark-radius2xl, 0.5rem) !important;
    }
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar).baps-avatar-2xl .p-avatar .p-avatar-icon {
      font-size: var(--avatar-sampark-icon-size-2xl, 3rem);
    }

    /* Status dot — green presence dot, top-right, white ring. 6px on xs,
       8px on s/m/l, 10px on xl/2xl (spm-ui statusdot attribute). */
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar).baps-avatar-dot::after {
      content: '';
      position: absolute;
      /* Undo the Untitled indicator above: the legacy Sampark dot is
         content-box, top-right. */
      box-sizing: content-box;
      bottom: auto;
      top: -3px;
      right: -3px;
      width: var(--avatar-sampark-status-dot-size, 0.5rem);
      height: var(--avatar-sampark-status-dot-size, 0.5rem);
      border-radius: 50%;
      background: var(--avatar-sampark-status-dot-color, #22c55e);
      border: 1.5px solid var(--color-sampark-mono-0, #ffffff);
      z-index: 2;
    }
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar).baps-avatar-dot.baps-avatar-xs::after {
      width: var(--avatar-sampark-status-dot-size-xs, 0.375rem);
      height: var(--avatar-sampark-status-dot-size-xs, 0.375rem);
      top: -2px;
      right: -2px;
    }
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar).baps-avatar-dot:is(.baps-avatar-xl, .baps-avatar-2xl)::after {
      width: var(--avatar-sampark-status-dot-size-xl, 0.625rem);
      height: var(--avatar-sampark-status-dot-size-xl, 0.625rem);
      top: -4px;
      right: -4px;
      border-width: 2px;
    }

    /* Icon badge — blue circle, bottom-right, white ring. 10px on xs,
       14px on s/m/l, 18px on xl/2xl (spm-ui iconbadge attribute). */
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar).baps-avatar-icon-badge::before {
      content: '';
      position: absolute;
      bottom: -4px;
      right: -4px;
      width: var(--avatar-sampark-icon-badge-size, 0.875rem);
      height: var(--avatar-sampark-icon-badge-size, 0.875rem);
      border-radius: 50%;
      background: var(--avatar-sampark-icon-badge-background, #3b82f6);
      border: 1.5px solid var(--color-sampark-mono-0, #ffffff);
      z-index: 2;
    }
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar).baps-avatar-icon-badge.baps-avatar-xs::before {
      width: var(--avatar-sampark-icon-badge-size-xs, 0.625rem);
      height: var(--avatar-sampark-icon-badge-size-xs, 0.625rem);
      bottom: -3px;
      right: -3px;
    }
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar).baps-avatar-icon-badge:is(.baps-avatar-xl, .baps-avatar-2xl)::before {
      width: var(--avatar-sampark-icon-badge-size-xl, 1.125rem);
      height: var(--avatar-sampark-icon-badge-size-xl, 1.125rem);
      bottom: -6px;
      right: -6px;
      border-width: 2px;
    }

    /* Profile photo — Untitled "Avatar profile photo" 1217:108477: 96 / 160px,
       a 4px surface ring and the large drop shadow, initials 36/44 and 60/72
       at -2% tracking, icon at half the box. Placed after the Sampark block
       and at (0,3,1) so it outranks the status variants in both brands. */
    baps-avatar.baps-avatar-profile .p-avatar.p-avatar {
      box-sizing: border-box;
      border: 4px solid var(--baps-avatar-ring);
      /* Untitled shadow-lg (0 12 16 -4 @8%, 0 4 6 -2 @3%): nearest token. */
      box-shadow: var(--shadow-mybky-card) !important;
      font-weight: 500;
      letter-spacing: -0.02em;
    }
    baps-avatar.baps-avatar-profile:hover .p-avatar.p-avatar {
      border-color: var(--baps-avatar-ring) !important;
    }
    baps-avatar.baps-avatar-profile-md .p-avatar.p-avatar {
      /* 96px and the 44px line: no tokens. */
      width: 6rem;
      height: 6rem;
      font-size: var(--font-size-4xl, 2.25rem);
      line-height: 2.75rem;
    }
    baps-avatar.baps-avatar-profile-md .p-avatar.p-avatar .p-avatar-icon {
      font-size: var(--space-12, 3rem);
    }
    baps-avatar.baps-avatar-profile-lg .p-avatar.p-avatar {
      /* 160px, 60px type, the 72px line and the 80px icon: no tokens. */
      width: 10rem;
      height: 10rem;
      font-size: 3.75rem;
      line-height: 4.5rem;
    }
    baps-avatar.baps-avatar-profile-lg .p-avatar.p-avatar .p-avatar-icon {
      font-size: 5rem;
    }
    :is(baps-avatar.baps-sampark, .baps-ds-sampark baps-avatar):not(.baps-avatar-explicit-circle).baps-avatar-profile .p-avatar {
      border-radius: var(--avatar-sampark-radius2xl, 0.5rem) !important;
    }
  `,
  host: {
    '[class.baps-avatar-xs]': "figmaSize === 'xs'",
    '[class.baps-avatar-s]': "figmaSize === 's'",
    '[class.baps-avatar-l]': "figmaSize === 'l'",
    '[class.baps-avatar-xl]': "figmaSize === 'xl'",
    '[class.baps-avatar-2xl]': "figmaSize === '2xl'",
    '[class.baps-avatar-profile]': "figmaSize === 'profile-md' || figmaSize === 'profile-lg'",
    '[class.baps-avatar-profile-md]': "figmaSize === 'profile-md'",
    '[class.baps-avatar-profile-lg]': "figmaSize === 'profile-lg'",
    '[class.baps-avatar-primary]': "variant === 'primary'",
    '[class.baps-avatar-secondary]': "variant === 'secondary'",
    '[class.baps-avatar-warning]': "variant === 'warning'",
    '[class.baps-avatar-success]': "variant === 'success'",
    '[class.baps-avatar-error]': "variant === 'error'",
    '[class.baps-avatar-info]': "variant === 'info'",
    '[class.baps-avatar-dot]': 'statusDot === true',
    '[class.baps-avatar-online]': "statusDot === 'online'",
    '[class.baps-avatar-offline]': "statusDot === 'offline'",
    '[class.baps-avatar-icon-badge]': 'iconBadge',
    '[class.baps-avatar-border]': 'border',
    '[class.baps-sampark]': "brand === 'sampark'",
    '[class.baps-avatar-explicit-circle]': "shape === 'circle'",
  },
})
export class BapsAvatar {
  @Input() label?: string;
  @Input() image?: string;
  /**
   * Alt text for `image`, written as the `<img>` element's `alt`. Same name as
   * the React `imageAlt` prop. Empty (decorative) by default, which is right
   * when the person's name is printed next to the avatar. When the avatar is
   * the only thing naming the person, pass their name.
   */
  @Input() imageAlt = '';

  /**
   * PrimeNG's Avatar has no alt input: its `<img>` gets only `aria-label`
   * (unset here), so axe reported every image avatar as `image-alt` critical.
   * Pass Through on the `image` section is the one lever that reaches that
   * element (`pBind`). Cached so change detection does not hand PrimeNG a new
   * object on every pass.
   */
  get imagePt(): object {
    if (this.cachedAlt !== this.imageAlt) {
      this.cachedAlt = this.imageAlt;
      this.cachedPt = { image: { alt: this.imageAlt } };
    }
    return this.cachedPt;
  }
  private cachedAlt = '';
  private cachedPt: object = { image: { alt: '' } };
  /** Under either preset the brand radius wins for `square`; `circle` forces 50%. */
  @Input() shape?: 'square' | 'circle';
  /**
   * Figma sizes: xs 24 / s 32 / m 36 (default) / l 48 / xl 60 / 2xl 80px.
   * PrimeNG's `normal`/`large`/`xlarge` still work and alias to m/l/xl.
   * `profile-md` 96 and `profile-lg` 160 are Untitled's "Avatar profile
   * photo": a 4px surface ring and a drop shadow, for profile headers.
   */
  @Input() size: BapsAvatarSize = 'm';
  /**
   * Status colour. Orthogonal to what the avatar CONTAINS — initials, a
   * projected icon, or an image all take the same set.
   *
   * Both brands define this axis, and they do not define the same members:
   *
   *   Sampark (13197:90187)  primary, secondary, success, error
   *   MyBKY   (22465:97983)  primary, secondary, success, error, warning, info
   *
   * `secondary` is the neutral/mono treatment — it is what MyBKY's sheet calls
   * "Status=Default" and what Sampark's calls "Secondary". One name for one
   * treatment rather than two, since the two are the same mono fill + border
   * pattern in both palettes.
   *
   * `warning` and `info` have no Sampark counterpart. They render there as the
   * MyBKY-derived amber/blue rather than silently falling back to primary,
   * which would be worse: a consumer asking for a warning avatar and getting a
   * maroon one has no way to notice.
   */
  @Input() variant: 'primary' | 'secondary' | 'warning' | 'success' | 'error' | 'info' =
    'primary';
  /**
   * Presence. `'online'` / `'offline'`: Untitled's indicator, bottom-right,
   * 6–16px by size, green or grey, in both brands, with a visually hidden
   * "Online" / "Offline" for screen readers (`statusLabel` overrides it).
   * `true`: the legacy dot — Sampark keeps its top-right spm-ui dot, MyBKY
   * renders the online indicator (it rendered nothing before).
   */
  @Input() statusDot: BapsAvatarStatus = false;
  /** Screen-reader text for `statusDot="online" | "offline"`, e.g. translated. */
  @Input() statusLabel?: string;
  /**
   * Company logo URL, shown in a small ringed circle at the bottom-right
   * (Untitled "_Avatar company icon", 10–20px by size). Takes the same corner
   * as the online indicator and the icon badge: use one of them.
   */
  @Input() companyImage?: string;
  /** Alt text for `companyImage`. Empty (decorative) by default. */
  @Input() companyAlt = '';
  /** Blue icon badge, bottom-right (Sampark; spm-ui `iconbadge`). */
  @Input() iconBadge = false;
  /**
   * Untitled "verified" tick, bottom-right, 10–20px by size, brand fill.
   * Shares the corner with the presence dot and the company logo: a status
   * wins over the tick, and the tick wins over `companyImage`.
   */
  @Input() verified = false;
  /** Screen-reader text for `verified`, e.g. translated. */
  @Input() verifiedLabel = 'Verified';
  /**
   * Untitled group ring: a 1.5px border in the page surface colour (2px from
   * l up), so overlapping avatars in a group stay separate.
   */
  @Input() border = false;
  /**
   * Visual skin: 'mybky' (default) renders the global MyBky preset — full
   * circle, blue.50 fill. 'sampark' applies spm-ui's bordered square with
   * the primary.0 fill via scoped design tokens.
   */
  @Input() brand: BapsBrand = injectBapsBrand();
  @Input() style?: Record<string, string | number>;
  @Input() styleClass?: string;

  get computedShape(): 'square' | 'circle' {
    if (this.shape) return this.shape;
    return this.brand === 'sampark' ? 'square' : 'circle';
  }

  get figmaSize(): Exclude<BapsAvatarSize, 'normal' | 'large' | 'xlarge'> {
    const aliases = { normal: 'm', large: 'l', xlarge: 'xl' } as const;
    return (
      aliases[this.size as keyof typeof aliases] ??
      (this.size as Exclude<BapsAvatarSize, 'normal' | 'large' | 'xlarge'>)
    );
  }

  /** A status takes the shared corner first. */
  get showVerified(): boolean {
    return this.verified && !this.statusDot;
  }

  get statusText(): string | null {
    if (this.statusDot === 'online') return this.statusLabel ?? 'Online';
    if (this.statusDot === 'offline') return this.statusLabel ?? 'Offline';
    return null;
  }

  /** l/xl ride PrimeNG's size steps (preset-driven); everything else is host CSS. */
  get primeSize(): 'normal' | 'large' | 'xlarge' {
    const f = this.figmaSize;
    return f === 'l' ? 'large' : f === 'xl' ? 'xlarge' : 'normal';
  }

  get dt(): object | undefined {
    return this.brand === 'sampark' ? SAMPARK_AVATAR_TOKENS : undefined;
  }
}
