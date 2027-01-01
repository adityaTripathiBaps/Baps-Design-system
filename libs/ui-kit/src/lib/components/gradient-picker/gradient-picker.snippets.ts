/**
 * Framework snippets for the Gradient picker docs page.
 *
 *   stops / angle          -> [(stops)] [(angle)] · React stops + onStopsChange, angle + onAngleChange
 *   (cssChange)            -> the CSS string after every change · React onCssChange
 *   multiStop              -> Add stop / Remove stop, click the track to add
 *   swatches               -> swatch grid for the selected stop; empty = minimal picker
 *
 * No Custom tab yet: the stops drag and the colour panel are behaviour, so
 * the markup alone does nothing; the React port is the framework-free route.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const react = (name: string, body: string, state = '') => {
  const src = `${setupFor('gradient-picker', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsGradientPicker } from '@org/ui-kit-react';

/* Token references follow the brand and the dark scheme. */
const swatches = ['blue-100', 'blue-300', 'blue-500', 'blue-700', 'blue-900', 'mono-0', 'mono-900'].map(
  (s) => 'var(--color-mybky-' + s + ')',
);

export function ${name}() {
  ${state || 'const [css, setCss] = useState(\'\');'}
  return (
${body}
  );
}`;
  return {
    react: src,
    next: `'use client';\n\n${src.replace(`export function ${name}()`, `export default function ${name}()`)}`,
    interactive: true,
  };
};

const SWATCH_NOTE = `<!-- swatches: var(--color-…) token references, e.g. the brand ramp -->`;

export const gradientPickerSnippets: Record<string, SnippetSet> = {
  Playground: {
    ...react('GradientField', `    <BapsGradientPicker swatches={swatches} onCssChange={setCss} />`),
    primeng: `${SWATCH_NOTE}
<baps-gradient-picker [swatches]="swatches" (cssChange)="css = $event" />`,
  },
  Example: {
    ...react(
      'BannerBackground',
      `    <>
      <BapsGradientPicker ariaLabel="Banner background" swatches={swatches} defaultAngle={135} onCssChange={setCss} />
      <figure>
        <div style={{ backgroundImage: css, width: '20rem', height: '10rem', borderRadius: 'var(--radius-mybky-md)' }} />
        <figcaption>Yuva sabha banner, Sunday 5 pm, main mandir hall</figcaption>
      </figure>
    </>`,
    ),
    primeng: `${SWATCH_NOTE}
<baps-gradient-picker ariaLabel="Banner background" [swatches]="swatches" [angle]="135" (cssChange)="css = $event" />
<figure>
  <div [style.background-image]="css" style="width:20rem; height:10rem; border-radius:var(--radius-mybky-md)"></div>
  <figcaption>Yuva sabha banner, Sunday 5 pm, main mandir hall</figcaption>
</figure>`,
  },
  TwoStop: {
    ...react(
      'TwoStopGradient',
      `    <BapsGradientPicker swatches={swatches} stops={stops} onStopsChange={setStops} />`,
      `const [stops, setStops] = useState([
    { color: 'var(--color-mybky-blue-700)', position: 0 },
    { color: 'var(--color-mybky-blue-100)', position: 100 },
  ]);`,
    ),
    primeng: `${SWATCH_NOTE}
<baps-gradient-picker [swatches]="swatches" [(stops)]="stops" />`,
  },
  MultiStop: {
    ...react('MultiStopGradient', `    <BapsGradientPicker multiStop swatches={swatches} defaultAngle={45} onCssChange={setCss} />`),
    primeng: `${SWATCH_NOTE}
<baps-gradient-picker [multiStop]="true" [swatches]="swatches" [angle]="45" (cssChange)="css = $event" />`,
  },
  Types: {
    ...react('GradientTypes', `    <BapsGradientPicker showType defaultType="radial" multiStop swatches={swatches} onCssChange={setCss} />`),
    primeng: `${SWATCH_NOTE}
<baps-gradient-picker [showType]="true" [(type)]="type" [multiStop]="true" [swatches]="swatches" (cssChange)="css = $event" />`,
  },
  FreeColour: {
    ...react('FreeColourGradient', `    <BapsGradientPicker multiStop onCssChange={setCss} />`),
    primeng: `<baps-gradient-picker [multiStop]="true" (cssChange)="css = $event" />`,
  },
  Disabled: {
    ...react('DisabledGradient', `    <BapsGradientPicker disabled />`, '/* Read-only. */'),
    primeng: `<baps-gradient-picker [disabled]="true" />`,
  },
};
