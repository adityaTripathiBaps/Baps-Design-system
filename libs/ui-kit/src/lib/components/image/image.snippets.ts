/**
 * Framework snippets for the Image docs page, keyed by story export name.
 *
 * React / Next: BapsImage from @org/ui-kit-react, PrimeNG Image's markup and
 * preview behaviour (mask, zoom, rotate, focus trap), styled by image.css.
 *
 * Custom: the thumbnail and the open preview as static markup. Opening,
 * zoom, rotate, Escape and the focus trap are yours to wire.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const setup = (icons = false) => `${setupFor('image', icons, '@org/ui-kit-react/styles')}

import { BapsImage } from '@org/ui-kit-react';`;

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example()', 'export default function Example()')}`;

const set = (react: string, primeng: string, custom: string): SnippetSet => ({
  react,
  next: next(react),
  primeng,
  custom,
  interactive: true,
});

const react = (props: string, icons = false) => `${setup(icons)}

export function Example() {
  return (
    <BapsImage
      ${props}
    />
  );
}`;

const EYE = `<svg class="p-image-preview-icon p-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" focusable="false"><!-- eye glyph --></svg>`;

const ACTIONS = [
  ['rotate-right', 'Rotate Right'],
  ['rotate-left', 'Rotate Left'],
  ['zoom-out', 'Zoom Out'],
  ['zoom-in', 'Zoom In'],
  ['close', 'Close'],
]
  .map(
    ([k, label]) => `      <button type="button" class="p-image-action p-image-${k}-button" aria-label="${label}">
        <svg class="p-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" focusable="false"><!-- ${k} glyph --></svg>
      </button>`,
  )
  .join('\n');

const custom = (thumb: string, alt: string, indicator = EYE, original = thumb) => `<baps-image>
  <span class="p-image p-component p-image-preview">
    <img src="${thumb}" alt="${alt}" width="250">
    <button type="button" class="p-image-preview-mask" aria-label="Zoom Image" style="width:250px">
      ${indicator}
    </button>
  </span>
</baps-image>

<!-- Open preview: append to <body>, set overflow:hidden on <body>, focus Close. -->
<div class="p-image-mask p-overlay-mask" role="dialog" aria-modal="true" style="z-index:1100">
  <div class="p-image-toolbar">
${ACTIONS}
  </div>
  <img class="p-image-original" src="${original}" alt="${alt}" style="transform: rotate(0deg) scale(1)">
</div>`;

const CANAL = ['/images/canal.jpg', 'Canal and townhouses at night'] as const;
const preview = `<baps-image src="${CANAL[0]}" alt="${CANAL[1]}" width="250" [preview]="true" />`;

const EXAMPLE_REACT = `${setup()}

export function Example() {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-4)', maxWidth: '32rem' }}>
      <BapsImage
        src="/images/coast-small.jpg"
        previewImageSrc="/images/coast.jpg"
        alt="Rocky coast at sunset beside the campsite"
        width={160}
        preview
      />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
        <strong>Site option 2: coastal campsite</strong>
        <span>Room for 120 campers. Two hours from the mandir.</span>
      </div>
    </div>
  );
}`;

export const imageSnippets: Record<string, SnippetSet> = {
  // The page's opening example. No custom: the Custom tab lives on the other entries.
  Example: {
    react: EXAMPLE_REACT,
    next: next(EXAMPLE_REACT),
    primeng: `<div style="display:flex; align-items:flex-start; gap:var(--space-4); max-width:32rem">
  <baps-image
    src="/images/coast-small.jpg"
    previewImageSrc="/images/coast.jpg"
    alt="Rocky coast at sunset beside the campsite"
    width="160"
    [preview]="true"
  />
  <div style="display:flex; flex-direction:column; gap:var(--space-1)">
    <strong>Site option 2: coastal campsite</strong>
    <span>Room for 120 campers. Two hours from the mandir.</span>
  </div>
</div>`,
    interactive: true,
  },
  Playground: set(
    react(`src="${CANAL[0]}"
      alt="${CANAL[1]}"
      width={250}
      preview`),
    preview,
    custom(...CANAL),
  ),
  Basic: {
    react: react(`src="${CANAL[0]}"
      alt="${CANAL[1]}"
      width={250}`),
    next: next(
      react(`src="${CANAL[0]}"
      alt="${CANAL[1]}"
      width={250}`),
    ),
    primeng: `<baps-image src="${CANAL[0]}" alt="${CANAL[1]}" width="250" />`,
    custom: `<baps-image>
  <span class="p-image p-component">
    <img src="${CANAL[0]}" alt="${CANAL[1]}" width="250">
  </span>
</baps-image>`,
  },
  Preview: set(
    react(`src="${CANAL[0]}"
      alt="${CANAL[1]}"
      width={250}
      preview`),
    preview,
    custom(...CANAL),
  ),
  PreviewImage: set(
    react(`src="/images/coast-small.jpg"
      previewImageSrc="/images/coast.jpg"
      alt="Rocky coast at sunset"
      width={250}
      preview`),
    `<baps-image
  src="/images/coast-small.jpg"
  previewImageSrc="/images/coast.jpg"
  alt="Rocky coast at sunset"
  width="250"
  [preview]="true"
/>`,
    custom('/images/coast-small.jpg', 'Rocky coast at sunset', EYE, '/images/coast.jpg'),
  ),
  Template: set(
    react(
      `src="/images/street.jpg"
      alt="City street under a skybridge"
      width={250}
      preview
      indicator={
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <i className="pi pi-search" aria-hidden="true" />
          View
        </span>
      }`,
      true,
    ),
    `<baps-image src="/images/street.jpg" alt="City street under a skybridge" width="250" [preview]="true">
  <ng-template pTemplate="indicator">
    <i class="pi pi-search" aria-hidden="true"></i> View
  </ng-template>
</baps-image>`,
    custom(
      '/images/street.jpg',
      'City street under a skybridge',
      `<span style="display:inline-flex;align-items:center;gap:var(--space-2)"><i class="pi pi-search" aria-hidden="true"></i>View</span>`,
    ),
  ),
};
