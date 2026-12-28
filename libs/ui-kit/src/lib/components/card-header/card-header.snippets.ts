/**
 * Framework snippets for the Card header docs page, keyed by story export.
 * The PrimeNG strings are also the story templates (plus the toolbar brand).
 *
 * No Custom tab: the header composes baps-avatar, baps-tag and baps-button,
 * which wrap PrimeNG, so its live Angular source is not copyable as plain HTML.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const setup = (names: string) => `${setupFor('card-header', false, '@org/ui-kit-react/styles')}

import { ${names} } from '@org/ui-kit-react';`;

const both = (names: string, body: string, client = false) => ({
  react: `${setup(names)}

export function Example() {
  return (
${body}
  );
}`,
  next: `${client ? "'use client';\n\n" : ''}${setup(names)}

${client ? '/* Client component: the dots button has a click handler. */' : "/* No 'use client': a card header is markup. */"}
export default function Example() {
  return (
${body}
  );
}`,
});

export const cardHeaderSnippets: Record<string, SnippetSet> = {
  TitleAndBadge: {
    primeng: `<baps-card padding="none">
  <baps-card-header title="Seva volunteers" description="Everyone signed up for Diwali.">
    <baps-tag cardHeaderBadge [rounded]="true" severity="primary" value="240 volunteers" />
  </baps-card-header>
</baps-card>`,
    ...both(
      'BapsCard, BapsCardHeader, BapsTag',
      `    <BapsCard padding="none">
      <BapsCardHeader
        title="Seva volunteers"
        description="Everyone signed up for Diwali."
        badge={<BapsTag rounded severity="primary" value="240 volunteers" />}
      />
    </BapsCard>`,
    ),
  },

  WithAvatar: {
    primeng: `<baps-card padding="none">
  <baps-card-header title="Yogesh Shah" description="Kitchen seva lead, Bochasan mandir." avatarLabel="YS">
    <baps-tag cardHeaderBadge [rounded]="true" severity="success" value="On shift" />
  </baps-card-header>
</baps-card>`,
    ...both(
      'BapsCard, BapsCardHeader, BapsTag',
      `    <BapsCard padding="none">
      <BapsCardHeader
        title="Yogesh Shah"
        description="Kitchen seva lead, Bochasan mandir."
        avatarLabel="YS"
        badge={<BapsTag rounded severity="success" value="On shift" />}
      />
    </BapsCard>`,
    ),
  },

  WithActions: {
    primeng: `<baps-card padding="none">
  <baps-card-header title="Sabha attendance" description="Last 7 days, all mandirs." [menu]="true">
    <baps-button cardHeaderActions label="Export" icon="download" severity="secondary" [outlined]="true" />
    <baps-button cardHeaderActions label="Mark attendance" />
  </baps-card-header>
</baps-card>`,
    ...both(
      'BapsButton, BapsCard, BapsCardHeader',
      `    <BapsCard padding="none">
      <BapsCardHeader
        title="Sabha attendance"
        description="Last 7 days, all mandirs."
        actions={
          <>
            <BapsButton label="Export" icon="download" severity="secondary" outlined />
            <BapsButton label="Mark attendance" />
          </>
        }
        onMenuClick={(event) => console.log('open menu at', event.currentTarget)}
      />
    </BapsCard>`,
      true,
    ),
  },

  TitleOnly: {
    primeng: `<baps-card padding="none">
  <baps-card-header title="Upcoming events" [divider]="false" [menu]="true" />
</baps-card>`,
    ...both(
      'BapsCard, BapsCardHeader',
      `    <BapsCard padding="none">
      <BapsCardHeader
        title="Upcoming events"
        divider={false}
        onMenuClick={(event) => console.log('open menu at', event.currentTarget)}
      />
    </BapsCard>`,
      true,
    ),
  },
};
