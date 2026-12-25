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

const AGENDA = `const agenda = [
  { time: '6:00 AM', what: 'Mangla aarti' },
  { time: '7:00 AM', what: 'Breakfast' },
  { time: '8:00 AM', what: 'Morning sabha' },
  { time: '10:00 AM', what: 'Group discussions' },
  { time: '12:30 PM', what: 'Lunch' },
  { time: '2:00 PM', what: 'Seva in teams' },
  { time: '4:00 PM', what: 'Sports' },
  { time: '6:00 PM', what: 'Evening aarti' },
  { time: '7:00 PM', what: 'Dinner' },
  { time: '8:00 PM', what: 'Closing sabha' },
];`;

export const scrollPanelSnippets: Record<string, SnippetSet> = {
  Example: set(
    `${SETUP}

${AGENDA}

export function Example() {
  return (
    <div style={{ display: 'grid', gap: 'var(--space-2)', maxWidth: '28rem' }}>
      <strong>Schedule for 3 May</strong>
      <BapsScrollPanel style={{ height: '12rem' }}>
        {agenda.map((a) => (
          <div key={a.time} style={{ display: 'flex', gap: 'var(--space-3)' }}>
            <span style={{ minWidth: '5rem' }}>{a.time}</span>
            <span>{a.what}</span>
          </div>
        ))}
      </BapsScrollPanel>
    </div>
  );
}`,
    `<strong>Schedule for 3 May</strong>
<baps-scrollpanel style="height: 12rem">
  @for (a of agenda; track a.time) {
    <div style="display:flex; gap:var(--space-3)">
      <span style="min-width:5rem">{{ a.time }}</span>
      <span>{{ a.what }}</span>
    </div>
  }
</baps-scrollpanel>`,
  ),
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
