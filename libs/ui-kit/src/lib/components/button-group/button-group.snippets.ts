/**
 * Framework snippets for the ButtonGroup docs page, keyed by story export name.
 *
 * Angular only: there is no React port of baps-button-group yet.
 *
 * Route B: no Custom tab. The group is only a role="group" bar; its look is
 * the buttons' own, so a static copy would just be three buttons.
 */
import type { SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

export const buttonGroupSnippets: Record<string, SnippetSet> = {
  Playground: {
    primeng: `<baps-button-group>
  <baps-button label="Save" icon="check" severity="primary" />
  <baps-button label="Delete" icon="trash" severity="primary" />
  <baps-button label="Cancel" icon="x" severity="primary" />
</baps-button-group>`,
  },
  Basic: {
    primeng: `<baps-button-group>
  <baps-button label="Save" icon="check" />
  <baps-button label="Delete" icon="trash" />
  <baps-button label="Cancel" icon="x" />
</baps-button-group>`,
  },
  Outlined: {
    primeng: `<baps-button-group>
  <baps-button label="Day" outlined />
  <baps-button label="Week" outlined />
  <baps-button label="Month" outlined />
</baps-button-group>`,
  },
};
