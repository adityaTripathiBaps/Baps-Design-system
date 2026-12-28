/**
 * Framework snippets for the ButtonGroup docs page, keyed by story export name.
 *
 * Custom: a role="group" box of native .baps-button elements; the corner and
 * border rules live in button-group.css, which carries button and icon too.
 * The glyph slot is a comment: inject the registry path, as on the Button page.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('button-group', false, '@org/ui-kit-react/styles')}

import { BapsButton, BapsButtonGroup } from '@org/ui-kit-react';`;

const react = (jsx: string) => `${SETUP}

export function Example() {
  return (
${jsx}
  );
}`;

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example()', 'export default function Example()')}`;

const set = (jsx: string, primeng: string, custom: string): SnippetSet => {
  const r = react(jsx);
  return { react: r, next: next(r), primeng, custom };
};

const iconButton = (icon: string, label: string) => `  <button type="button" class="baps-button baps-button--primary">
    <baps-icon style="--baps-icon-size: 18px"><span class="baps-icon__glyph" aria-hidden="true"><!-- BAPS_ICONS['${icon}'] --></span></baps-icon>
    <span class="baps-button__label">${label}</span>
  </button>`;

const ICONS_REACT = `    <BapsButtonGroup>
      <BapsButton label="Save" icon="check" />
      <BapsButton label="Delete" icon="trash" />
      <BapsButton label="Cancel" icon="x" />
    </BapsButtonGroup>`;

const ICONS_CUSTOM = `<div role="group" class="baps-button-group">
${iconButton('check', 'Save')}
${iconButton('trash', 'Delete')}
${iconButton('x', 'Cancel')}
</div>`;

const ICONS_PRIMENG = (severity: string) => `<baps-button-group>
  <baps-button label="Save" icon="check"${severity} />
  <baps-button label="Delete" icon="trash"${severity} />
  <baps-button label="Cancel" icon="x"${severity} />
</baps-button-group>`;

const outlined = (icon: string, label: string) => `  <button type="button" class="baps-button baps-button--primary baps-button--outlined">
    <baps-icon style="--baps-icon-size: 18px"><span class="baps-icon__glyph" aria-hidden="true"><!-- BAPS_ICONS['${icon}'] --></span></baps-icon>
    <span class="baps-button__label">${label}</span>
  </button>`;

const EXAMPLE_REACT = react(`    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <span>3 registrations selected</span>
      <BapsButtonGroup>
        <BapsButton label="Approve" severity="secondary" outlined />
        <BapsButton label="Waitlist" severity="secondary" outlined />
        <BapsButton label="Decline" severity="secondary" outlined />
      </BapsButtonGroup>
    </div>`);


const seg = (label: string, pressed: boolean, icon?: string) => `  <button type="button" class="baps-button baps-button--secondary baps-button--outlined" aria-pressed="${pressed}">${icon ? `
    <baps-icon style="--baps-icon-size: 18px"><span class="baps-icon__glyph" aria-hidden="true"><!-- BAPS_ICONS['${icon}'] --></span></baps-icon>` : ''}
    <span class="baps-button__label">${label}</span>
  </button>`;

/** A segment with extra state: dot, disabled. Same markup the React button renders. */
const segWith = (label: string, pressed: boolean, opts: { dot?: boolean; disabled?: boolean } = {}) =>
  `  <button type="button" class="baps-button baps-button--secondary baps-button--outlined${opts.dot ? ' baps-button--dot' : ''}" aria-pressed="${pressed}"${opts.disabled ? ' disabled' : ''}>
    <span class="baps-button__label">${label}</span>
  </button>`;

const STATEFUL = (body: string) => `${SETUP.replace("import { BapsButton", "import { useState } from 'react';\nimport { BapsButton")}

export function Example() {
${body}
}`;

