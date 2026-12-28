/**
 * Framework snippets for the Tooltip docs page.
 *
 * ## Route B: no Custom tab
 *
 * Angular's is a DIRECTIVE, not a component — `[bapsTooltip]` on an existing
 * element — and the bubble itself is built by PrimeNG at hover time, appended
 * somewhere else in the document. The React one portals for the same reason.
 * There is no static markup that reproduces it, so none is written.
 *
 * The skin ships: `tooltip.css` styles `.p-tooltip`, `.p-tooltip-text`,
 * `.p-tooltip-arrow` and the four placement classes, plus the rich-card
 * classes `.baps-tooltip-title`, `.baps-tooltip-text` and
 * `.baps-tooltip-link`.
 *
 * ## A tooltip is not a description, and the difference matters
 *
 * A tooltip repeats or labels the trigger; it is not a place to hide content
 * a reader needs. If it carries something they must read, it belongs in the
 * page. If it labels an icon-only control, `aria-label` on the control is
 * what a screen reader actually uses — the tooltip is the sighted equivalent,
 * not a replacement.
 *
 * The rich card variant takes a title and a link. A link inside a tooltip is
 * only reachable if the bubble stays open while the pointer travels to it,
 * which PrimeNG handles and a hand-rolled one usually does not.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

/** Re-exported so the .mdx and the docs blocks keep importing it from here. */
export type { SnippetSet };

const SETUP = setupFor('tooltip', false, '@org/ui-kit-react/styles');

