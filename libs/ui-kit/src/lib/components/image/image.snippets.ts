/**
 * Framework snippets for the Image docs page, keyed by story export name.
 *
 * Angular only: there is no React port of baps-image yet.
 *
 * Route B: no Custom tab. Without `preview` this is a plain <img>; the
 * preview (mask, zoom, rotate, focus trap) is PrimeNG runtime behaviour.
 */
import type { SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

export const imageSnippets: Record<string, SnippetSet> = {
  Playground: {
    primeng: `<baps-image src="/images/canal.jpg" alt="Canal and townhouses at night" width="250" [preview]="true" />`,
  },
  Basic: {
    primeng: `<baps-image src="/images/canal.jpg" alt="Canal and townhouses at night" width="250" />`,
  },
  Preview: {
    primeng: `<baps-image src="/images/canal.jpg" alt="Canal and townhouses at night" width="250" [preview]="true" />`,
  },
  PreviewImage: {
    primeng: `<baps-image
  src="/images/coast-small.jpg"
  previewImageSrc="/images/coast.jpg"
  alt="Rocky coast at sunset"
  width="250"
  [preview]="true"
/>`,
  },
  Template: {
    primeng: `<baps-image src="/images/street.jpg" alt="City street under a skybridge" width="250" [preview]="true">
  <ng-template pTemplate="indicator">
    <i class="pi pi-search" aria-hidden="true"></i> View
  </ng-template>
</baps-image>`,
  },
};
