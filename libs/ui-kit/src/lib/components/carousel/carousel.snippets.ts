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

const EXAMPLE_REACT = `${setupFor('carousel', false, '@org/ui-kit-react/styles')}

import { BapsCarousel } from '@org/ui-kit-react';

interface UpcomingEvent {
  name: string;
  date: string;
  place: string;
}

const events: UpcomingEvent[] = [
  { name: 'Yuva shibir', date: '3 May', place: 'Sarangpur' },
  { name: 'Bal Sabha annual day', date: '10 May', place: 'Robbinsville' },
  { name: 'Mahila sammelan', date: '17 May', place: 'Leicester' },
  { name: 'Annakut darshan', date: '24 May', place: 'Atlanta' },
  { name: 'Seva day', date: '31 May', place: 'Nairobi' },
];

const card = (event: UpcomingEvent) => (
  <div style={{ margin: '0.5rem', padding: '1rem', border: '1px solid var(--p-content-border-color)', borderRadius: '0.5rem' }}>
    <div style={{ fontWeight: 'var(--font-weight-bold)' }}>{event.name}</div>
    <div>{event.date} · {event.place}</div>
  </div>
);

export function Example() {
  return (
    <BapsCarousel
      value={events}
      item={card}
      numVisible={3}
      numScroll={1}
      header={<h3>Upcoming events</h3>}
    />
  );
}`;

const FRAMED_SETUP = `${setupFor('carousel', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsCarousel, BapsPaginationDots } from '@org/ui-kit-react';

const slides = [
  { title: 'Annakut darshan', text: 'Over 1,200 vegetarian dishes offered at the mandir on Gujarati New Year.' },
  { title: 'Yuva shibir', text: 'Three days of seva, sabha and sports for the youth of the region.' },
  { title: 'Bal Sabha annual day', text: 'Children present kirtans, a samvad and a quiz on the Shikshapatri.' },
];`;

const framed = (size: string): SnippetSet => {
  const source = `${FRAMED_SETUP}

export function Example() {
  const [page, setPage] = useState(0);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
      <BapsCarousel
        value={slides}
        numVisible={1}
        page={page}
        onPageChange={setPage}
        showIndicators={false}
        item={(slide) => (
          <div className="slide">
            <strong>{slide.title}</strong>
            <p>{slide.text}</p>
          </div>
        )}
      />
      <BapsPaginationDots
        size="${size}"
        framed
        total={slides.length}
        page={page + 1}
        onPageChange={(p) => setPage(p - 1)}
        ariaLabel="Festival highlights"
      />
    </div>
  );
}`;
  return {
    primeng: `<baps-carousel [value]="slides" [numVisible]="1" [(page)]="page" [showIndicators]="false">
  <ng-template pTemplate="item" let-slide>
    <div class="slide"><strong>{{ slide.title }}</strong><p>{{ slide.text }}</p></div>
  </ng-template>
</baps-carousel>
<baps-pagination-dots size="${size}" [framed]="true" [total]="slides.length"
  [page]="page + 1" (pageChange)="page = $event - 1" ariaLabel="Festival highlights" />`,
    react: source,
    next: next(source),
  };
};

export const carouselSnippets: Record<string, SnippetSet> = {
  // The page's opening example: an upcoming-events strip.
  Example: {
    react: EXAMPLE_REACT,
    next: next(EXAMPLE_REACT),
    primeng: `<baps-carousel [value]="events" [numVisible]="3" [numScroll]="1">
  <ng-template pTemplate="header"><h3>Upcoming events</h3></ng-template>
  <ng-template pTemplate="item" let-event>
    <div style="margin: 0.5rem; padding: 1rem; border: 1px solid var(--p-content-border-color); border-radius: 0.5rem">
      <div style="font-weight: var(--font-weight-bold)">{{ event.name }}</div>
      <div>{{ event.date }} · {{ event.place }}</div>
    </div>
  </ng-template>
</baps-carousel>`,
  },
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
  FramedDotsMd: framed('md'),
  FramedDotsLg: framed('lg'),
};
