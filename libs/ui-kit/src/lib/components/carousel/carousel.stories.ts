import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { SharedModule } from 'primeng/api';
import { BapsCarousel, CarouselResponsiveOptions } from './carousel.component';
import { BapsPaginationDots } from '../pagination/pagination-dots.component';

const IMG = 'https://primefaces.org/cdn/primeng/images/demo/product';

/** PrimeNG demo products, trimmed. */
const products = [
  { name: 'Bamboo Watch', price: 65, image: 'bamboo-watch.jpg' },
  { name: 'Black Watch', price: 72, image: 'black-watch.jpg' },
  { name: 'Blue Band', price: 79, image: 'blue-band.jpg' },
  { name: 'Blue T-Shirt', price: 29, image: 'blue-t-shirt.jpg' },
  { name: 'Bracelet', price: 15, image: 'bracelet.jpg' },
  { name: 'Brown Purse', price: 120, image: 'brown-purse.jpg' },
  { name: 'Chakra Bracelet', price: 32, image: 'chakra-bracelet.jpg' },
  { name: 'Galaxy Earrings', price: 34, image: 'galaxy-earrings.jpg' },
];

const responsiveOptions: CarouselResponsiveOptions[] = [
  { breakpoint: '1400px', numVisible: 3, numScroll: 1 },
  { breakpoint: '1199px', numVisible: 3, numScroll: 1 },
  { breakpoint: '767px', numVisible: 2, numScroll: 1 },
  { breakpoint: '575px', numVisible: 1, numScroll: 1 },
];

const card = `<ng-template pTemplate="item" let-product>
  <div style="margin:0.5rem;padding:1rem;border:1px solid #e4ecf1;border-radius:0.5rem;text-align:center">
    <img [src]="IMG + '/' + product.image" [alt]="product.name" style="width:100%;max-width:10rem;border-radius:0.5rem" />
    <div style="margin-top:0.5rem;font-weight:600">{{ product.name }}</div>
    <div>{{ '$' + product.price }}</div>
  </div>
</ng-template>`;

const meta: Meta<BapsCarousel> = {
  title: 'Components/Organisms/Carousel',
  id: 'components-carousel',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsCarousel,
  decorators: [moduleMetadata({ imports: [BapsCarousel, BapsPaginationDots, SharedModule] })],
};
export default meta;
type Story = StoryObj<BapsCarousel>;

/** Drive the inputs from the Controls panel. */
export const Playground: Story = {
  args: {
    value: products,
    numVisible: 3,
    numScroll: 1,
    circular: false,
    showIndicators: true,
    showNavigators: true,
  },
  render: (args) => ({
    props: { ...args, IMG },
    template: `<baps-carousel [value]="value" [numVisible]="numVisible" [numScroll]="numScroll" [circular]="circular" [showIndicators]="showIndicators" [showNavigators]="showNavigators">${card}</baps-carousel>`,
  }),
};

const events = [
  { name: 'Yuva shibir', date: '3 May', place: 'Sarangpur' },
  { name: 'Bal Sabha annual day', date: '10 May', place: 'Robbinsville' },
  { name: 'Mahila sammelan', date: '17 May', place: 'Leicester' },
  { name: 'Annakut darshan', date: '24 May', place: 'Atlanta' },
  { name: 'Seva day', date: '31 May', place: 'Nairobi' },
];

/**
 * The "Upcoming events" strip on a member's home screen: three at a time,
 * stepping one event per arrow press.
 */
export const Example: Story = {
  render: () => ({
    props: { events, responsiveOptions },
    template: `<baps-carousel [value]="events" [numVisible]="3" [numScroll]="1" [responsiveOptions]="responsiveOptions">
        <ng-template pTemplate="header"><h3 style="margin:0 0 0.5rem">Upcoming events</h3></ng-template>
        <ng-template pTemplate="item" let-event>
          <div style="margin:0.5rem;padding:1rem;border:1px solid var(--p-content-border-color);border-radius:0.5rem">
            <div style="font-weight:var(--font-weight-bold)">{{ event.name }}</div>
            <div>{{ event.date }} · {{ event.place }}</div>
          </div>
        </ng-template>
      </baps-carousel>`,
  }),
};

/** PrimeNG "Basic": three products at a time, fewer on narrow screens. */
export const Basic: Story = {
  render: () => ({
    props: { products, responsiveOptions, IMG },
    template: `<baps-carousel [value]="products" [numVisible]="3" [numScroll]="3" [responsiveOptions]="responsiveOptions">${card}</baps-carousel>`,
  }),
};

/** PrimeNG "Circular": the last page leads back to the first, and a header names the list. */
export const Circular: Story = {
  render: () => ({
    props: { products, responsiveOptions, IMG },
    template: `<baps-carousel [value]="products" [numVisible]="3" [numScroll]="1" [circular]="true" [responsiveOptions]="responsiveOptions">
        <ng-template pTemplate="header"><h3 style="margin:0 0 0.5rem">New arrivals</h3></ng-template>
        ${card}
      </baps-carousel>`,
  }),
};

/** PrimeNG "Vertical": one product at a time, moving up and down. */
export const Vertical: Story = {
  render: () => ({
    props: { products, IMG },
    template: `<baps-carousel [value]="products" [numVisible]="1" [numScroll]="1" orientation="vertical" verticalViewPortHeight="330px" style="display:block;max-width:22rem">${card}</baps-carousel>`,
  }),
};

const slides = [
  { title: 'Annakut darshan', text: 'Over 1,200 vegetarian dishes offered at the mandir on Gujarati New Year.' },
  { title: 'Yuva shibir', text: 'Three days of seva, sabha and sports for the youth of the region.' },
  { title: 'Bal Sabha annual day', text: 'Children present kirtans, a samvad and a quiz on the Shikshapatri.' },
];

const framed = (size: 'md' | 'lg') => ({
  render: (args: Record<string, unknown>) => ({
    props: { ...args, slides, page: 0 },
    template: `
      <div style="display:flex; flex-direction:column; align-items:center; gap:1rem; max-width:40rem">
        <baps-carousel [brand]="brand" [value]="slides" [numVisible]="1" [numScroll]="1" [(page)]="page" [showIndicators]="false" style="display:block; width:100%">
          <ng-template pTemplate="item" let-slide>
            <div style="margin:0.5rem; padding:2rem; border:1px solid var(--p-content-border-color); border-radius:0.5rem">
              <div style="font-weight:var(--font-weight-semibold)">{{ slide.title }}</div>
              <div>{{ slide.text }}</div>
            </div>
          </ng-template>
        </baps-carousel>
        <baps-pagination-dots [brand]="brand" size="${size}" [framed]="true" [total]="slides.length"
          [page]="page + 1" (pageChange)="page = $event - 1" ariaLabel="Festival highlights" />
      </div>
    `,
  }),
});

/**
 * Untitled "Carousel" pagination: PrimeNG's own indicators off, and a framed
 * md dot group (baps-pagination-dots) under the slides, bound both ways to
 * the carousel's page.
 */
export const FramedDotsMd: Story = framed('md');

/** The same with the lg dot group: 10px dots, 16px apart, 12px of frame. */
export const FramedDotsLg: Story = framed('lg');
