/**
 * Framework snippets for the Code snippet docs page, keyed by story export.
 *
 * No Custom tab: the copy button is baps-button and the tabs are p-tabs, both
 * PrimeNG, and copying needs script, so the live Angular source is not
 * copyable as plain HTML.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

/** Sample code shown by the stories; plain text, no highlighting. */
export const SABHA_SERVICE = `import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class SabhaService {
  private readonly http = inject(HttpClient);

  /** Sabhas for one mandir, soonest first. */
  upcoming(mandirId: string) {
    return this.http.get<Sabha[]>(\`/api/mandirs/\${mandirId}/sabhas\`, {
      params: { from: new Date().toISOString() },
    });
  }

  markAttendance(sabhaId: string, memberIds: string[]) {
    return this.http.post(\`/api/sabhas/\${sabhaId}/attendance\`, { memberIds });
  }
}
`;

export const SABHA_TEMPLATE = `<baps-section-header title="Upcoming sabhas" />
@for (sabha of sabhas(); track sabha.id) {
  <baps-card-header [title]="sabha.name" [description]="sabha.time" />
}
`;

const setup = `${setupFor('code-snippet', false, '@org/ui-kit-react/styles')}

import { BapsCodeSnippet } from '@org/ui-kit-react';`;

const both = (body: string, consts = '') => ({
  react: `${setup}
${consts}
export function Example() {
  return (
${body}
  );
}`,
  next: `'use client';

${setup}
${consts}
/* Client component: copy, tabs and show more keep state. */
export default function Example() {
  return (
${body}
  );
}`,
});

const CODE_CONST = `
const code = \`import { inject, Injectable } from '@angular/core';
// …the rest of the file
\`;
`;

export const codeSnippetSnippets: Record<string, SnippetSet> = {
  Default: {
    primeng: `<!-- code is a string property on your component -->
<baps-code-snippet [code]="code" />`,
    ...both(`    <BapsCodeSnippet code={code} onCopied={(text) => console.log('copied', text.length)} />`, CODE_CONST),
  },

  ShowMore: {
    primeng: `<baps-code-snippet [code]="code" [maxLines]="8" />`,
    ...both(`    <BapsCodeSnippet code={code} maxLines={8} />`, CODE_CONST),
  },

  Tabs: {
    primeng: `<baps-code-snippet [files]="[{ name: 'sabha.service.ts', code: service }, { name: 'sabhas.html', code: template }]" />`,
    ...both(
      `    <BapsCodeSnippet
      files={[
        { name: 'sabha.service.ts', code: service },
        { name: 'sabhas.html', code: template },
      ]}
    />`,
      `
const service = \`export class SabhaService {}\`;
const template = \`<baps-section-header title="Upcoming sabhas" />\`;
`,
    ),
  },

  Dark: {
    primeng: `<baps-code-snippet [code]="code" theme="dark" />`,
    ...both(`    <BapsCodeSnippet code={code} theme="dark" />`, CODE_CONST),
  },

  NoLineNumbers: {
    primeng: `<baps-code-snippet code="pnpm add @org/ui-kit @org/tokens" [lineNumbers]="false" />`,
    ...both(`    <BapsCodeSnippet code="pnpm add @org/ui-kit @org/tokens" lineNumbers={false} />`),
  },
};
