/*
 * Route B: no Custom tab. The markup repeats per event (opposite, marker,
 * connector except after the last, content); BapsTimeline already renders
 * it from `value`, styled by the same _timeline.scss Angular uses.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('timeline', false, '@org/ui-kit-react/styles')}

import { BapsTimeline } from '@org/ui-kit-react';`;

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example()', 'export default function Example()')}`;

const EVENTS = `const events = [
  { status: 'Project created', date: '12 Nov 2026', icon: 'pi pi-plus' },
  { status: 'Families assigned', date: '15 Nov 2026', icon: 'pi pi-users' },
  { status: 'Visits started', date: '18 Nov 2026', icon: 'pi pi-home' },
  { status: 'Report submitted', date: '26 Nov 2026', icon: 'pi pi-check' },
];`;

const example = (body: string, extraImport = '') => `${SETUP}${extraImport}

${EVENTS}

export function Example() {
${body}
}`;

const set = (react: string, primeng: string): SnippetSet => ({ react, next: next(react), primeng });

const CONTENT = `<ng-template pTemplate="content" let-e>{{ e.status }}</ng-template>`;

const EXAMPLE_REACT = `${SETUP}

const history = [
  { status: 'Registered as a volunteer', date: '2 April 2026' },
  { status: 'Seva assigned: parking', date: '5 April 2026' },
  { status: 'Training attended', date: '20 April 2026' },
  { status: 'Shift confirmed', date: '28 April 2026' },
];

export function Example() {
  return <BapsTimeline value={history} opposite={(e) => e.date} content={(e) => e.status} />;
}`;

export const timelineSnippets: Record<string, SnippetSet> = {
  // The page's opening example: one volunteer's history.
  Example: set(
    EXAMPLE_REACT,
    `<baps-timeline [value]="history">
  <ng-template pTemplate="opposite" let-e>{{ e.date }}</ng-template>
  ${CONTENT}
</baps-timeline>`,
  ),
  Playground: set(
    example(`  return <BapsTimeline value={events} align="left" layout="vertical" content={(e) => e.status} />;`),
    `<baps-timeline [value]="events" align="left" layout="vertical">${CONTENT}</baps-timeline>`,
  ),
  Alignment: set(
    example(`  return (
    <>
      <BapsTimeline value={events} content={(e) => e.status} />
      <BapsTimeline value={events} align="right" content={(e) => e.status} />
      <BapsTimeline value={events} align="alternate" content={(e) => e.status} />
    </>
  );`),
    `<baps-timeline [value]="events">${CONTENT}</baps-timeline>
<baps-timeline [value]="events" align="right">${CONTENT}</baps-timeline>
<baps-timeline [value]="events" align="alternate">${CONTENT}</baps-timeline>`,
  ),
  Opposite: set(
    example(`  return <BapsTimeline value={events} opposite={(e) => e.date} content={(e) => e.status} />;`),
    `<baps-timeline [value]="events">
  <ng-template pTemplate="opposite" let-e>{{ e.date }}</ng-template>
  ${CONTENT}
</baps-timeline>`,
  ),
  Template: set(
    example(
      `  return (
    <BapsTimeline
      value={events}
      align="alternate"
      marker={(e) => (
        <span className="event-marker">
          <i className={e.icon} />
        </span>
      )}
      content={(e) => (
        <BapsCard>
          <div style={{ fontWeight: 'var(--font-weight-semibold)' }}>{e.status}</div>
          <div>{e.date}</div>
        </BapsCard>
      )}
    />
  );`,
      `\nimport { BapsCard } from '@org/ui-kit-react';`,
    ),
    `<baps-timeline [value]="events" align="alternate">
  <ng-template pTemplate="marker" let-e>
    <span class="event-marker"><i [class]="e.icon"></i></span>
  </ng-template>
  <ng-template pTemplate="content" let-e>
    <baps-card>
      <div style="font-weight:600">{{ e.status }}</div>
      <div>{{ e.date }}</div>
    </baps-card>
  </ng-template>
</baps-timeline>`,
  ),
  Horizontal: set(
    example(`  return (
    <>
      <BapsTimeline value={events} layout="horizontal" align="top" content={(e) => e.status} />
      <BapsTimeline value={events} layout="horizontal" align="bottom" content={(e) => e.status} />
      <BapsTimeline
        value={events}
        layout="horizontal"
        align="alternate"
        opposite={() => '\\u00a0'}
        content={(e) => e.status}
      />
    </>
  );`),
    `<baps-timeline [value]="events" layout="horizontal" align="top">${CONTENT}</baps-timeline>
<baps-timeline [value]="events" layout="horizontal" align="bottom">${CONTENT}</baps-timeline>
<baps-timeline [value]="events" layout="horizontal" align="alternate">
  <ng-template pTemplate="opposite">&nbsp;</ng-template>
  ${CONTENT}
</baps-timeline>`,
  ),
};
