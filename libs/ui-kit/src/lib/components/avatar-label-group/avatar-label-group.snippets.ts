/**
 * Framework snippets for the Avatar Label Group docs page.
 *
 * ## Inputs become classes
 *
 *   size="md"          -> baps-avatar-label-group--md   sm | md | lg | xl
 *   brand="sampark"    -> baps-sampark (or a page-wide .baps-ds-sampark)
 *
 * No Custom tab: the avatar inside is a PrimeNG wrapper in Angular (see the
 * Avatar page), so raw markup cannot claim to be this component.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('avatar-label-group', false, '@org/ui-kit-react/styles')}

import { BapsAvatarLabelGroup } from '@org/ui-kit-react';`;

const both = (body: string) => ({
  react: `${SETUP}

export function Example() {
  return (
${body}
  );
}`,
  next: `${SETUP}

/* No 'use client': a label group is markup. */
export default function Example() {
  return (
${body}
  );
}`,
});

export const avatarLabelGroupSnippets: Record<string, SnippetSet> = {
  Playground: {
    primeng: `<baps-avatar-label-group name="Nilesh Patel" supportingText="nilesh@example.org" size="md" />`,
    ...both(`    <BapsAvatarLabelGroup name="Nilesh Patel" supportingText="nilesh@example.org" size="md" />`),
  },

  Example: {
    primeng: `<div style="display:flex; flex-direction:column; gap:16px; max-width:20rem">
  <baps-avatar-label-group name="Nilesh Patel" supportingText="Parking lead" statusDot="online" />
  <baps-avatar-label-group name="Rajesh Shah" supportingText="Volunteer, gate 2" statusDot="offline" />
  <baps-avatar-label-group name="Hemant Desai" supportingText="Volunteer, gate 3" statusDot="online" />
</div>`,
    ...both(`    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '20rem' }}>
      <BapsAvatarLabelGroup name="Nilesh Patel" supportingText="Parking lead" statusDot="online" />
      <BapsAvatarLabelGroup name="Rajesh Shah" supportingText="Volunteer, gate 2" statusDot="offline" />
      <BapsAvatarLabelGroup name="Hemant Desai" supportingText="Volunteer, gate 3" statusDot="online" />
    </div>`),
  },

  Sizes: {
    primeng: `<div style="display:flex; flex-direction:column; gap:16px">
  <baps-avatar-label-group size="sm" name="Nilesh Patel" supportingText="nilesh@example.org" />
  <baps-avatar-label-group size="md" name="Nilesh Patel" supportingText="nilesh@example.org" />
  <baps-avatar-label-group size="lg" name="Nilesh Patel" supportingText="nilesh@example.org" />
  <baps-avatar-label-group size="xl" name="Nilesh Patel" supportingText="nilesh@example.org" />
</div>`,
    ...both(`    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <BapsAvatarLabelGroup key={size} size={size} name="Nilesh Patel" supportingText="nilesh@example.org" />
      ))}
    </div>`),
  },

  Status: {
    primeng: `<!-- companyImage is your mandal's logo; the story uses the BAPS mark. -->
<div style="display:flex; flex-direction:column; gap:16px">
  <baps-avatar-label-group name="Nilesh Patel" supportingText="Parking lead" statusDot="online" />
  <baps-avatar-label-group name="Nilesh Patel" supportingText="Parking lead" companyImage="/favicon.svg" />
</div>`,
    ...both(`    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <BapsAvatarLabelGroup name="Nilesh Patel" supportingText="Parking lead" statusDot="online" />
      <BapsAvatarLabelGroup name="Nilesh Patel" supportingText="Parking lead" companyImage="/favicon.svg" />
    </div>`),
  },

  Interactive: {
    primeng: `<a href="#volunteer-nilesh" style="display:inline-flex; text-decoration:none; border-radius:8px; padding:4px">
  <baps-avatar-label-group name="Nilesh Patel" supportingText="View profile" />
</a>`,
    ...both(`    <a href="#volunteer-nilesh" style={{ display: 'inline-flex', textDecoration: 'none', borderRadius: '8px', padding: '4px' }}>
      <BapsAvatarLabelGroup name="Nilesh Patel" supportingText="View profile" />
    </a>`),
  },
};
