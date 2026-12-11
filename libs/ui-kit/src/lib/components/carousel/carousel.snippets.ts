/**
 * Framework snippets for the Carousel docs page, keyed by story export name.
 *
 * React / Next use BapsCarousel from @org/ui-kit-react: the same markup,
 * paging and keyboard model. Interactive, so Next needs 'use client'.
 *
 * Route B: no Custom tab. PrimeNG pages, measures and animates the track
 * at runtime; static markup would be a row of cards.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const item = `  <ng-template pTemplate="item" let-product>
    <div class="product">
      <img [src]="product.image" [alt]="product.name" />
      <div>{{ product.name }}</div>
    </div>
  </ng-template>`;

const SETUP = `${setupFor('carousel', false, '@org/ui-kit-react/styles')}

import { BapsCarousel } from '@org/ui-kit-react';

interface Product {
  name: string;
  image: string;
}

const products: Product[] = [
  { name: 'Bamboo watch', image: '/products/bamboo-watch.jpg' },
  { name: 'Black watch', image: '/products/black-watch.jpg' },
  { name: 'Blue band', image: '/products/blue-band.jpg' },
  { name: 'Blue T-shirt', image: '/products/blue-t-shirt.jpg' },
];

const card = (product: Product) => (
  <div className="product">
    <img src={product.image} alt={product.name} />
    <div>{product.name}</div>
  </div>
);`;

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example(', 'export default function Example(')}`;

const react = (props: string, extra = '') => `${SETUP}${extra}

export function Example() {
  return <BapsCarousel value={products} item={card} ${props} />;
}`;

const PLAYGROUND_REACT = react('numVisible={3} numScroll={1}');
const BASIC_REACT = react(
  'numVisible={3} numScroll={3} responsiveOptions={responsiveOptions}',
  `

const responsiveOptions = [
  { breakpoint: '767px', numVisible: 2, numScroll: 1 },
  { breakpoint: '575px', numVisible: 1, numScroll: 1 },
];`,
);
const CIRCULAR_REACT = react('numVisible={3} numScroll={1} circular header={<h3>New arrivals</h3>}');
const VERTICAL_REACT = react('numVisible={1} numScroll={1} orientation="vertical" verticalViewPortHeight="330px"');

export const carouselSnippets: Record<string, SnippetSet> = {
  Playground: {
    react: PLAYGROUND_REACT,
    next: next(PLAYGROUND_REACT),
    primeng: `<baps-carousel [value]="products" [numVisible]="3" [numScroll]="1">
${item}
</baps-carousel>`,
  },
  Basic: {
    react: BASIC_REACT,
    next: next(BASIC_REACT),
    primeng: `<baps-carousel [value]="products" [numVisible]="3" [numScroll]="3" [responsiveOptions]="responsiveOptions">
${item}
</baps-carousel>

// responsiveOptions: CarouselResponsiveOptions[] = [
//   { breakpoint: '767px', numVisible: 2, numScroll: 1 },
//   { breakpoint: '575px', numVisible: 1, numScroll: 1 },
// ];`,
  },
  Circular: {
    react: CIRCULAR_REACT,
    next: next(CIRCULAR_REACT),
    primeng: `<baps-carousel [value]="products" [numVisible]="3" [numScroll]="1" [circular]="true">
  <ng-template pTemplate="header"><h3>New arrivals</h3></ng-template>
${item}
</baps-carousel>`,
  },
  Vertical: {
    react: VERTICAL_REACT,
    next: next(VERTICAL_REACT),
    primeng: `<baps-carousel [value]="products" [numVisible]="1" [numScroll]="1" orientation="vertical" verticalViewPortHeight="330px">
${item}
</baps-carousel>`,
  },
};
