/**
 * Framework snippets for the BlockUI docs page, keyed by story export name.
 *
 * React / Next: BapsBlockUI from @org/ui-kit-react portals the same p-blockui
 * mask into the target (or <body>, locking page scroll), styled by
 * block-ui.css.
 *
 * Custom: the blocked state as static markup. The target needs
 * `position: relative`; add the mask while work runs and remove it after.
 * For the whole page, put the mask on <body> with `p-blockui-mask-document`
 * and hide the body's overflow yourself.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const setup = (names: string) => `${setupFor('block-ui', false, '@org/ui-kit-react/styles')}

import { useRef, useState } from 'react';
import { ${names} } from '@org/ui-kit-react';`;

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example()', 'export default function Example()')}`;

const set = (react: string, primeng: string, custom: string): SnippetSet => ({
  react,
  next: next(react),
  primeng,
  custom,
  interactive: true,
});

const PANEL = `      <div ref={box}>
        <BapsPanel header="Header">
          <p style={{ margin: 0 }}>…</p>
        </BapsPanel>
      </div>`;

const MASK = (inner = '') =>
  `  <div class="p-overlay-mask p-overlay-mask-enter-active p-blockui p-blockui-mask" aria-busy="true" style="z-index: 1100">${inner}</div>`;

const SPINNER = `
    <baps-spinner role="status" aria-label="Saving" class="baps-spinner-indeterminate"><svg class="baps-spinner-svg" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><circle class="baps-spinner-track" cx="16" cy="16" r="14"></circle><circle class="baps-spinner-arc" cx="16" cy="16" r="14" stroke-dasharray="21.991148575128552 87.96459430051421" stroke-dashoffset="0"></circle></svg></baps-spinner>
  `;

const blockedBox = (inner?: string) => `<!-- The target is the positioning box for the mask. -->
<div style="position: relative">
  <p style="margin: 0">…</p>
${MASK(inner)}
</div>`;

const EXAMPLE_REACT = `${setup('BapsBlockUI, BapsButton, BapsPanel, BapsSpinner')}

export function Example() {
  const sheet = useRef<HTMLDivElement>(null);
  const [saving, setSaving] = useState(false);
  const save = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 3000);
  };
  return (
    <>
      <div ref={sheet} style={{ maxWidth: '28rem' }}>
        <BapsPanel header="Yuva Sabha attendance · 3 May">
          <p style={{ margin: 0 }}>42 of 50 members marked present. 8 marked absent.</p>
        </BapsPanel>
      </div>
      <BapsBlockUI target={sheet} blocked={saving}>
        <BapsSpinner ariaLabel="Saving attendance" />
      </BapsBlockUI>
      <BapsButton
        style={{ marginTop: 'var(--space-3)' }}
        label="Save attendance"
        disabled={saving}
        onClick={save}
      />
    </>
  );
}`;

export const blockUISnippets: Record<string, SnippetSet> = {
  // The page's opening example: one sheet masked while it saves. No
  // `custom` — Template already shows the masked box as static markup.
  Example: {
    react: EXAMPLE_REACT,
    next: next(EXAMPLE_REACT),
    primeng: `<div #sheet style="max-width: 28rem">
  <baps-panel header="Yuva Sabha attendance · 3 May">
    <p>42 of 50 members marked present. 8 marked absent.</p>
  </baps-panel>
</div>
<baps-block-ui [target]="sheet" [blocked]="saving">
  <baps-spinner ariaLabel="Saving attendance" />
</baps-block-ui>
<baps-button label="Save attendance" [disabled]="saving" (click)="save()" />`,
    interactive: true,
  },
  Playground: set(
    `${setup('BapsBlockUI, BapsPanel')}

export function Example() {
  const box = useRef<HTMLDivElement>(null);
  return (
    <>
${PANEL}
      <BapsBlockUI target={box} blocked />
    </>
  );
}`,
    `<div #box>
  <baps-panel header="Header"><p>…</p></baps-panel>
</div>
<baps-block-ui [target]="box" [blocked]="true" />`,
    blockedBox(),
  ),
  Basic: set(
    `${setup('BapsBlockUI, BapsButton, BapsPanel')}

export function Example() {
  const box = useRef<HTMLDivElement>(null);
  const [blocked, setBlocked] = useState(true);
  return (
    <>
      <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-3)' }}>
        <BapsButton label="Block" onClick={() => setBlocked(true)} />
        <BapsButton label="Unblock" severity="secondary" onClick={() => setBlocked(false)} />
      </div>
${PANEL}
      <BapsBlockUI target={box} blocked={blocked} />
    </>
  );
}`,
    `<baps-button label="Block" (click)="blocked = true" />
<baps-button label="Unblock" severity="secondary" (click)="blocked = false" />

<div #box>
  <baps-panel header="Header"><p>…</p></baps-panel>
</div>
<baps-block-ui [target]="box" [blocked]="blocked" />`,
    blockedBox(),
  ),
  Template: set(
    `${setup('BapsBlockUI, BapsButton, BapsPanel, BapsSpinner')}

export function Example() {
  const box = useRef<HTMLDivElement>(null);
  const [blocked, setBlocked] = useState(true);
  return (
    <>
${PANEL}
      <BapsBlockUI target={box} blocked={blocked}>
        <BapsSpinner ariaLabel="Saving" />
      </BapsBlockUI>
      <BapsButton
        style={{ marginTop: 'var(--space-3)' }}
        label={blocked ? 'Unblock' : 'Block'}
        onClick={() => setBlocked(!blocked)}
      />
    </>
  );
}`,
    `<div #box>
  <baps-panel header="Header"><p>…</p></baps-panel>
</div>
<baps-block-ui [target]="box" [blocked]="blocked">
  <baps-spinner ariaLabel="Saving" />
</baps-block-ui>`,
    `<!-- The spinner needs spinner.css as well (or the whole kit). -->
${blockedBox(SPINNER)}`,
  ),
  Document: set(
    `${setup('BapsBlockUI, BapsButton')}

export function Example() {
  const [blocked, setBlocked] = useState(false);
  const block = () => {
    setBlocked(true);
    setTimeout(() => setBlocked(false), 3000);
  };
  return (
    <>
      {/* No target: the mask covers the page and page scroll is locked. */}
      <BapsBlockUI blocked={blocked} />
      <BapsButton label="Block page for 3 seconds" onClick={block} />
    </>
  );
}`,
    `<!-- no target: the mask covers the page and page scroll is locked -->
<baps-block-ui [blocked]="saving" />
<baps-button label="Save" (click)="save()" />`,
    `<!-- Last child of <body>, while the page is busy. Hide the body's
     overflow at the same time, and restore it when you remove the mask. -->
<body style="overflow: hidden">
  …
  <div class="p-overlay-mask p-overlay-mask-enter-active p-blockui p-blockui-mask p-blockui-mask-document" aria-busy="true" style="z-index: 1100"></div>
</body>`,
  ),
};
