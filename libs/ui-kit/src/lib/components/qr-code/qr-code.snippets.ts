/**
 * Framework snippets for the QR code docs page.
 *
 *   size="lg"        -> baps-qr-code--lg        md | lg
 *   color="primary"  -> baps-qr-code--primary   default | primary
 *   [scan]="true"    -> span.baps-qr-code__scan
 *
 * No Custom tab: the module path is computed from the value at runtime, so a
 * static copy would be one fixed code. Use the component, or the encoder
 * (encodeQr) to draw your own.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('qr-code', false, '@org/ui-kit-react/styles')}

import { BapsQrCode } from '@org/ui-kit-react';`;

const examples = (name: string, jsx: string): Pick<SnippetSet, 'react' | 'next'> => ({
  react: `${SETUP}

export function ${name}() {
  return (
${jsx}
  );
}`,
  next: `${SETUP}

/* No 'use client': the code is computed during render. */
export default function ${name}() {
  return (
${jsx}
  );
}`,
});

export const qrCodeSnippets: Record<string, SnippetSet> = {
  Playground: {
    primeng: `<baps-qr-code value="https://www.baps.org" ariaLabel="QR code for baps.org" />`,
    ...examples('SiteCode', `    <BapsQrCode value="https://www.baps.org" aria-label="QR code for baps.org" />`),
  },
  Example: {
    primeng: `<baps-qr-code value="https://www.baps.org/checkin/ravi-sabha" size="lg" ariaLabel="Check-in code for Ravi sabha" />
<strong>Ravi sabha, 4 January 2027</strong>
<span>Show this code at the entrance from 5:30 PM.</span>`,
    ...examples(
      'SabhaCheckIn',
      `    <>
      <BapsQrCode value="https://www.baps.org/checkin/ravi-sabha" size="lg" aria-label="Check-in code for Ravi sabha" />
      <strong>Ravi sabha, 4 January 2027</strong>
      <span>Show this code at the entrance from 5:30 PM.</span>
    </>`,
    ),
  },
  Default: {
    primeng: `<baps-qr-code value="https://www.baps.org" ariaLabel="QR code for baps.org" />`,
    ...examples('QrCodeMedium', `    <BapsQrCode value="https://www.baps.org" aria-label="QR code for baps.org" />`),
  },
  Large: {
    primeng: `<baps-qr-code value="https://www.baps.org" size="lg" ariaLabel="QR code for baps.org" />`,
    ...examples('QrCodeLarge', `    <BapsQrCode value="https://www.baps.org" size="lg" aria-label="QR code for baps.org" />`),
  },
  GradientScan: {
    primeng: `<baps-qr-code value="https://www.baps.org" [scan]="true" ariaLabel="QR code for baps.org" />
<baps-qr-code value="https://www.baps.org" size="lg" [scan]="true" ariaLabel="QR code for baps.org" />`,
    ...examples(
      'ScanningCodes',
      `    <>
      <BapsQrCode value="https://www.baps.org" scan aria-label="QR code for baps.org" />
      <BapsQrCode value="https://www.baps.org" size="lg" scan aria-label="QR code for baps.org" />
    </>`,
    ),
  },
  CustomOptions: {
    primeng: `<baps-qr-code value="https://www.baps.org/seva" size="lg" color="primary" ariaLabel="QR code for seva sign-up" />
<baps-qr-code value="https://www.baps.org/seva" size="lg" color="primary" ariaLabel="QR code for seva sign-up">
  <img src="/logo.svg" alt="" />
</baps-qr-code>`,
    ...examples(
      'SevaCodes',
      `    <>
      <BapsQrCode value="https://www.baps.org/seva" size="lg" color="primary" aria-label="QR code for seva sign-up" />
      <BapsQrCode value="https://www.baps.org/seva" size="lg" color="primary" aria-label="QR code for seva sign-up">
        <img src="/logo.svg" alt="" />
      </BapsQrCode>
    </>`,
    ),
  },
};
