/**
 * Framework snippets for the Credit card docs page.
 *
 *   type="gray-strip"   -> baps-credit-card--gray-strip   (13 faces, see BapsCreditCardType)
 *   width               -> host width/height in px, face scaled from 316x190
 *   brand="sampark"     -> baps-sampark (or a page-wide .baps-ds-sampark)
 *
 * No Custom tab yet: the markup is generated from the React port once it is
 * exported, by tools/gen-custom-snippets.mjs.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('credit-card', false, '@org/ui-kit-react/styles')}

import { BapsCreditCard } from '@org/ui-kit-react';`;

const examples = (name: string, jsx: string): Pick<SnippetSet, 'react' | 'next'> => ({
  react: `${SETUP}

export function ${name}() {
  return (
${jsx}
  );
}`,
  next: `${SETUP}

/* No 'use client': a credit card is markup. */
export default function ${name}() {
  return (
${jsx}
  );
}`,
});

const TEXT = `company="BAPS Charities" cardNumber="•••• •••• •••• 2100" cardHolder="Nilesh Patel" cardExpiration="08/29"`;
const BACKDROP_OPEN = `<div style="display:inline-flex; padding:var(--space-6); background:linear-gradient(135deg, var(--color-accent-slate-700), var(--color-accent-indigo-500))">`;
const BACKDROP_OPEN_JSX = `<div style={{ display: 'inline-flex', padding: 'var(--space-6)', background: 'linear-gradient(135deg, var(--color-accent-slate-700), var(--color-accent-indigo-500))' }}>`;

const pascal = (type: string) =>
  type
    .split('-')
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join('');

const face = (type: string, backdrop = false): SnippetSet => ({
  primeng: backdrop
    ? `${BACKDROP_OPEN}
  <baps-credit-card type="${type}" ${TEXT} />
</div>`
    : `<baps-credit-card type="${type}" ${TEXT} />`,
  ...examples(
    `${pascal(type)}Card`,
    backdrop
      ? `    ${BACKDROP_OPEN_JSX}
      <BapsCreditCard type="${type}" ${TEXT} />
    </div>`
      : `    <BapsCreditCard type="${type}" ${TEXT} />`,
  ),
});

export const creditCardSnippets: Record<string, SnippetSet> = {
  Playground: {
    primeng: `<baps-credit-card ${TEXT} />`,
    ...examples('DonationCard', `    <BapsCreditCard ${TEXT} />`),
  },
  Example: {
    primeng: `<baps-credit-card ${TEXT} />
<div>
  <strong>Annadan Seva, monthly</strong>
  <span>₹ 2,100 on the 5th of each month. Next payment 5 January 2027.</span>
</div>`,
    ...examples(
      'SavedPaymentMethod',
      `    <>
      <BapsCreditCard ${TEXT} />
      <div>
        <strong>Annadan Seva, monthly</strong>
        <span>₹ 2,100 on the 5th of each month. Next payment 5 January 2027.</span>
      </div>
    </>`,
    ),
  },
  BrandDark: face('brand-dark'),
  BrandLight: face('brand-light'),
  GrayDark: face('gray-dark'),
  GrayLight: face('gray-light'),
  Transparent: face('transparent', true),
  TransparentGradient: face('transparent-gradient', true),
  TransparentStrip: face('transparent-strip', true),
  GrayStrip: face('gray-strip'),
  GradientStrip: face('gradient-strip'),
  SalmonStrip: face('salmon-strip'),
  GrayStripVertical: face('gray-strip-vertical'),
  GradientStripVertical: face('gradient-strip-vertical'),
  SalmonStripVertical: face('salmon-strip-vertical'),
  TransparentVariants: {
    primeng: `${BACKDROP_OPEN}
  <baps-credit-card type="transparent" ${TEXT} />
  <baps-credit-card type="transparent-gradient" ${TEXT} />
  <baps-credit-card type="transparent-strip" ${TEXT} />
</div>`,
    ...examples(
      'TransparentCards',
      `    ${BACKDROP_OPEN_JSX}
      <BapsCreditCard type="transparent" ${TEXT} />
      <BapsCreditCard type="transparent-gradient" ${TEXT} />
      <BapsCreditCard type="transparent-strip" ${TEXT} />
    </div>`,
    ),
  },
  Sizes: {
    primeng: `<baps-credit-card [width]="240" ${TEXT} />
<baps-credit-card [width]="316" ${TEXT} />
<baps-credit-card [width]="400" ${TEXT} />`,
    ...examples(
      'CardSizes',
      `    <>
      <BapsCreditCard width={240} ${TEXT} />
      <BapsCreditCard width={316} ${TEXT} />
      <BapsCreditCard width={400} ${TEXT} />
    </>`,
    ),
  },
  Customization: {
    primeng: `<baps-credit-card type="gray-light" company="Mandir Nirman Fund" cardNumber="•••• 4410" cardHolder="Hetal Shah" cardExpiration="11/28" />
<baps-credit-card type="salmon-strip" company="Yuva Sabha" cardNumber="4111 2222 3333 4444" cardHolder="Bhaktipriya Krishnaprasad Upadhyay" cardExpiration="03/30" />
<baps-credit-card type="gradient-strip-vertical" company="Seva volunteers" cardHolder="Arjun Mehta" cardExpiration="12/27" ariaLabel="Volunteer expense card for Arjun Mehta" />`,
    ...examples(
      'CustomCards',
      `    <>
      <BapsCreditCard type="gray-light" company="Mandir Nirman Fund" cardNumber="•••• 4410" cardHolder="Hetal Shah" cardExpiration="11/28" />
      <BapsCreditCard type="salmon-strip" company="Yuva Sabha" cardNumber="4111 2222 3333 4444" cardHolder="Bhaktipriya Krishnaprasad Upadhyay" cardExpiration="03/30" />
      <BapsCreditCard type="gradient-strip-vertical" company="Seva volunteers" cardHolder="Arjun Mehta" cardExpiration="12/27" aria-label="Volunteer expense card for Arjun Mehta" />
    </>`,
    ),
  },
};
