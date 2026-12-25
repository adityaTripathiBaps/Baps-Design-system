/**
 * Framework snippets for the Editor docs page, keyed by story export name.
 *
 * Angular: baps-editor wraps PrimeNG Editor. React / Next: BapsEditor from
 * @org/ui-kit-react renders the same markup and runs the same Quill 2. Both
 * need the optional peer `quill` (^2.0.3), loaded lazily on the client.
 *
 * Route B: no Custom tab. Quill builds the whole editing surface at runtime:
 * the toolbar pickers and icons, the contenteditable area and its formatting.
 * Static markup would show a box with no editor in it, so there is no tab for
 * it, and tools/gen-custom-snippets.mjs skips this page.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const tsx = (state: string, body: string) => {
  const react = `${setupFor('editor', false, '@org/ui-kit-react/styles')}

// BapsEditor runs Quill, an optional peer: npm install quill@^2.0.3

import { useState } from 'react';
import { BapsEditor } from '@org/ui-kit-react';

export function Example() {
${state}
  return (
${body}
  );
}`;
  return {
    react,
    next: "'use client';\n\n" + react.replace('export function Example()', 'export default function Example()'),
    interactive: true,
  };
};

export const editorSnippets: Record<string, SnippetSet> = {
  Example: {
    ...tsx(
      `  const [html, setHtml] = useState<string | null>(
    '<p>Annakut darshan opens at <strong>5:30 PM</strong>. Parking is at Gate 2.</p>',
  );`,
      `    <>
      <label id="event-description-label">Event description</label>
      <BapsEditor
        ariaLabelledBy="event-description-label"
        value={html}
        onChange={setHtml}
        placeholder="Tell attendees what to expect"
        maxLength={500}
      />
    </>`,
    ),
    primeng: `<label id="event-description-label">Event description</label>
<baps-editor
  ariaLabelledBy="event-description-label"
  [(ngModel)]="html"
  placeholder="Tell attendees what to expect"
  [maxLength]="500"
/>`,
  },
  Playground: {
    ...tsx(
      `  const [html, setHtml] = useState<string | null>(null);
  // Attaching is the app's job: open your own file picker here.
  const pickFile = () => {};`,
      `    <>
      <label id="notes-label">Notes</label>
      <BapsEditor ariaLabelledBy="notes-label" value={html} onChange={setHtml} maxLength={200} onAttach={pickFile} />
    </>`,
    ),
    primeng: `<label id="notes-label">Notes</label>
<baps-editor ariaLabelledBy="notes-label" [(ngModel)]="html" [maxLength]="200" (attach)="pickFile()" />`,
  },
  SamparkStates: {
    ...tsx(
      `  const [html, setHtml] = useState<string | null>(null);
  const [tooLong, setTooLong] = useState(false);`,
      `    <div className="field">
      <label id="notes-label">Notes</label>
      <BapsEditor
        brand="sampark"
        ariaLabelledBy="notes-label"
        toolbar="compact"
        value={html}
        onChange={(next, event) => {
          setHtml(next);
          setTooLong(event.textValue.length > 200);
        }}
        maxLength={200}
        invalid={tooLong}
      />
      <small className="input-hint">This is a hint text to help user.</small>
    </div>`,
    ),
    primeng: `<div class="baps-ds-sampark">
  <div class="field">
    <label id="notes-label">Notes</label>
    <baps-editor ariaLabelledBy="notes-label" toolbar="compact" [(ngModel)]="html" [maxLength]="200" [invalid]="tooLong" />
    <small class="input-hint">This is a hint text to help user.</small>
  </div>
</div>`,
  },
};
