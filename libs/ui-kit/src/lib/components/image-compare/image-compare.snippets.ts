/**
 * Framework snippets for the ImageCompare docs page, keyed by story export name.
 *
 * Angular only: there is no React port of baps-image-compare yet.
 *
 * Route B: no Custom tab. PrimeNG clips the top image from the range
 * input's value at runtime.
 */
import type { SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

export const imageCompareSnippets: Record<string, SnippetSet> = {
  Playground: {
    primeng: `<baps-image-compare ariaLabel="Compare the island at dusk and at night" [tabindex]="0">
  <ng-template pTemplate="left"><img src="/images/island-dusk.jpg" alt="Island at dusk" /></ng-template>
  <ng-template pTemplate="right"><img src="/images/island-night.jpg" alt="Island at night" /></ng-template>
</baps-image-compare>`,
  },
  Basic: {
    primeng: `<baps-image-compare ariaLabel="Compare the island at dusk and at night">
  <ng-template pTemplate="left"><img src="/images/island-dusk.jpg" alt="Island at dusk" /></ng-template>
  <ng-template pTemplate="right"><img src="/images/island-night.jpg" alt="Island at night" /></ng-template>
</baps-image-compare>`,
  },
  Responsive: {
    primeng: `<div style="max-width: 24rem">
  <baps-image-compare ariaLabel="Compare the island at dusk and at night">
    <ng-template pTemplate="left"><img src="/images/island-dusk.jpg" alt="Island at dusk" style="width: 100%" /></ng-template>
    <ng-template pTemplate="right"><img src="/images/island-night.jpg" alt="Island at night" style="width: 100%" /></ng-template>
  </baps-image-compare>
</div>`,
  },
};
