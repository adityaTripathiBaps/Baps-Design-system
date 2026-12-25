/**
 * Framework snippets for the Steps docs page, keyed by story export name.
 *
 * React / Next use BapsSteps from @org/ui-kit-react, the same markup and
 * keyboard handling. routerLink items are Angular-only; React takes url.
 *
 * Route B: no Custom tab. PrimeNG builds the step markup, keyboard focus and
 * aria-current from the model at runtime; static markup would drift.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const model = `items: MenuItem[] = [
  { label: 'Personal info' },
  { label: 'Reservation' },
  { label: 'Review' },
];`;

const SETUP = `${setupFor('steps', false, '@org/ui-kit-react/styles')}

import { BapsSteps, type BapsStepItem } from '@org/ui-kit-react';

const items: BapsStepItem[] = [
  { label: 'Personal info' },
  { label: 'Reservation' },
  { label: 'Review' },
];`;

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example(', 'export default function Example(')}`;

// Readonly steps are server-renderable; only the stateful ones need a client.
const PLAYGROUND_REACT = `${SETUP}

export function Example() {
  return <BapsSteps model={items} activeIndex={1} aria-label="Booking progress" />;
}`;

const BASIC_REACT = `${SETUP}

export function Example() {
  return <BapsSteps model={items} aria-label="Booking progress" />;
}`;

const INTERACTIVE_REACT = `import { useState } from 'react';
${SETUP}

export function Example() {
  const [active, setActive] = useState(0);
  return (
    <BapsSteps
      model={items}
      readonly={false}
      activeIndex={active}
      onActiveIndexChange={setActive}
      aria-label="Booking progress"
    />
  );
}`;

const CONTROLLED_REACT = `import { useState } from 'react';
${SETUP.replace("import { BapsSteps,", "import { BapsButton, BapsSteps,")}

export function Example() {
  const [active, setActive] = useState(0);
  return (
    <>
      <BapsButton label="Back" severity="secondary" disabled={active === 0} onClick={() => setActive(active - 1)} />
      <BapsButton label="Next" disabled={active === 2} onClick={() => setActive(active + 1)} />
      <BapsSteps model={items} activeIndex={active} aria-label="Booking progress" />
    </>
  );
}`;

const EXAMPLE_REACT = `${setupFor('steps', false, '@org/ui-kit-react/styles')}

import { BapsSteps, type BapsStepItem } from '@org/ui-kit-react';

const volunteerSteps: BapsStepItem[] = [
  { label: 'Your details' },
  { label: 'Choose seva' },
  { label: 'Confirm' },
];

export function Example() {
  return <BapsSteps model={volunteerSteps} activeIndex={1} aria-label="Volunteer sign-up progress" />;
}`;

const ssr = (source: string) => source.replace('export function Example(', 'export default function Example(');

export const stepsSnippets: Record<string, SnippetSet> = {
  Example: {
    react: EXAMPLE_REACT,
    next: ssr(EXAMPLE_REACT),
    primeng: `<baps-steps [model]="volunteerSteps" [activeIndex]="1" />

// volunteerSteps: MenuItem[] = [
//   { label: 'Your details' },
//   { label: 'Choose seva' },
//   { label: 'Confirm' },
// ];`,
  },
  Playground: {
    react: PLAYGROUND_REACT,
    next: ssr(PLAYGROUND_REACT),
    primeng: `<baps-steps [model]="items" [activeIndex]="1" />

// ${model}`,
  },
  Basic: {
    react: BASIC_REACT,
    next: ssr(BASIC_REACT),
    primeng: `<baps-steps [model]="items" />

// ${model}`,
  },
  Interactive: {
    react: INTERACTIVE_REACT,
    next: next(INTERACTIVE_REACT),
    primeng: `<baps-steps [model]="items" [readonly]="false" [(activeIndex)]="active" />

// ${model}`,
  },
  Controlled: {
    react: CONTROLLED_REACT,
    next: next(CONTROLLED_REACT),
    primeng: `<baps-button label="Back" severity="secondary" [disabled]="active === 0" (click)="active = active - 1" />
<baps-button label="Next" [disabled]="active === 2" (click)="active = active + 1" />

<baps-steps [model]="items" [activeIndex]="active" />`,
  },
};
