/**
 * Framework snippets for the Modal header docs page.
 *
 * `_modal-header.scss` has no `.p-*` selector, so the markup React renders is
 * the markup Angular renders: a baps-modal-header host, a media div, then a
 * text column. It also carries `.baps-modal-panel`, the dialog frame class.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('modal-header', false, '@org/ui-kit-react/styles')}

import { BapsFeaturedIcon, BapsModalHeader } from '@org/ui-kit-react';`;

const both = (body: string) => ({
  react: `${SETUP}

export function Example() {
  return (
${body}
  );
}`,
  next: `${SETUP}

/* No 'use client': a modal header is markup. */
export default function Example() {
  return (
${body}
  );
}`,
});

const header = (attrs: string, heading: string, description: string, icon: string) => `    <BapsModalHeader${attrs}
      heading="${heading}"
      description="${description}"
      media={${icon}}
    />`;

const inDialog = (react: string): SnippetSet => ({
  react,
  next: `'use client';

${react.replace('export function', 'export default function')}`,
});

export const modalHeaderSnippets: Record<string, SnippetSet> = {
  Stacked: both(
    header(
      '',
      'Unsaved changes',
      'Do you want to save or discard your changes to the volunteer roster?',
      '<BapsFeaturedIcon icon="alert-triangle" severity="warning" theme="modern" size="md" />',
    ),
  ),
  Centred: both(
    header(
      '\n      align="center"',
      'Registration confirmed',
      'We will remind you the evening before your shift.',
      '<BapsFeaturedIcon icon="check-circle" severity="success" theme="modern" size="lg" />',
    ),
  ),
  Horizontal: both(
    header(
      '\n      layout="horizontal"',
      'Delete event',
      'Delete Annakut 2026 and its seva sign-ups? This cannot be undone.',
      '<BapsFeaturedIcon icon="trash" severity="error" theme="modern" size="md" />',
    ),
  ),
  InDialog: inDialog(`${setupFor('modal-header', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsButton, BapsDialog, BapsFeaturedIcon, BapsModalHeader } from '@org/ui-kit-react';

export function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <BapsButton label="Confirm shift" severity="secondary" outlined onClick={() => setOpen(true)} />
      <BapsDialog
        visible={open}
        onVisibleChange={setOpen}
        className="baps-modal-panel"
        width="25rem"
        align="start"
        closable
        title={
          <BapsModalHeader
            heading="Seva shift confirmed"
            description="You are on the parking team for Diwali, 8 November at 4:00 PM."
            media={<BapsFeaturedIcon icon="check-circle" severity="success" theme="modern" size="md" />}
          />
        }
        footer={
          <>
            <BapsButton label="Close" severity="secondary" outlined onClick={() => setOpen(false)} />
            <BapsButton label="Add to calendar" onClick={() => setOpen(false)} />
          </>
        }
      />
    </>
  );
}`),
};
