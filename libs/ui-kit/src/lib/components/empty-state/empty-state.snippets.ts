/**
 * Framework snippets for the Empty state docs page, keyed by story export.
 * The PrimeNG strings are also the story templates (plus the toolbar brand).
 *
 * No Custom tab: the examples compose baps-button and baps-avatar, which wrap
 * PrimeNG, so their live Angular source is not copyable as plain HTML.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const setup = (names: string) => `${setupFor('empty-state', false, '@org/ui-kit-react/styles')}

import { ${names} } from '@org/ui-kit-react';`;

const both = (names: string, body: string) => ({
  react: `${setup(names)}

export function Example() {
  return (
${body}
  );
}`,
  next: `${setup(names)}

/* No 'use client': an empty state is markup. */
export default function Example() {
  return (
${body}
  );
}`,
});

const ACTIONS = `  <baps-button label="Clear filters" severity="secondary" [outlined]="true" />
  <baps-button label="New sabha" icon="plus" />`;

const ACTIONS_JSX = `      <BapsButton label="Clear filters" severity="secondary" outlined />
      <BapsButton label="New sabha" icon="plus" />`;

const TEXT = `title="No sabhas scheduled" description="Plan the first sabha of the month and invite your mandal. It will show here once it is saved."`;

const TEXT_JSX = `      title="No sabhas scheduled"
      description="Plan the first sabha of the month and invite your mandal. It will show here once it is saved."`;

export const emptyStateSnippets: Record<string, SnippetSet> = {
  FeaturedIcon: {
    primeng: `<baps-empty-state icon="calendar" ${TEXT}>
${ACTIONS}
</baps-empty-state>`,
    ...both(
      'BapsButton, BapsEmptyState',
      `    <BapsEmptyState
      icon="calendar"
${TEXT_JSX}
    >
${ACTIONS_JSX}
    </BapsEmptyState>`,
    ),
  },

  Illustration: {
    primeng: `<baps-empty-state title="No donations yet" description="Contributions to Annadan Seva will appear here with their receipts.">
  <baps-illustration emptyStateMedia type="credit-card" size="md" />
  <baps-button label="Record a donation" icon="plus" />
</baps-empty-state>`,
    ...both(
      'BapsButton, BapsEmptyState, BapsIllustration',
      `    <BapsEmptyState
      title="No donations yet"
      description="Contributions to Annadan Seva will appear here with their receipts."
      media={<BapsIllustration type="credit-card" size="md" />}
    >
      <BapsButton label="Record a donation" icon="plus" />
    </BapsEmptyState>`,
    ),
  },

  FileIcon: {
    primeng: `<baps-empty-state fileType="CSV" title="No attendance file uploaded" description="Upload this week's sabha attendance as a CSV with one row per member.">
  <baps-button label="Download template" severity="secondary" [outlined]="true" />
  <baps-button label="Upload file" icon="upload" />
</baps-empty-state>`,
    ...both(
      'BapsButton, BapsEmptyState',
      `    <BapsEmptyState
      fileType="CSV"
      title="No attendance file uploaded"
      description="Upload this week's sabha attendance as a CSV with one row per member."
    >
      <BapsButton label="Download template" severity="secondary" outlined />
      <BapsButton label="Upload file" icon="upload" />
    </BapsEmptyState>`,
    ),
  },

  AvatarRing: {
    primeng: `<baps-empty-state title="No volunteers on this shift" description="Invite karyakars from your mandal to the parking seva on 8 November.">
  <div emptyStateMedia class="baps-empty-state__avatar-ring">
    <baps-avatar label="NP" size="l" shape="circle" />
    <baps-avatar label="PS" size="s" shape="circle" variant="secondary" />
    <baps-avatar label="KD" size="s" shape="circle" variant="success" />
    <baps-avatar label="RM" size="s" shape="circle" variant="warning" />
    <baps-avatar label="AJ" size="s" shape="circle" variant="info" />
    <baps-avatar label="HT" size="s" shape="circle" variant="secondary" />
    <baps-avatar label="VB" size="s" shape="circle" variant="success" />
  </div>
  <baps-button label="Invite volunteers" icon="user-plus" />
</baps-empty-state>`,
    ...both(
      'BapsAvatar, BapsButton, BapsEmptyState',
      `    <BapsEmptyState
      title="No volunteers on this shift"
      description="Invite karyakars from your mandal to the parking seva on 8 November."
      media={
        <div className="baps-empty-state__avatar-ring">
          <BapsAvatar label="NP" size="l" shape="circle" />
          {['PS', 'KD', 'RM', 'AJ', 'HT', 'VB'].map((initials) => (
            <BapsAvatar key={initials} label={initials} size="s" shape="circle" variant="secondary" />
          ))}
        </div>
      }
    >
      <BapsButton label="Invite volunteers" icon="user-plus" />
    </BapsEmptyState>`,
    ),
  },

  AvatarRow: {
    primeng: `<baps-empty-state title="No team members yet" description="Add the karyakars who run kitchen seva so they can see the rota.">
  <baps-avatargroup emptyStateMedia aria-label="Suggested karyakars">
    <baps-avatar label="NP" shape="circle" />
    <baps-avatar label="PS" shape="circle" variant="secondary" />
    <baps-avatar label="KD" shape="circle" variant="success" />
    <baps-avatar label="+4" shape="circle" variant="secondary" />
  </baps-avatargroup>
  <baps-button label="Add karyakars" icon="user-plus" />
