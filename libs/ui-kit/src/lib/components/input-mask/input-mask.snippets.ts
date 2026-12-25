/*
 * Route B: no Custom tab. BapsInputMask runs PrimeNG InputMask's own engine
 * (caret, shifting, autoClear, unmask) on the same markup, styled by the kit
 * input skin and _input-mask.scss.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example()', 'export default function Example()')}`;

const set = (react: string, primeng: string): SnippetSet => ({ react, next: next(react), primeng });

const setup = (names: string) => `${setupFor('input-mask', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { ${names} } from '@org/ui-kit-react';`;

type Field = { label: string; id: string; react: string; ng: string };

const f = (label: string, id: string, react: string, ng: string): Field => ({ label, id, react, ng });

/** One or more labelled fields, laid out as the stories are. */
const fields = (list: Field[], initial = 'null') => {
  const one = list.length === 1;
  const names = list.map((_, i) => (one ? ['value', 'setValue'] : [`v${i}`, `setV${i}`]));
  const pad = one ? '    ' : '      ';
  const reactField = (x: Field, [v, s]: string[]) =>
    [
      `${pad}<div style={{ display: 'grid', gap: 'var(--space-1)', maxWidth: '18rem' }}>`,
      `${pad}  <label htmlFor="${x.id}">${x.label}</label>`,
      `${pad}  <BapsInputMask id="${x.id}" ${x.react} value={${v}} onValueChange={(next) => ${s}(next)} />`,
      `${pad}</div>`,
    ].join('\n');
  const ngField = (x: Field, model: string) =>
    [
      `<div style="display:grid;gap:var(--space-1);max-width:18rem">`,
      `  <label for="${x.id}">${x.label}</label>`,
      `  <baps-input-mask inputId="${x.id}" ${x.ng} [(ngModel)]="${model}" />`,
      `</div>`,
    ].join('\n');
  const body = list.map((x, i) => reactField(x, names[i])).join('\n');
  return set(
    `${setup('BapsInputMask')}

export function Example() {
${names.map(([v, s]) => `  const [${v}, ${s}] = useState<string | null>(${initial});`).join('\n')}
  return (
${one ? body : `    <div style={{ display: 'grid', gap: 'var(--space-4)' }}>\n${body}\n    </div>`}
  );
}`,
    one
      ? ngField(list[0], 'value')
      : `<div style="display:grid;gap:var(--space-4)">\n${list.map((x, i) => ngField(x, 'abc'[i])).join('\n')}\n</div>`,
  );
};

const inLabel = (kind: 'Float' | 'Ifta', id: string) =>
  set(
    `${setup(`BapsInputMask, Baps${kind}Label`)}

export function Example() {
  const [value, setValue] = useState<string | null>(null);
  return (
    <Baps${kind}Label style={{ display: 'block', maxWidth: '18rem' }}>
      <BapsInputMask id="${id}" mask="999-99-9999" value={value} onValueChange={(next) => setValue(next)} />
      <label htmlFor="${id}">SSN</label>
    </Baps${kind}Label>
  );
}`,
    `<baps-${kind.toLowerCase()}label style="display:block;max-width:18rem">
  <baps-input-mask inputId="${id}" mask="999-99-9999" [(ngModel)]="value" />
  <label for="${id}">SSN</label>
</baps-${kind.toLowerCase()}label>`,
  );

const same = (attrs: string) => [attrs, attrs] as const;

export const inputMaskSnippets: Record<string, SnippetSet> = {
  Playground: fields([f('Serial', 'im-play', ...same('mask="99-999999" placeholder="99-999999"'))]),
  Example: fields([f('Mobile number', 'im-example', ...same('mask="+91 99999 99999" placeholder="+91 98765 43210"'))]),
  Basic: fields([f('Serial', 'im-basic', ...same('mask="99-999999" placeholder="99-999999"'))]),
  Mask: fields([
    f('SSN', 'im-ssn', ...same('mask="999-99-9999" placeholder="999-99-9999"')),
    f('Phone', 'im-phone', ...same('mask="(999) 999-9999" placeholder="(999) 999-9999"')),
    f('Serial number', 'im-serial', ...same('mask="a*-999-a999" placeholder="a*-999-a999"')),
  ]),
  Optional: fields([f('Phone and extension', 'im-opt', ...same('mask="(999) 999-9999? x99999" placeholder="(999) 999-9999? x99999"'))]),
  SlotChar: fields([f('Date', 'im-slot', ...same('mask="99/99/9999" slotChar="dd/mm/yyyy" placeholder="dd/mm/yyyy"'))]),
  Filled: fields([f('Serial', 'im-filled', ...same('mask="99-999999" placeholder="99-999999" variant="filled"'))]),
  FloatLabel: inLabel('Float', 'im-float'),
  IftaLabel: inLabel('Ifta', 'im-ifta'),
  Sizes: fields([
    f('Small', 'im-sm', 'mask="99-999999" placeholder="Small" pSize="small"', 'mask="99-999999" placeholder="Small" size="small"'),
    f('Normal', 'im-md', ...same('mask="99-999999" placeholder="Normal"')),
    f('Large', 'im-lg', 'mask="99-999999" placeholder="Large" pSize="large"', 'mask="99-999999" placeholder="Large" size="large"'),
  ]),
  Invalid: fields([
    f('Serial', 'im-invalid', 'mask="99-999999" placeholder="99-999999" invalid={!value}', 'mask="99-999999" placeholder="99-999999" [invalid]="!value"'),
  ]),
  Disabled: fields([
    f('Serial', 'im-disabled', 'mask="99-999999" placeholder="Disabled" disabled', 'mask="99-999999" placeholder="Disabled" [disabled]="true"'),
  ]),
  ShowClear: fields(
    [f('Serial', 'im-clear', 'mask="99-999999" placeholder="99-999999" showClear', 'mask="99-999999" placeholder="99-999999" [showClear]="true"')],
    `'12-345678'`,
  ),
  ReactiveForm: set(
    `${setup('BapsInputMask')}

export function Example() {
  const [value, setValue] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  return (
    <div style={{ display: 'grid', gap: 'var(--space-2)', maxWidth: '18rem' }}>
      <label htmlFor="im-form">SSN</label>
      <BapsInputMask
        id="im-form"
        mask="999-99-9999"
        placeholder="999-99-9999"
        required
        value={value}
        onValueChange={(next) => setValue(next)}
        onComplete={() => setDone(true)}
      />
      <code>value: {value ?? 'null'} · valid: {String(!!value)} · complete: {String(done)}</code>
    </div>
  );
}`,
    `<!-- control = new FormControl<string | null>(null, Validators.required) -->
<div style="display:grid;gap:var(--space-2);max-width:18rem">
  <label for="im-form">SSN</label>
  <baps-input-mask inputId="im-form" mask="999-99-9999" placeholder="999-99-9999" [formControl]="control" (completed)="done = true" />
  <code>value: {{ control.value ?? 'null' }} · valid: {{ control.valid }} · complete: {{ done }}</code>
</div>`,
  ),
};
