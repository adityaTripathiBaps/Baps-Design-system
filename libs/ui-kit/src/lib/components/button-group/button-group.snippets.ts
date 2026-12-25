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
};
