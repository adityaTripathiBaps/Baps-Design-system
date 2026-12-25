/**
 * Framework snippets for the Split button docs page.
 *
 * ## Route B: no Custom tab, and the guard is why
 *
 * A Custom tab was written first and check-snippets rejected it, correctly.
 * `split-button.css` targets `.p-splitbutton`, `.p-splitbutton-dropdown` and
 * the `.p-button-*` severities and sizes — but those are PrimeNG class names,
 * and this stylesheet is only the DELTA on top of the rules PrimeNG generates
 * at runtime from the preset. Raw markup would pick up our delta and none of
 * the base, so it would render wrong while looking plausible.
 *
 * The menu is a second reason: it opens into an overlay positioned at click
 * time, which no flat markup reproduces.
 *
 * What the classes still buy is the React component — `BapsSplitButton` emits
 * the same names, and a consuming app that loads the preset gets both layers.
 *
 * ## Two buttons, one control
 *
 * The default action and the menu toggle are separate `<button>` elements on
 * purpose: they do different things and each needs its own accessible name.
 * `aria-haspopup="menu"` and `aria-expanded` belong on the SECOND one only.
 * A single button carrying both jobs cannot say which one Enter will do.
 *
 * `count` is a badge on the default action, not on the menu — it belongs to
 * the thing the button does, and `countLabel` is what makes "3" mean
 * something to a screen reader.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

/** Re-exported so the .mdx and the docs blocks keep importing it from here. */
export type { SnippetSet };

const SETUP = setupFor('split-button', false, '@org/ui-kit-react/styles');

/* Every block uses the same menu, so a copied block carries its own copy. */
const IMPORTS = `import { BapsSplitButton } from '@org/ui-kit-react';

/* Replace the empty commands with your own handlers. */
const ITEMS = [
  { label: 'Save and close', command: () => {} },
  { label: 'Save as draft', command: () => {} },
];`;

const EVENT_IMPORTS = `import { BapsSplitButton } from '@org/ui-kit-react';

/* Replace the empty commands with your own handlers. */
const EVENT_ITEMS = [
  { label: 'Schedule for later', command: () => {} },
  { label: 'Save as draft', command: () => {} },
  { label: 'Preview', command: () => {} },
];`;

export const splitButtonSnippets: Record<string, SnippetSet> = {
  // The page's opening example: an event editor's publish action.
  Example: {
    primeng: `<!-- items: MenuItem[] = [{ label: 'Schedule for later' }, { label: 'Save as draft' }, { label: 'Preview' }] -->
<baps-split-button label="Publish event" icon="pi pi-send" [model]="items" (clicked)="publish()" />`,
    react: `${SETUP}

${EVENT_IMPORTS}

export function PublishSplit({ onPublish }) {
  return <BapsSplitButton label="Publish event" icon="pi pi-send" model={EVENT_ITEMS} onClick={onPublish} />;
}`,
    next: `'use client';

${SETUP}

${EVENT_IMPORTS}

/* 'use client': the menu opens on click and positions itself. */
export default function PublishSplit({ onPublish }) {
  return <BapsSplitButton label="Publish event" icon="pi pi-send" model={EVENT_ITEMS} onClick={onPublish} />;
}`,
  },

  // The controls story.
  Playground: {
    primeng: `<baps-split-button label="Save" [model]="items" />`,
    react: `${SETUP}

${IMPORTS}

export function SaveSplit({ onSave }) {
  return <BapsSplitButton label="Save" model={ITEMS} onClick={onSave} />;
}`,
    next: `'use client';

${SETUP}

${IMPORTS}

/* 'use client': the menu opens on click and positions itself. */
export default function SaveSplit({ onSave }) {
  return <BapsSplitButton label="Save" model={ITEMS} onClick={onSave} />;
}`,
  },

  // With a count on the default action.
  WithCount: {
    primeng: `<baps-split-button label="Approve" [count]="3" countLabel="3 pending" [model]="items" />`,
    react: `${SETUP}

${IMPORTS}

export function ApproveSplit({ pending, onApprove }) {
  // countLabel is the accessible version. Without it the badge is a number
  // with no noun attached.
  return (
    <BapsSplitButton
      label="Approve"
      count={pending}
      countLabel={pending + ' pending'}
      model={ITEMS}
      onClick={onApprove}
    />
  );
}`,
    next: `'use client';

${SETUP}

${IMPORTS}

export default function ApproveSplit({ pending, onApprove }) {
  return (
    <BapsSplitButton
      label="Approve"
      count={pending}
      countLabel={pending + ' pending'}
      model={ITEMS}
      onClick={onApprove}
    />
  );
}`,
  },

  // MyBKY. The default brand, so no scope class anywhere.
  MyBKY: {
    primeng: `<baps-split-button brand="mybky" label="Save" [model]="items" />`,
    react: `${SETUP}

${IMPORTS}

export function MyBkySplit({ onSave }) {
  return <BapsSplitButton label="Save" model={ITEMS} onClick={onSave} />;
}`,
    next: `'use client';

${SETUP}

${IMPORTS}

export default function MyBkySplit({ onSave }) {
  return <BapsSplitButton label="Save" model={ITEMS} onClick={onSave} />;
}`,
  },

  // Every severity and size together.
  Matrix: {
    primeng: `<baps-split-button label="Save" severity="secondary" size="small" [model]="items" />
<baps-split-button label="Delete" severity="danger" [model]="items" />
<baps-split-button label="Publish" size="xlarge" [model]="items" />`,
    react: `${SETUP}

${IMPORTS}

export function SplitMatrix() {
  return (
    <>
      <BapsSplitButton label="Save" severity="secondary" size="small" model={ITEMS} />
      <BapsSplitButton label="Delete" severity="danger" model={ITEMS} />
      <BapsSplitButton label="Publish" size="xlarge" model={ITEMS} />
    </>
  );
}`,
    next: `'use client';

${SETUP}

${IMPORTS}

export default function SplitMatrix() {
  return (
    <>
      <BapsSplitButton label="Save" severity="secondary" size="small" model={ITEMS} />
      <BapsSplitButton label="Delete" severity="danger" model={ITEMS} />
      <BapsSplitButton label="Publish" size="xlarge" model={ITEMS} />
    </>
  );
}`,
  },
};
