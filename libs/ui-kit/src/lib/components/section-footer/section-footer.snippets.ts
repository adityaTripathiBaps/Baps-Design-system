/**
 * Framework snippets for the Section footer docs page, keyed by story export.
 * The PrimeNG strings are also the story templates (plus the toolbar brand).
 *
 * No Custom tab: the examples compose baps-button, which wraps PrimeNG, so the
 * live Angular source is not copyable as plain HTML.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const setup = (names: string) => `${setupFor('section-footer', false, '@org/ui-kit-react/styles')}

import { ${names} } from '@org/ui-kit-react';`;

const both = (names: string, body: string) => ({
  react: `${setup(names)}

export function Example() {
  return (
${body}
  );
}`,
  next: `${setup(names)}

/* No 'use client': a section footer is markup. */
export default function Example() {
  return (
${body}
  );
}`,
});

export const sectionFooterSnippets: Record<string, SnippetSet> = {
  Section: {
    primeng: `<baps-section-footer>
  <baps-button label="Cancel" severity="secondary" [outlined]="true" />
  <baps-button label="Save changes" />
</baps-section-footer>`,
    ...both(
      'BapsButton, BapsSectionFooter',
      `    <BapsSectionFooter>
      <BapsButton label="Cancel" severity="secondary" outlined />
      <BapsButton label="Save changes" />
    </BapsSectionFooter>`,
    ),
  },

  CardFooter: {
    primeng: `<baps-card padding="none">
  <div style="padding: var(--space-6)">Sabha attendance for the last 7 days.</div>
  <baps-section-footer variant="card">
    <baps-button sectionFooterStart label="View all sabhas" [link]="true" />
    <baps-button label="Export" icon="download" severity="secondary" [outlined]="true" />
  </baps-section-footer>
</baps-card>`,
    ...both(
      'BapsButton, BapsCard, BapsSectionFooter',
      `    <BapsCard padding="none">
      <div style={{ padding: 'var(--space-6)' }}>Sabha attendance for the last 7 days.</div>
      <BapsSectionFooter
        variant="card"
        start={<BapsButton label="View all sabhas" variant="link" />}
      >
        <BapsButton label="Export" icon="download" severity="secondary" outlined />
      </BapsSectionFooter>
    </BapsCard>`,
    ),
  },

  WithButtonGroup: {
    primeng: `<baps-section-footer>
  <baps-button-group sectionFooterStart ariaLabel="Pages">
    <baps-button label="Previous" icon="arrow-left" severity="secondary" [outlined]="true" />
    <baps-button label="Next" icon="arrow-right" iconPos="right" severity="secondary" [outlined]="true" />
  </baps-button-group>
  <baps-button label="Submit attendance" />
</baps-section-footer>`,
    ...both(
      'BapsButton, BapsButtonGroup, BapsSectionFooter',
      `    <BapsSectionFooter
      start={
        <BapsButtonGroup aria-label="Pages">
          <BapsButton label="Previous" icon="arrow-left" severity="secondary" outlined />
          <BapsButton label="Next" icon="arrow-right" iconPosition="right" severity="secondary" outlined />
        </BapsButtonGroup>
      }
    >
      <BapsButton label="Submit attendance" />
    </BapsSectionFooter>`,
    ),
  },

  AlignStart: {
    primeng: `<baps-section-footer align="start">
  <baps-button label="Save changes" />
  <baps-button label="Cancel" severity="secondary" [outlined]="true" />
</baps-section-footer>`,
    ...both(
      'BapsButton, BapsSectionFooter',
      `    <BapsSectionFooter align="start">
      <BapsButton label="Save changes" />
      <BapsButton label="Cancel" severity="secondary" outlined />
    </BapsSectionFooter>`,
    ),
  },
};
