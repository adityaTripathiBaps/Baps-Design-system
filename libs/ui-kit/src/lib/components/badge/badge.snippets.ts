/*
 * Route B: the docs page sets hideCustom, so the Custom tab shows a
 * parity-review note.
 *
 * This component's look is delivered by the PrimeNG preset at runtime; the
 * kit's stylesheet is a delta over it, so raw markup renders wrong while
 * looking plausible. Measured 2026-12-18: the live story DOM, with Angular removed, replayed on a
 * bare page carrying only tokens.css and the whole kit bundle, both brands. What differed:
 *
 * - pill radius: 99px from the kit bundle, 50% live;
 * - success fill: rgb(64,191,132) (kit token) vs rgb(76,175,80) live;
 * - Sampark default fill: the MyBKY blue vs Sampark red live.
 * The live colours and radius come from the PrimeNG preset at runtime.
 * _badge.scss is the React package's canonical sheet and does not match the
 * Angular render; Storybook does not load it. Which of the two is right is
 * an open design decision (BRAIN.md), not something a Custom tab can settle.
 *
 * The React component emits the same class names, so a consuming app that
 * loads the kit's CSS gets both layers.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };
const SETUP = `${setupFor('badge', false, '@org/ui-kit-react/styles')}

import { BapsBadge, BapsButton, BapsOverlayBadge } from '@org/ui-kit-react';`;

export const badgeSnippets: Record<string, SnippetSet> = {
  // The page's opening example: queue counts in a coordinator's sidebar.
  Example: {
    primeng: `<div style="display: flex; flex-direction: column; gap: 12px; width: 16rem;">
  <div style="display: flex; justify-content: space-between; align-items: center;">
    <span>Pending approvals</span>
    <baps-badge value="12" severity="danger" />
  </div>
  <div style="display: flex; justify-content: space-between; align-items: center;">
    <span>Assigned to me</span>
    <baps-badge value="3" severity="info" />
  </div>
  <div style="display: flex; justify-content: space-between; align-items: center;">
    <span>Completed this week</span>
    <baps-badge value="28" severity="success" />
  </div>
</div>`,
    react: `${SETUP}

const QUEUES = [
  { label: 'Pending approvals', count: 12, severity: 'danger' },
  { label: 'Assigned to me', count: 3, severity: 'info' },
  { label: 'Completed this week', count: 28, severity: 'success' },
] as const;

export function Example() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '16rem' }}>
      {QUEUES.map((q) => (
        <div key={q.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>{q.label}</span>
          <BapsBadge value={q.count} severity={q.severity} />
        </div>
      ))}
    </div>
  );
}`,
    next: `${SETUP}

const QUEUES = [
  { label: 'Pending approvals', count: 12, severity: 'danger' },
  { label: 'Assigned to me', count: 3, severity: 'info' },
  { label: 'Completed this week', count: 28, severity: 'success' },
] as const;

export default function Example() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '16rem' }}>
      {QUEUES.map((q) => (
        <div key={q.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>{q.label}</span>
          <BapsBadge value={q.count} severity={q.severity} />
        </div>
      ))}
    </div>
  );
}`,
  },

  Playground: {
    primeng: `<baps-badge value="8" />`,
    react: `${SETUP}

export function Playground() {
  return (
    <BapsBadge value={8} />
  );
}`,
    next: `${SETUP}

export default function Playground() {
  return (
    <BapsBadge value={8} />
  );
}`,
  },
  Severities: {
    primeng: `<div style="display: flex; gap: 12px; align-items: center; flex-wrap: wrap;">
  <baps-badge value="8" />
  <baps-badge value="8" severity="secondary" />
  <baps-badge value="8" severity="success" />
  <baps-badge value="8" severity="info" />
  <baps-badge value="8" severity="warn" />
  <baps-badge value="8" severity="danger" />
  <baps-badge value="8" severity="contrast" />
</div>`,
    react: `${SETUP}

export function Severities() {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <BapsBadge value={8} />
      <BapsBadge value={8} severity="secondary" />
      <BapsBadge value={8} severity="success" />
      <BapsBadge value={8} severity="info" />
      <BapsBadge value={8} severity="warn" />
      <BapsBadge value={8} severity="danger" />
      <BapsBadge value={8} severity="contrast" />
    </div>
  );
}`,
    next: `${SETUP}

export default function Severities() {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <BapsBadge value={8} />
      <BapsBadge value={8} severity="secondary" />
      <BapsBadge value={8} severity="success" />
      <BapsBadge value={8} severity="info" />
      <BapsBadge value={8} severity="warn" />
      <BapsBadge value={8} severity="danger" />
      <BapsBadge value={8} severity="contrast" />
    </div>
  );
}`,
  },
  Sizes: {
    primeng: `<div style="display: flex; gap: 12px; align-items: center;">
  <baps-badge value="8" badgeSize="small" />
  <baps-badge value="8" />
  <baps-badge value="8" badgeSize="large" />
  <baps-badge value="8" badgeSize="xlarge" />
</div>`,
    react: `${SETUP}

export function Sizes() {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <BapsBadge value={8} badgeSize="small" />
      <BapsBadge value={8} />
      <BapsBadge value={8} badgeSize="large" />
      <BapsBadge value={8} badgeSize="xlarge" />
    </div>
  );
}`,
    next: `${SETUP}

export default function Sizes() {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <BapsBadge value={8} badgeSize="small" />
      <BapsBadge value={8} />
      <BapsBadge value={8} badgeSize="large" />
      <BapsBadge value={8} badgeSize="xlarge" />
    </div>
  );
}`,
  },
  Sampark: {
    primeng: `<div style="display: flex; gap: 12px; align-items: center; flex-wrap: wrap;">
  <baps-badge value="8" brand="sampark" />
  <baps-badge value="8" severity="success" brand="sampark" />
  <baps-badge value="8" severity="danger" brand="sampark" />
  <baps-badge value="8" badgeSize="small" brand="sampark" />
  <baps-badge value="8" badgeSize="large" brand="sampark" />
</div>`,
    react: `${SETUP}

export function Sampark() {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <BapsBadge value={8} brand="sampark" />
      <BapsBadge value={8} severity="success" brand="sampark" />
      <BapsBadge value={8} severity="danger" brand="sampark" />
      <BapsBadge value={8} badgeSize="small" brand="sampark" />
      <BapsBadge value={8} badgeSize="large" brand="sampark" />
    </div>
  );
}`,
    next: `${SETUP}

export default function Sampark() {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <BapsBadge value={8} brand="sampark" />
      <BapsBadge value={8} severity="success" brand="sampark" />
      <BapsBadge value={8} severity="danger" brand="sampark" />
      <BapsBadge value={8} badgeSize="small" brand="sampark" />
      <BapsBadge value={8} badgeSize="large" brand="sampark" />
    </div>
  );
}`,
  },
  SamparkTypes: {
    primeng: `<div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;">
  <baps-badge value="8" type="notification" brand="sampark" />
  <baps-badge value="8" type="counts" brand="sampark" />
  <baps-badge value="8" type="disable" brand="sampark" />
  <baps-badge value="99+" type="notification" brand="sampark" />
</div>
<div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap; margin-top: 16px;">
  <baps-badge value="8" type="notification" badgeSize="small" brand="sampark" />
  <baps-badge value="8" type="notification" brand="sampark" />
  <baps-badge value="8" type="notification" badgeSize="large" brand="sampark" />
  <baps-badge value="8" type="notification" badgeSize="xlarge" brand="sampark" />
</div>`,
    react: `${SETUP}

export function SamparkTypes() {
  return (
    <>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
        <BapsBadge value={8} brand="sampark" type="notification" />
        <BapsBadge value={8} brand="sampark" type="counts" />
        <BapsBadge value={8} brand="sampark" type="disable" />
        <BapsBadge value="99+" brand="sampark" type="notification" />
      </div>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap', marginTop: 16 }}>
        <BapsBadge value={8} brand="sampark" type="notification" badgeSize="small" />
        <BapsBadge value={8} brand="sampark" type="notification" />
        <BapsBadge value={8} brand="sampark" type="notification" badgeSize="large" />
        <BapsBadge value={8} brand="sampark" type="notification" badgeSize="xlarge" />
      </div>
    </>
  );
}`,
    next: `${SETUP}

export default function SamparkTypes() {
  return (
    <>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
        <BapsBadge value={8} brand="sampark" type="notification" />
        <BapsBadge value={8} brand="sampark" type="counts" />
        <BapsBadge value={8} brand="sampark" type="disable" />
        <BapsBadge value="99+" brand="sampark" type="notification" />
      </div>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap', marginTop: 16 }}>
        <BapsBadge value={8} brand="sampark" type="notification" badgeSize="small" />
        <BapsBadge value={8} brand="sampark" type="notification" />
        <BapsBadge value={8} brand="sampark" type="notification" badgeSize="large" />
        <BapsBadge value={8} brand="sampark" type="notification" badgeSize="xlarge" />
      </div>
    </>
  );
}`,
  },
  DotAndOverlay: {
    primeng: `<div style="display: flex; gap: 24px; align-items: center;">
  <baps-badge severity="success" />
  <baps-badge severity="danger" />
  <baps-overlaybadge value="4" severity="danger">
    <baps-button icon="pi pi-bell" [rounded]="true" [text]="true" severity="secondary" ariaLabel="Notifications" />
  </baps-overlaybadge>
  <baps-overlaybadge severity="success">
    <baps-button icon="pi pi-envelope" [rounded]="true" [text]="true" severity="secondary" ariaLabel="Messages" />
  </baps-overlaybadge>
</div>`,
    react: `${SETUP}

export function DotAndOverlay() {
  return (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      <BapsBadge severity="success" aria-hidden />
      <BapsBadge severity="danger" aria-hidden />
      <BapsOverlayBadge value={4} severity="danger" badgeAriaLabel="4 notifications">
        <BapsButton icon="notification" variant="ghost" aria-label="Notifications" />
      </BapsOverlayBadge>
      <BapsOverlayBadge severity="success" badgeAriaLabel="New messages">
        <BapsButton icon="info-circle" variant="ghost" aria-label="Messages" />
      </BapsOverlayBadge>
    </div>
  );
}`,
    next: `${SETUP}

export default function DotAndOverlay() {
  return (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      <BapsBadge severity="success" aria-hidden />
      <BapsBadge severity="danger" aria-hidden />
      <BapsOverlayBadge value={4} severity="danger" badgeAriaLabel="4 notifications">
        <BapsButton icon="notification" variant="ghost" aria-label="Notifications" />
      </BapsOverlayBadge>
      <BapsOverlayBadge severity="success" badgeAriaLabel="New messages">
        <BapsButton icon="info-circle" variant="ghost" aria-label="Messages" />
      </BapsOverlayBadge>
    </div>
  );
}`,
  },
};
