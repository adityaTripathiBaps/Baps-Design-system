/**
 * Framework snippets for the Button docs page, keyed by story export name.
 *
 * ## Button is the first component where the Custom tab is AUTHORED
 *
 * On Card and Alert the Custom tab renders Storybook's own source for the
 * story, and that is already PrimeNG-free: neither component wraps PrimeNG, so
 * `<baps-card>` markup pasted into a plain HTML page works unchanged.
 *
 * Button does wrap PrimeNG. `<baps-button>` renders `<p-button>` inside it, so
 * its live Angular source is not copyable outside Angular — a raw
 * `<baps-button>` element is empty: nothing to style, nothing to click. So the
 * Custom tab here carries hand-written markup instead, and
 * `libs/ui-kit/src/lib/styles/components/button/_button.scss` is the
 * stylesheet that makes it render identically. That file's header explains why
 * it is authored from tokens rather than extracted from the component.
 *
 * ## Why these are not fiction
 *
 * Every `custom` block below is rendered on a bare HTML page — no Angular, no
 * Storybook, no PrimeNG — by `tools/check-button-drift.mjs`, which then diffs
 * it property by property against the live Angular render of the same story.
 * The checker reads the `custom` strings out of THIS FILE, so the markup that
 * is verified is the markup the tab shows. If a theme-token edit moves the
 * Angular button and not this one, the checker fails.
 *
 * ## Inputs become classes
 *
 * Outside Angular you write the class the input would have produced:
 *
 *   severity="primary"        -> class="baps-button--primary"
 *   severity="secondary"      -> class="baps-button--secondary"
 *   [outlined]="true"         -> class="baps-button--outlined" (compose it)
 *   severity="danger"         -> class="baps-button--danger"
 *   severity="warn"           -> class="baps-button--warn"
 *   severity="primary"   + [text]="true"     -> "baps-button--ghost-primary"
 *   severity="secondary" + [text]="true"     -> "baps-button--ghost-secondary"
 *   [link]="true"             -> class="baps-button--link"
 *   severity="secondary" + [link]="true"   -> "baps-button--link baps-button--link-secondary" (Untitled Link gray)
 *   severity="danger"    + [link]="true"   -> "baps-button--link baps-button--link-danger"
 *   severity="danger"    + [text]="true"   -> "baps-button--ghost-danger" (React and raw markup)
 *   [dot]="true"              -> class="baps-button--dot"
 *   size="small"              -> class="baps-button--s"
 *   size="large"              -> class="baps-button--l"
 *   size="xlarge"             -> class="baps-button--xl"
 *   [loading]="true"          -> class="baps-button--loading" + disabled
 *   [disabled]="true"         -> the native disabled attribute
 *   brand="sampark"           -> class="baps-sampark"
 *   icon-only (no label)      -> class="baps-button--icon-only" + aria-label
 *
 * `severity="secondary"` under Sampark is the OUTLINED treatment — the Angular
 * story writes `[outlined]="true"` alongside it, but the Sampark secondary skin
 * is outlined by definition, so there is no separate outlined class.
 *
 * ## Coverage, and what is deliberately missing
 *
 * The severities that have BAPS tokens: MyBKY primary / secondary / danger /
 * warn plus the two ghosts, and Sampark primary / secondary / ghost / link.
 * PrimeNG's success, info, help and contrast carry no `--button-*` token in
 * this design system, so no class is invented for them.
 *
 * The three Interaction stories get no snippets — they assert behaviour
 * through a `play` function and have no markup worth copying.
 *
 * ## React and Next use the real package
 *
 * The React and Next blocks below import `BapsButton` from
 * `@org/ui-kit-react`; only the Custom block exposes the equivalent raw HTML.
 * The React package copies the canonical generated CSS byte-for-byte during
 * its build, so `@org/ui-kit-react/styles` preserves the same token-driven
 * output without importing Angular or PrimeNG runtime code.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

/** Re-exported so the .mdx and the docs blocks keep importing it from here. */
export type { SnippetSet };

/** Stated once; the same loads sit behind every snippet on this page. */
const SETUP = `${setupFor('button', false, '@org/ui-kit-react/styles')}

import { BapsButton } from '@org/ui-kit-react';`;

