/**
 * Framework snippets for the Input OTP docs page, keyed by story export name.
 *
 * Route B: no Custom tab. What makes this an OTP field is behaviour: focus
 * moves to the next cell, Backspace moves back, and a pasted code is split
 * across the cells. Raw markup would only give a row of separate inputs with
 * none of that. BapsInputOtp (React) is that behaviour on the same markup,
 * styled by the same _input-otp.scss and input skin Angular uses.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example(', 'export default function Example(')}`;

const SETUP = `${setupFor('input-otp', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { BapsInputOtp } from '@org/ui-kit-react';`;

const set = (react: string, primeng: string): SnippetSet => ({ react, next: next(react), primeng });

export const inputOtpSnippets: Record<string, SnippetSet> = {
  Playground: set(
    `${SETUP}

export function Example() {
  const [code, setCode] = useState('');
  return (
    <>
      <label htmlFor="otp">Verification code</label>
      <BapsInputOtp inputId="otp" length={6} value={code} onValueChange={setCode} />
    </>
  );
}`,
    `<label for="otp">Verification code</label>
<baps-input-otp inputId="otp" [(ngModel)]="code" [length]="6" />`,
  ),
  Example: set(
    `${SETUP}

export function Example() {
  const [code, setCode] = useState('');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <label htmlFor="otp-example">Enter the code sent to +91 98765 43210</label>
      <BapsInputOtp inputId="otp-example" length={4} value={code} onValueChange={setCode} />
    </div>
  );
}`,
    `<div style="display:flex; flex-direction:column; gap:8px;">
  <label for="otp-example">Enter the code sent to +91 98765 43210</label>
  <baps-input-otp inputId="otp-example" [length]="4" [(ngModel)]="code" />
</div>`,
  ),
  SamparkStates: set(
    `${SETUP}

export function Example({ codeRejected = false }: { codeRejected?: boolean }) {
  const [code, setCode] = useState('');
  return (
    <div className="baps-ds-sampark">
      <div className="field">
        <label htmlFor="otp">Verification code</label>
        <BapsInputOtp
          brand="sampark"
          inputId="otp"
          length={4}
          invalid={codeRejected}
          value={code}
          onValueChange={setCode}
        />
        <small className="input-hint">This is a hint text to help user.</small>
      </div>
    </div>
  );
}`,
    `<div class="baps-ds-sampark">
  <div class="field">
    <label for="otp">Verification code</label>
    <baps-input-otp inputId="otp" [(ngModel)]="code" [length]="4" [invalid]="codeRejected" />
    <small class="input-hint">This is a hint text to help user.</small>
  </div>
</div>`,
  ),
};
