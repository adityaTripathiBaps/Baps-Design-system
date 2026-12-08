/*
 * Route B: no Custom tab. The thumb is sized and moved from the scroll
 * position, dragged with the pointer and stepped with the keyboard;
 * BapsScrollPanel already is that markup, styled by the same
 * _scroll-panel.scss Angular uses.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('scroll-panel', false, '@org/ui-kit-react/styles')}

import { BapsScrollPanel } from '@org/ui-kit-react';`;

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example()', 'export default function Example()')}`;

const set = (react: string, primeng: string): SnippetSet => ({ react, next: next(react), primeng });

const LINES = `const lines = Array.from({ length: 14 }, (_, i) => \`Visit \${i + 1}: the family was at home.\`);`;

export const scrollPanelSnippets: Record<string, SnippetSet> = {
  Playground: set(
    `${SETUP}

${LINES}

export function Example() {
  return (
    <BapsScrollPanel step={5} style={{ height: '12rem' }}>
      {lines.map((line) => <p key={line}>{line}</p>)}
    </BapsScrollPanel>
  );
}`,
    `<baps-scrollpanel [step]="5" style="height: 12rem">
  @for (line of lines; track line) { <p>{{ line }}</p> }
</baps-scrollpanel>`,
  ),
  Basic: set(
    `${SETUP}

${LINES}

export function Example() {
  return (
    <BapsScrollPanel style={{ height: '12rem' }}>
      {lines.map((line) => <p key={line}>{line}</p>)}
    </BapsScrollPanel>
  );
}`,
    `<baps-scrollpanel style="height: 12rem">
  @for (line of lines; track line) { <p>{{ line }}</p> }
</baps-scrollpanel>`,
  ),
  Methods: set(
    `${SETUP}
import { BapsButton, type BapsScrollPanelRef } from '@org/ui-kit-react';
import { useRef } from 'react';

${LINES}

export function Example() {
  const panel = useRef<BapsScrollPanelRef>(null);
  return (
    <>
      <BapsButton label="Top" severity="secondary" outlined onClick={() => panel.current?.scrollTop(0)} />
      <BapsButton label="Middle" severity="secondary" outlined onClick={() => panel.current?.scrollTop(220)} />
      <BapsScrollPanel ref={panel} style={{ height: '12rem' }}>
        {lines.map((line) => <p key={line}>{line}</p>)}
      </BapsScrollPanel>
    </>
  );
}`,
    `<baps-button label="Top" severity="secondary" [outlined]="true" (click)="sp.scrollTop(0)" />
<baps-button label="Middle" severity="secondary" [outlined]="true" (click)="sp.scrollTop(220)" />
<baps-scrollpanel #sp style="height: 12rem">
  @for (line of lines; track line) { <p>{{ line }}</p> }
</baps-scrollpanel>`,
  ),
};
