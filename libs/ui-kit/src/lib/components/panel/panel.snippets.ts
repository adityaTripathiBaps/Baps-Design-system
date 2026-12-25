/*
 * Route B: no Custom tab. Folding needs aria-expanded / aria-controls wiring,
 * state and a kit button; BapsPanel already is that markup, styled by the
 * same _panel.scss Angular uses.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('panel', false, '@org/ui-kit-react/styles')}

import { BapsPanel } from '@org/ui-kit-react';`;

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example()', 'export default function Example()')}`;

const TEXT = 'The Robbinsville centre holds weekly sabha on Sundays.';

const example = (body: string, extraImport = '') => `${SETUP}${extraImport}

export function Example() {
${body}
}`;

const set = (react: string, primeng: string): SnippetSet => ({ react, next: next(react), primeng });

export const panelSnippets: Record<string, SnippetSet> = {
  Example: set(
    example(
      `  return (
    <BapsPanel
      header="Arrival instructions"
      toggleable
      toggler="header"
      footer={
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <BapsButton label="Confirm attendance" size="small" />
        </div>
      }
    >
      <p>Report to the north gate by 5:30 PM on 3 May. Bring your seva badge; parking passes are at the welcome desk.</p>
    </BapsPanel>
  );`,
      `\nimport { BapsButton } from '@org/ui-kit-react';`,
    ),
    `<baps-panel header="Arrival instructions" [toggleable]="true" toggler="header">
  <p>Report to the north gate by 5:30 PM on 3 May. Bring your seva badge; parking passes are at the welcome desk.</p>
  <ng-template pTemplate="footer">
    <baps-button label="Confirm attendance" size="small" />
  </ng-template>
</baps-panel>`,
  ),
  Basic: set(
    example(`  return (
    <BapsPanel header="Robbinsville">
      <p>${TEXT}</p>
    </BapsPanel>
  );`),
    `<baps-panel header="Robbinsville">
  <p>${TEXT}</p>
</baps-panel>`,
  ),
  Toggleable: set(
    example(
      `  const [collapsed, setCollapsed] = useState(false);
  return (
    <BapsPanel header="Robbinsville" toggleable collapsed={collapsed} onCollapsedChange={setCollapsed}>
      <p>${TEXT}</p>
    </BapsPanel>
  );`,
      `\nimport { useState } from 'react';`,
    ),
    `<baps-panel header="Robbinsville" [toggleable]="true" [(collapsed)]="collapsed">
  <p>${TEXT}</p>
</baps-panel>`,
  ),
  Template: set(
    example(
      `  return (
    <BapsPanel
      toggleable
      header={
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <BapsAvatar label="R" shape="circle" />
          <span style={{ fontWeight: 'var(--font-weight-semibold)' }}>Robbinsville</span>
        </span>
      }
      icons={
        <BapsButton variant="ghost" severity="secondary" icon={<i className="pi pi-cog" />} aria-label="Settings" />
      }
      footer={
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Updated 2 hours ago</span>
          <BapsButton label="Open centre" size="small" />
        </div>
      }
    >
      <p>${TEXT}</p>
    </BapsPanel>
  );`,
      `\nimport { BapsAvatar, BapsButton } from '@org/ui-kit-react';`,
    ),
    `<baps-panel [toggleable]="true">
  <ng-template pTemplate="header">
    <baps-avatar label="R" shape="circle" />
    <span style="font-weight:600">Robbinsville</span>
  </ng-template>
  <ng-template pTemplate="icons">
    <baps-button icon="pi pi-cog" severity="secondary" [text]="true" [rounded]="true" ariaLabel="Settings" />
  </ng-template>
  <ng-template pTemplate="footer">
    <span>Updated 2 hours ago</span>
    <baps-button label="Open centre" size="small" />
  </ng-template>
  <p>${TEXT}</p>
</baps-panel>`,
  ),
};
