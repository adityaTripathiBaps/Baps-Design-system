/**
 * Framework snippets for the Password docs page, keyed by story export name.
 *
 * Route B: no Custom tab. The strength meter, its overlay and the mask
 * toggle are runtime behaviour; BapsPassword (React) is that behaviour on the
 * same markup, styled by the same _password.scss Angular uses.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example()', 'export default function Example()')}`;

const setup = (names = 'BapsPassword') => `${setupFor('password', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { ${names} } from '@org/ui-kit-react';`;

/** React body for one labelled field; \`props\` are BapsPassword props. */
const reactField = (props: string, id = 'password', label = 'Password', names?: string) => `${setup(names)}

export function Example() {
  const [password, setPassword] = useState<string | null>(null);
  return (
    <>
      <label htmlFor="${id}">${label}</label>
      <BapsPassword inputId="${id}"${props} value={password} onValueChange={setPassword} />
    </>
  );
}`;

/** React body with its own JSX; `password` / `setPassword` are in scope. */
const reactBody = (jsx: string, names?: string, state = true) => `${state ? setup(names) : setup(names).replace("import { useState } from 'react';\n", '')}

export function Example() {${state ? '\n  const [password, setPassword] = useState<string | null>(null);' : ''}
  return (
${jsx}
  );
}`;

const set = (react: string, primeng: string): SnippetSet => ({ react, next: next(react), primeng });

const field = (attrs: string, model = 'password', id = 'password', label = 'Password') => `<label for="${id}">${label}</label>
<baps-password inputId="${id}"${attrs} [(ngModel)]="${model}" />`;

const withNext = (x: SnippetSet): SnippetSet => (x.react ? { ...x, next: next(x.react) } : x);