export const buttonSnippets: Record<string, SnippetSet> = {
  // The Playground carries no render function: it is the meta's own args, which
  // default to label "Button" and severity "primary" and nothing else. So this
  // is the smallest true button in the library, and the right first thing a
  // reader copies.
  Playground: {
    custom: `<button type="button" class="baps-button baps-button--primary">
  <span class="baps-button__label">Button</span>
</button>`,
    react: `${SETUP}

export function Example() {
  return <BapsButton label="Button" />;
}`,
    next: `'use client';

${SETUP}

export default function Example() {
  return <BapsButton label="Button" />;
}`,
    primeng: `<baps-button label="Button" severity="primary" />`,
  },

  // The page's opening example. No `custom`: the trash glyph comes from the
  // icon registry, which the standalone CSS does not ship (see WithIcons).
  Example: {
    react: `${SETUP}

export function Example() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      <BapsButton label="Delete event" icon="trash" severity="danger" />
      <BapsButton label="Save draft" severity="secondary" outlined />
      <BapsButton label="Publish" icon="check" />
    </div>
  );
}`,
    next: `'use client';

${SETUP}

export default function Example() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      <BapsButton label="Delete event" icon="trash" severity="danger" />
      <BapsButton label="Save draft" severity="secondary" outlined />
      <BapsButton label="Publish" icon="check" />
    </div>
  );
}`,
    primeng: `<div style="display:flex; gap: 12px; flex-wrap: wrap; align-items: center;">
  <baps-button label="Delete event" icon="trash" severity="danger" />
  <baps-button label="Save draft" severity="secondary" [outlined]="true" />
  <baps-button label="Publish" icon="pi pi-check" severity="primary" />
</div>`,
  },

  // Four of the story's eight. The other four are not representable and the
  // reason is the same one the header gives for success and info: no
  // `--button-*` token exists for them. Measured on the component, the info
  // button's fill comes back rgb(3, 169, 244) — PrimeNG's own blue, reached
  // through the generic preset, not a BAPS value — and the two vertical
  // buttons need a column layout the standalone partial has no rule for.
  // tools/check-button-drift.mjs compares indices [0, 2, 3, 4] for exactly this
  // reason, so the four shown here are verified against the component and the
  // four left out are named rather than faked.
  //
  // The glyph slot is a comment, not a path. The registry is data, not CSS:
  // `import { BAPS_ICONS } from '@org/ui-kit/icons'` and inject
  // `<svg viewBox="0 0 24 24" fill="none">{BAPS_ICONS[name]}</svg>`, which is
  // what the Angular component does. The box does not depend on it — measured,
  // baps-icon is 18x18 whether the slot holds a path or nothing, which is why
  // the drift check still proves these buttons.
  WithIcons: {
    custom: `<!-- Leading icon: the glyph comes FIRST, the label second. Trailing is the
     same markup with the two swapped — the row is a flex container, so
     placement is source order and needs no modifier class. -->
<div style="display:flex; gap:12px; flex-wrap:wrap; align-items:center">
  <button type="button" class="baps-button baps-button--primary">
    <baps-icon style="--baps-icon-size: 18px"><span class="baps-icon__glyph" aria-hidden="true"><!-- BAPS_ICONS['add-to-filter'] --></span></baps-icon>
    <span class="baps-button__label">Add filter</span>
  </button>
  <button type="button" class="baps-button baps-button--primary">
    <baps-icon style="--baps-icon-size: 18px"><span class="baps-icon__glyph" aria-hidden="true"><!-- BAPS_ICONS['plus'] --></span></baps-icon>
    <span class="baps-button__label">Create</span>
  </button>
  <button type="button" class="baps-button baps-button--secondary">
    <baps-icon style="--baps-icon-size: 18px"><span class="baps-icon__glyph" aria-hidden="true"><!-- BAPS_ICONS['search-2'] --></span></baps-icon>
    <span class="baps-button__label">Search</span>
  </button>
  <button type="button" class="baps-button baps-button--danger">
    <baps-icon style="--baps-icon-size: 18px"><span class="baps-icon__glyph" aria-hidden="true"><!-- BAPS_ICONS['trash'] --></span></baps-icon>
    <span class="baps-button__label">Delete</span>
  </button>
</div>`,
    react: `${SETUP}

export function WithIcons() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      <BapsButton label="Add filter" icon="add-to-filter" />
      <BapsButton label="Create" icon="plus" />
      <BapsButton label="Search" icon="search-2" severity="secondary" />
      <BapsButton label="Delete" icon="trash" severity="danger" />
    </div>
  );
}`,
    next: `'use client';

${SETUP}

export default function WithIcons() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      <BapsButton label="Add filter" icon="add-to-filter" />
      <BapsButton label="Create" icon="plus" />
      <BapsButton label="Search" icon="search-2" severity="secondary" />
      <BapsButton label="Delete" icon="trash" severity="danger" />
    </div>
  );
}`,
    primeng: `<!-- Angular resolves the glyph by name; iconPos moves it. -->
<div style="display:flex; gap: 12px; flex-wrap: wrap; align-items: center;">
  <baps-button label="Add filter" icon="add-to-filter" severity="primary" />
  <baps-button label="Add to filter" icon="add-to-filter" iconPos="right" severity="secondary" [outlined]="true" />
  <baps-button label="Create" icon="plus" severity="primary" />
  <baps-button label="Search" icon="search-2" severity="secondary" />
  <baps-button label="Delete" icon="trash" severity="danger" />
  <baps-button label="PrimeIcon" icon="pi pi-check" iconPos="right" severity="secondary" />
  <baps-button label="Top icon" icon="settings" iconPos="top" severity="secondary" [outlined]="true" />
  <baps-button label="Bottom icon" icon="download" iconPos="bottom" severity="secondary" [outlined]="true" />
</div>`,
  },

  Dot: {
    custom: `<!-- Untitled "Icon=Dot": .baps-button--dot draws the disc with ::before. -->
<div style="display:flex; gap:12px; flex-wrap:wrap; align-items:center">
  <button type="button" class="baps-button baps-button--primary baps-button--dot">
    <span class="baps-button__label">Live now</span>
  </button>
  <button type="button" class="baps-button baps-button--secondary baps-button--outlined baps-button--dot">
    <span class="baps-button__label">Live now</span>
  </button>
  <button type="button" class="baps-button baps-button--ghost-secondary baps-button--dot">
    <span class="baps-button__label">Live now</span>
  </button>
</div>`,
    react: `${SETUP}

export function LiveButtons() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      <BapsButton label="Live now" dot />
      <BapsButton label="Live now" severity="secondary" outlined dot />
      <BapsButton label="Live now" severity="secondary" variant="ghost" dot />
    </div>
  );
}`,
    next: `'use client';

${SETUP}

export default function LiveButtons() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      <BapsButton label="Live now" dot />
      <BapsButton label="Live now" severity="secondary" outlined dot />
      <BapsButton label="Live now" severity="secondary" variant="ghost" dot />
    </div>
  );
}`,
    primeng: `<div style="display:flex; gap: 12px; flex-wrap: wrap; align-items: center;">
  <baps-button label="Live now" [dot]="true" />
  <baps-button label="Live now" severity="secondary" [outlined]="true" [dot]="true" />
  <baps-button label="Live now" severity="secondary" [text]="true" [dot]="true" />
</div>`,
  },

  Links: {
    custom: `<!-- Link color, link gray and destructive link. Still <button>s: use an <a> for a URL. -->
<div style="display:flex; gap:24px; flex-wrap:wrap; align-items:center">
  <button type="button" class="baps-button baps-button--link">
    <span class="baps-button__label">View schedule</span>
  </button>
  <button type="button" class="baps-button baps-button--link baps-button--link-secondary">
    <span class="baps-button__label">Skip for now</span>
  </button>
  <button type="button" class="baps-button baps-button--link baps-button--link-danger">
    <span class="baps-button__label">Remove volunteer</span>
  </button>
</div>`,
    react: `${SETUP}

export function LinkButtons() {
  return (
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'center' }}>
      <BapsButton label="View schedule" variant="link" />
      <BapsButton label="Skip for now" variant="link" severity="secondary" />
      <BapsButton label="Remove volunteer" variant="link" severity="danger" />
    </div>
  );
}`,
    next: `'use client';

${SETUP}

export default function LinkButtons() {
  return (
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'center' }}>
      <BapsButton label="View schedule" variant="link" />
      <BapsButton label="Skip for now" variant="link" severity="secondary" />
      <BapsButton label="Remove volunteer" variant="link" severity="danger" />
    </div>
  );
}`,
    primeng: `<div style="display:flex; gap: 24px; flex-wrap: wrap; align-items: center;">
  <baps-button label="View schedule" [link]="true" />
  <baps-button label="Skip for now" severity="secondary" [link]="true" />
  <baps-button label="Remove volunteer" severity="danger" [link]="true" />
</div>`,
  },

  AllVariants: {
    custom: `<!-- MyBKY severities. The filled three are gradients; the two ghosts are
     transparent with coloured ink. -->
<div style="display:flex; gap:12px; flex-wrap:wrap; align-items:center">
  <button type="button" class="baps-button baps-button--primary"><span class="baps-button__label">Primary</span></button>
  <button type="button" class="baps-button baps-button--secondary"><span class="baps-button__label">Secondary</span></button>
  <button type="button" class="baps-button baps-button--danger"><span class="baps-button__label">Danger</span></button>
  <button type="button" class="baps-button baps-button--warn"><span class="baps-button__label">Warning</span></button>
  <button type="button" class="baps-button baps-button--ghost-primary"><span class="baps-button__label">Primary ghost</span></button>
  <button type="button" class="baps-button baps-button--ghost-secondary"><span class="baps-button__label">Secondary ghost</span></button>
</div>`,
    react: `${SETUP}

export function AllVariants() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      <BapsButton label="Primary" />
      <BapsButton label="Secondary" severity="secondary" />
      <BapsButton label="Danger" severity="danger" />
      <BapsButton label="Warning" severity="warn" />
      <BapsButton label="Primary ghost" variant="ghost" />
      <BapsButton label="Secondary ghost" severity="secondary" variant="ghost" />
    </div>
  );
}`,
    next: `'use client';

${SETUP}

export default function AllVariants() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      <BapsButton label="Primary" />
      <BapsButton label="Secondary" severity="secondary" />
      <BapsButton label="Danger" severity="danger" />
      <BapsButton label="Warning" severity="warn" />
      <BapsButton label="Primary ghost" variant="ghost" />
      <BapsButton label="Secondary ghost" severity="secondary" variant="ghost" />
    </div>
  );
}`,
    primeng: `<div style="display:flex; gap: 12px; flex-wrap: wrap; align-items: center;">
  <baps-button label="Primary" severity="primary" />
  <baps-button label="Secondary" severity="secondary" />
  <baps-button label="Danger" severity="danger" />
  <baps-button label="Warning" severity="warn" />
  <baps-button label="Primary ghost" severity="primary" [text]="true" />
  <baps-button label="Secondary ghost" severity="secondary" [text]="true" />
</div>`,
  },

  // The story's first five, which are the four size steps plus one more
  // primary. The remaining four are outlined, rounded, and a text danger —
  // none of which has a `--button-*` token, and the rounded pair measures
  // border-radius 50% straight from PrimeNG's generic preset. Inventing those
  // colours to fill the tab out would be the one thing this file must not do,
  // so check-button-drift.mjs compares indices [0, 1, 2, 3, 4] and the rest are
  // named here.
  //
  // aria-label is not optional on any of them: with no visible label there is
  // nothing for a screen reader to announce, and the glyph is aria-hidden.
  //
  // The width is the news. Each step is square on its own height — measured
  // 32 / 36 / 36 / 42 — and until this example existed the standalone partial
  // got that wrong: its only icon-only width rule named .p-button-icon-only, a
  // class raw markup never carries, so a MyBKY icon-only button collapsed to
  // its 20px glyph. Fixed in _button.scss, and this is the example that holds
  // it in place.
  IconOnly: {
    custom: `<div style="display:flex; gap:12px; flex-wrap:wrap; align-items:center">
  <button type="button" class="baps-button baps-button--primary baps-button--icon-only baps-button--s" aria-label="Add to filter">
    <baps-icon style="--baps-icon-size: 16px"><span class="baps-icon__glyph" aria-hidden="true"><!-- BAPS_ICONS['add-to-filter'] --></span></baps-icon>
  </button>
  <button type="button" class="baps-button baps-button--primary baps-button--icon-only" aria-label="Add to filter">
    <baps-icon style="--baps-icon-size: 18px"><span class="baps-icon__glyph" aria-hidden="true"><!-- BAPS_ICONS['add-to-filter'] --></span></baps-icon>
  </button>
  <button type="button" class="baps-button baps-button--primary baps-button--icon-only baps-button--l" aria-label="Add to filter">
    <baps-icon style="--baps-icon-size: 20px"><span class="baps-icon__glyph" aria-hidden="true"><!-- BAPS_ICONS['add-to-filter'] --></span></baps-icon>
  </button>
  <button type="button" class="baps-button baps-button--primary baps-button--icon-only baps-button--xl" aria-label="Add to filter">
    <baps-icon style="--baps-icon-size: 24px"><span class="baps-icon__glyph" aria-hidden="true"><!-- BAPS_ICONS['add-to-filter'] --></span></baps-icon>
  </button>
  <button type="button" class="baps-button baps-button--primary baps-button--icon-only" aria-label="Add">
    <baps-icon style="--baps-icon-size: 18px"><span class="baps-icon__glyph" aria-hidden="true"><!-- BAPS_ICONS['plus'] --></span></baps-icon>
  </button>
</div>`,
    react: `${SETUP}

export function IconOnly() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      <BapsButton icon="add-to-filter" size="small" aria-label="Add to filter" />
      <BapsButton icon="add-to-filter" aria-label="Add to filter" />
      <BapsButton icon="add-to-filter" size="large" aria-label="Add to filter" />
      <BapsButton icon="add-to-filter" size="xlarge" aria-label="Add to filter" />
      <BapsButton icon="plus" aria-label="Add" />
    </div>
  );
}`,
    next: `'use client';

${SETUP}

export default function IconOnly() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      <BapsButton icon="add-to-filter" size="small" aria-label="Add to filter" />
      <BapsButton icon="add-to-filter" aria-label="Add to filter" />
      <BapsButton icon="add-to-filter" size="large" aria-label="Add to filter" />
      <BapsButton icon="add-to-filter" size="xlarge" aria-label="Add to filter" />
      <BapsButton icon="plus" aria-label="Add" />
    </div>
  );
}`,
    primeng: `<!-- Omit label, set ariaLabel. The icon size follows the button size on its
     own — the component maps small/default/large/xlarge to 16/18/20/24. -->
<div style="display:flex; flex-direction:column; gap: 16px;">
  <div style="display:flex; gap: 12px; align-items: center; flex-wrap: wrap;">
    <baps-button icon="add-to-filter" ariaLabel="Add to filter" size="small" />
    <baps-button icon="add-to-filter" ariaLabel="Add to filter" />
    <baps-button icon="add-to-filter" ariaLabel="Add to filter" size="large" />
    <baps-button icon="add-to-filter" ariaLabel="Add to filter" size="xlarge" />
  </div>
  <div style="display:flex; gap: 12px; align-items: center; flex-wrap: wrap;">
    <baps-button icon="plus" ariaLabel="Add" severity="primary" />
    <baps-button icon="edit" ariaLabel="Edit" severity="secondary" [outlined]="true" />
    <baps-button icon="trash" ariaLabel="Delete" severity="danger" [text]="true" />
    <baps-button icon="search-2" ariaLabel="Search" severity="secondary" [rounded]="true" />
    <baps-button icon="notification" ariaLabel="Notifications" severity="warn" [rounded]="true" [outlined]="true" />
  </div>
</div>`,
  },

  AllSizes: {
    custom: `<!-- MyBKY heights come from padding and line height (33 / 35 / 37px);
     only XL sets an explicit 42px height. -->
<div style="display:flex; gap:12px; align-items:center">
  <button type="button" class="baps-button baps-button--primary baps-button--s"><span class="baps-button__label">S (32px)</span></button>
  <button type="button" class="baps-button baps-button--primary"><span class="baps-button__label">M (36px, default)</span></button>
  <button type="button" class="baps-button baps-button--primary baps-button--l"><span class="baps-button__label">L (36px, larger font)</span></button>
  <button type="button" class="baps-button baps-button--primary baps-button--xl"><span class="baps-button__label">XL (42px)</span></button>
</div>`,
    react: `${SETUP}

export function AllSizes() {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <BapsButton label="S (32px)" size="small" />
      <BapsButton label="M (36px, default)" />
      <BapsButton label="L (36px, larger font)" size="large" />
      <BapsButton label="XL (42px)" size="xlarge" />
    </div>
  );
}`,
    next: `'use client';

${SETUP}

export default function AllSizes() {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <BapsButton label="S (32px)" size="small" />
      <BapsButton label="M (36px, default)" />
      <BapsButton label="L (36px, larger font)" size="large" />
      <BapsButton label="XL (42px)" size="xlarge" />
    </div>
  );
}`,
    primeng: `<div style="display:flex; gap: 12px; align-items: center;">
  <baps-button label="S (32px)" size="small" />
  <baps-button label="M (36px, default)" />
  <baps-button label="L (36px, larger font)" size="large" />
  <baps-button label="XL (42px)" size="xlarge" />
</div>`,
  },

  States: {
    custom: `<!-- Disabled and loading look the same in MyBKY. Loading also needs the
     native disabled attribute so the action cannot fire twice. -->
<div style="display:flex; gap:12px; align-items:center">
  <button type="button" class="baps-button baps-button--primary"><span class="baps-button__label">Default</span></button>
  <button type="button" class="baps-button baps-button--primary" disabled><span class="baps-button__label">Disabled</span></button>
  <button type="button" class="baps-button baps-button--primary baps-button--loading" disabled>
    <i class="pi pi-spinner pi-spin" aria-hidden="true"></i><span class="baps-button__label">Loading</span>
  </button>
</div>`,
    react: `${SETUP}

export function States() {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <BapsButton label="Default" />
      <BapsButton label="Disabled" disabled />
      <BapsButton label="Loading" loading />
    </div>
  );
}`,
    next: `'use client';

${SETUP}

export default function States() {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <BapsButton label="Default" />
      <BapsButton label="Disabled" disabled />
      <BapsButton label="Loading" loading />
    </div>
  );
}`,
    primeng: `<div style="display:flex; gap: 12px; align-items: center;">
  <baps-button label="Default" />
  <baps-button label="Disabled" [disabled]="true" />
  <baps-button label="Loading" [loading]="true" />
</div>`,
  },

  SamparkVariants: {
    custom: `<!-- Sampark: .baps-sampark on one button (what brand="sampark" adds), or
     .baps-ds-sampark on an ancestor to switch a whole page. -->
<div style="display:flex; gap:12px; flex-wrap:wrap; align-items:center">
  <button type="button" class="baps-button baps-sampark baps-button--primary"><span class="baps-button__label">Primary</span></button>
  <button type="button" class="baps-button baps-sampark baps-button--secondary baps-button--outlined"><span class="baps-button__label">Secondary</span></button>
  <button type="button" class="baps-button baps-sampark baps-button--ghost-primary"><span class="baps-button__label">Primary ghost</span></button>
  <button type="button" class="baps-button baps-sampark baps-button--link"><span class="baps-button__label">Link</span></button>
</div>`,
    react: `${SETUP}

export function SamparkVariants() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      <BapsButton brand="sampark" label="Primary" />
      <BapsButton brand="sampark" label="Secondary" severity="secondary" outlined />
      <BapsButton brand="sampark" label="Primary ghost" variant="ghost" />
      <BapsButton brand="sampark" label="Link" variant="link" />
    </div>
  );
}`,
    next: `'use client';

${SETUP}

export default function SamparkVariants() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      <BapsButton brand="sampark" label="Primary" />
      <BapsButton brand="sampark" label="Secondary" severity="secondary" outlined />
      <BapsButton brand="sampark" label="Primary ghost" variant="ghost" />
      <BapsButton brand="sampark" label="Link" variant="link" />
    </div>
  );
}`,
    primeng: `<div style="display:flex; gap: 12px; flex-wrap: wrap; align-items: center;">
  <baps-button brand="sampark" label="Primary" severity="primary" />
  <baps-button brand="sampark" label="Secondary" severity="secondary" [outlined]="true" />
  <baps-button brand="sampark" label="Primary ghost" severity="primary" [text]="true" />
  <baps-button brand="sampark" label="Link" [link]="true" />
</div>`,
  },

  SamparkSizes: {
    custom: `<!-- Sampark sizes are fixed heights: 28 / 32 / 36 / 42px. -->
<div style="display:flex; gap:12px; align-items:center">
  <button type="button" class="baps-button baps-sampark baps-button--primary baps-button--s"><span class="baps-button__label">SM (28px)</span></button>
  <button type="button" class="baps-button baps-sampark baps-button--primary"><span class="baps-button__label">Default (32px)</span></button>
  <button type="button" class="baps-button baps-sampark baps-button--primary baps-button--l"><span class="baps-button__label">LG (36px)</span></button>
  <button type="button" class="baps-button baps-sampark baps-button--primary baps-button--xl"><span class="baps-button__label">XL (42px)</span></button>
</div>`,
    react: `${SETUP}

export function SamparkSizes() {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <BapsButton brand="sampark" label="SM (28px)" size="small" />
      <BapsButton brand="sampark" label="Default (32px)" />
      <BapsButton brand="sampark" label="LG (36px)" size="large" />
      <BapsButton brand="sampark" label="XL (42px)" size="xlarge" />
    </div>
  );
}`,
    next: `'use client';

${SETUP}

export default function SamparkSizes() {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <BapsButton brand="sampark" label="SM (28px)" size="small" />
      <BapsButton brand="sampark" label="Default (32px)" />
      <BapsButton brand="sampark" label="LG (36px)" size="large" />
      <BapsButton brand="sampark" label="XL (42px)" size="xlarge" />
    </div>
  );
}`,
    primeng: `<div style="display:flex; gap: 12px; align-items: center;">
  <baps-button brand="sampark" label="SM (28px)" size="small" />
  <baps-button brand="sampark" label="Default (32px)" />
  <baps-button brand="sampark" label="LG (36px)" size="large" />
  <baps-button brand="sampark" label="XL (42px)" size="xlarge" />
</div>`,
  },

  SamparkIconOnly: {
    custom: `<!-- aria-label is required: an icon-only button has no visible text for
     screen readers to announce. -->
<div style="display:flex; gap:12px; align-items:center">
  <button type="button" class="baps-button baps-sampark baps-button--primary baps-button--icon-only baps-button--s" aria-label="Confirm"><i class="pi pi-check" aria-hidden="true"></i></button>
  <button type="button" class="baps-button baps-sampark baps-button--primary baps-button--icon-only" aria-label="Confirm"><i class="pi pi-check" aria-hidden="true"></i></button>
  <button type="button" class="baps-button baps-sampark baps-button--primary baps-button--icon-only baps-button--l" aria-label="Confirm"><i class="pi pi-check" aria-hidden="true"></i></button>
  <button type="button" class="baps-button baps-sampark baps-button--primary baps-button--icon-only baps-button--xl" aria-label="Confirm"><i class="pi pi-check" aria-hidden="true"></i></button>
  <button type="button" class="baps-button baps-sampark baps-button--secondary baps-button--outlined baps-button--icon-only" aria-label="Edit"><i class="pi pi-pencil" aria-hidden="true"></i></button>
  <button type="button" class="baps-button baps-sampark baps-button--ghost-primary baps-button--icon-only" aria-label="Delete"><i class="pi pi-trash" aria-hidden="true"></i></button>
</div>`,
    react: `${SETUP}

export function SamparkIconOnly() {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <BapsButton brand="sampark" icon="check" size="small" aria-label="Confirm" />
      <BapsButton brand="sampark" icon="check" aria-label="Confirm" />
      <BapsButton brand="sampark" icon="check" size="large" aria-label="Confirm" />
      <BapsButton brand="sampark" icon="check" size="xlarge" aria-label="Confirm" />
      <BapsButton brand="sampark" icon="edit" severity="secondary" aria-label="Edit" />
      <BapsButton brand="sampark" icon="trash" variant="ghost" aria-label="Delete" />
    </div>
  );
}`,
    next: `'use client';

${SETUP}

export default function SamparkIconOnly() {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <BapsButton brand="sampark" icon="check" size="small" aria-label="Confirm" />
      <BapsButton brand="sampark" icon="check" aria-label="Confirm" />
      <BapsButton brand="sampark" icon="check" size="large" aria-label="Confirm" />
      <BapsButton brand="sampark" icon="check" size="xlarge" aria-label="Confirm" />
      <BapsButton brand="sampark" icon="edit" severity="secondary" aria-label="Edit" />
      <BapsButton brand="sampark" icon="trash" variant="ghost" aria-label="Delete" />
    </div>
  );
}`,
    primeng: `<div style="display:flex; gap: 12px; align-items: center;">
  <baps-button brand="sampark" icon="pi pi-check" ariaLabel="Confirm" size="small" />
  <baps-button brand="sampark" icon="pi pi-check" ariaLabel="Confirm" />
  <baps-button brand="sampark" icon="pi pi-check" ariaLabel="Confirm" size="large" />
  <baps-button brand="sampark" icon="pi pi-check" ariaLabel="Confirm" size="xlarge" />
  <baps-button brand="sampark" icon="pi pi-pencil" ariaLabel="Edit" severity="secondary" [outlined]="true" />
  <baps-button brand="sampark" icon="pi pi-trash" ariaLabel="Delete" severity="primary" [text]="true" />
</div>`,
  },

  SamparkStates: {
    custom: `<!-- Sampark disabled is its own fill, not an opacity dim. Loading looks the
     same and also needs the native disabled attribute. -->
<div style="display:flex; gap:12px; align-items:center">
  <button type="button" class="baps-button baps-sampark baps-button--primary"><span class="baps-button__label">Default</span></button>
  <button type="button" class="baps-button baps-sampark baps-button--primary" disabled><span class="baps-button__label">Disabled</span></button>
  <button type="button" class="baps-button baps-sampark baps-button--primary baps-button--loading" disabled>
    <i class="pi pi-spinner pi-spin" aria-hidden="true"></i><span class="baps-button__label">Loading</span>
  </button>
</div>`,
    react: `${SETUP}

export function SamparkStates() {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <BapsButton brand="sampark" label="Default" />
      <BapsButton brand="sampark" label="Disabled" disabled />
      <BapsButton brand="sampark" label="Loading" loading />
    </div>
  );
}`,
    next: `'use client';

${SETUP}

export default function SamparkStates() {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <BapsButton brand="sampark" label="Default" />
      <BapsButton brand="sampark" label="Disabled" disabled />
      <BapsButton brand="sampark" label="Loading" loading />
    </div>
  );
}`,
    primeng: `<div style="display:flex; gap: 12px; align-items: center;">
  <baps-button brand="sampark" label="Default" />
  <baps-button brand="sampark" label="Disabled" [disabled]="true" />
  <baps-button brand="sampark" label="Loading" [loading]="true" />
</div>`,
  },

  // A list toolbar's Filter/Sort: default-size text buttons with a 20px glyph
  // instead of the ramp's 18.
  SamparkToolbarIconSize: {
    primeng: `<baps-button brand="sampark" icon="filter" ariaLabel="Filter" severity="secondary" [text]="true" [iconSize]="20" />
<baps-button brand="sampark" icon="sort-list" ariaLabel="Sort" severity="secondary" [text]="true" [iconSize]="20" />`,
    react: `${SETUP}

import { BapsIcon } from '@org/ui-kit-react';

/* React has no iconSize prop: icon also takes an element, so the 20px
   toolbar glyph is a BapsIcon with its own size. */
export function ToolbarIcons() {
  return (
    <>
      <BapsButton brand="sampark" variant="ghost" severity="secondary" aria-label="Filter" icon={<BapsIcon name="filter" size={20} />} />
      <BapsButton brand="sampark" variant="ghost" severity="secondary" aria-label="Sort" icon={<BapsIcon name="sort-list" size={20} />} />
    </>
  );
}`,
    next: `'use client';

${SETUP}

import { BapsIcon } from '@org/ui-kit-react';

/* React has no iconSize prop: icon also takes an element, so the 20px
   toolbar glyph is a BapsIcon with its own size. */
export default function ToolbarIcons() {
  return (
    <>
      <BapsButton brand="sampark" variant="ghost" severity="secondary" aria-label="Filter" icon={<BapsIcon name="filter" size={20} />} />
      <BapsButton brand="sampark" variant="ghost" severity="secondary" aria-label="Sort" icon={<BapsIcon name="sort-list" size={20} />} />
    </>
  );
}`,
  },

  SamparkRowActions: {
    primeng: `<baps-button brand="sampark" icon="edit" ariaLabel="Edit" severity="secondary" size="small" [text]="true" />
<baps-button brand="sampark" icon="trash" ariaLabel="Delete" severity="secondary" size="small" [text]="true" [disabled]="true" />`,
    react: `${SETUP}

/* Text buttons are variant="ghost" in React, [text]="true" in Angular. */
export function RowActions() {
  return (
    <>
      <BapsButton brand="sampark" variant="ghost" severity="secondary" size="small" icon="edit" aria-label="Edit" />
      <BapsButton brand="sampark" variant="ghost" severity="secondary" size="small" icon="trash" aria-label="Delete" disabled />
    </>
  );
}`,
    next: `'use client';

${SETUP}

/* Text buttons are variant="ghost" in React, [text]="true" in Angular. */
export default function RowActions() {
  return (
    <>
      <BapsButton brand="sampark" variant="ghost" severity="secondary" size="small" icon="edit" aria-label="Edit" />
      <BapsButton brand="sampark" variant="ghost" severity="secondary" size="small" icon="trash" aria-label="Delete" disabled />
    </>
  );
}`,
  },
};
