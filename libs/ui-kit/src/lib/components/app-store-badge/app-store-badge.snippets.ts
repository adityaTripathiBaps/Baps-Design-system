/**
 * Framework snippets for the App Store Badge docs page.
 *
 *   store="google-play"     -> baps-app-store-badge--google-play  google-play | app-store | galaxy-store | app-gallery | f-droid
 *   theme="brand"           -> baps-app-store-badge--brand        brand | black-outline | white-outline
 *   size="md"               -> baps-app-store-badge--md           md 40 | lg 44
 *
 * No `.p-*` selector: the Custom markup is what the component renders. The
 * badge SVG is long, so the Custom tab shows one badge with the art exported
 * as APP_STORE_BADGES from either package.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';
import { APP_STORE_BADGES } from './app-store-badges';

export type { SnippetSet };

const SETUP = `${setupFor('app-store-badge', false, '@org/ui-kit-react/styles')}

import { BapsAppStoreBadge } from '@org/ui-kit-react';`;

const examples = (name: string, jsx: string): Pick<SnippetSet, 'react' | 'next'> => ({
  react: `${SETUP}

export function ${name}() {
  return (
${jsx}
  );
}`,
  next: `${SETUP}

export default function ${name}() {
  return (
${jsx}
  );
}`,
});

const raw = (classes: string, art: keyof typeof APP_STORE_BADGES, label: string) =>
  `<baps-app-store-badge class="${classes}">
  <a class="baps-app-store-badge__link" href="https://play.google.com/store/apps" aria-label="${label}">
    <span class="baps-app-store-badge__art" aria-hidden="true">${APP_STORE_BADGES[art]}</span>
  </a>
</baps-app-store-badge>`;

const row = (theme: string) => ({
  primeng: `<baps-app-store-badge store="google-play" theme="${theme}" href="https://play.google.com/store/apps" />
<baps-app-store-badge store="app-store" theme="${theme}" href="https://apps.apple.com/" />
<baps-app-store-badge store="galaxy-store" theme="${theme}" href="https://galaxystore.samsung.com/" />
<baps-app-store-badge store="app-gallery" theme="${theme}" href="https://appgallery.huawei.com/" />
<baps-app-store-badge store="f-droid" theme="${theme}" href="https://f-droid.org/" />`,
  ...examples(
    'StoreBadges',
    `    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      <BapsAppStoreBadge store="google-play" theme="${theme}" href="https://play.google.com/store/apps" />
      <BapsAppStoreBadge store="app-store" theme="${theme}" href="https://apps.apple.com/" />
      <BapsAppStoreBadge store="galaxy-store" theme="${theme}" href="https://galaxystore.samsung.com/" />
      <BapsAppStoreBadge store="app-gallery" theme="${theme}" href="https://appgallery.huawei.com/" />
      <BapsAppStoreBadge store="f-droid" theme="${theme}" href="https://f-droid.org/" />
    </div>`,
  ),
});

export const appStoreBadgeSnippets: Record<string, SnippetSet> = {
  Playground: {
    primeng: `<baps-app-store-badge store="google-play" href="https://play.google.com/store/apps" />`,
    custom: raw(
      'baps-app-store-badge--google-play baps-app-store-badge--brand baps-app-store-badge--md',
      'google-play-brand',
      'Get it on Google Play',
    ),
    ...examples('GooglePlayBadge', `    <BapsAppStoreBadge store="google-play" href="https://play.google.com/store/apps" />`),
  },
  Example: {
    primeng: `<div style="display:flex; gap:0.75rem; flex-wrap:wrap">
  <baps-app-store-badge store="app-store" href="https://apps.apple.com/" />
  <baps-app-store-badge store="google-play" href="https://play.google.com/store/apps" />
</div>`,
    ...examples(
      'GetTheApp',
      `    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
      <BapsAppStoreBadge store="app-store" href="https://apps.apple.com/" />
      <BapsAppStoreBadge store="google-play" href="https://play.google.com/store/apps" />
    </div>`,
    ),
  },
  Brand: row('brand'),
  BlackOutline: row('black-outline'),
  WhiteOutline: row('white-outline'),
  Sizes: {
    primeng: `<baps-app-store-badge store="google-play" size="md" href="https://play.google.com/store/apps" />
<baps-app-store-badge store="google-play" size="lg" href="https://play.google.com/store/apps" />`,
    ...examples(
      'StoreBadgeSizes',
      `    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <BapsAppStoreBadge store="google-play" size="md" href="https://play.google.com/store/apps" />
      <BapsAppStoreBadge store="google-play" size="lg" href="https://play.google.com/store/apps" />
    </div>`,
    ),
  },
};
