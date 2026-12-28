/**
 * Framework snippets for the Illustration docs page.
 *
 *   type="cloud"   -> baps-illustration--cloud   box | cloud | documents | credit-card
 *   size="md"      -> baps-illustration--md      sm | md | lg
 *   icon="none"    -> no .baps-illustration__badge
 *
 * No Custom tab yet: the art is generated from the React port once it is
 * exported, by tools/gen-custom-snippets.mjs.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('illustration', false, '@org/ui-kit-react/styles')}

import { BapsIcon, BapsIllustration } from '@org/ui-kit-react';`;

const examples = (name: string, jsx: string): Pick<SnippetSet, 'react' | 'next'> => ({
  react: `${SETUP}

export function ${name}() {
  return (
${jsx}
  );
}`,
  next: `${SETUP}

/* No 'use client': an illustration is markup. */
export default function ${name}() {
  return (
${jsx}
  );
}`,
});

const pascal = (s: string) =>
  s
    .split('-')
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join('');

const one = (type: string, size: string): SnippetSet => ({
  primeng: `<baps-illustration type="${type}" size="${size}" />`,
  ...examples(`${pascal(type)}${pascal(size)}Illustration`, `    <BapsIllustration type="${type}" size="${size}" />`),
});

export const illustrationSnippets: Record<string, SnippetSet> = {
  Playground: {
    primeng: `<baps-illustration type="cloud" />`,
    ...examples('EmptyStateArt', `    <BapsIllustration type="cloud" />`),
  },
  Example: {
    primeng: `<baps-illustration type="cloud" size="md" />
<strong>No volunteers found</strong>
<span>No one matches "Yuva parking seva". Check the spelling or clear the filters.</span>`,
    ...examples(
      'NoVolunteersFound',
      `    <>
      <BapsIllustration type="cloud" size="md" />
      <strong>No volunteers found</strong>
      <span>No one matches "Yuva parking seva". Check the spelling or clear the filters.</span>
    </>`,
    ),
  },
  BoxSm: one('box', 'sm'),
  BoxMd: one('box', 'md'),
  BoxLg: one('box', 'lg'),
  CloudSm: one('cloud', 'sm'),
  CloudMd: one('cloud', 'md'),
  CloudLg: one('cloud', 'lg'),
  DocumentsSm: one('documents', 'sm'),
  DocumentsMd: one('documents', 'md'),
  DocumentsLg: one('documents', 'lg'),
  CreditCardSm: one('credit-card', 'sm'),
  CreditCardMd: one('credit-card', 'md'),
  CreditCardLg: one('credit-card', 'lg'),
  BadgeOverride: {
    primeng: `<baps-illustration type="box" size="md" icon="gift" />
<baps-illustration type="cloud" size="md">
  <baps-icon name="map-pin" [size]="28" />
</baps-illustration>`,
    ...examples(
      'CustomBadges',
      `    <>
      <BapsIllustration type="box" size="md" icon="gift" />
      <BapsIllustration type="cloud" size="md">
        <BapsIcon name="map-pin" size={28} />
      </BapsIllustration>
    </>`,
    ),
  },
  NoBadge: {
    primeng: `<baps-illustration type="documents" size="md" icon="none" />
<baps-illustration type="credit-card" size="md" icon="none" />`,
    ...examples(
      'PlainIllustrations',
      `    <>
      <BapsIllustration type="documents" size="md" icon="none" />
      <BapsIllustration type="credit-card" size="md" icon="none" />
    </>`,
    ),
  },
};