const raw: Record<string, SnippetSet> = {
  Playground: set(reactField(' placeholder="Enter a password" toggleMask promptLabel="Choose a password"'), field(' placeholder="Enter a password" [toggleMask]="true" promptLabel="Choose a password"')),
  Example: {
    react: reactBody(`    <>
      <label htmlFor="password">Create a password</label>
      <BapsPassword
        inputId="password"
        autoComplete="new-password"
        toggleMask
        fluid
        promptLabel="Use 8 or more characters"
        weakLabel="Too simple"
        mediumLabel="Almost there"
        strongLabel="Strong password"
        value={password}
        onValueChange={setPassword}
      />
      <small>Mix upper and lower case letters with a number.</small>
    </>`),
    primeng: `<label for="password">Create a password</label>
<baps-password
  inputId="password"
  autocomplete="new-password"
  [toggleMask]="true"
  [fluid]="true"
  promptLabel="Use 8 or more characters"
  weakLabel="Too simple"
  mediumLabel="Almost there"
  strongLabel="Strong password"
  [(ngModel)]="password"
/>
<small>Mix upper and lower case letters with a number.</small>`,
  },
  Basic: set(reactField(' feedback={false}'), field(' [feedback]="false"')),
  Meter: set(reactField(''), field('')),
  Locale: {
    react: reactBody(`    <>
      <label htmlFor="password">Password</label>
      <BapsPassword
        inputId="password"
        promptLabel="Choose a password"
        weakLabel="Too simple"
        mediumLabel="Average complexity"
        strongLabel="Complex password"
        value={password}
        onValueChange={setPassword}
      />
    </>`),
    primeng: `<label for="password">Password</label>
<baps-password
  inputId="password"
  promptLabel="Choose a password"
  weakLabel="Too simple"
  mediumLabel="Average complexity"
  strongLabel="Complex password"
  [(ngModel)]="password"
/>`,
  },
  ToggleMask: set(reactField(' toggleMask'), field(' [toggleMask]="true"')),
  Template: {
    react: reactBody(`    <>
      <label htmlFor="password">Password</label>
      <BapsPassword
        inputId="password"
        value={password}
        onValueChange={setPassword}
        header={<strong>Pick a password</strong>}
        footer={
          <>
            <BapsDivider />
            <ul>
              <li>At least one lowercase</li>
              <li>At least one uppercase</li>
              <li>At least one number</li>
              <li>Minimum 8 characters</li>
            </ul>
          </>
        }
      />
    </>`, 'BapsDivider, BapsPassword'),
    primeng: `<label for="password">Password</label>
<baps-password inputId="password" [(ngModel)]="password">
  <ng-template pTemplate="header">
    <strong>Pick a password</strong>
  </ng-template>
  <ng-template pTemplate="footer">
    <baps-divider />
    <ul>
      <li>At least one lowercase</li>
      <li>At least one uppercase</li>
      <li>At least one number</li>
      <li>Minimum 8 characters</li>
    </ul>
  </ng-template>
</baps-password>`,
  },
  Filled: set(reactField(' variant="filled" feedback={false}'), field(' variant="filled" [feedback]="false"')),
  FloatLabel: {
    react: reactBody(`    <BapsFloatLabel>
      <BapsPassword inputId="password" feedback={false} value={password} onValueChange={setPassword} />
      <label htmlFor="password">Password</label>
    </BapsFloatLabel>`, 'BapsFloatLabel, BapsPassword'),
    primeng: `<baps-floatlabel>
  <baps-password inputId="password" [feedback]="false" [(ngModel)]="password" />
  <label for="password">Password</label>
</baps-floatlabel>`,
  },
  IftaLabel: {
    react: reactBody(`    <BapsIftaLabel>
      <BapsPassword inputId="password" feedback={false} value={password} onValueChange={setPassword} />
      <label htmlFor="password">Password</label>
    </BapsIftaLabel>`, 'BapsIftaLabel, BapsPassword'),
    primeng: `<baps-iftalabel>
  <baps-password inputId="password" [feedback]="false" [(ngModel)]="password" />
  <label for="password">Password</label>
</baps-iftalabel>`,
  },
  ClearIcon: set(reactField(' feedback={false} showClear'), field(' [feedback]="false" [showClear]="true"')),
  Sizes: {
    react: reactBody(`    <div style={{ display: 'grid', gap: 'var(--space-4)' }}>
      <BapsPassword ariaLabel="Small" pSize="small" placeholder="Small" feedback={false} />
      <BapsPassword ariaLabel="Normal" placeholder="Normal" feedback={false} />
      <BapsPassword ariaLabel="Large" pSize="large" placeholder="Large" feedback={false} />
    </div>`, undefined, false),
    primeng: `${field(' size="small" placeholder="Small" [feedback]="false"', 'small', 'pw-small', 'Small')}

${field(' placeholder="Normal" [feedback]="false"', 'normal', 'pw-normal', 'Normal')}

${field(' size="large" placeholder="Large" [feedback]="false"', 'large', 'pw-large', 'Large')}`,
  },
  Invalid: set(reactField(' invalid={!password} feedback={false}'), field(' [invalid]="!password" [feedback]="false"')),
  Disabled: set(reactField(' placeholder="Disabled" disabled'), field(' placeholder="Disabled" [disabled]="true"')),
  ReactiveForm: {
    react: reactBody(`    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (password) console.log('Submitted', password);
      }}
    >
      <label htmlFor="password">Password</label>
      <BapsPassword
        inputId="password"
        feedback={false}
        toggleMask
        invalid={password === ''}
        value={password}
        onValueChange={setPassword}
      />
    </form>`),
    primeng: `<!-- password = new FormControl<string | null>(null, Validators.required) -->
<label for="password">Password</label>
<baps-password inputId="password" [feedback]="false" [toggleMask]="true" [formControl]="password" />`,
  },
};

export const passwordSnippets: Record<string, SnippetSet> = Object.fromEntries(
  Object.entries(raw).map(([key, value]) => [key, withNext(value)]),
);
