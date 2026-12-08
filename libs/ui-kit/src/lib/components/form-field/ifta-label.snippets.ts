/*
 * Route B: no Custom tab. The label is plain CSS over the field (position,
 * padding, colours); BapsIftaLabel already is that markup, styled by the same
 * _ifta-label.scss Angular uses.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example()', 'export default function Example()')}`;

const set = (react: string, primeng: string): SnippetSet => ({ react, next: next(react), primeng });

const setup = (names: string) => `${setupFor('form-field', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { ${names} } from '@org/ui-kit-react';`;

export const iftaLabelSnippets: Record<string, SnippetSet> = {
  Playground: set(
    `${setup('BapsIftaLabel, BapsInputText')}

export function Example() {
  const [value, setValue] = useState('');
  return (
    <BapsIftaLabel style={{ display: 'block', maxWidth: '18rem' }}>
      <BapsInputText id="ifta-play" value={value} onChange={(e) => setValue(e.target.value)} autoComplete="off" />
      <label htmlFor="ifta-play">Username</label>
    </BapsIftaLabel>
  );
}`,
    `<baps-iftalabel style="display:block;max-width:18rem">
  <input bapsInputText id="ifta-play" [(ngModel)]="value" autocomplete="off" />
  <label for="ifta-play">Username</label>
</baps-iftalabel>`,
  ),
  Basic: set(
    `${setup('BapsIftaLabel, BapsInputText')}

export function Example() {
  const [value, setValue] = useState('');
  return (
    <BapsIftaLabel style={{ display: 'block', maxWidth: '18rem' }}>
      <BapsInputText id="ifta-username" value={value} onChange={(e) => setValue(e.target.value)} autoComplete="off" />
      <label htmlFor="ifta-username">Username</label>
    </BapsIftaLabel>
  );
}`,
    `<baps-iftalabel style="display:block;max-width:18rem">
  <input bapsInputText id="ifta-username" [(ngModel)]="value" autocomplete="off" />
  <label for="ifta-username">Username</label>
</baps-iftalabel>`,
  ),
  Invalid: set(
    `${setup('BapsIftaLabel, BapsInputText')}

export function Example() {
  const [value, setValue] = useState('');
  return (
    <BapsIftaLabel style={{ display: 'block', maxWidth: '18rem' }}>
      <BapsInputText id="ifta-invalid" value={value} onChange={(e) => setValue(e.target.value)} invalid={!value} autoComplete="off" />
      <label htmlFor="ifta-invalid">Username</label>
    </BapsIftaLabel>
  );
}`,
    `<baps-iftalabel style="display:block;max-width:18rem">
  <input bapsInputText id="ifta-invalid" [(ngModel)]="value" [invalid]="!value" autocomplete="off" />
  <label for="ifta-invalid">Username</label>
</baps-iftalabel>`,
  ),
  WithSelect: set(
    `${setup('BapsIftaLabel, BapsSelect')}

const cities = ['Robbinsville', 'Edison', 'Atlanta'].map((city) => ({ label: city, value: city }));

export function Example() {
  const [value, setValue] = useState<string | null>(null);
  return (
    <BapsIftaLabel style={{ display: 'block', maxWidth: '18rem' }}>
      <BapsSelect inputId="ifta-city" ariaLabel="City" options={cities} value={value} onValueChange={(next) => setValue(next)} />
      <label htmlFor="ifta-city">City</label>
    </BapsIftaLabel>
  );
}`,
    `<baps-iftalabel style="display:block;max-width:18rem">
  <baps-select inputId="ifta-city" [options]="cities" [(ngModel)]="value" />
  <label for="ifta-city">City</label>
</baps-iftalabel>`,
  ),
};
