/**
 * Framework snippets for the Badge Group docs page.
 *
 *   color="primary"            -> baps-badge-group--primary   primary | gray | error | warning | success
 *   size="md"                  -> baps-badge-group--md        md | lg
 *   badgePosition="leading"    -> baps-badge-group--leading   leading | trailing
 *   theme="modern"             -> baps-badge-group--modern    (light adds no class); dot = span.baps-badge-group__dot
 *   brand="sampark"            -> baps-sampark (or a page-wide .baps-ds-sampark)
 *
 * `_badge-group.scss` has no `.p-*` selector, so the Custom markup is what the
 * component renders. The arrow is a <baps-icon> whose glyph Angular injects
 * at runtime, so the Custom tab writes the SVG inline.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';
import { BAPS_ICONS } from '../icon/icon-set';

export type { SnippetSet };

const SETUP = `${setupFor('badge-group', false, '@org/ui-kit-react/styles')}

import { BapsBadgeGroup } from '@org/ui-kit-react';`;

const examples = (name: string, jsx: string): Pick<SnippetSet, 'react' | 'next'> => ({
  react: `${SETUP}

export function ${name}() {
  return (
${jsx}
  );
}`,
  next: `${SETUP}

/* No 'use client': a badge group is markup. */
export default function ${name}() {
  return (
${jsx}
  );
}`,
});

const ARROW = (px: number) =>
  `<baps-icon class="baps-badge-group__arrow" style="--baps-icon-size: ${px}px"><span class="baps-icon__glyph" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" focusable="false">${BAPS_ICONS['arrow-right']}</svg></span></baps-icon>`;

export const badgeGroupSnippets: Record<string, SnippetSet> = {
  Playground: {
    primeng: `<baps-badge-group badge="New" message="Volunteer sign-up is open for the Diwali shibir" [arrow]="true" />`,
    custom: `<baps-badge-group class="baps-badge-group--primary baps-badge-group--md baps-badge-group--leading">
  <span class="baps-badge-group__badge">New</span>
  <span class="baps-badge-group__content">
    <span class="baps-badge-group__message">Volunteer sign-up is open for the Diwali shibir</span>
    ${ARROW(16)}
  </span>
</baps-badge-group>`,
    ...examples(
      'SignUpNews',
      `    <BapsBadgeGroup badge="New" message="Volunteer sign-up is open for the Diwali shibir" arrow />`,
    ),
  },
  Example: {
    primeng: `<a href="/shibir/app" style="text-decoration:none">
  <baps-badge-group badge="New" message="Seat passes are now in the Shibir app" [arrow]="true" />
</a>
<h2>Diwali shibir 2026</h2>`,
    ...examples(
      'ShibirHeader',
      `    <>
      <a href="/shibir/app" style={{ textDecoration: 'none' }}>
        <BapsBadgeGroup badge="New" message="Seat passes are now in the Shibir app" arrow />
      </a>
      <h2>Diwali shibir 2026</h2>
    </>`,
    ),
  },
  Leading: {
    primeng: `<baps-badge-group badge="New" message="Volunteer sign-up is open" />
<baps-badge-group badge="New" message="Volunteer sign-up is open" [arrow]="true" />`,
    ...examples(
      'LeadingBadge',
      `    <>
      <BapsBadgeGroup badge="New" message="Volunteer sign-up is open" />
      <BapsBadgeGroup badge="New" message="Volunteer sign-up is open" arrow />
    </>`,
    ),
  },
  Trailing: {
    primeng: `<baps-badge-group badge="Read more" message="Sabha timings have changed" badgePosition="trailing" />
<baps-badge-group badge="Read more" message="Sabha timings have changed" badgePosition="trailing" [arrow]="true" />`,
    custom: `<baps-badge-group class="baps-badge-group--primary baps-badge-group--md baps-badge-group--trailing">
  <span class="baps-badge-group__message">Sabha timings have changed</span>
  <span class="baps-badge-group__badge">Read more ${ARROW(12)}</span>
</baps-badge-group>`,
    ...examples(
      'TrailingBadge',
      `    <>
      <BapsBadgeGroup badge="Read more" message="Sabha timings have changed" badgePosition="trailing" />
      <BapsBadgeGroup badge="Read more" message="Sabha timings have changed" badgePosition="trailing" arrow />
    </>`,
    ),
  },
  Colors: {
    primeng: `<baps-badge-group color="primary" badge="New" message="Volunteer sign-up is open" [arrow]="true" />
<baps-badge-group color="gray" badge="Note" message="The office is closed on Sunday" [arrow]="true" />
<baps-badge-group color="error" badge="Error" message="Payment could not be completed" [arrow]="true" />
<baps-badge-group color="warning" badge="Reminder" message="Registration closes on Friday" [arrow]="true" />
<baps-badge-group color="success" badge="Done" message="Your seat pass is confirmed" [arrow]="true" />`,
    ...examples(
      'BadgeGroupColors',
      `    <>
      <BapsBadgeGroup color="primary" badge="New" message="Volunteer sign-up is open" arrow />
      <BapsBadgeGroup color="gray" badge="Note" message="The office is closed on Sunday" arrow />
      <BapsBadgeGroup color="error" badge="Error" message="Payment could not be completed" arrow />
      <BapsBadgeGroup color="warning" badge="Reminder" message="Registration closes on Friday" arrow />
      <BapsBadgeGroup color="success" badge="Done" message="Your seat pass is confirmed" arrow />
    </>`,
    ),
  },
  Sizes: {
    primeng: `<baps-badge-group size="md" badge="New" message="Volunteer sign-up is open" [arrow]="true" />
<baps-badge-group size="lg" badge="New" message="Volunteer sign-up is open" [arrow]="true" />`,
    ...examples(
      'BadgeGroupSizes',
      `    <>
      <BapsBadgeGroup size="md" badge="New" message="Volunteer sign-up is open" arrow />
      <BapsBadgeGroup size="lg" badge="New" message="Volunteer sign-up is open" arrow />
    </>`,
    ),
  },
  Modern: {
    primeng: `<baps-badge-group theme="modern" color="success" badge="Live" message="Sabha is streaming now" [arrow]="true" />
<baps-badge-group theme="modern" color="success" badge="Watch" message="Sabha is streaming now" badgePosition="trailing" [arrow]="true" />
<baps-badge-group theme="modern" size="lg" badge="New" message="Volunteer sign-up is open" [arrow]="true" />`,
    ...examples(
      'ModernBadgeGroups',
      `    <>
      <BapsBadgeGroup theme="modern" color="success" badge="Live" message="Sabha is streaming now" arrow />
      <BapsBadgeGroup theme="modern" color="success" badge="Watch" message="Sabha is streaming now" badgePosition="trailing" arrow />
      <BapsBadgeGroup theme="modern" size="lg" badge="New" message="Volunteer sign-up is open" arrow />
    </>`,
    ),
  },
};
