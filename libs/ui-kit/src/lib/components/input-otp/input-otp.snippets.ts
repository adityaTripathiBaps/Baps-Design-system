/**
 * Framework snippets for the Input OTP docs page, keyed by story export name.
 *
 * Angular only for now. `baps-input-otp` is a PrimeNG wrapper whose look comes
 * from the brand input skin applied to each cell, and there is no React port
 * of it yet, so a React or Custom tab would hand a reader markup with no
 * behaviour behind it. Add them with the React component, not before.
 *
 * Route B: no Custom tab. What makes this an OTP field is behaviour: focus
 * moves to the next cell, Backspace moves back, and a pasted code is split
 * across the cells. Raw markup would only give a row of separate inputs with
 * none of that.
 */
import type { SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

export const inputOtpSnippets: Record<string, SnippetSet> = {
  Playground: {
    primeng: `<label for="otp">Verification code</label>
<baps-input-otp inputId="otp" [(ngModel)]="code" [length]="6" />`,
  },
  SamparkStates: {
    primeng: `<div class="baps-ds-sampark">
  <div class="field">
    <label for="otp">Verification code</label>
    <baps-input-otp inputId="otp" [(ngModel)]="code" [length]="4" [invalid]="codeRejected" />
    <small class="input-hint">This is a hint text to help user.</small>
  </div>
</div>`,
  },
};
