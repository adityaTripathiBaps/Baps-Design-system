/**
 * Framework snippets for the Section header docs page, keyed by story export.
 * The PrimeNG strings are also the story templates (plus the toolbar brand).
 *
 * No Custom tab: the header composes baps-button, which wraps PrimeNG, so its
 * live Angular source is not copyable as plain HTML.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const setup = (names: string) => `${setupFor('section-header', false, '@org/ui-kit-react/styles')}

import { ${names} } from '@org/ui-kit-react';`;

const both = (names: string, body: string, client = false) => ({
  react: `${setup(names)}

export function Example() {
  return (
${body}
  );
}`,
  next: `${client ? "'use client';\n\n" : ''}${setup(names)}

${client ? '/* Client component: the dots button has a click handler. */' : "/* No 'use client': a section header is markup. */"}
export default function Example() {
  return (
${body}
  );
}`,
});

export const sectionHeaderSnippets: Record<string, SnippetSet> = {
  WithButtons: {
    primeng: `<baps-section-header title="Seva teams" description="Who serves where this weekend." [divider]="true">
  <baps-button sectionHeaderActions label="Export" icon="download" severity="secondary" [outlined]="true" />
  <baps-button sectionHeaderActions label="Add team" icon="plus" />
</baps-section-header>`,
    ...both(
      'BapsButton, BapsSectionHeader',
      `    <BapsSectionHeader
      title="Seva teams"
      description="Who serves where this weekend."
      divider
      actions={
        <>
          <BapsButton label="Export" icon="download" severity="secondary" outlined />
          <BapsButton label="Add team" icon="plus" />
        </>
      }
    />`,
    ),
  },

  WithSearch: {
    primeng: `<baps-section-header title="Karyakars" description="86 people across 4 mandals." [divider]="true">
  <input sectionHeaderSearch bapsInputText type="search" placeholder="Search karyakars" aria-label="Search karyakars" />
</baps-section-header>`,
    ...both(
      'BapsInputText, BapsSectionHeader',
      `    <BapsSectionHeader
      title="Karyakars"
      description="86 people across 4 mandals."
      divider
      search={<BapsInputText type="search" placeholder="Search karyakars" aria-label="Search karyakars" />}
    />`,
    ),
  },

  WithButtonGroup: {
    primeng: `<baps-section-header title="Sabha attendance" description="Weekly totals, all mandirs." [divider]="true">
  <baps-button-group sectionHeaderActions ariaLabel="Period">
    <baps-button label="Week" severity="secondary" [outlined]="true" [pressed]="true" />
    <baps-button label="Month" severity="secondary" [outlined]="true" [pressed]="false" />
    <baps-button label="Year" severity="secondary" [outlined]="true" [pressed]="false" />
  </baps-button-group>
</baps-section-header>`,
    ...both(
      'BapsButton, BapsButtonGroup, BapsSectionHeader',
      `    <BapsSectionHeader
      title="Sabha attendance"
      description="Weekly totals, all mandirs."
      divider
      actions={
        <BapsButtonGroup aria-label="Period">
          <BapsButton label="Week" severity="secondary" outlined aria-pressed="true" />
          <BapsButton label="Month" severity="secondary" outlined aria-pressed="false" />
          <BapsButton label="Year" severity="secondary" outlined aria-pressed="false" />
        </BapsButtonGroup>
      }
    />`,
    ),
  },

  WithTabs: {
    primeng: `<baps-section-header title="Events" description="Festivals and sabhas this season.">
  <baps-button sectionHeaderActions label="New event" icon="plus" />
  <p-tabs sectionHeaderTabs value="upcoming">
    <!-- No tab panels here, so no aria-controls to point at -->
    <p-tablist>
      <p-tab value="upcoming" [pt]="{ root: { 'aria-controls': null } }">Upcoming</p-tab>
      <p-tab value="past" [pt]="{ root: { 'aria-controls': null } }">Past</p-tab>
      <p-tab value="drafts" [pt]="{ root: { 'aria-controls': null } }">Drafts</p-tab>
    </p-tablist>
  </p-tabs>
</baps-section-header>`,
    ...both(
      'BapsButton, BapsSectionHeader, BapsTab, BapsTabList, BapsTabs',
      `    <BapsSectionHeader
      title="Events"
      description="Festivals and sabhas this season."
      actions={<BapsButton label="New event" icon="plus" />}
      tabs={
        <BapsTabs defaultValue="upcoming">
          <BapsTabList>
            <BapsTab value="upcoming">Upcoming</BapsTab>
            <BapsTab value="past">Past</BapsTab>
            <BapsTab value="drafts">Drafts</BapsTab>
          </BapsTabList>
        </BapsTabs>
      }
    />`,
    ),
  },

  WithMenu: {
    primeng: `<baps-section-header title="Mandir details" description="Address, contacts and timings." [menu]="true" [divider]="true" />`,
    ...both(
      'BapsSectionHeader',
      `    <BapsSectionHeader
      title="Mandir details"
      description="Address, contacts and timings."
      divider
      onMenuClick={(event) => console.log('open menu at', event.currentTarget)}
    />`,
      true,
    ),
  },
};
