/*
 * Route B: the docs page sets hideCustom, so the Custom tab shows a
 * parity-review note.
 *
 * This component's look is delivered by the PrimeNG preset at runtime; the
 * kit's stylesheet is a delta over it, so raw markup renders wrong while
 * looking plausible. Measured 2026-12-18: the live story DOM, with Angular removed, replayed on a
 * bare page carrying only tokens.css and the whole kit bundle, both brands. What differed:
 *
 * - icon colour: rgb(43,47,50) from the kit bundle, rgb(71,85,105) live;
 * - remove icon: 12px (14px Sampark) square from the kit bundle, 16px and
 *   radius 50% live.
 * Both come from the PrimeNG preset at runtime.
 *
 * The React component emits the same class names, so a consuming app that
 * loads the kit's CSS gets both layers.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('chip', false, '@org/ui-kit-react/styles')}

import { BapsChip } from '@org/ui-kit-react';`;

const next = (source: string) =>
  `'use client';\n\n${source.replace(
    'export function Example()',
    'export default function Example()',
  )}`;

const example = (body: string) => `${SETUP}

export function Example() {
  return ${body};
}`;

const EXAMPLE_REACT = `${SETUP}

import { useState } from 'react';

export function Example() {
  const [filters, setFilters] = useState(['Yuva Sabha', 'May 2026', 'Robbinsville']);
  return (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
      <span>Filtered by</span>
      {filters.map((filter) => (
        <BapsChip
          key={filter}
          label={filter}
          removable
          onRemove={() => setFilters((current) => current.filter((value) => value !== filter))}
        />
      ))}
    </div>
  );
}`;

export const chipSnippets: Record<string, SnippetSet> = {
  // The page's opening example: active filters above an events list.
  Example: {
    react: EXAMPLE_REACT,
    next: next(EXAMPLE_REACT),
    primeng: `<div style="display:flex; gap:0.5rem; flex-wrap:wrap; align-items:center">
  <span>Filtered by</span>
  @for (filter of filters; track filter) {
    <baps-chip [label]="filter" [removable]="true" (remove)="removeFilter(filter)" />
  }
</div>`,
  },
  Default: {
    react: example('<BapsChip label="Value" />'),
    next: next(example('<BapsChip label="Value" />')),
    primeng: `<baps-chip label="Value" />`,
  },
  WithIcon: {
    react: example('<BapsChip label="Search" icon="search-2" />'),
    next: next(example('<BapsChip label="Search" icon="search-2" />')),
    primeng: `<baps-chip label="Search" icon="pi pi-search" />`,
  },
  Removable: {
    react: example(
      '<BapsChip label="Hover or focus to remove" removable onRemove={() => undefined} />',
    ),
    next: next(
      example(
        '<BapsChip label="Hover or focus to remove" removable onRemove={() => undefined} />',
      ),
    ),
    primeng: `<baps-chip label="Hover or focus to remove" [removable]="true" (remove)="remove()" />`,
  },
  Group: {
    react: `${SETUP}

import { useState } from 'react';

export function Example() {
  const [items, setItems] = useState(['Ahmedabad', 'London', 'Nairobi']);
  return (
    <>
      {items.map((item) => (
        <BapsChip
          key={item}
          label={item}
          removable
          onRemove={() => setItems((current) => current.filter((value) => value !== item))}
        />
      ))}
    </>
  );
}`,
    next: next(`${SETUP}

import { useState } from 'react';

export function Example() {
  const [items, setItems] = useState(['Ahmedabad', 'London', 'Nairobi']);
  return (
    <>
      {items.map((item) => (
        <BapsChip
          key={item}
          label={item}
          removable
          onRemove={() => setItems((current) => current.filter((value) => value !== item))}
        />
      ))}
    </>
  );
}`),
    primeng: `<baps-chip *ngFor="let item of items" [label]="item" [removable]="true" (remove)="remove(item)" />`,
  },
  Brands: {
    react: example(`(
    <>
      <BapsChip label="MyBKY" brand="mybky" />
      <BapsChip label="Sampark" brand="sampark" />
    </>
  )`),
    next: next(
      example(`(
    <>
      <BapsChip label="MyBKY" brand="mybky" />
      <BapsChip label="Sampark" brand="sampark" />
    </>
  )`),
    ),
    primeng: `<baps-chip label="MyBKY" brand="mybky" />
<baps-chip label="Sampark" brand="sampark" />`,
  },
};
