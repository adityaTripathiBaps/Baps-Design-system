/*
 * Custom tab: the rendered skeleton with Angular's and PrimeNG's bookkeeping
 * attributes removed. The kit's skeleton partial carries the whole look, so
 * this markup renders the same on a page with only tokens.css and the kit
 * CSS (measured in both brands). tools/check-skeleton-drift.mjs holds it.
 *
 * The React component emits the same class names.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

const SETUP = `${setupFor('skeleton', false, '@org/ui-kit-react/styles')}

import { BapsSkeleton } from '@org/ui-kit-react';`;

const examples = (
  name: string,
  jsx: string,
): Pick<SnippetSet, 'react' | 'next'> => ({
  react: `${SETUP}

export function ${name}() {
  return ${jsx};
}`,
  next: `${SETUP}

export default function ${name}() {
  return ${jsx};
}`,
});

export const skeletonSnippets: Record<string, SnippetSet> = {
  Example: {
    primeng: `<section aria-busy="true" aria-label="Loading volunteers" style="display:flex; flex-direction:column; gap:1rem; width:22rem">
  @for (r of [1, 2, 3]; track r) {
    <div style="display:flex; gap:0.75rem; align-items:center">
      <baps-skeleton shape="circle" size="2.5rem" />
      <div style="flex:1; display:flex; flex-direction:column; gap:0.5rem">
        <baps-skeleton width="50%" height="0.875rem" />
        <baps-skeleton width="30%" height="0.75rem" />
      </div>
    </div>
  }
</section>`,
    ...examples(
      'RosterSkeleton',
      `(
    <section aria-busy="true" aria-label="Loading volunteers" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '22rem' }}>
      {[1, 2, 3].map((r) => (
        <div key={r} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <BapsSkeleton shape="circle" size="2.5rem" />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <BapsSkeleton width="50%" height="0.875rem" />
            <BapsSkeleton width="30%" height="0.75rem" />
          </div>
        </div>
      ))}
    </section>
  )`,
    ),
  },
  Default: {
    custom: `<baps-skeleton aria-hidden="true">
  <p-skeleton
    aria-hidden="true"
    class="p-component p-skeleton"
    style="height: 1rem; position: relative; width: 12rem"
  ></p-skeleton>
</baps-skeleton>`,
    primeng: `<baps-skeleton width="12rem" height="1rem" />`,
    ...examples(
      'DefaultSkeleton',
      '<BapsSkeleton width="12rem" height="1rem" />',
    ),
  },
  Circle: {
    custom: `<baps-skeleton aria-hidden="true">
  <p-skeleton
    aria-hidden="true"
    class="p-component p-skeleton p-skeleton-circle"
    style="height: 3rem; position: relative; width: 3rem"
  ></p-skeleton>
</baps-skeleton>`,
    primeng: `<baps-skeleton shape="circle" size="2.5rem" />`,
    ...examples(
      'CircleSkeleton',
      '<BapsSkeleton shape="circle" size="2.5rem" />',
    ),
  },
  Static: {
    custom: `<baps-skeleton aria-hidden="true">
  <p-skeleton
    aria-hidden="true"
    class="p-component p-skeleton p-skeleton-animation-none"
    style="height: 1rem; position: relative; width: 12rem"
  ></p-skeleton>
</baps-skeleton>`,
    primeng: `<baps-skeleton animation="none" width="12rem" height="1rem" />`,
    ...examples(
      'StaticSkeleton',
      '<BapsSkeleton animation="none" width="12rem" height="1rem" />',
    ),
  },
  ListItem: {
    custom: `<div style="display: flex; gap: 0.75rem; align-items: center; width: 22rem">
  <baps-skeleton aria-hidden="true">
    <p-skeleton
      aria-hidden="true"
      class="p-component p-skeleton p-skeleton-circle"
      style="height: 2.5rem; position: relative; width: 2.5rem"
    ></p-skeleton>
  </baps-skeleton>
  <div style="flex: 1; display: flex; flex-direction: column; gap: 0.5rem">
    <baps-skeleton aria-hidden="true">
      <p-skeleton
        aria-hidden="true"
        class="p-component p-skeleton"
        style="height: 0.875rem; position: relative; width: 60%"
      ></p-skeleton>
    </baps-skeleton>
    <baps-skeleton aria-hidden="true">
      <p-skeleton
        aria-hidden="true"
        class="p-component p-skeleton"
        style="height: 0.75rem; position: relative; width: 90%"
      ></p-skeleton>
    </baps-skeleton>
  </div>
</div>`,
    primeng: `<baps-skeleton shape="circle" size="2.5rem" />
<baps-skeleton width="12rem" height="1rem" />`,
    ...examples(
      'ListItemSkeleton',
      `<section aria-busy="true" aria-label="Loading member">
      <BapsSkeleton shape="circle" size="2.5rem" />
      <BapsSkeleton width="12rem" height="1rem" />
      <BapsSkeleton width="8rem" height="1rem" />
    </section>`,
    ),
  },
  Card: {
    custom: `<div
  style="
    width: 20rem;
    padding: 1.5rem;
    border: 1px solid var(--color-mybky-mono-300);
    border-radius: 0.75rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  "
>
  <baps-skeleton aria-hidden="true">
    <p-skeleton
      aria-hidden="true"
      class="p-component p-skeleton"
      style="height: 0.875rem; position: relative; width: 40%"
    ></p-skeleton>
  </baps-skeleton>
  <baps-skeleton aria-hidden="true">
    <p-skeleton
      aria-hidden="true"
      class="p-component p-skeleton"
      style="height: 8rem; position: relative; width: 100%"
    ></p-skeleton>
  </baps-skeleton>
</div>`,
    primeng: `<baps-skeleton width="100%" height="8rem" />`,
    ...examples(
      'CardSkeleton',
      `<section aria-busy="true" aria-label="Loading card">
      <BapsSkeleton width="100%" height="8rem" />
      <BapsSkeleton width="60%" height="1rem" />
    </section>`,
    ),
  },
};