export const tooltipSnippets: Record<string, SnippetSet> = {
  // The page's opening example: icon-only actions on an event row.
  Example: {
    primeng: `<div style="display: flex; gap: 8px;">
  <baps-button icon="edit" ariaLabel="Edit event" [text]="true" severity="secondary" bapsTooltip="Edit event" />
  <baps-button icon="copy" ariaLabel="Duplicate event" [text]="true" severity="secondary" bapsTooltip="Duplicate event" />
  <baps-button icon="trash" ariaLabel="Delete event" [text]="true" severity="secondary" bapsTooltip="Delete event" />
</div>`,
    react: `${SETUP}

import { BapsButton, BapsTooltip } from '@org/ui-kit-react';

export function Example() {
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <BapsTooltip content="Edit event">
        <BapsButton icon="edit" aria-label="Edit event" severity="secondary" variant="ghost" />
      </BapsTooltip>
      <BapsTooltip content="Duplicate event">
        <BapsButton icon="copy" aria-label="Duplicate event" severity="secondary" variant="ghost" />
      </BapsTooltip>
      <BapsTooltip content="Delete event">
        <BapsButton icon="trash" aria-label="Delete event" severity="secondary" variant="ghost" />
      </BapsTooltip>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

import { BapsButton, BapsTooltip } from '@org/ui-kit-react';

export default function Example() {
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <BapsTooltip content="Edit event">
        <BapsButton icon="edit" aria-label="Edit event" severity="secondary" variant="ghost" />
      </BapsTooltip>
      <BapsTooltip content="Duplicate event">
        <BapsButton icon="copy" aria-label="Duplicate event" severity="secondary" variant="ghost" />
      </BapsTooltip>
      <BapsTooltip content="Delete event">
        <BapsButton icon="trash" aria-label="Delete event" severity="secondary" variant="ghost" />
      </BapsTooltip>
    </div>
  );
}`,
  },

  // The plain bubble: one string on an existing element.
  Default: {
    primeng: `<button bapsTooltip="Archive this project" type="button">
  Archive
</button>`,
    react: `${SETUP}

import { BapsTooltip } from '@org/ui-kit-react';

export function ArchiveButton({ onArchive }) {
  // The tooltip wraps the trigger rather than being an attribute on it,
  // because React has no directives.
  return (
    <BapsTooltip content="Archive this project">
      <button type="button" className="baps-button baps-button--secondary" onClick={onArchive}>
        <span className="baps-button__label">Archive</span>
      </button>
    </BapsTooltip>
  );
}`,
    next: `'use client';

${SETUP}

import { BapsTooltip } from '@org/ui-kit-react';

/* 'use client': the bubble is shown on hover and focus, and it portals. */
export default function ArchiveButton({ onArchive }) {
  return (
    <BapsTooltip content="Archive this project">
      <button type="button" className="baps-button baps-button--secondary" onClick={onArchive}>
        <span className="baps-button__label">Archive</span>
      </button>
    </BapsTooltip>
  );
}`,
  },

  // The rich card: a title, a line of text and a link. Sampark only.
  SamparkRichCard: {
    primeng: `<button
  type="button"
  brand="sampark"
  bapsTooltip="Only a regional admin can change this."
  tooltipTitle="Locked field"
  tooltipLinkLabel="Learn more"
>
  Centre
</button>`,
    react: `${SETUP}

import { BapsTooltip } from '@org/ui-kit-react';

export function LockedFieldHint() {
  return (
    <BapsTooltip
      brand="sampark"
      tooltipTitle="Locked field"
      content="Only a regional admin can change this."
      tooltipLinkLabel="Learn more"
    >
      {/* aria-describedby is what carries the explanation to a screen reader.
          The visible bubble is the sighted equivalent, not the accessible
          one — so the control still needs its own name. */}
      <button type="button" aria-label="Centre, locked">
        Centre
      </button>
    </BapsTooltip>
  );
}`,
    next: `'use client';

${SETUP}

import { BapsTooltip } from '@org/ui-kit-react';

/* tooltipLinkLabel is a visual cue only, in both frameworks: a tooltip
   closes when the pointer leaves the trigger, so nothing inside it can be
   clicked. Put the real "Learn more" link on the page itself. */
export default function LockedFieldHint() {
  return (
    <BapsTooltip
      brand="sampark"
      tooltipTitle="Locked field"
      content="Only a regional admin can change this."
      tooltipLinkLabel="Learn more"
    >
      <button type="button" aria-label="Centre, locked">
        Centre
      </button>
    </BapsTooltip>
  );
}`,
  },
  ArrowAlignments: {
    primeng: `<!-- Figma "Bottom left": card above, arrow 12px from its left edge -->
<baps-button label="Share" bapsTooltip="Copy the link" tooltipPosition="top" tooltipAlign="start" />`,
    react: `${SETUP}

import { BapsButton, BapsTooltip } from '@org/ui-kit-react';

/* Figma "Bottom left": card above, arrow 12px from its left edge.
   tooltipPosition picks the side, tooltipAlign (start | center | end) where
   along that edge the arrow sits. */
export function ShareHint() {
  return (
    <BapsTooltip content="Copy the link" tooltipPosition="top" tooltipAlign="start">
      <BapsButton>Share</BapsButton>
    </BapsTooltip>
  );
}`,
    next: `${SETUP}

import { BapsButton, BapsTooltip } from '@org/ui-kit-react';

/* Figma "Bottom left": card above, arrow 12px from its left edge.
   tooltipPosition picks the side, tooltipAlign (start | center | end) where
   along that edge the arrow sits. */
export default function ShareHint() {
  return (
    <BapsTooltip content="Copy the link" tooltipPosition="top" tooltipAlign="start">
      <BapsButton>Share</BapsButton>
    </BapsTooltip>
  );
}`,
  },
  UntitledVariants: {
    primeng: `<baps-button label="No arrow" bapsTooltip="Opens the seva roster" [tooltipArrow]="false" />
<baps-button label="Light" bapsTooltip="Opens the seva roster" tooltipTheme="light" />
<baps-button label="Title and text" tooltipTitle="Parking seva"
  bapsTooltip="Volunteers meet at the north gate at 4:00 PM. Bring your seva badge and a torch."
  tooltipPosition="bottom" />`,
    react: `${SETUP}

import { BapsButton, BapsTooltip } from '@org/ui-kit-react';

export function UntitledTooltips() {
  return (
    <div style={{ display: 'flex', gap: '2rem' }}>
      <BapsTooltip content="Opens the seva roster" tooltipArrow={false}>
        <BapsButton>No arrow</BapsButton>
      </BapsTooltip>
      <BapsTooltip content="Opens the seva roster" tooltipTheme="light">
        <BapsButton>Light</BapsButton>
      </BapsTooltip>
      <BapsTooltip
        tooltipTitle="Parking seva"
        content="Volunteers meet at the north gate at 4:00 PM. Bring your seva badge and a torch."
        tooltipPosition="bottom"
      >
        <BapsButton>Title and text</BapsButton>
      </BapsTooltip>
    </div>
  );
}`,
    next: `${SETUP}

import { BapsButton, BapsTooltip } from '@org/ui-kit-react';

export default function UntitledTooltips() {
  return (
    <div style={{ display: 'flex', gap: '2rem' }}>
      <BapsTooltip content="Opens the seva roster" tooltipArrow={false}>
        <BapsButton>No arrow</BapsButton>
      </BapsTooltip>
      <BapsTooltip content="Opens the seva roster" tooltipTheme="light">
        <BapsButton>Light</BapsButton>
      </BapsTooltip>
      <BapsTooltip
        tooltipTitle="Parking seva"
        content="Volunteers meet at the north gate at 4:00 PM. Bring your seva badge and a torch."
        tooltipPosition="bottom"
      >
        <BapsButton>Title and text</BapsButton>
      </BapsTooltip>
    </div>
  );
}`,
  },
};
