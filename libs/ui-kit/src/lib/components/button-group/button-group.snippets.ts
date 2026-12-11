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

const outlined = (label: string) => `  <button type="button" class="baps-button baps-button--primary baps-button--outlined">
    <span class="baps-button__label">${label}</span>
  </button>`;

export const buttonGroupSnippets: Record<string, SnippetSet> = {
  Playground: set(ICONS_REACT, ICONS_PRIMENG(' severity="primary"'), ICONS_CUSTOM),
  Basic: set(ICONS_REACT, ICONS_PRIMENG(''), ICONS_CUSTOM),
  Outlined: set(
    `    <BapsButtonGroup>
      <BapsButton label="Day" outlined />
      <BapsButton label="Week" outlined />
      <BapsButton label="Month" outlined />
    </BapsButtonGroup>`,
    `<baps-button-group>
  <baps-button label="Day" outlined />
  <baps-button label="Week" outlined />
  <baps-button label="Month" outlined />
</baps-button-group>`,
    `<div role="group" class="baps-button-group">
${outlined('Day')}
${outlined('Week')}
${outlined('Month')}
</div>`,
  ),
};
