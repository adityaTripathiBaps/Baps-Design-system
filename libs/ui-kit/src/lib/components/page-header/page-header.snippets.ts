/**
 * Framework snippets for the Page header docs page, keyed by story export.
 * The PrimeNG strings are also the story templates (page-header.stories.ts
 * adds the toolbar brand), so the code a reader copies is the code rendered.
 *
 * No Custom tab: the header composes baps-avatar and baps-button, which wrap
 * PrimeNG, so its live Angular source is not copyable as plain HTML.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const setup = (names: string) => `${setupFor('page-header', false, '@org/ui-kit-react/styles')}

import { ${names} } from '@org/ui-kit-react';`;

const both = (names: string, body: string) => ({
  react: `${setup(names)}

export function Example() {
  return (
${body}
  );
}`,
  next: `${setup(names)}

/* No 'use client': a page header is markup. */
export default function Example() {
  return (
${body}
  );
}`,
});

const ACTIONS_JSX = `      actions={
        <>
          <BapsButton label="Share" severity="secondary" outlined />
          <BapsButton label="Add volunteer" icon="plus" />
        </>
      }`;

export const pageHeaderSnippets: Record<string, SnippetSet> = {
  Simple: {
    primeng: `<baps-page-header title="Volunteers" description="Everyone on seva for Diwali at Bochasan mandir.">
  <baps-button pageHeaderActions label="Share" severity="secondary" [outlined]="true" />
  <baps-button pageHeaderActions label="Add volunteer" icon="plus" />
</baps-page-header>`,
    ...both(
      'BapsButton, BapsPageHeader',
      `    <BapsPageHeader
      title="Volunteers"
      description="Everyone on seva for Diwali at Bochasan mandir."
${ACTIONS_JSX}
    />`,
    ),
  },

  WithSlots: {
    primeng: `<baps-page-header title="Volunteers" description="Everyone on seva for Diwali at Bochasan mandir." [divider]="true">
  <baps-breadcrumb pageHeaderBreadcrumbs [model]="[{ label: 'Mandirs', url: '#' }, { label: 'Bochasan', url: '#' }, { label: 'Volunteers' }]" />
  <input pageHeaderSearch bapsInputText type="search" placeholder="Search volunteers" aria-label="Search volunteers" />
  <baps-button pageHeaderActions label="Add volunteer" icon="plus" />
  <p-tabs pageHeaderTabs value="all">
    <!-- No tab panels here, so no aria-controls to point at -->
    <p-tablist>
      <p-tab value="all" [pt]="{ root: { 'aria-controls': null } }">All</p-tab>
      <p-tab value="parking" [pt]="{ root: { 'aria-controls': null } }">Parking</p-tab>
      <p-tab value="kitchen" [pt]="{ root: { 'aria-controls': null } }">Kitchen</p-tab>
    </p-tablist>
  </p-tabs>
</baps-page-header>`,
    ...both(
      'BapsBreadcrumb, BapsButton, BapsInputText, BapsPageHeader, BapsTab, BapsTabList, BapsTabs',
      `    <BapsPageHeader
      title="Volunteers"
      description="Everyone on seva for Diwali at Bochasan mandir."
      divider
      breadcrumbs={
        <BapsBreadcrumb model={[{ label: 'Mandirs', url: '#' }, { label: 'Bochasan', url: '#' }, { label: 'Volunteers' }]} />
      }
      search={<BapsInputText type="search" placeholder="Search volunteers" aria-label="Search volunteers" />}
      actions={<BapsButton label="Add volunteer" icon="plus" />}
      tabs={
        <BapsTabs defaultValue="all">
          <BapsTabList>
            <BapsTab value="all">All</BapsTab>
            <BapsTab value="parking">Parking</BapsTab>
            <BapsTab value="kitchen">Kitchen</BapsTab>
          </BapsTabList>
        </BapsTabs>
      }
    />`,
    ),
  },

  WithAvatar: {
    primeng: `<baps-page-header title="Nilesh Patel" description="Yuva sabha coordinator, Bochasan mandir." avatarLabel="NP">
  <baps-button pageHeaderActions label="Message" severity="secondary" [outlined]="true" />
  <baps-button pageHeaderActions label="Assign seva" />
</baps-page-header>`,
    ...both(
      'BapsButton, BapsPageHeader',
      `    <BapsPageHeader
      title="Nilesh Patel"
      description="Yuva sabha coordinator, Bochasan mandir."
      avatarLabel="NP"
      actions={
        <>
          <BapsButton label="Message" severity="secondary" outlined />
          <BapsButton label="Assign seva" />
        </>
      }
    />`,
    ),
  },

  Banner: {
    primeng: `<baps-page-header title="Diwali celebrations" description="8 November, 4:00 PM. Bochasan mandir." [banner]="true">
  <baps-button pageHeaderActions label="Share" severity="secondary" [outlined]="true" />
  <baps-button pageHeaderActions label="Register" />
</baps-page-header>`,
    ...both(
      'BapsButton, BapsPageHeader',
      `    <BapsPageHeader
      title="Diwali celebrations"
      description="8 November, 4:00 PM. Bochasan mandir."
      banner
      actions={
        <>
          <BapsButton label="Share" severity="secondary" outlined />
          <BapsButton label="Register" />
        </>
      }
    />`,
    ),
  },

  BannerWithAvatar: {
    primeng: `<baps-page-header title="Nilesh Patel" description="Yuva sabha coordinator, Bochasan mandir." [banner]="true" avatarLabel="NP">
  <baps-button pageHeaderActions label="Message" severity="secondary" [outlined]="true" />
  <baps-button pageHeaderActions label="Assign seva" />
</baps-page-header>`,
    ...both(
      'BapsButton, BapsPageHeader',
      `    <BapsPageHeader
      title="Nilesh Patel"
      description="Yuva sabha coordinator, Bochasan mandir."
      banner
      avatarLabel="NP"
      actions={
        <>
          <BapsButton label="Message" severity="secondary" outlined />
          <BapsButton label="Assign seva" />
        </>
      }
    />`,
    ),
  },

  Centered: {
    primeng: `<baps-page-header title="Seva opportunities" description="Find a way to serve at your mandir this festival season." [centered]="true">
  <baps-button pageHeaderActions label="Learn more" severity="secondary" [outlined]="true" />
  <baps-button pageHeaderActions label="Find seva" />
</baps-page-header>`,
    ...both(
      'BapsButton, BapsPageHeader',
      `    <BapsPageHeader
      title="Seva opportunities"
      description="Find a way to serve at your mandir this festival season."
      centered
      actions={
        <>
          <BapsButton label="Learn more" severity="secondary" outlined />
          <BapsButton label="Find seva" />
        </>
      }
    />`,
    ),
  },
};
