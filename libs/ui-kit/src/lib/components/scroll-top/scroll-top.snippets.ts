/**
 * Framework snippets for the ScrollTop docs page, keyed by story export name.
 *
 * Angular only: there is no React port of baps-scroll-top yet.
 *
 * Route B: no Custom tab. PrimeNG shows and hides the button from the
 * scroll position and scrolls the target at runtime.
 */
import type { SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

export const scrollTopSnippets: Record<string, SnippetSet> = {
  Playground: {
    primeng: `<div tabindex="0" role="region" aria-label="Article" style="position: relative; height: 250px; overflow: auto">
  <p>…</p>
  <baps-scroll-top target="parent" [threshold]="100" icon="pi pi-arrow-up" behavior="smooth" buttonAriaLabel="Scroll to top" />
</div>`,
  },
  Basic: {
    primeng: `<!-- anywhere on a long page; shows after 400px of scroll -->
<baps-scroll-top />`,
  },
  Element: {
    primeng: `<div tabindex="0" role="region" aria-label="Article" style="position: relative; height: 250px; overflow: auto">
  <p>…</p>
  <baps-scroll-top target="parent" [threshold]="100" icon="pi pi-arrow-up" />
</div>`,
  },
};
