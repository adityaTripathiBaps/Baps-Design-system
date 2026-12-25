/**
 * Framework snippets for the ScrollTop docs page, keyed by story export name.
 *
 * React / Next: BapsScrollTop from @org/ui-kit-react, the kit icon-only
 * primary button placed as PrimeNG places it, styled by scroll-top.css.
 *
 * Custom: the button as it looks once shown. Showing it past the threshold
 * and scrolling back up is yours: a scroll listener that adds or removes the
 * button, and `element.scroll({ top: 0, behavior: 'smooth' })` on click.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('scroll-top', true, '@org/ui-kit-react/styles')}

import { BapsScrollTop } from '@org/ui-kit-react';`;

const react = (jsx: string) => `${SETUP}

export function Example() {
  return (
${jsx}
  );
}`;

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example()', 'export default function Example()')}`;

const set = (r: string, primeng: string, custom: string): SnippetSet => ({
  react: r,
  next: next(r),
  primeng,
  custom,
  interactive: true,
});

const region = (inner: string) => `    <div tabIndex={0} role="region" aria-label="Article" style={{ position: 'relative', height: 250, overflow: 'auto' }}>
      <p>…</p>
      ${inner}
    </div>`;

const BUTTON = (sticky: boolean) => `<button type="button" aria-label="Scroll to top" class="baps-button baps-button--primary baps-button--icon-only baps-scroll-top${sticky ? ' baps-scroll-top--sticky' : ''}">
    <span class="baps-scroll-top__icon pi pi-arrow-up" aria-hidden="true"></span>
  </button>`;

const PARENT_CUSTOM = `<!-- Last child of the scrolling box; --sticky keeps it at the box's bottom-end. -->
<div tabindex="0" role="region" aria-label="Article" style="position: relative; height: 250px; overflow: auto">
  <p>…</p>
  ${BUTTON(true)}
</div>`;

export const scrollTopSnippets: Record<string, SnippetSet> = {
  Playground: set(
    react(region('<BapsScrollTop target="parent" threshold={100} icon="pi pi-arrow-up" behavior="smooth" buttonAriaLabel="Scroll to top" />')),
    `<div tabindex="0" role="region" aria-label="Article" style="position: relative; height: 250px; overflow: auto">
  <p>…</p>
  <baps-scroll-top target="parent" [threshold]="100" icon="pi pi-arrow-up" behavior="smooth" buttonAriaLabel="Scroll to top" />
</div>`,
    PARENT_CUSTOM,
  ),
  Example: {
    react: react(`    <div tabIndex={0} role="region" aria-label="Centre announcements" style={{ position: 'relative', height: 250, overflow: 'auto' }}>
      <p>…</p>
      <BapsScrollTop target="parent" threshold={100} icon="pi pi-arrow-up" buttonAriaLabel="Back to latest announcements" />
    </div>`),
    next: next(react(`    <div tabIndex={0} role="region" aria-label="Centre announcements" style={{ position: 'relative', height: 250, overflow: 'auto' }}>
      <p>…</p>
      <BapsScrollTop target="parent" threshold={100} icon="pi pi-arrow-up" buttonAriaLabel="Back to latest announcements" />
    </div>`)),
    primeng: `<div tabindex="0" role="region" aria-label="Centre announcements" style="position: relative; height: 250px; overflow: auto">
  @for (n of notices; track n) { <p>{{ n }}</p> }
  <baps-scroll-top target="parent" [threshold]="100" icon="pi pi-arrow-up" buttonAriaLabel="Back to latest announcements" />
</div>`,
    interactive: true,
  },
  Basic: set(
    react(`    <>
      {/* anywhere on a long page; shows after 400px of scroll */}
      <BapsScrollTop />
    </>`),
    `<!-- anywhere on a long page; shows after 400px of scroll -->
<baps-scroll-top />`,
    `<!-- Fixed to the viewport's bottom-end. The default glyph is PrimeNG's
     chevron; any icon works. -->
${BUTTON(false).replace(/\n {2}/g, '\n')}`,
  ),
  Element: set(
    react(region('<BapsScrollTop target="parent" threshold={100} icon="pi pi-arrow-up" />')),
    `<div tabindex="0" role="region" aria-label="Article" style="position: relative; height: 250px; overflow: auto">
  <p>…</p>
  <baps-scroll-top target="parent" [threshold]="100" icon="pi pi-arrow-up" />
</div>`,
    PARENT_CUSTOM,
  ),
};
