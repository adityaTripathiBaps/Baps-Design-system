/*
 * Route B: no Custom tab. The pressed state, allowEmpty and the label swap
 * are behaviour; BapsToggleButton already is that markup, styled by the same
 * _toggle-button.scss Angular uses.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('toggle-button', false, '@org/ui-kit-react/styles')}

import { BapsToggleButton } from '@org/ui-kit-react';`;

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example()', 'export default function Example()')}`;

const example = (body: string) => `${SETUP}

export function Example() {
${body}
}`;

const one = (props: string) => example(`  return <BapsToggleButton ${props} />;`);

const set = (react: string, primeng: string): SnippetSet => ({ react, next: next(react), primeng });

export const toggleButtonSnippets: Record<string, SnippetSet> = {
  // The page's opening example: RSVP on an event card.
  Example: set(
    example(`  return (
    <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center', flexWrap: 'wrap' }}>
      <span>Yuva Sabha, 3 May 2026 at 4:00 PM</span>
      <BapsToggleButton
        onLabel="Attending"
        offLabel="Mark attending"
        onIcon="pi pi-check"
        offIcon="pi pi-calendar-plus"
      />
    </div>
  );`),
    `<span>Yuva Sabha, 3 May 2026 at 4:00 PM</span>
<baps-toggle-button [(ngModel)]="attending" onLabel="Attending" offLabel="Mark attending"
  onIcon="pi pi-check" offIcon="pi pi-calendar-plus" />`,
  ),
  Playground: set(
    one(`onLabel="On"
      offLabel="Off"
      onIcon="pi pi-check"
      offIcon="pi pi-times"
      iconPos="left"
      aria-label="Notifications"`),
    `<baps-toggle-button [(ngModel)]="checked" onLabel="On" offLabel="Off"
  onIcon="pi pi-check" offIcon="pi pi-times" iconPos="left" ariaLabel="Notifications" />`,
  ),
  Basic: set(
    one('onLabel="On" offLabel="Off" onPressedChange={(on) => console.log(on)}'),
    `<baps-toggle-button [(ngModel)]="checked" onLabel="On" offLabel="Off" />`,
  ),
  Customized: set(
    one(`onLabel="Locked"
      offLabel="Unlocked"
      onIcon="pi pi-lock"
      offIcon="pi pi-lock-open"
      aria-label="Lock"`),
    `<baps-toggle-button [(ngModel)]="checked" onLabel="Locked" offLabel="Unlocked"
  onIcon="pi pi-lock" offIcon="pi pi-lock-open" ariaLabel="Lock" />`,
  ),
  Sizes: set(
    example(`  return (
    <>
      <BapsToggleButton onLabel="On" offLabel="Off" size="small" />
      <BapsToggleButton onLabel="On" offLabel="Off" />
      <BapsToggleButton onLabel="On" offLabel="Off" size="large" />
    </>
  );`),
    `<baps-toggle-button [(ngModel)]="a" onLabel="On" offLabel="Off" size="small" />
<baps-toggle-button [(ngModel)]="b" onLabel="On" offLabel="Off" />
<baps-toggle-button [(ngModel)]="c" onLabel="On" offLabel="Off" size="large" />`,
  ),
  Invalid: set(
    example(`  const [on, setOn] = useState(false);
  return <BapsToggleButton onLabel="On" offLabel="Off" pressed={on} onPressedChange={setOn} invalid={!on} />;`).replace(
      `import { BapsToggleButton }`,
      `import { useState } from 'react';\nimport { BapsToggleButton }`,
    ),
    `<baps-toggle-button [(ngModel)]="checked" onLabel="On" offLabel="Off" [invalid]="!checked" />`,
  ),
  Disabled: set(
    one('onLabel="On" offLabel="Off" disabled'),
    `<baps-toggle-button [(ngModel)]="checked" onLabel="On" offLabel="Off" [disabled]="true" />`,
  ),
  ReactiveForm: set(
    example(`  const [accepted, setAccepted] = useState(false);
  return (
    <BapsToggleButton
      pressed={accepted}
      onPressedChange={setAccepted}
      invalid={!accepted}
      onLabel="Accepted"
      offLabel="Accept terms"
      onIcon="pi pi-check"
      offIcon="pi pi-times"
    />
  );`).replace(`import { BapsToggleButton }`, `import { useState } from 'react';\nimport { BapsToggleButton }`),
    `<baps-toggle-button [formControl]="control" onLabel="Accepted" offLabel="Accept terms"
  onIcon="pi pi-check" offIcon="pi pi-times" />`,
  ),
};
