/**
 * Framework snippets for the Sidebar card docs page.
 *
 *   heading / text / progress / image     -> same props in React
 *   [bapsSidebarCardMedia]                -> React media
 *   [bapsSidebarCardActions]              -> React actions
 *   default slot                          -> React children
 *   [dismissible] + (dismissed)           -> React onDismiss
 *   tone / layout                         -> baps-sidebar-card--default|brand|outline, --stack|row
 *
 * No Custom tab yet: the card composes kit buttons, progress bar and close
 * button, so its markup is generated from the React port once it is
 * exported, by tools/gen-custom-snippets.mjs.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const PHOTO = 'https://primefaces.org/cdn/primeng/images/demo/avatar/asiyajavayant.png';
const IMAGE = 'https://picsum.photos/id/1040/600/300';

const react = (name: string, imports: string, jsx: string, client = false) => {
  const src = `${setupFor('sidebar-card', false, '@org/ui-kit-react/styles')}

import { ${imports} } from '@org/ui-kit-react';

export function ${name}() {
  return (
${jsx}
  );
}`;
  return {
    react: src,
    next: client
      ? `'use client';\n\n${src.replace(`export function ${name}()`, `export default function ${name}()`)}`
      : `${src.replace(`export function ${name}()`, `export default function ${name}()`)}`,
  };
};

export const sidebarCardSnippets: Record<string, SnippetSet> = {
  Playground: {
    ...react(
      'UsageCard',
      'BapsSidebarCard',
      `    <BapsSidebarCard heading="Seva hours used" text="Your team has used 80% of this month's volunteer hours." progress={80} />`,
    ),
    primeng: `<baps-sidebar-card heading="Seva hours used" text="Your team has used 80% of this month's volunteer hours." [progress]="80" />`,
  },
  Usage: {
    ...react(
      'UsageCard',
      'BapsButton, BapsSidebarCard',
      `    <BapsSidebarCard
      heading="Seva hours used"
      text="Your team has used 80% of this month's volunteer hours."
      progress={80}
      onDismiss={() => hideCard()}
      actions={<>
        <BapsButton variant="link" severity="secondary" label="Dismiss" onClick={() => hideCard()} />
        <BapsButton variant="link" label="View report" />
      </>}
    />`,
      true,
    ),
    primeng: `<baps-sidebar-card heading="Seva hours used" text="Your team has used 80% of this month's volunteer hours." [progress]="80" [dismissible]="true" (dismissed)="hideCard()">
  <div bapsSidebarCardActions>
    <baps-button [link]="true" severity="secondary" label="Dismiss" (click)="hideCard()" />
    <baps-button [link]="true" label="View report" />
  </div>
</baps-sidebar-card>`,
    interactive: true,
  },
  Upgrade: {
    ...react(
      'SeatsCard',
      'BapsButton, BapsSidebarCard',
      `    <BapsSidebarCard
      tone="brand"
      heading="Volunteer seats nearly full"
      text="Your mandir has used 18 of 20 seats. Ask the admin team for more before the shibir."
      actions={<BapsButton variant="link" label="Request more seats" />}
    />`,
    ),
    primeng: `<baps-sidebar-card tone="brand" heading="Volunteer seats nearly full" text="Your mandir has used 18 of 20 seats. Ask the admin team for more before the shibir.">
  <div bapsSidebarCardActions>
    <baps-button [link]="true" label="Request more seats" />
  </div>
</baps-sidebar-card>`,
  },
  NewFeature: {
    ...react(
      'NewFeatureCard',
      'BapsButton, BapsSidebarCard',
      `    <BapsSidebarCard
      image="${IMAGE}"
      heading="New: sabha attendance by QR"
      text="Volunteers can now mark attendance by scanning the hall's code."
      onDismiss={() => hideCard()}
      actions={<>
        <BapsButton variant="link" severity="secondary" label="Dismiss" onClick={() => hideCard()} />
        <BapsButton variant="link" label="What's new" />
      </>}
    />`,
      true,
    ),
    primeng: `<baps-sidebar-card image="${IMAGE}" heading="New: sabha attendance by QR" text="Volunteers can now mark attendance by scanning the hall's code." [dismissible]="true" (dismissed)="hideCard()">
  <div bapsSidebarCardActions>
    <baps-button [link]="true" severity="secondary" label="Dismiss" (click)="hideCard()" />
    <baps-button [link]="true" label="What's new" />
  </div>
</baps-sidebar-card>`,
    interactive: true,
  },
  Survey: {
    ...react(
      'SurveyCard',
      'BapsButton, BapsFeaturedIcon, BapsSidebarCard',
      `    <BapsSidebarCard
      heading="How was this year's shibir?"
      text="Two minutes of feedback helps the karyakars plan the next one."
      media={<BapsFeaturedIcon icon="chat" severity="primary" size="md" />}
      onDismiss={() => hideCard()}
      actions={<BapsButton variant="link" label="Take the survey" />}
    />`,
      true,
    ),
    primeng: `<baps-sidebar-card heading="How was this year's shibir?" text="Two minutes of feedback helps the karyakars plan the next one." [dismissible]="true" (dismissed)="hideCard()">
  <baps-featured-icon bapsSidebarCardMedia icon="chat" severity="primary" size="md" />
  <div bapsSidebarCardActions>
    <baps-button [link]="true" label="Take the survey" />
  </div>
</baps-sidebar-card>`,
    interactive: true,
  },
  Cookies: {
    ...react(
      'CookieCard',
      'BapsButton, BapsSidebarCard',
      `    <BapsSidebarCard
      tone="outline"
      heading="Cookies"
      text="We use cookies to keep you signed in and to count page visits. Nothing is shared."
      actions={<>
        <BapsButton variant="link" severity="secondary" label="Settings" />
        <BapsButton variant="link" label="Accept" />
      </>}
    />`,
    ),
    primeng: `<baps-sidebar-card tone="outline" heading="Cookies" text="We use cookies to keep you signed in and to count page visits. Nothing is shared.">
  <div bapsSidebarCardActions>
    <baps-button [link]="true" severity="secondary" label="Settings" />
    <baps-button [link]="true" label="Accept" />
  </div>
</baps-sidebar-card>`,
  },
  Referral: {
    ...react(
      'ReferralCard',
      'BapsButton, BapsFeaturedIcon, BapsSidebarCard',
      `    <BapsSidebarCard
      heading="Invite a volunteer"
      text="Know someone who wants to help with annakut seva? Send them the sign-up link."
      media={<BapsFeaturedIcon icon="user-plus" severity="success" size="md" />}
      actions={<BapsButton variant="link" label="Copy invite link" />}
    />`,
    ),
    primeng: `<baps-sidebar-card heading="Invite a volunteer" text="Know someone who wants to help with annakut seva? Send them the sign-up link.">
  <baps-featured-icon bapsSidebarCardMedia icon="user-plus" severity="success" size="md" />
  <div bapsSidebarCardActions>
    <baps-button [link]="true" label="Copy invite link" />
  </div>
</baps-sidebar-card>`,
  },
  ImageCard: {
    ...react(
      'PhotoCard',
      'BapsSidebarCard',
      `    <BapsSidebarCard image="${IMAGE}" imageAlt="Mandir courtyard at dusk" heading="Diwali annakut photos" text="The photo album from Sunday is ready to view." />`,
    ),
    primeng: `<baps-sidebar-card image="${IMAGE}" imageAlt="Mandir courtyard at dusk" heading="Diwali annakut photos" text="The photo album from Sunday is ready to view." />`,
  },
  AppDownload: {
    ...react(
      'AppDownloadCard',
      'BapsQrCode, BapsSidebarCard',
      `    <BapsSidebarCard
      heading="Get the mobile app"
      text="Scan to install it on your phone and get sabha reminders."
      media={<BapsQrCode value="https://www.baps.org" aria-label="QR code to install the app" />}
    />`,
    ),
    primeng: `<baps-sidebar-card heading="Get the mobile app" text="Scan to install it on your phone and get sabha reminders.">
  <baps-qr-code bapsSidebarCardMedia value="https://www.baps.org" ariaLabel="QR code to install the app" />
</baps-sidebar-card>`,
  },
  Onboarding: {
    ...react(
      'OnboardingCard',
      'BapsSidebarCard',
      `    <BapsSidebarCard heading="Set up your profile" text="2 of 5 steps done" progress={40} progressLabel="Profile set-up, 2 of 5 steps">
      <ul>
        <li>✓ Add your photo</li>
        <li>✓ Choose your mandir</li>
        <li>Pick your seva areas</li>
        <li>Add an emergency contact</li>
        <li>Read the volunteer guide</li>
      </ul>
    </BapsSidebarCard>`,
    ),
    primeng: `<baps-sidebar-card heading="Set up your profile" text="2 of 5 steps done" [progress]="40" progressLabel="Profile set-up, 2 of 5 steps">
  <ul>
    <li>✓ Add your photo</li>
    <li>✓ Choose your mandir</li>
    <li>Pick your seva areas</li>
    <li>Add an emergency contact</li>
    <li>Read the volunteer guide</li>
  </ul>
</baps-sidebar-card>`,
  },
  Message: {
    ...react(
      'MessageCard',
      'BapsAvatarLabelGroup, BapsButton, BapsSidebarCard',
      `    <BapsSidebarCard
      text="Can you cover parking seva on Sunday? Two volunteers are away."
      media={<BapsAvatarLabelGroup size="sm" name="Hetal Shah" supportingText="Parking coordinator" image="${PHOTO}" />}
      onDismiss={() => hideCard()}
      actions={<BapsButton variant="link" label="Reply" />}
    />`,
      true,
    ),
    primeng: `<baps-sidebar-card text="Can you cover parking seva on Sunday? Two volunteers are away." [dismissible]="true" (dismissed)="hideCard()">
  <baps-avatar-label-group bapsSidebarCardMedia size="sm" name="Hetal Shah" supportingText="Parking coordinator" image="${PHOTO}" />
  <div bapsSidebarCardActions>
    <baps-button [link]="true" label="Reply" />
  </div>
</baps-sidebar-card>`,
    interactive: true,
  },
  Event: {
    ...react(
      'EventCard',
      'BapsButton, BapsFeaturedIcon, BapsSidebarCard',
      `    <BapsSidebarCard
      tone="brand"
      heading="Yuva sabha, Sunday 5 pm"
      text="Main mandir hall. Bring a friend."
      media={<BapsFeaturedIcon icon="calendar" severity="primary" size="md" />}
      actions={<BapsButton variant="link" label="Add to calendar" />}
    />`,
    ),
    primeng: `<baps-sidebar-card tone="brand" heading="Yuva sabha, Sunday 5 pm" text="Main mandir hall. Bring a friend.">
  <baps-featured-icon bapsSidebarCardMedia icon="calendar" severity="primary" size="md" />
  <div bapsSidebarCardActions>
    <baps-button [link]="true" label="Add to calendar" />
  </div>
</baps-sidebar-card>`,
  },
  Account: {
    ...react(
      'AccountCard',
      'BapsAvatarLabelGroup, BapsSidebarCard, BapsUtilityButton',
      `    <BapsSidebarCard
      layout="row"
      tone="outline"
      actions={<BapsUtilityButton icon="logout" tooltip="Sign out" onClick={() => signOut()} />}
    >
      <BapsAvatarLabelGroup size="md" name="Nilesh Patel" supportingText="nilesh@example.org" image="${PHOTO}" />
    </BapsSidebarCard>`,
      true,
    ),
    primeng: `<baps-sidebar-card layout="row" tone="outline">
  <baps-avatar-label-group size="md" name="Nilesh Patel" supportingText="nilesh@example.org" image="${PHOTO}" />
  <baps-utility-button bapsSidebarCardActions icon="logout" tooltip="Sign out" (click)="signOut()" />
</baps-sidebar-card>`,
    interactive: true,
  },
};
