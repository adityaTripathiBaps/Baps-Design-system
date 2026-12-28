/*
 * Route B: no Custom tab. Raw markup would need the radio inputs, the click
 * and clear behaviour and two star SVGs by hand; BapsRating already is that
 * markup, styled by the same _rating.scss Angular uses.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('rating', false, '@org/ui-kit-react/styles')}

import { BapsRating } from '@org/ui-kit-react';`;

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example()', 'export default function Example()')}`;

const example = (body: string, imports = '') => `${SETUP}${imports}

export function Example() {
${body}
}`;

const one = (props: string) =>
  example(`  return <BapsRating ${props} />;`);

const set = (react: string, primeng: string): SnippetSet => ({ react, next: next(react), primeng });

const badgeExample = (body: string) => `${setupFor('rating', false, '@org/ui-kit-react/styles')}

import { BapsRatingBadge } from '@org/ui-kit-react';

export function Example() {
${body}
}`;

const setBadge = (react: string, primeng: string): SnippetSet => ({
  react,
  next: react.replace('export function Example()', 'export default function Example()'),
  primeng,
});

export const ratingSnippets: Record<string, SnippetSet> = {
  Playground: set(
    example(
      `  const [value, setValue] = useState<number | null>(3);
  return <BapsRating stars={5} value={value} onValueChange={setValue} />;`,
      `\nimport { useState } from 'react';`,
    ),
    `<baps-rating [stars]="5" [(ngModel)]="value" />`,
  ),
  Example: set(
    example(
      `  const [value, setValue] = useState<number | null>(null);
  return (
    <div style={{ display: 'grid', gap: 'var(--space-2)', justifyItems: 'start' }}>
      <strong>How was Diwali shibir?</strong>
      <BapsRating value={value} onValueChange={setValue} />
      <small>Your answer helps the team plan next year.</small>
    </div>
  );`,
      `\nimport { useState } from 'react';`,
    ),
    `<strong>How was Diwali shibir?</strong>
<baps-rating [(ngModel)]="value" />
<small>Your answer helps the team plan next year.</small>`,
  ),
  Basic: set(
    example(
      `  const [value, setValue] = useState<number | null>(null);
  return <BapsRating value={value} onValueChange={setValue} />;`,
      `\nimport { useState } from 'react';`,
    ),
    `<baps-rating [(ngModel)]="value" />`,
  ),
  NumberOfStars: set(one('stars={10}'), `<baps-rating [stars]="10" [(ngModel)]="value" />`),
  Template: set(
    one(`onIcon={() => <i className="pi pi-heart-fill" />}
      offIcon={() => <i className="pi pi-heart" />}`),
    `<baps-rating [(ngModel)]="value">
  <ng-template pTemplate="onicon"><i class="pi pi-heart-fill"></i></ng-template>
  <ng-template pTemplate="officon"><i class="pi pi-heart"></i></ng-template>
</baps-rating>`,
  ),
  ReadOnly: set(one('defaultValue={3} readOnly'), `<baps-rating [readonly]="true" [(ngModel)]="value" />`),
  Disabled: set(one('defaultValue={3} disabled'), `<baps-rating [disabled]="true" [(ngModel)]="value" />`),
  ReactiveForm: set(
    example(
      `  const [score, setScore] = useState<number | null>(null);
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <BapsRating name="score" value={score} onValueChange={setScore} aria-label="Score" />
      <BapsButton type="submit" disabled={score == null}>Save</BapsButton>
    </form>
  );`,
      `\nimport { useState } from 'react';
import { BapsButton } from '@org/ui-kit-react';`,
    ),
    `<baps-rating [formControl]="control" />`,
  ),
  ReadOnlyHalfStar: set(
    one('value={3.5} readOnly'),
    `<baps-rating [readonly]="true" [ngModel]="3.5" />`,
  ),
  RatingBadge: setBadge(
    badgeExample(`  return (
    <>
      <BapsRatingBadge heading="Best seva app" subtitle="2,000+ reviews" />
      <BapsRatingBadge heading="Loved by volunteers" subtitle="4.5 average" rating={4.5} />
    </>
  );`),
    `<baps-rating-badge heading="Best seva app" subtitle="2,000+ reviews" />
<baps-rating-badge heading="Loved by volunteers" subtitle="4.5 average" [rating]="4.5" />`,
  ),
  RatingBadgeThemes: setBadge(
    badgeExample(`  return (
    <>
      <BapsRatingBadge theme="dark" heading="Best seva app" subtitle="2,000+ reviews" />
      <div style={{ background: 'var(--color-mybky-dark-surface-card)' }}>
        <BapsRatingBadge theme="light" heading="Best seva app" subtitle="2,000+ reviews" />
      </div>
    </>
  );`),
    `<baps-rating-badge theme="dark" heading="Best seva app" subtitle="2,000+ reviews" />
<div style="background: var(--color-mybky-dark-surface-card)">
  <baps-rating-badge theme="light" heading="Best seva app" subtitle="2,000+ reviews" />
</div>`,
  ),
};
