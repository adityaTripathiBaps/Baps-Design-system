/*
 * Route B: no Custom tab. keyFilter() is PrimeNG pKeyFilter's key and paste
 * checks as plain React handlers; nothing to style.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example()', 'export default function Example()')}`;

const set = (react: string, primeng: string): SnippetSet => ({ react, next: next(react), primeng });

const SETUP = `${setupFor('form-field', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsInputText, keyFilter, matchesKeyFilter, type BapsKeyFilter } from '@org/ui-kit-react';`;

const FIELD = `function Field({ label, id, filter }: { label: string; id: string; filter: BapsKeyFilter }) {
  const [value, setValue] = useState('');
  return (
    <div style={{ display: 'grid', gap: 'var(--space-1)' }}>
      <label htmlFor={id}>{label}</label>
      <BapsInputText id={id} value={value} onChange={(e) => setValue(e.target.value)} {...keyFilter(filter)} />
    </div>
  );
}`;

const GRID = `{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(14rem, 1fr))', gap: 'var(--space-4)' }`;

const ngField = (label: string, id: string, filter: string) => `  <div style="display:grid;gap:var(--space-1)">
    <label for="${id}">${label}</label>
    <input bapsInputText id="${id}" ${filter} [(ngModel)]="v['${id}']" />
  </div>`;

const presets: [string, string, string][] = [
  ['Integer', 'kf-int', 'int'],
  ['Number', 'kf-num', 'num'],
  ['Money', 'kf-money', 'money'],
  ['Hex', 'kf-hex', 'hex'],
  ['Alphabetic', 'kf-alpha', 'alpha'],
  ['Alphanumeric', 'kf-alnum', 'alphanum'],
];

export const keyFilterSnippets: Record<string, SnippetSet> = {
  Example: set(
    `${SETUP}

export function Example() {
  const [guests, setGuests] = useState('');
  return (
    <div style={{ display: 'grid', gap: 'var(--space-1)', maxWidth: '16rem' }}>
      <label htmlFor="kf-guests">Number of guests</label>
      <BapsInputText
        id="kf-guests"
        inputMode="numeric"
        aria-describedby="kf-guests-help"
        value={guests}
        onChange={(e) => setGuests(e.target.value)}
        {...keyFilter('pint')}
      />
      <small id="kf-guests-help">Include yourself.</small>
    </div>
  );
}`,
    `<div style="display:grid;gap:var(--space-1);max-width:16rem">
  <label for="kf-guests">Number of guests</label>
  <input bapsInputText id="kf-guests" bapsKeyFilter="pint" inputmode="numeric" aria-describedby="kf-guests-help" [(ngModel)]="guests" />
  <small id="kf-guests-help">Include yourself.</small>
</div>`,
  ),
  Presets: set(
    `${SETUP}

${FIELD}

export function Example() {
  return (
    <div style={${GRID}}>
${presets.map(([l, id, f]) => `      <Field label="${l}" id="${id}" filter="${f}" />`).join('\n')}
    </div>
  );
}`,
    `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(14rem,1fr));gap:var(--space-4)">
${presets.map(([l, id, f]) => ngField(l, id, `bapsKeyFilter="${f}"`)).join('\n')}
</div>`,
  ),
  Regex: set(
    `${SETUP}

${FIELD}

export function Example() {
  return (
    <div style={${GRID}}>
      <Field label="Block space" id="kf-space" filter={/^[^\\s]+$/} />
      <Field label="Block < > * !" id="kf-chars" filter={/^[^<>*!]+$/} />
    </div>
  );
}`,
    `<!-- blockSpace = /^[^\\s]+$/, blockChars = /^[^<>*!]+$/ -->
<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(14rem,1fr));gap:var(--space-4)">
${ngField('Block space', 'kf-space', '[bapsKeyFilter]="blockSpace"')}
${ngField('Block < > * !', 'kf-chars', '[bapsKeyFilter]="blockChars"')}
</div>`,
  ),
  ValidateOnly: set(
    `${SETUP}

export function Example() {
  const [value, setValue] = useState('');
  const valid = matchesKeyFilter('int', value);
  return (
    <div style={{ display: 'grid', gap: 'var(--space-2)', maxWidth: '18rem' }}>
      <label htmlFor="kf-validate">Integer (validate only)</label>
      <BapsInputText
        id="kf-validate"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        invalid={!valid}
        {...keyFilter('int', { validateOnly: true })}
      />
      <code>value: "{value}" · valid: {String(valid)}</code>
    </div>
  );
}`,
    `<!-- control = new FormControl('') -->
<div style="display:grid;gap:var(--space-2);max-width:18rem">
  <label for="kf-validate">Integer (validate only)</label>
  <input bapsInputText id="kf-validate" bapsKeyFilter="int" [validateOnly]="true" [formControl]="control" />
  <code>value: "{{ control.value }}" · valid: {{ control.valid }}</code>
</div>`,
  ),
};
