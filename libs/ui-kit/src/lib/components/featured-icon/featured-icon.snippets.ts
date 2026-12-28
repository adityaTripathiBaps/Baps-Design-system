/**
 * Framework snippets for the Featured Icon docs page.
 *
 * ## Inputs become classes
 *
 *   theme="light"       -> baps-featured-icon--light   light | gradient | dark | dark-square | outline | modern | modern-neue
 *   severity="primary"  -> baps-featured-icon--primary primary | grey | info | success | warning | error
 *   size="md"           -> baps-featured-icon--md      sm 32 · md 40 · lg 48 · xl 56
 *   brand="sampark"     -> baps-sampark (or a page-wide .baps-ds-sampark)
 *
 * `_featured-icon.scss` has no `.p-*` selector — nothing from PrimeNG is
 * wrapped — so the Custom markup below is the markup the component renders.
 * The Custom tab projects an inline SVG into `.baps-featured-icon__glyph`
 * rather than a `<baps-icon>`, whose glyph Angular injects at runtime.
 *
 * ## Accessibility
 *
 *   ariaLabel set     role="img" + aria-label on the host
 *   ariaLabel unset   aria-hidden="true" on .baps-featured-icon__glyph
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('featured-icon', false, '@org/ui-kit-react/styles')}

import { BapsFeaturedIcon } from '@org/ui-kit-react';`;

const TICK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5" /></svg>`;

const raw = (classes: string) =>
  `<baps-featured-icon class="${classes}"><span class="baps-featured-icon__glyph" aria-hidden="true">${TICK}</span></baps-featured-icon>`;

const react = (body: string) => `${SETUP}

export function Example() {
  return (
${body}
  );
}`;

const next = (body: string) => `${SETUP}

/* No 'use client': a featured icon is markup. */
export default function Example() {
  return (
${body}
  );
}`;

const both = (body: string) => ({ react: react(body), next: next(body) });

const THEMES_JSX = `    <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
      {['light', 'dark', 'outline', 'modern', 'gradient', 'dark-square', 'modern-neue'].map((theme) => (
        <BapsFeaturedIcon key={theme} icon="notification" theme={theme} size="lg" />
      ))}
    </div>`;

const SEVERITIES_JSX = `    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, max-content)', gap: '1rem 1.5rem' }}>
      {['light', 'dark'].flatMap((theme) =>
        ICONS.map(([severity, icon]) => (
          <BapsFeaturedIcon key={theme + severity} icon={icon} severity={severity} theme={theme} />
        )),
      )}
    </div>`;

const ICONS_CONST = `const ICONS = [
  ['primary', 'notification'],
  ['grey', 'inbox'],
  ['info', 'info-circle'],
  ['success', 'check-circle'],
  ['warning', 'alert-triangle'],
  ['error', 'alert-circle'],
];`;

const SIZES_JSX = `    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
      {['sm', 'md', 'lg', 'xl'].map((size) => (
        <BapsFeaturedIcon key={size} icon="check-circle" severity="success" size={size} />
      ))}
    </div>`;

const CUSTOM_GLYPH_JSX = `    <BapsFeaturedIcon severity="info" size="lg" aria-label="Verified">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </BapsFeaturedIcon>`;

export const featuredIconSnippets: Record<string, SnippetSet> = {
  Example: {
    primeng: `<div style="display:flex; align-items:flex-start; gap:1rem; max-width:24rem">
  <baps-featured-icon icon="check-circle" severity="success" theme="light" size="lg" />
  <div style="display:flex; flex-direction:column; gap:0.25rem">
    <strong>Registration confirmed</strong>
    <span>Nilesh, you are on the parking team for Diwali, 8 November at 4:00 PM.</span>
  </div>
</div>`,
    ...both(`    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', maxWidth: '24rem' }}>
      <BapsFeaturedIcon icon="check-circle" severity="success" theme="light" size="lg" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
        <strong>Registration confirmed</strong>
        <span>Nilesh, you are on the parking team for Diwali, 8 November at 4:00 PM.</span>
      </div>
    </div>`),
  },
  Playground: {
    primeng: `<baps-featured-icon icon="check-circle" severity="success" theme="light" size="lg" />`,
    custom: raw('baps-featured-icon--light baps-featured-icon--success baps-featured-icon--lg'),
    ...both(
      `    <BapsFeaturedIcon icon="check-circle" severity="success" theme="light" size="lg" />`,
    ),
  },

  Themes: {
    primeng: `<div style="display:flex; align-items:center; gap:2rem">
  <baps-featured-icon icon="notification" theme="light" size="lg" />
  <baps-featured-icon icon="notification" theme="dark" size="lg" />
  <baps-featured-icon icon="notification" theme="outline" size="lg" />
  <baps-featured-icon icon="notification" theme="modern" size="lg" />
  <baps-featured-icon icon="notification" theme="gradient" size="lg" />
  <baps-featured-icon icon="notification" theme="dark-square" size="lg" />
  <baps-featured-icon icon="notification" theme="modern-neue" size="lg" />
</div>`,
    custom: `<!-- outline paints its outer ring outside the box: leave room around it. -->
