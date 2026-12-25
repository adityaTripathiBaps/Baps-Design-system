/*
 * Route B: no Custom tab. The arcs are computed from the value (PrimeNG's
 * angle math) and the dial takes pointer and keyboard input; BapsKnob
 * already is that markup, styled by the same _knob.scss Angular uses.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('knob', false, '@org/ui-kit-react/styles')}

import { BapsKnob } from '@org/ui-kit-react';`;

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example()', 'export default function Example()')}`;

const example = (body: string, extraImport = '') => `${SETUP}${extraImport}

export function Example() {
${body}
}`;

const STATE = `\nimport { useState } from 'react';`;

const set = (react: string, primeng: string): SnippetSet => ({ react, next: next(react), primeng });

/** A controlled knob with the given extra props, and its Angular twin. */
const one = (reactProps: string, ngAttrs: string, label = 'Volume') =>
  set(
    example(
      `  const [value, setValue] = useState(50);
  return <BapsKnob ariaLabel="${label}" value={value} onValueChange={setValue}${reactProps ? ' ' + reactProps : ''} />;`,
      STATE,
    ),
    `<baps-knob ariaLabel="${label}"${ngAttrs ? ' ' + ngAttrs : ''} [(ngModel)]="value" />`,
  );

export const knobSnippets: Record<string, SnippetSet> = {
  Playground: one('min={0} max={100} step={1}', '[min]="0" [max]="100" [step]="1"'),
  Example: set(
    example(
      `  return (
    <div style={{ display: 'grid', gap: 'var(--space-2)', justifyItems: 'center', width: 'max-content' }}>
      <BapsKnob ariaLabel="Volunteer slots filled" max={50} valueTemplate="{value}/50" readOnly value={36} />
      <span>Volunteer slots filled</span>
    </div>
  );`,
    ),
    `<div style="display:grid;gap:var(--space-2);justify-items:center;width:max-content">
  <baps-knob ariaLabel="Volunteer slots filled" [max]="50" valueTemplate="{value}/50" [readonly]="true" [(ngModel)]="slotsFilled" />
  <span>Volunteer slots filled</span>
</div>`,
  ),
  Basic: one('', ''),
  MinMax: one('min={-50} max={50}', '[min]="-50" [max]="50"', 'Offset'),
  Step: one('step={10}', '[step]="10"'),
  Template: one('valueTemplate="{value}%"', 'valueTemplate="{value}%"', 'Progress'),
  Stroke: one('strokeWidth={5}', '[strokeWidth]="5"'),
  Size: one('size={200}', '[size]="200"'),
  Color: one(
    'valueColor="var(--color-mybky-blue-700)" rangeColor="var(--color-mybky-blue-100)" textColor="var(--color-mybky-blue-700)"',
    'valueColor="var(--p-primary-700)" rangeColor="var(--p-primary-100)" textColor="var(--p-primary-700)"',
  ),
  Reactive: set(
    example(
      `  const [value, setValue] = useState(0);
  return (
    <>
      <BapsKnob ariaLabel="Level" value={value} readOnly />
      <BapsButton icon={<i className="pi pi-plus" />} aria-label="Increase" disabled={value >= 100} onClick={() => setValue(value + 1)} />
      <BapsButton icon={<i className="pi pi-minus" />} aria-label="Decrease" disabled={value <= 0} onClick={() => setValue(value - 1)} />
    </>
  );`,
      `${STATE}\nimport { BapsButton } from '@org/ui-kit-react';`,
    ),
    `<baps-knob ariaLabel="Level" [(ngModel)]="value" [readonly]="true" />
<baps-button icon="pi pi-plus" ariaLabel="Increase" (click)="value = value + 1" [disabled]="value >= 100" />
<baps-button icon="pi pi-minus" ariaLabel="Decrease" (click)="value = value - 1" [disabled]="value <= 0" />`,
  ),
  ReadOnly: one('readOnly', '[readonly]="true"'),
  Disabled: one('disabled', '[disabled]="true"'),
  ReactiveForm: set(
    example(
      `  const [level, setLevel] = useState(10);
  const valid = level >= 20;
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <BapsKnob ariaLabel="Level" value={level} onValueChange={setLevel} />
      <BapsButton type="submit" disabled={!valid}>Save</BapsButton>
    </form>
  );`,
      `${STATE}\nimport { BapsButton } from '@org/ui-kit-react';`,
    ),
    `<baps-knob ariaLabel="Level" [formControl]="control" />`,
  ),
};
