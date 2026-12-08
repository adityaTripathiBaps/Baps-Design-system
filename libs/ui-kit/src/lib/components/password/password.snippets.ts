/**
 * Framework snippets for the Password docs page, keyed by story export name.
 *
 * Angular only: there is no React port of baps-password yet.
 *
 * Route B: no Custom tab. The strength meter, its overlay and the mask
 * toggle are PrimeNG behaviour at runtime; static markup would be a plain
 * input with none of them.
 */
import type { SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const field = (attrs: string, model = 'password', id = 'password', label = 'Password') => `<label for="${id}">${label}</label>
<baps-password inputId="${id}"${attrs} [(ngModel)]="${model}" />`;

export const passwordSnippets: Record<string, SnippetSet> = {
  Playground: { primeng: field(' placeholder="Enter a password" [toggleMask]="true" promptLabel="Choose a password"') },
  Basic: { primeng: field(' [feedback]="false"') },
  Meter: { primeng: field('') },
  Locale: {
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
  ToggleMask: { primeng: field(' [toggleMask]="true"') },
  Template: {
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
  Filled: { primeng: field(' variant="filled" [feedback]="false"') },
  FloatLabel: {
    primeng: `<baps-floatlabel>
  <baps-password inputId="password" [feedback]="false" [(ngModel)]="password" />
  <label for="password">Password</label>
</baps-floatlabel>`,
  },
  IftaLabel: {
    primeng: `<baps-iftalabel>
  <baps-password inputId="password" [feedback]="false" [(ngModel)]="password" />
  <label for="password">Password</label>
</baps-iftalabel>`,
  },
  ClearIcon: { primeng: field(' [feedback]="false" [showClear]="true"') },
  Sizes: {
    primeng: `${field(' size="small" placeholder="Small" [feedback]="false"', 'small', 'pw-small', 'Small')}

${field(' placeholder="Normal" [feedback]="false"', 'normal', 'pw-normal', 'Normal')}

${field(' size="large" placeholder="Large" [feedback]="false"', 'large', 'pw-large', 'Large')}`,
  },
  Invalid: { primeng: field(' [invalid]="!password" [feedback]="false"') },
  Disabled: { primeng: field(' placeholder="Disabled" [disabled]="true"') },
  ReactiveForm: {
    primeng: `<!-- password = new FormControl<string | null>(null, Validators.required) -->
<label for="password">Password</label>
<baps-password inputId="password" [feedback]="false" [toggleMask]="true" [formControl]="password" />`,
  },
};