const SINGLE_REACT = STATEFUL(`  const [view, setView] = useState<'day' | 'week' | 'month'>('week');
  return (
    <BapsButtonGroup aria-label="Calendar view">
      {(['day', 'week', 'month'] as const).map((v) => (
        <BapsButton
          key={v}
          label={v[0].toUpperCase() + v.slice(1)}
          severity="secondary"
          outlined
          aria-pressed={view === v}
          onClick={() => setView(v)}
        />
      ))}
    </BapsButtonGroup>
  );`);

const MULTIPLE_REACT = STATEFUL(`  const [on, setOn] = useState({ bold: true, italic: false, underline: false });
  const toggle = (key: keyof typeof on) => setOn((s) => ({ ...s, [key]: !s[key] }));
  return (
    <BapsButtonGroup aria-label="Text formatting">
      <BapsButton icon="bold" aria-label="Bold" severity="secondary" outlined aria-pressed={on.bold} onClick={() => toggle('bold')} />
      <BapsButton icon="italic" aria-label="Italic" severity="secondary" outlined aria-pressed={on.italic} onClick={() => toggle('italic')} />
      <BapsButton icon="underline" aria-label="Underline" severity="secondary" outlined aria-pressed={on.underline} onClick={() => toggle('underline')} />
    </BapsButtonGroup>
  );`);

