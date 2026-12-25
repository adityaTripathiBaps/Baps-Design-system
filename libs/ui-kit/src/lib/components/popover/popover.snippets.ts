/**
 * Framework snippets for the Popover docs page.
 *
 * ## Route B: no Custom tab
 *
 * The panel is positioned against its trigger at open time and appended
 * elsewhere in the document — PrimeNG's overlay in Angular, a portal in
 * `@org/ui-kit-react`. Static markup cannot reproduce a position that is
 * computed, so no Custom block is written.
 *
 * The skin ships: `popover.css` styles `.p-popover` and its arrow and
 * placement classes.
 *
 * ## A popover is not a dialog
 *
 * It does not trap focus and it does not block the page. Reach for a dialog
 * when the task must be finished before anything else; reach for a popover
 * when the content is a detail the reader can walk away from. Getting this
 * backwards is the most common misuse: a popover holding a required form
 * leaves a keyboard user able to tab straight out of it.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

/** Re-exported so the .mdx and the docs blocks keep importing it from here. */
export type { SnippetSet };

const SETUP = setupFor('popover', false, '@org/ui-kit-react/styles');

export const popoverSnippets: Record<string, SnippetSet> = {
  // The page's opening example: one event's details from a schedule.
  Example: {
    primeng: `<baps-button label="Yuva sabha" severity="secondary" [outlined]="true" (click)="op.toggle($event)" />
<baps-popover #op>
  <strong>Yuva sabha</strong>
  <p>3 May, 4:00 PM · Main hall</p>
  <baps-button label="Add to calendar" size="small" (click)="op.close()" />
</baps-popover>`,
    react: `${SETUP}

import { useRef } from 'react';
import { BapsButton, BapsPopover, type BapsPopoverRef } from '@org/ui-kit-react';

export function EventDetails() {
  const op = useRef<BapsPopoverRef>(null);

  return (
    <>
      <BapsButton severity="secondary" outlined onClick={(e) => op.current?.toggle(e)}>
        Yuva sabha
      </BapsButton>
      <BapsPopover ref={op} ariaLabel="Yuva sabha details">
        <strong>Yuva sabha</strong>
        <p>3 May, 4:00 PM · Main hall</p>
        <BapsButton size="small" onClick={() => op.current?.hide()}>
          Add to calendar
        </BapsButton>
      </BapsPopover>
    </>
  );
}`,
    next: `'use client';

${SETUP}

import { useRef } from 'react';
import { BapsButton, BapsPopover, type BapsPopoverRef } from '@org/ui-kit-react';

export default function EventDetails() {
  const op = useRef<BapsPopoverRef>(null);

  return (
    <>
      <BapsButton severity="secondary" outlined onClick={(e) => op.current?.toggle(e)}>
        Yuva sabha
      </BapsButton>
      <BapsPopover ref={op} ariaLabel="Yuva sabha details">
        <strong>Yuva sabha</strong>
        <p>3 May, 4:00 PM · Main hall</p>
        <BapsButton size="small" onClick={() => op.current?.hide()}>
          Add to calendar
        </BapsButton>
      </BapsPopover>
    </>
  );
}`,
  },

  // Trigger plus panel, opened through the ref as in Angular (#op).
  Default: {
    primeng: `<baps-button label="Details" (click)="op.toggle($event)" />
<baps-popover #op>
  <p>Last synced 4 minutes ago.</p>
</baps-popover>`,
    react: `${SETUP}

import { useRef } from 'react';
import { BapsButton, BapsPopover, type BapsPopoverRef } from '@org/ui-kit-react';

export function SyncDetails() {
  const op = useRef<BapsPopoverRef>(null);

  // Like PrimeNG's #op.toggle($event): the click event anchors the panel.
  return (
    <>
      <BapsButton severity="secondary" size="small" onClick={(e) => op.current?.toggle(e)}>
        Details
      </BapsButton>
      <BapsPopover ref={op} ariaLabel="Sync details">
        <p>Last synced 4 minutes ago.</p>
      </BapsPopover>
    </>
  );
}`,
    next: `'use client';

${SETUP}

import { useRef } from 'react';
import { BapsButton, BapsPopover, type BapsPopoverRef } from '@org/ui-kit-react';

/* 'use client': the panel is positioned at open time and portals. */
export default function SyncDetails() {
  const op = useRef<BapsPopoverRef>(null);

  // Like PrimeNG's #op.toggle($event): the click event anchors the panel.
  return (
    <>
      <BapsButton severity="secondary" size="small" onClick={(e) => op.current?.toggle(e)}>
        Details
      </BapsButton>
      <BapsPopover ref={op} ariaLabel="Sync details">
        <p>Last synced 4 minutes ago.</p>
      </BapsPopover>
    </>
  );
}`,
  },

  // The buttons close the panel themselves: a popover that stays open after its
  // own action looks broken.
  WithActions: {
    primeng: `<baps-popover #op>
  <p>Remove this karyakar from the assignment?</p>
  <baps-button label="Cancel" severity="secondary" (click)="op.close()" />
  <baps-button label="Remove" severity="danger" (click)="remove(); op.close()" />
</baps-popover>`,
    react: `${SETUP}

import { useRef } from 'react';
import { BapsButton, BapsPopover, type BapsPopoverRef } from '@org/ui-kit-react';

export function RemoveConfirm() {
  const op = useRef<BapsPopoverRef>(null);

  // Dismissing by clicking away is fine here BECAUSE walking away is the safe
  // outcome. If the destructive path were the default, this would be a dialog.
  return (
    <>
      <BapsButton severity="secondary" size="small" onClick={(e) => op.current?.toggle(e)}>
        Remove
      </BapsButton>
      <BapsPopover ref={op} ariaLabel="Remove karyakar">
        <p>Remove this karyakar from the assignment?</p>
        <BapsButton severity="secondary" size="small" onClick={() => op.current?.hide()}>
          Cancel
        </BapsButton>
        <BapsButton
          severity="danger"
          size="small"
          onClick={() => {
            console.log('removed');
            op.current?.hide();
          }}
        >
          Remove
        </BapsButton>
      </BapsPopover>
    </>
  );
}`,
    next: `'use client';

${SETUP}

import { useRef } from 'react';
import { BapsButton, BapsPopover, type BapsPopoverRef } from '@org/ui-kit-react';

/* 'use client': the panel is positioned at open time and portals. */
export default function RemoveConfirm() {
  const op = useRef<BapsPopoverRef>(null);

  // Dismissing by clicking away is fine here BECAUSE walking away is the safe
  // outcome. If the destructive path were the default, this would be a dialog.
  return (
    <>
      <BapsButton severity="secondary" size="small" onClick={(e) => op.current?.toggle(e)}>
        Remove
      </BapsButton>
      <BapsPopover ref={op} ariaLabel="Remove karyakar">
        <p>Remove this karyakar from the assignment?</p>
        <BapsButton severity="secondary" size="small" onClick={() => op.current?.hide()}>
          Cancel
        </BapsButton>
        <BapsButton
          severity="danger"
          size="small"
          onClick={() => {
            console.log('removed');
            op.current?.hide();
          }}
        >
          Remove
        </BapsButton>
      </BapsPopover>
    </>
  );
}`,
  },

  // appendTo="body" keeps a clipped parent from cutting the panel off.
  Anchoring: {
    primeng: `<baps-popover #op appendTo="body" />`,
    react: `${SETUP}

import { useRef } from 'react';
import { BapsButton, BapsPopover, type BapsPopoverRef } from '@org/ui-kit-react';

export function AnchoredPopover() {
  const op = useRef<BapsPopoverRef>(null);

  // appendTo="body" moves the panel out of a parent that clips (overflow
  // hidden, a scrolling table) while it stays positioned under its trigger.
  return (
    <>
      <BapsButton severity="secondary" size="small" onClick={(e) => op.current?.toggle(e)}>
        Open
      </BapsButton>
      <BapsPopover ref={op} appendTo="body" ariaLabel="Anchored panel">
        <p>Anchored to its trigger, outside any clipping parent.</p>
      </BapsPopover>
    </>
  );
}`,
    next: `'use client';

${SETUP}

import { useRef } from 'react';
import { BapsButton, BapsPopover, type BapsPopoverRef } from '@org/ui-kit-react';

/* 'use client': the panel is positioned at open time and portals. */
export default function AnchoredPopover() {
  const op = useRef<BapsPopoverRef>(null);

  // appendTo="body" moves the panel out of a parent that clips (overflow
  // hidden, a scrolling table) while it stays positioned under its trigger.
  return (
    <>
      <BapsButton severity="secondary" size="small" onClick={(e) => op.current?.toggle(e)}>
        Open
      </BapsButton>
      <BapsPopover ref={op} appendTo="body" ariaLabel="Anchored panel">
        <p>Anchored to its trigger, outside any clipping parent.</p>
      </BapsPopover>
    </>
  );
}`,
  },
};
