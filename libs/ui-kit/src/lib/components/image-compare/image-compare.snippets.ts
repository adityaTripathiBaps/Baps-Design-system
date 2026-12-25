/**
 * Framework snippets for the ImageCompare docs page, keyed by story export name.
 *
 * React / Next: BapsImageCompare from @org/ui-kit-react, PrimeNG
 * ImageCompare's markup, styled by image-compare.css.
 *
 * Custom: the same markup. The top image is clipped at
 * --p-imagecompare-scope-x (default 50%); on the range input's `input`
 * event, write `${value}%` to that variable on .p-imagecompare. RTL is
 * mirrored by the CSS.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const DUSK = ['/images/island-dusk.jpg', 'Island at dusk'] as const;
const NIGHT = ['/images/island-night.jpg', 'Island at night'] as const;
const LABEL = 'Compare the island at dusk and at night';

const react = (extra: string, imgStyle: string, wrap?: string) => {
  const s = imgStyle ? ` style={{ ${imgStyle} }}` : '';
  const el = `<BapsImageCompare
      ariaLabel="${LABEL}"${extra}
      left={<img src="${DUSK[0]}" alt="${DUSK[1]}"${s} />}
      right={<img src="${NIGHT[0]}" alt="${NIGHT[1]}"${s} />}
    />`;
  return `${setupFor('image-compare', false, '@org/ui-kit-react/styles')}

import { BapsImageCompare } from '@org/ui-kit-react';

export function Example() {
  return (
    ${wrap ? `<div style={{ ${wrap} }}>\n      ${el.replace(/\n/g, '\n  ')}\n    </div>` : el}
  );
}`;
};

const custom = (tabindex: string, imgStyle: string, wrap?: string) => {
  const s = imgStyle ? ` style="${imgStyle}"` : '';
  const el = `<baps-image-compare>
  <div class="p-imagecompare"${tabindex} style="--p-imagecompare-scope-x: 50%">
    <img src="${DUSK[0]}" alt="${DUSK[1]}"${s}>
    <img src="${NIGHT[0]}" alt="${NIGHT[1]}"${s}>
    <input type="range" min="0" max="100" value="50" class="p-imagecompare-slider" aria-label="${LABEL}">
  </div>
</baps-image-compare>`;
  return wrap ? `<div style="${wrap}">\n  ${el.replace(/\n/g, '\n  ')}\n</div>` : el;
};

const set = (react: string, primeng: string, custom: string): SnippetSet => ({
  react,
  next: `'use client';\n\n${react.replace('export function Example()', 'export default function Example()')}`,
  primeng,
  custom,
  interactive: true,
});

const EXAMPLE_REACT = `${setupFor('image-compare', false, '@org/ui-kit-react/styles')}

import { BapsImageCompare } from '@org/ui-kit-react';

export function Example() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', maxWidth: '40rem' }}>
      <strong>Banner photo</strong>
      <BapsImageCompare
        ariaLabel="Compare the dusk and night shots"
        left={<img src="${DUSK[0]}" alt="Dusk shot" style={{ width: '100%' }} />}
        right={<img src="${NIGHT[0]}" alt="Night shot" style={{ width: '100%' }} />}
      />
      <span>Drag to compare. The shot you pick appears at the top of the event page.</span>
    </div>
  );
}`;

export const imageCompareSnippets: Record<string, SnippetSet> = {
  // The page's opening example. No custom: the Custom tab lives on the other entries.
  Example: {
    react: EXAMPLE_REACT,
    next: `'use client';\n\n${EXAMPLE_REACT.replace('export function Example()', 'export default function Example()')}`,
    primeng: `<div style="display:flex; flex-direction:column; gap:var(--space-2); max-width:40rem">
  <strong>Banner photo</strong>
  <baps-image-compare ariaLabel="Compare the dusk and night shots">
    <ng-template pTemplate="left"><img src="${DUSK[0]}" alt="Dusk shot" style="width: 100%" /></ng-template>
    <ng-template pTemplate="right"><img src="${NIGHT[0]}" alt="Night shot" style="width: 100%" /></ng-template>
  </baps-image-compare>
  <span>Drag to compare. The shot you pick appears at the top of the event page.</span>
</div>`,
    interactive: true,
  },
  Playground: set(
    react('\n      tabIndex={0}', ''),
    `<baps-image-compare ariaLabel="${LABEL}" [tabindex]="0">
  <ng-template pTemplate="left"><img src="${DUSK[0]}" alt="${DUSK[1]}" /></ng-template>
  <ng-template pTemplate="right"><img src="${NIGHT[0]}" alt="${NIGHT[1]}" /></ng-template>
</baps-image-compare>`,
    custom(' tabindex="0"', ''),
  ),
  Basic: set(
    react('', ''),
    `<baps-image-compare ariaLabel="${LABEL}">
  <ng-template pTemplate="left"><img src="${DUSK[0]}" alt="${DUSK[1]}" /></ng-template>
  <ng-template pTemplate="right"><img src="${NIGHT[0]}" alt="${NIGHT[1]}" /></ng-template>
</baps-image-compare>`,
    custom('', ''),
  ),
  Responsive: set(
    react('', "width: '100%'", "maxWidth: '24rem'"),
    `<div style="max-width: 24rem">
  <baps-image-compare ariaLabel="${LABEL}">
    <ng-template pTemplate="left"><img src="${DUSK[0]}" alt="${DUSK[1]}" style="width: 100%" /></ng-template>
    <ng-template pTemplate="right"><img src="${NIGHT[0]}" alt="${NIGHT[1]}" style="width: 100%" /></ng-template>
  </baps-image-compare>
</div>`,
    custom('', 'width: 100%', 'max-width: 24rem'),
  ),
};
