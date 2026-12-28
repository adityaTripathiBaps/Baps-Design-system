/**
 * Framework snippets for the Inline CTA docs page, keyed by story export.
 * The PrimeNG strings are also the story templates (plus the toolbar brand).
 *
 * No Custom tab: the CTA composes baps-button and baps-featured-icon, and
 * baps-button wraps PrimeNG, so its live Angular source is not copyable.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const setup = (names: string) => `${setupFor('inline-cta', false, '@org/ui-kit-react/styles')}

import { ${names} } from '@org/ui-kit-react';`;

const both = (names: string, body: string, client = false) => ({
  react: `${setup(names)}

export function Example() {
  return (
${body}
  );
}`,
  next: `${client ? "'use client';\n\n" : ''}${setup(names)}

${client ? '/* Client component: it has a click handler. */' : "/* No 'use client': an inline CTA is markup. */"}
export default function Example() {
  return (
${body}
  );
}`,
});

export const inlineCtaSnippets: Record<string, SnippetSet> = {
  WithImage: {
    primeng: `<baps-inline-cta layout="column" [dismissible]="true" image="https://picsum.photos/seed/mandir/640/360" imageAlt="Mandir courtyard lit with diyas"
  title="Diwali seva sign-up is open" description="Choose a shift at Bochasan mandir before 20 October.">
  <baps-button inlineCtaActions label="Dismiss" severity="secondary" [link]="true" />
  <baps-button inlineCtaActions label="Choose a shift" [link]="true" />
</baps-inline-cta>`,
    ...both(
      'BapsButton, BapsInlineCta',
      `    <BapsInlineCta
      layout="column"
      image="https://picsum.photos/seed/mandir/640/360"
      imageAlt="Mandir courtyard lit with diyas"
      title="Diwali seva sign-up is open"
      description="Choose a shift at Bochasan mandir before 20 October."
      onDismiss={() => console.log('dismissed')}
      actions={
        <>
          <BapsButton label="Dismiss" variant="link" severity="secondary" />
          <BapsButton label="Choose a shift" variant="link" />
        </>
      }
    />`,
      true,
    ),
  },

  WithActions: {
    primeng: `<baps-inline-cta icon="calendar" title="Yuva sabha moves to Saturday" description="From 3 May, 4:00 PM in the main hall.">
  <baps-button inlineCtaActions label="Add to calendar" severity="secondary" [outlined]="true" size="small" />
  <baps-button inlineCtaActions label="View details" size="small" />
</baps-inline-cta>`,
    ...both(
      'BapsButton, BapsInlineCta',
      `    <BapsInlineCta
      icon="calendar"
      title="Yuva sabha moves to Saturday"
      description="From 3 May, 4:00 PM in the main hall."
      actions={
        <>
          <BapsButton label="Add to calendar" severity="secondary" outlined size="small" />
          <BapsButton label="View details" size="small" />
        </>
      }
    />`,
    ),
  },

  EmailCapture: {
    primeng: `<baps-inline-cta icon="mail" title="Get the weekly sabha notes" description="One email each Monday with the katha summary and upcoming seva.">
  <div class="baps-inline-cta__field">
    <input bapsInputText type="email" placeholder="you@example.org" aria-label="Email address" />
    <baps-button label="Subscribe" />
  </div>
</baps-inline-cta>`,
    ...both(
      'BapsButton, BapsInlineCta, BapsInputText',
      `    <BapsInlineCta
      icon="mail"
      title="Get the weekly sabha notes"
      description="One email each Monday with the katha summary and upcoming seva."
    >
      <div className="baps-inline-cta__field">
        <BapsInputText type="email" placeholder="you@example.org" aria-label="Email address" />
        <BapsButton label="Subscribe" />
      </div>
    </BapsInlineCta>`,
    ),
  },

  ChangePlan: {
    primeng: `<baps-inline-cta icon="hand-heart" iconSeverity="grey" [tinted]="true" title="Monthly Annadan Seva: ₹ 1,100" description="Your next contribution is on 1 May 2026.">
  <baps-button inlineCtaActions label="Change amount" severity="secondary" [outlined]="true" size="small" />
</baps-inline-cta>`,
    ...both(
      'BapsButton, BapsInlineCta',
      `    <BapsInlineCta
      icon="hand-heart"
      iconSeverity="grey"
      tinted
      title="Monthly Annadan Seva: ₹ 1,100"
      description="Your next contribution is on 1 May 2026."
      actions={<BapsButton label="Change amount" severity="secondary" outlined size="small" />}
    />`,
    ),
  },

  Upgrade: {
    primeng: `<baps-inline-cta icon="stars" iconTheme="dark" title="Your mandal has used 9 of 10 event pages" description="Ask your regional admin for more pages before the festival season.">
  <baps-button inlineCtaActions label="Not now" severity="secondary" [link]="true" />
  <baps-button inlineCtaActions label="Request more" [link]="true" />
</baps-inline-cta>`,
    ...both(
      'BapsButton, BapsInlineCta',
      `    <BapsInlineCta
      icon="stars"
      iconTheme="dark"
      title="Your mandal has used 9 of 10 event pages"
      description="Ask your regional admin for more pages before the festival season."
      actions={
        <>
          <BapsButton label="Not now" variant="link" severity="secondary" />
          <BapsButton label="Request more" variant="link" />
        </>
      }
    />`,
    ),
  },

  PaymentMethod: {
    primeng: `<baps-inline-cta icon="wallet-money" iconSeverity="grey" iconTheme="modern" title="Card ending in 4242" description="Expires 06/2028. Used for your monthly seva.">
  <baps-button inlineCtaActions label="Edit" severity="secondary" [outlined]="true" size="small" />
</baps-inline-cta>`,
    ...both(
      'BapsButton, BapsInlineCta',
      `    <BapsInlineCta
      icon="wallet-money"
      iconSeverity="grey"
      iconTheme="modern"
      title="Card ending in 4242"
      description="Expires 06/2028. Used for your monthly seva."
      actions={<BapsButton label="Edit" severity="secondary" outlined size="small" />}
    />`,
    ),
  },

  Receipt: {
    primeng: `<baps-inline-cta icon="bill-check" iconSeverity="success" title="Receipt BKY-2026-0412" description="₹ 5,100 to Annadan Seva on 12 April 2026.">
  <baps-button inlineCtaActions label="Download receipt" icon="download" severity="secondary" [outlined]="true" size="small" />
</baps-inline-cta>`,
    ...both(
      'BapsButton, BapsInlineCta',
      `    <BapsInlineCta
      icon="bill-check"
      iconSeverity="success"
      title="Receipt BKY-2026-0412"
      description="₹ 5,100 to Annadan Seva on 12 April 2026."
      actions={<BapsButton label="Download receipt" icon="download" severity="secondary" outlined size="small" />}
    />`,
    ),
  },
};