</baps-empty-state>`,
    ...both(
      'BapsAvatar, BapsAvatarGroup, BapsButton, BapsEmptyState',
      `    <BapsEmptyState
      title="No team members yet"
      description="Add the karyakars who run kitchen seva so they can see the rota."
      media={
        <BapsAvatarGroup aria-label="Suggested karyakars">
          <BapsAvatar label="NP" shape="circle" />
          <BapsAvatar label="PS" shape="circle" variant="secondary" />
          <BapsAvatar label="KD" shape="circle" variant="success" />
          <BapsAvatar label="+4" shape="circle" variant="secondary" />
        </BapsAvatarGroup>
      }
    >
      <BapsButton label="Add karyakars" icon="user-plus" />
    </BapsEmptyState>`,
    ),
  },

  AvatarGrid: {
    primeng: `<baps-empty-state title="No mandals linked" description="Link the mandals in your region to share events and seva rotas.">
  <div emptyStateMedia class="baps-empty-state__avatar-grid">
    <baps-avatar label="BO" shape="circle" />
    <baps-avatar label="AT" shape="circle" variant="secondary" />
    <baps-avatar label="SA" shape="circle" variant="success" />
    <baps-avatar label="NA" shape="circle" variant="secondary" />
    <baps-avatar label="VA" shape="circle" variant="warning" />
    <baps-avatar label="AN" shape="circle" variant="secondary" />
  </div>
  <baps-button label="Link mandals" icon="link" />
</baps-empty-state>`,
    ...both(
      'BapsAvatar, BapsButton, BapsEmptyState',
      `    <BapsEmptyState
      title="No mandals linked"
      description="Link the mandals in your region to share events and seva rotas."
      media={
        <div className="baps-empty-state__avatar-grid">
          {['BO', 'AT', 'SA', 'NA', 'VA', 'AN'].map((initials) => (
            <BapsAvatar key={initials} label={initials} shape="circle" variant="secondary" />
          ))}
        </div>
      }
    >
      <BapsButton label="Link mandals" icon="link" />
    </BapsEmptyState>`,
    ),
  },

  PatternGrid: {
    primeng: `<baps-empty-state icon="search-2" pattern="grid" title="No karyakars found" description="No one matches “Ramesh” in Bochasan. Check the spelling or search all mandirs.">
  <baps-button label="Clear search" severity="secondary" [outlined]="true" />
  <baps-button label="Search all mandirs" />
</baps-empty-state>`,
    ...both(
      'BapsButton, BapsEmptyState',
      `    <BapsEmptyState
      icon="search-2"
      pattern="grid"
      title="No karyakars found"
      description="No one matches “Ramesh” in Bochasan. Check the spelling or search all mandirs."
    >
      <BapsButton label="Clear search" severity="secondary" outlined />
      <BapsButton label="Search all mandirs" />
    </BapsEmptyState>`,
    ),
  },

  PatternCircles: {
    primeng: `<baps-empty-state icon="notification" pattern="circles" title="No notifications" description="Seva reminders and event updates will arrive here.">
  <baps-button label="Notification settings" severity="secondary" [outlined]="true" />
</baps-empty-state>`,
    ...both(
      'BapsButton, BapsEmptyState',
      `    <BapsEmptyState
      icon="notification"
      pattern="circles"
      title="No notifications"
      description="Seva reminders and event updates will arrive here."
    >
      <BapsButton label="Notification settings" severity="secondary" outlined />
    </BapsEmptyState>`,
    ),
  },

  Sizes: {
    primeng: `<baps-empty-state size="sm" icon="calendar" ${TEXT}>
${ACTIONS}
</baps-empty-state>
<baps-empty-state size="md" icon="calendar" ${TEXT}>
${ACTIONS}
</baps-empty-state>
<baps-empty-state size="lg" icon="calendar" ${TEXT}>
${ACTIONS}
</baps-empty-state>`,
    ...both(
      'BapsButton, BapsEmptyState',
      `    <>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <BapsEmptyState
          key={size}
          size={size}
          icon="calendar"
          title="No sabhas scheduled"
          description="Plan the first sabha of the month and invite your mandal. It will show here once it is saved."
        >
${ACTIONS_JSX}
        </BapsEmptyState>
      ))}
    </>`,
    ),
  },
};
