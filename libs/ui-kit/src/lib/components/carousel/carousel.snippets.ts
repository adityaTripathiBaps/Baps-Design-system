/**
 * Framework snippets for the Carousel docs page, keyed by story export name.
 *
 * Angular only: there is no React port of baps-carousel yet.
 *
 * Route B: no Custom tab. PrimeNG pages, measures and animates the track
 * at runtime; static markup would be a row of cards.
 */
import type { SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const item = `  <ng-template pTemplate="item" let-product>
    <div class="product">
      <img [src]="product.image" [alt]="product.name" />
      <div>{{ product.name }}</div>
    </div>
  </ng-template>`;

export const carouselSnippets: Record<string, SnippetSet> = {
  Playground: {
    primeng: `<baps-carousel [value]="products" [numVisible]="3" [numScroll]="1">
${item}
</baps-carousel>`,
  },
  Basic: {
    primeng: `<baps-carousel [value]="products" [numVisible]="3" [numScroll]="3" [responsiveOptions]="responsiveOptions">
${item}
</baps-carousel>

// responsiveOptions: CarouselResponsiveOptions[] = [
//   { breakpoint: '767px', numVisible: 2, numScroll: 1 },
//   { breakpoint: '575px', numVisible: 1, numScroll: 1 },
// ];`,
  },
  Circular: {
    primeng: `<baps-carousel [value]="products" [numVisible]="3" [numScroll]="1" [circular]="true">
  <ng-template pTemplate="header"><h3>New arrivals</h3></ng-template>
${item}
</baps-carousel>`,
  },
  Vertical: {
    primeng: `<baps-carousel [value]="products" [numVisible]="1" [numScroll]="1" orientation="vertical" verticalViewPortHeight="330px">
${item}
</baps-carousel>`,
  },
};
