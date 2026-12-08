/*
 * Route B: no Custom tab. Panels resize by dragging or the keyboard, with
 * PrimeNG's size and minimum math; BapsSplitter already is that markup,
 * styled by the same _splitter.scss Angular uses.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('splitter', false, '@org/ui-kit-react/styles')}

import { BapsSplitter } from '@org/ui-kit-react';`;

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example()', 'export default function Example()')}`;

const set = (react: string, primeng: string): SnippetSet => ({ react, next: next(react), primeng });

const CELL = `const Cell = ({ children }: { children: string }) => (
  <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-4)' }}>
    {children}
  </div>
);`;

/** React: each child is a panel. Angular: each panel is a pTemplate. */
const one = (reactProps: string, ngAttrs: string, height: string, a: string, b: string) =>
  set(
    `${SETUP}

${CELL}

export function Example() {
  return (
    <BapsSplitter style={{ height: '${height}' }}${reactProps ? ' ' + reactProps : ''}>
      <Cell>${a}</Cell>
      <Cell>${b}</Cell>
    </BapsSplitter>
  );
}`,
    `<baps-splitter style="height: ${height}"${ngAttrs ? ' ' + ngAttrs : ''}>
  <ng-template pTemplate="panel"><div class="cell">${a}</div></ng-template>
  <ng-template pTemplate="panel"><div class="cell">${b}</div></ng-template>
</baps-splitter>`,
  );

export const splitterSnippets: Record<string, SnippetSet> = {
  Playground: one(
    'layout="horizontal" gutterSize={4} step={5} panelSizes={[50, 50]} minSizes={[10, 10]}',
    'layout="horizontal" [gutterSize]="4" [step]="5" [panelSizes]="[50, 50]" [minSizes]="[10, 10]"',
    '12rem',
    'Families',
    'Visit notes',
  ),
  Horizontal: one('', '', '12rem', 'Families', 'Visit notes'),
  Size: one('panelSizes={[25, 75]} minSizes={[15, 40]}', '[panelSizes]="[25, 75]" [minSizes]="[15, 40]"', '12rem', 'Filters', 'Results'),
  Vertical: one('layout="vertical"', 'layout="vertical"', '18rem', 'Map', 'Centres'),
  Nested: set(
    `${SETUP}

${CELL}

export function Example() {
  return (
    <BapsSplitter style={{ height: '18rem' }} panelSizes={[20, 80]}>
      <Cell>Regions</Cell>
      <BapsSplitter layout="vertical" style={{ height: '100%' }} panelSizes={[40, 60]}>
        <Cell>Summary</Cell>
        <Cell>Families</Cell>
      </BapsSplitter>
    </BapsSplitter>
  );
}`,
    `<baps-splitter style="height: 18rem" [panelSizes]="[20, 80]">
  <ng-template pTemplate="panel"><div class="cell">Regions</div></ng-template>
  <ng-template pTemplate="panel">
    <baps-splitter layout="vertical" style="height: 100%" [panelSizes]="[40, 60]">
      <ng-template pTemplate="panel"><div class="cell">Summary</div></ng-template>
      <ng-template pTemplate="panel"><div class="cell">Families</div></ng-template>
    </baps-splitter>
  </ng-template>
</baps-splitter>`,
  ),
};
