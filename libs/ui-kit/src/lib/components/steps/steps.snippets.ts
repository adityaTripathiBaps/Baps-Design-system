/**
 * Framework snippets for the Steps docs page, keyed by story export name.
 *
 * Angular only: there is no React port of baps-steps yet.
 *
 * Route B: no Custom tab. PrimeNG builds the step markup, keyboard focus and
 * aria-current from the model at runtime; static markup would drift.
 */
import type { SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const model = `items: MenuItem[] = [
  { label: 'Personal Info' },
  { label: 'Reservation' },
  { label: 'Review' },
];`;

export const stepsSnippets: Record<string, SnippetSet> = {
  Playground: {
    primeng: `<baps-steps [model]="items" [activeIndex]="1" />

// ${model}`,
  },
  Basic: {
    primeng: `<baps-steps [model]="items" />

// ${model}`,
  },
  Interactive: {
    primeng: `<baps-steps [model]="items" [readonly]="false" [(activeIndex)]="active" />

// ${model}`,
  },
  Controlled: {
    primeng: `<baps-button label="Back" severity="secondary" [disabled]="active === 0" (click)="active = active - 1" />
<baps-button label="Next" [disabled]="active === 2" (click)="active = active + 1" />

<baps-steps [model]="items" [activeIndex]="active" />`,
  },
};