<div style="display:flex; align-items:center; gap:2rem">
  ${raw('baps-featured-icon--light baps-featured-icon--primary baps-featured-icon--lg')}
  ${raw('baps-featured-icon--dark baps-featured-icon--primary baps-featured-icon--lg')}
  ${raw('baps-featured-icon--outline baps-featured-icon--primary baps-featured-icon--lg')}
  ${raw('baps-featured-icon--modern baps-featured-icon--primary baps-featured-icon--lg')}
  ${raw('baps-featured-icon--gradient baps-featured-icon--primary baps-featured-icon--lg')}
  ${raw('baps-featured-icon--dark-square baps-featured-icon--primary baps-featured-icon--lg')}
  ${raw('baps-featured-icon--modern-neue baps-featured-icon--primary baps-featured-icon--lg')}
</div>`,
    ...both(THEMES_JSX),
  },

  Severities: {
    primeng: `<div style="display:grid; grid-template-columns:repeat(6, max-content); gap:1rem 1.5rem">
  <baps-featured-icon icon="notification" severity="primary" />
  <baps-featured-icon icon="inbox" severity="grey" />
  <baps-featured-icon icon="info-circle" severity="info" />
  <baps-featured-icon icon="check-circle" severity="success" />
  <baps-featured-icon icon="alert-triangle" severity="warning" />
  <baps-featured-icon icon="alert-circle" severity="error" />
  <!-- the same six with theme="dark" -->
</div>`,
    custom: `<div style="display:grid; grid-template-columns:repeat(6, max-content); gap:1rem 1.5rem">
  ${raw('baps-featured-icon--light baps-featured-icon--primary baps-featured-icon--md')}
  ${raw('baps-featured-icon--light baps-featured-icon--grey baps-featured-icon--md')}
  ${raw('baps-featured-icon--light baps-featured-icon--info baps-featured-icon--md')}
  ${raw('baps-featured-icon--light baps-featured-icon--success baps-featured-icon--md')}
  ${raw('baps-featured-icon--light baps-featured-icon--warning baps-featured-icon--md')}
  ${raw('baps-featured-icon--light baps-featured-icon--error baps-featured-icon--md')}
  ${raw('baps-featured-icon--dark baps-featured-icon--primary baps-featured-icon--md')}
  ${raw('baps-featured-icon--dark baps-featured-icon--grey baps-featured-icon--md')}
  ${raw('baps-featured-icon--dark baps-featured-icon--info baps-featured-icon--md')}
  ${raw('baps-featured-icon--dark baps-featured-icon--success baps-featured-icon--md')}
  ${raw('baps-featured-icon--dark baps-featured-icon--warning baps-featured-icon--md')}
  ${raw('baps-featured-icon--dark baps-featured-icon--error baps-featured-icon--md')}
</div>`,
    react: react(SEVERITIES_JSX).replace(
      'export function',
      `${ICONS_CONST}\n\nexport function`,
    ),
    next: next(SEVERITIES_JSX).replace(
      'export default function',
      `${ICONS_CONST}\n\nexport default function`,
    ),
  },

  Sizes: {
    primeng: `<div style="display:flex; align-items:center; gap:1.5rem">
  <baps-featured-icon icon="check-circle" severity="success" size="sm" />
  <baps-featured-icon icon="check-circle" severity="success" size="md" />
  <baps-featured-icon icon="check-circle" severity="success" size="lg" />
  <baps-featured-icon icon="check-circle" severity="success" size="xl" />
</div>`,
    custom: `<div style="display:flex; align-items:center; gap:1.5rem">
  ${raw('baps-featured-icon--light baps-featured-icon--success baps-featured-icon--sm')}
  ${raw('baps-featured-icon--light baps-featured-icon--success baps-featured-icon--md')}
  ${raw('baps-featured-icon--light baps-featured-icon--success baps-featured-icon--lg')}
  ${raw('baps-featured-icon--light baps-featured-icon--success baps-featured-icon--xl')}
</div>`,
    ...both(SIZES_JSX),
  },

  CustomGlyph: {
    primeng: `<baps-featured-icon severity="info" size="lg" ariaLabel="Verified">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
       stroke-linecap="round" stroke-linejoin="round">
    <path d="M20 6 9 17l-5-5" />
  </svg>
</baps-featured-icon>`,
    custom: `<!-- Labelled, so the host is role="img" and the glyph is not hidden. -->
<baps-featured-icon class="baps-featured-icon--light baps-featured-icon--info baps-featured-icon--lg" role="img" aria-label="Verified"><span class="baps-featured-icon__glyph">${TICK}</span></baps-featured-icon>`,
    ...both(CUSTOM_GLYPH_JSX),
  },
  ThemeMatrix: {
    primeng: `@for (severity of ['primary', 'grey', 'success', 'warning', 'error']; track severity) {
  @for (theme of ['light', 'gradient', 'dark', 'dark-square', 'outline', 'modern', 'modern-neue']; track theme) {
    <baps-featured-icon icon="notification" [severity]="severity" [theme]="theme" size="lg" />
  }
}`,
    ...both(`    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, max-content)', gap: '1.5rem 2rem' }}>
      {['primary', 'grey', 'success', 'warning', 'error'].flatMap((severity) =>
        ['light', 'gradient', 'dark', 'dark-square', 'outline', 'modern', 'modern-neue'].map((theme) => (
          <BapsFeaturedIcon key={severity + theme} icon="notification" severity={severity} theme={theme} size="lg" />
        )),
      )}
    </div>`),
  },
};
