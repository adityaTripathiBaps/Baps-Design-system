/*
 * Route B: no Custom tab. Folding needs aria-expanded / aria-controls wiring
 * and state; BapsFieldset already is that markup, styled by the same
 * _fieldset.scss Angular uses.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('fieldset', false, '@org/ui-kit-react/styles')}

import { BapsFieldset } from '@org/ui-kit-react';`;

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example()', 'export default function Example()')}`;

const TEXT = 'The Patel family joined the Robbinsville centre in 2019.';

const example = (body: string, extraImport = '') => `${SETUP}${extraImport}

export function Example() {
${body}
}`;

const set = (react: string, primeng: string): SnippetSet => ({ react, next: next(react), primeng });

export const fieldsetSnippets: Record<string, SnippetSet> = {
  Example: set(
    example(`  return (
    <BapsFieldset legend="Emergency contact" toggleable>
      <strong>Priya Patel</strong>
      <p>Spouse · +91 98765 43210</p>
    </BapsFieldset>
  );`),
    `<baps-fieldset legend="Emergency contact" [toggleable]="true">
  <strong>Priya Patel</strong>
  <p>Spouse · +91 98765 43210</p>
</baps-fieldset>`,
  ),
  Basic: set(
    example(`  return (
    <BapsFieldset legend="Family">
      <p>${TEXT}</p>
    </BapsFieldset>
  );`),
    `<baps-fieldset legend="Family">
  <p>${TEXT}</p>
</baps-fieldset>`,
  ),
  Toggleable: set(
    example(
      `  const [collapsed, setCollapsed] = useState(false);
  return (
    <BapsFieldset legend="Family" toggleable collapsed={collapsed} onCollapsedChange={setCollapsed}>
      <p>${TEXT}</p>
    </BapsFieldset>
  );`,
      `\nimport { useState } from 'react';`,
    ),
    `<baps-fieldset legend="Family" [toggleable]="true" [(collapsed)]="collapsed">
  <p>${TEXT}</p>
</baps-fieldset>`,
  ),
  Template: set(
    example(
      `  return (
    <BapsFieldset
      legend={
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <BapsAvatar label="P" shape="circle" />
          <span style={{ fontWeight: 'var(--font-weight-semibold)' }}>Patel family</span>
        </span>
      }
    >
      <p>${TEXT}</p>
    </BapsFieldset>
  );`,
      `\nimport { BapsAvatar } from '@org/ui-kit-react';`,
    ),
    `<baps-fieldset>
  <ng-template pTemplate="header">
    <baps-avatar label="P" shape="circle" />
    <span style="font-weight:600">Patel family</span>
  </ng-template>
  <p>${TEXT}</p>
</baps-fieldset>`,
  ),
};