export const buttonGroupSnippets: Record<string, SnippetSet> = {
  // The page's opening example: a bulk-action bar. No `custom`.
  Example: {
    react: EXAMPLE_REACT,
    next: next(EXAMPLE_REACT),
    primeng: `<div style="display:flex; gap: 12px; align-items: center; flex-wrap: wrap;">
  <span>3 registrations selected</span>
  <baps-button-group>
    <baps-button label="Approve" severity="secondary" [outlined]="true" />
    <baps-button label="Waitlist" severity="secondary" [outlined]="true" />
    <baps-button label="Decline" severity="secondary" [outlined]="true" />
  </baps-button-group>
</div>`,
  },
  Playground: set(ICONS_REACT, ICONS_PRIMENG(' severity="primary"'), ICONS_CUSTOM),
  Basic: set(ICONS_REACT, ICONS_PRIMENG(''), ICONS_CUSTOM),
  Outlined: set(
    `    <BapsButtonGroup>
      <BapsButton label="Save" icon="check" outlined />
      <BapsButton label="Delete" icon="trash" outlined />
      <BapsButton label="Cancel" icon="x" outlined />
    </BapsButtonGroup>`,
    `<baps-button-group>
  <baps-button label="Save" icon="check" outlined />
  <baps-button label="Delete" icon="trash" outlined />
  <baps-button label="Cancel" icon="x" outlined />
</baps-button-group>`,
    `<div role="group" class="baps-button-group">
${outlined('check', 'Save')}
${outlined('trash', 'Delete')}
${outlined('x', 'Cancel')}
</div>`,
  ),
  MyBKYSkin: set(
`    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
      <BapsButtonGroup>
        <BapsButton label="Save" icon="check" />
        <BapsButton label="Delete" icon="trash" />
        <BapsButton label="Cancel" icon="x" />
      </BapsButtonGroup>
      <BapsButtonGroup>
        <BapsButton label="Save" severity="secondary" outlined />
        <BapsButton label="Delete" severity="secondary" outlined />
        <BapsButton label="Cancel" severity="secondary" outlined />
      </BapsButtonGroup>
    </div>`,
`<baps-button-group>
  <baps-button label="Save" icon="check" />
  <baps-button label="Delete" icon="trash" />
  <baps-button label="Cancel" icon="x" />
</baps-button-group>
<baps-button-group>
  <baps-button label="Save" severity="secondary" outlined />
  <baps-button label="Delete" severity="secondary" outlined />
  <baps-button label="Cancel" severity="secondary" outlined />
</baps-button-group>`,
`<div role="group" class="baps-button-group">
  <button type="button" class="baps-button baps-button--primary">
    <baps-icon style="--baps-icon-size: 18px"><span class="baps-icon__glyph" aria-hidden="true"><!-- BAPS_ICONS['check'] --></span></baps-icon>
    <span class="baps-button__label">Save</span>
  </button>
  <button type="button" class="baps-button baps-button--primary">
    <baps-icon style="--baps-icon-size: 18px"><span class="baps-icon__glyph" aria-hidden="true"><!-- BAPS_ICONS['trash'] --></span></baps-icon>
    <span class="baps-button__label">Delete</span>
  </button>
  <button type="button" class="baps-button baps-button--primary">
    <baps-icon style="--baps-icon-size: 18px"><span class="baps-icon__glyph" aria-hidden="true"><!-- BAPS_ICONS['x'] --></span></baps-icon>
    <span class="baps-button__label">Cancel</span>
  </button>
</div>
<div role="group" class="baps-button-group">
  <button type="button" class="baps-button baps-button--secondary baps-button--outlined">
    <span class="baps-button__label">Save</span>
  </button>
  <button type="button" class="baps-button baps-button--secondary baps-button--outlined">
    <span class="baps-button__label">Delete</span>
  </button>
  <button type="button" class="baps-button baps-button--secondary baps-button--outlined">
    <span class="baps-button__label">Cancel</span>
  </button>
</div>`,
  ),
  SamparkSkin: set(
`    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
      <BapsButtonGroup>
        <BapsButton brand="sampark" label="Save" icon="check" />
        <BapsButton brand="sampark" label="Delete" icon="trash" />
        <BapsButton brand="sampark" label="Cancel" icon="x" />
      </BapsButtonGroup>
      <BapsButtonGroup>
        <BapsButton brand="sampark" label="Save" severity="secondary" outlined />
        <BapsButton brand="sampark" label="Delete" severity="secondary" outlined />
        <BapsButton brand="sampark" label="Cancel" severity="secondary" outlined />
      </BapsButtonGroup>
    </div>`,
`<baps-button-group>
  <baps-button brand="sampark" label="Save" icon="check" />
  <baps-button brand="sampark" label="Delete" icon="trash" />
  <baps-button brand="sampark" label="Cancel" icon="x" />
</baps-button-group>
<baps-button-group>
  <baps-button brand="sampark" label="Save" severity="secondary" outlined />
  <baps-button brand="sampark" label="Delete" severity="secondary" outlined />
  <baps-button brand="sampark" label="Cancel" severity="secondary" outlined />
</baps-button-group>`,
`<!-- .baps-sampark on each button is what brand="sampark" adds. -->
<div role="group" class="baps-button-group">
  <button type="button" class="baps-button baps-sampark baps-button--primary">
    <baps-icon style="--baps-icon-size: 18px"><span class="baps-icon__glyph" aria-hidden="true"><!-- BAPS_ICONS['check'] --></span></baps-icon>
    <span class="baps-button__label">Save</span>
  </button>
  <button type="button" class="baps-button baps-sampark baps-button--primary">
    <baps-icon style="--baps-icon-size: 18px"><span class="baps-icon__glyph" aria-hidden="true"><!-- BAPS_ICONS['trash'] --></span></baps-icon>
    <span class="baps-button__label">Delete</span>
  </button>
  <button type="button" class="baps-button baps-sampark baps-button--primary">
    <baps-icon style="--baps-icon-size: 18px"><span class="baps-icon__glyph" aria-hidden="true"><!-- BAPS_ICONS['x'] --></span></baps-icon>
    <span class="baps-button__label">Cancel</span>
  </button>
</div>
<div role="group" class="baps-button-group">
  <button type="button" class="baps-button baps-sampark baps-button--secondary baps-button--outlined">
    <span class="baps-button__label">Save</span>
  </button>
  <button type="button" class="baps-button baps-sampark baps-button--secondary baps-button--outlined">
    <span class="baps-button__label">Delete</span>
  </button>
  <button type="button" class="baps-button baps-sampark baps-button--secondary baps-button--outlined">
    <span class="baps-button__label">Cancel</span>
  </button>
</div>`,
  ),
  // Untitled Current=True. aria-pressed carries the state; the style keys off it.
  Current: set(
    `    <BapsButtonGroup aria-label="Calendar view">
      <BapsButton label="Day" severity="secondary" outlined aria-pressed={false} />
      <BapsButton label="Week" severity="secondary" outlined aria-pressed={true} />
      <BapsButton label="Month" severity="secondary" outlined aria-pressed={false} />
    </BapsButtonGroup>`,
    `<baps-button-group ariaLabel="Calendar view">
  <baps-button label="Day" severity="secondary" [outlined]="true" [pressed]="false" />
  <baps-button label="Week" severity="secondary" [outlined]="true" [pressed]="true" />
  <baps-button label="Month" severity="secondary" [outlined]="true" [pressed]="false" />
</baps-button-group>`,
    `<div role="group" aria-label="Calendar view" class="baps-button-group">
${seg('Day', false)}
${seg('Week', true)}
${seg('Month', false)}
</div>`,
  ),
  // Untitled Icon=Leading / Icon=Only, one icon per item.
  Icons: set(
    `    <>
      <BapsButtonGroup aria-label="Layout">
        <BapsButton label="List" icon="list-2" severity="secondary" outlined aria-pressed={true} />
        <BapsButton label="Grid" icon="widget" severity="secondary" outlined aria-pressed={false} />
        <BapsButton label="Map" icon="map" severity="secondary" outlined aria-pressed={false} />
      </BapsButtonGroup>
      <BapsButtonGroup aria-label="Text alignment">
        <BapsButton icon="text-align-left" aria-label="Align left" severity="secondary" outlined aria-pressed={true} />
        <BapsButton icon="text-align-center" aria-label="Align centre" severity="secondary" outlined aria-pressed={false} />
        <BapsButton icon="text-align-right" aria-label="Align right" severity="secondary" outlined aria-pressed={false} />
      </BapsButtonGroup>
    </>`,
    `<baps-button-group ariaLabel="Layout">
  <baps-button label="List" icon="list-2" severity="secondary" [outlined]="true" [pressed]="true" />
  <baps-button label="Grid" icon="widget" severity="secondary" [outlined]="true" [pressed]="false" />
  <baps-button label="Map" icon="map" severity="secondary" [outlined]="true" [pressed]="false" />
</baps-button-group>
<baps-button-group ariaLabel="Text alignment">
  <baps-button icon="text-align-left" ariaLabel="Align left" severity="secondary" [outlined]="true" [pressed]="true" />
  <baps-button icon="text-align-center" ariaLabel="Align centre" severity="secondary" [outlined]="true" [pressed]="false" />
  <baps-button icon="text-align-right" ariaLabel="Align right" severity="secondary" [outlined]="true" [pressed]="false" />
</baps-button-group>`,
    `<div role="group" aria-label="Layout" class="baps-button-group">
${seg('List', true, 'list-2')}
${seg('Grid', false, 'widget')}
${seg('Map', false, 'map')}
</div>`,
  ),
  // Untitled Icon=Dot: baps-button's own dot on each segment.
  Dots: set(
    `    <BapsButtonGroup aria-label="Seva status">
      <BapsButton label="Open" severity="secondary" outlined dot aria-pressed={true} />
      <BapsButton label="Filling up" severity="secondary" outlined dot aria-pressed={false} />
      <BapsButton label="Closed" severity="secondary" outlined dot aria-pressed={false} />
    </BapsButtonGroup>`,
    `<baps-button-group ariaLabel="Seva status">
  <baps-button label="Open" severity="secondary" [outlined]="true" [dot]="true" [pressed]="true" />
  <baps-button label="Filling up" severity="secondary" [outlined]="true" [dot]="true" [pressed]="false" />
  <baps-button label="Closed" severity="secondary" [outlined]="true" [dot]="true" [pressed]="false" />
</baps-button-group>`,
    `<div role="group" aria-label="Seva status" class="baps-button-group">
${segWith('Open', true, { dot: true })}
${segWith('Filling up', false, { dot: true })}
${segWith('Closed', false, { dot: true })}
</div>`,
  ),
  // Untitled State=Disabled: the whole group, then one item.
  Disabled: set(
    `    <>
      <BapsButtonGroup aria-label="Calendar view">
        <BapsButton label="Day" severity="secondary" outlined aria-pressed={false} disabled />
        <BapsButton label="Week" severity="secondary" outlined aria-pressed={true} disabled />
        <BapsButton label="Month" severity="secondary" outlined aria-pressed={false} disabled />
      </BapsButtonGroup>
      <BapsButtonGroup aria-label="Calendar view">
        <BapsButton label="Day" severity="secondary" outlined aria-pressed={false} />
        <BapsButton label="Week" severity="secondary" outlined aria-pressed={true} />
        <BapsButton label="Month" severity="secondary" outlined aria-pressed={false} disabled />
      </BapsButtonGroup>
    </>`,
    `<!-- The whole group: every item takes [disabled]. -->
<baps-button-group ariaLabel="Calendar view">
  <baps-button label="Day" severity="secondary" [outlined]="true" [pressed]="false" [disabled]="true" />
  <baps-button label="Week" severity="secondary" [outlined]="true" [pressed]="true" [disabled]="true" />
  <baps-button label="Month" severity="secondary" [outlined]="true" [pressed]="false" [disabled]="true" />
</baps-button-group>

<!-- One item. -->
<baps-button-group ariaLabel="Calendar view">
  <baps-button label="Day" severity="secondary" [outlined]="true" [pressed]="false" />
  <baps-button label="Week" severity="secondary" [outlined]="true" [pressed]="true" />
  <baps-button label="Month" severity="secondary" [outlined]="true" [pressed]="false" [disabled]="true" />
</baps-button-group>`,
    `<div role="group" aria-label="Calendar view" class="baps-button-group">
${segWith('Day', false, { disabled: true })}
${segWith('Week', true, { disabled: true })}
${segWith('Month', false, { disabled: true })}
</div>
<div role="group" aria-label="Calendar view" class="baps-button-group">
${segWith('Day', false)}
${segWith('Week', true)}
${segWith('Month', false, { disabled: true })}
</div>`,
  ),
  // One pressed at a time; the app moves the state.
  SingleSelection: {
    react: SINGLE_REACT,
    next: next(SINGLE_REACT),
    primeng: `<!-- view is a field on your component: 'day' | 'week' | 'month'. -->
<baps-button-group ariaLabel="Calendar view">
  <baps-button label="Day" severity="secondary" [outlined]="true" [pressed]="view === 'day'" (click)="view = 'day'" />
  <baps-button label="Week" severity="secondary" [outlined]="true" [pressed]="view === 'week'" (click)="view = 'week'" />
  <baps-button label="Month" severity="secondary" [outlined]="true" [pressed]="view === 'month'" (click)="view = 'month'" />
</baps-button-group>`,
    custom: `<!-- Your script flips aria-pressed: true on the clicked segment, false on the rest. -->
<div role="group" aria-label="Calendar view" class="baps-button-group">
${seg('Day', false)}
${seg('Week', true)}
${seg('Month', false)}
</div>`,
  },
  // Independent toggles, any number pressed.
  MultipleSelection: {
    react: MULTIPLE_REACT,
    next: next(MULTIPLE_REACT),
    primeng: `<!-- bold, italic, underline are boolean fields on your component. -->
<baps-button-group ariaLabel="Text formatting">
  <baps-button icon="bold" ariaLabel="Bold" severity="secondary" [outlined]="true" [pressed]="bold" (click)="bold = !bold" />
  <baps-button icon="italic" ariaLabel="Italic" severity="secondary" [outlined]="true" [pressed]="italic" (click)="italic = !italic" />
  <baps-button icon="underline" ariaLabel="Underline" severity="secondary" [outlined]="true" [pressed]="underline" (click)="underline = !underline" />
</baps-button-group>`,
  },
};
