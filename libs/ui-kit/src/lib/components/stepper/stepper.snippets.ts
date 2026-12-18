/**
 * Framework snippets for the Stepper docs page.
 *
 * ## How it maps
 *
 * The Angular `bapsStepper` directive wraps PrimeNG's `p-stepper` component, and
 * `baps-step` wraps `p-step` / `p-step-panel`.
 *
 * In React, you build the DOM structure matching PrimeNG's output. The design-system
 * CSS scopes its styles to PrimeNG's `.p-stepper` and `.p-step` classes.
 */
/*
 * Route B: no Custom tab.
 *
 * Measured: 33 rule blocks, 24 touching PrimeNG. The rail geometry keys
 * off `p-stepper .p-step:has(...)`, so the connectors depend on PrimeNG's
 * own wrapper elements.
 *
 *
 * The React component emits the same class names, so a consuming app that
 * loads the kit's CSS gets the full look.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };
const SETUP = setupFor('stepper', true);

export const stepperSnippets: Record<string, SnippetSet> = {
  Default: {
    primeng: `<div style="width:56rem; max-width:100%">
  <baps-stepper [value]="2">
    <baps-step [value]="1" label="Basic info" icon="info-circle" status="completed">
      <div style="padding:1.5rem 0; font-size:0.875rem">Basic Info panel</div>
    </baps-step>
    <baps-step [value]="2" label="Eligibility" icon="checklist" [required]="true">
      <div style="padding:1.5rem 0; font-size:0.875rem">Eligibility panel</div>
    </baps-step>
    <baps-step [value]="3" label="Payment" icon="wallet-money">
      <div style="padding:1.5rem 0; font-size:0.875rem">Payment panel</div>
    </baps-step>
    <baps-step [value]="4" label="Promo code" icon="bill-list">
      <div style="padding:1.5rem 0; font-size:0.875rem">Promo Code panel</div>
    </baps-step>
    <baps-step [value]="5" label="Rooming" icon="bedside-table">
      <div style="padding:1.5rem 0; font-size:0.875rem">Rooming panel</div>
    </baps-step>
    <baps-step [value]="6" label="Daycare" icon="confetti">
      <div style="padding:1.5rem 0; font-size:0.875rem">Daycare panel</div>
    </baps-step>
    <baps-step [value]="7" label="Forms" icon="clipboard-list">
      <div style="padding:1.5rem 0; font-size:0.875rem">Forms panel</div>
    </baps-step>
    <baps-step [value]="8" label="Features" icon="settings">
      <div style="padding:1.5rem 0; font-size:0.875rem">Features panel</div>
    </baps-step>
  </baps-stepper>
</div>`,
    react: `${SETUP}

import { BapsStepper, BapsStepList, BapsStep, BapsStepPanels, BapsStepPanel } from '@org/ui-kit-react';

export function Default() {
  return (
    <div style={{ width: '56rem', maxWidth: '100%' }}>
      <BapsStepper defaultValue={2}>
        <BapsStepList>
          <BapsStep value={1} label="Basic info" icon="info-circle" status="completed" />
          <BapsStep value={2} label="Eligibility" icon="checklist" required={true} />
          <BapsStep value={3} label="Payment" icon="wallet-money" />
          <BapsStep value={4} label="Promo code" icon="bill-list" />
          <BapsStep value={5} label="Rooming" icon="bedside-table" />
          <BapsStep value={6} label="Daycare" icon="confetti" />
          <BapsStep value={7} label="Forms" icon="clipboard-list" />
          <BapsStep value={8} label="Features" icon="settings" />
        </BapsStepList>
        <BapsStepPanels>
          <BapsStepPanel value={1}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Basic Info panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={2}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Eligibility panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={3}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Payment panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={4}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Promo Code panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={5}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Rooming panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={6}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Daycare panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={7}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Forms panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={8}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Features panel</div>
          </BapsStepPanel>
        </BapsStepPanels>
      </BapsStepper>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

/* 'use client': BapsStepper keeps the active step in React state and the step
   headers are buttons, so it has to run in the browser. */
import { BapsStepper, BapsStepList, BapsStep, BapsStepPanels, BapsStepPanel } from '@org/ui-kit-react';

export default function Default() {
  return (
    <div style={{ width: '56rem', maxWidth: '100%' }}>
      <BapsStepper defaultValue={2}>
        <BapsStepList>
          <BapsStep value={1} label="Basic info" icon="info-circle" status="completed" />
          <BapsStep value={2} label="Eligibility" icon="checklist" required={true} />
          <BapsStep value={3} label="Payment" icon="wallet-money" />
          <BapsStep value={4} label="Promo code" icon="bill-list" />
          <BapsStep value={5} label="Rooming" icon="bedside-table" />
          <BapsStep value={6} label="Daycare" icon="confetti" />
          <BapsStep value={7} label="Forms" icon="clipboard-list" />
          <BapsStep value={8} label="Features" icon="settings" />
        </BapsStepList>
        <BapsStepPanels>
          <BapsStepPanel value={1}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Basic Info panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={2}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Eligibility panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={3}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Payment panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={4}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Promo Code panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={5}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Rooming panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={6}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Daycare panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={7}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Forms panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={8}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Features panel</div>
          </BapsStepPanel>
        </BapsStepPanels>
      </BapsStepper>
    </div>
  );
}`,
  },
  States: {
    primeng: `<div style="width:56rem; max-width:100%">
  <baps-stepper [value]="2">
    <baps-step [value]="1" label="Completed" icon="info-circle" status="completed">
      <div style="padding:1.5rem 0; font-size:0.875rem">Completed panel</div>
    </baps-step>
    <baps-step [value]="2" label="Active" icon="checklist">
      <div style="padding:1.5rem 0; font-size:0.875rem">Active panel</div>
    </baps-step>
    <baps-step [value]="3" label="In progress" icon="wallet-money" status="in-progress">
      <div style="padding:1.5rem 0; font-size:0.875rem">In Progress panel</div>
    </baps-step>
    <baps-step [value]="4" label="Invalid" icon="bill-list" status="invalid" [required]="true">
      <div style="padding:1.5rem 0; font-size:0.875rem">Invalid panel</div>
    </baps-step>
    <baps-step [value]="5" label="Default" icon="bedside-table">
      <div style="padding:1.5rem 0; font-size:0.875rem">Default panel</div>
    </baps-step>
    <baps-step [value]="6" label="Locked" icon="settings" [locked]="true">
      <div style="padding:1.5rem 0; font-size:0.875rem">Locked panel</div>
    </baps-step>
  </baps-stepper>
</div>`,
    react: `${SETUP}

import { BapsStepper, BapsStepList, BapsStep, BapsStepPanels, BapsStepPanel } from '@org/ui-kit-react';

export function States() {
  return (
    <div style={{ width: '56rem', maxWidth: '100%' }}>
      <BapsStepper defaultValue={2}>
        <BapsStepList>
          <BapsStep value={1} label="Completed" icon="info-circle" status="completed" />
          <BapsStep value={2} label="Active" icon="checklist" />
          <BapsStep value={3} label="In progress" icon="wallet-money" status="in-progress" />
          <BapsStep value={4} label="Invalid" icon="bill-list" status="invalid" required={true} />
          <BapsStep value={5} label="Default" icon="bedside-table" />
          <BapsStep value={6} label="Locked" icon="settings" locked={true} />
        </BapsStepList>
        <BapsStepPanels>
          <BapsStepPanel value={1}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Completed panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={2}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Active panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={3}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>In Progress panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={4}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Invalid panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={5}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Default panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={6}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Locked panel</div>
          </BapsStepPanel>
        </BapsStepPanels>
      </BapsStepper>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

/* 'use client': BapsStepper keeps the active step in React state and the step
   headers are buttons, so it has to run in the browser. */
import { BapsStepper, BapsStepList, BapsStep, BapsStepPanels, BapsStepPanel } from '@org/ui-kit-react';

export default function States() {
  return (
    <div style={{ width: '56rem', maxWidth: '100%' }}>
      <BapsStepper defaultValue={2}>
        <BapsStepList>
          <BapsStep value={1} label="Completed" icon="info-circle" status="completed" />
          <BapsStep value={2} label="Active" icon="checklist" />
          <BapsStep value={3} label="In progress" icon="wallet-money" status="in-progress" />
          <BapsStep value={4} label="Invalid" icon="bill-list" status="invalid" required={true} />
          <BapsStep value={5} label="Default" icon="bedside-table" />
          <BapsStep value={6} label="Locked" icon="settings" locked={true} />
        </BapsStepList>
        <BapsStepPanels>
          <BapsStepPanel value={1}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Completed panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={2}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Active panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={3}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>In Progress panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={4}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Invalid panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={5}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Default panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={6}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Locked panel</div>
          </BapsStepPanel>
        </BapsStepPanels>
      </BapsStepper>
    </div>
  );
}`,
  },
  ActiveAndCompleted: {
    primeng: `<div style="width:56rem; max-width:100%">
  <baps-stepper [value]="1">
    <baps-step [value]="1" label="Basic info" icon="info-circle" status="completed">
      <div style="padding:1.5rem 0; font-size:0.875rem">Basic Info panel</div>
    </baps-step>
    <baps-step [value]="2" label="Eligibility" icon="checklist" [required]="true">
      <div style="padding:1.5rem 0; font-size:0.875rem">Eligibility panel</div>
    </baps-step>
    <baps-step [value]="3" label="Payment" icon="wallet-money">
      <div style="padding:1.5rem 0; font-size:0.875rem">Payment panel</div>
    </baps-step>
    <baps-step [value]="4" label="Promo code" icon="bill-list">
      <div style="padding:1.5rem 0; font-size:0.875rem">Promo Code panel</div>
    </baps-step>
    <baps-step [value]="5" label="Rooming" icon="bedside-table">
      <div style="padding:1.5rem 0; font-size:0.875rem">Rooming panel</div>
    </baps-step>
    <baps-step [value]="6" label="Daycare" icon="confetti">
      <div style="padding:1.5rem 0; font-size:0.875rem">Daycare panel</div>
    </baps-step>
    <baps-step [value]="7" label="Forms" icon="clipboard-list">
      <div style="padding:1.5rem 0; font-size:0.875rem">Forms panel</div>
    </baps-step>
    <baps-step [value]="8" label="Features" icon="settings">
      <div style="padding:1.5rem 0; font-size:0.875rem">Features panel</div>
    </baps-step>
  </baps-stepper>
</div>`,
    react: `${SETUP}

import { BapsStepper, BapsStepList, BapsStep, BapsStepPanels, BapsStepPanel } from '@org/ui-kit-react';

export function ActiveAndCompleted() {
  return (
    <div style={{ width: '56rem', maxWidth: '100%' }}>
      <BapsStepper defaultValue={1}>
        <BapsStepList>
          <BapsStep value={1} label="Basic info" icon="info-circle" status="completed" />
          <BapsStep value={2} label="Eligibility" icon="checklist" required={true} />
          <BapsStep value={3} label="Payment" icon="wallet-money" />
          <BapsStep value={4} label="Promo code" icon="bill-list" />
          <BapsStep value={5} label="Rooming" icon="bedside-table" />
          <BapsStep value={6} label="Daycare" icon="confetti" />
          <BapsStep value={7} label="Forms" icon="clipboard-list" />
          <BapsStep value={8} label="Features" icon="settings" />
        </BapsStepList>
        <BapsStepPanels>
          <BapsStepPanel value={1}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Basic Info panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={2}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Eligibility panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={3}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Payment panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={4}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Promo Code panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={5}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Rooming panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={6}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Daycare panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={7}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Forms panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={8}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Features panel</div>
          </BapsStepPanel>
        </BapsStepPanels>
      </BapsStepper>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

/* 'use client': BapsStepper keeps the active step in React state and the step
   headers are buttons, so it has to run in the browser. */
import { BapsStepper, BapsStepList, BapsStep, BapsStepPanels, BapsStepPanel } from '@org/ui-kit-react';

export default function ActiveAndCompleted() {
  return (
    <div style={{ width: '56rem', maxWidth: '100%' }}>
      <BapsStepper defaultValue={1}>
        <BapsStepList>
          <BapsStep value={1} label="Basic info" icon="info-circle" status="completed" />
          <BapsStep value={2} label="Eligibility" icon="checklist" required={true} />
          <BapsStep value={3} label="Payment" icon="wallet-money" />
          <BapsStep value={4} label="Promo code" icon="bill-list" />
          <BapsStep value={5} label="Rooming" icon="bedside-table" />
          <BapsStep value={6} label="Daycare" icon="confetti" />
          <BapsStep value={7} label="Forms" icon="clipboard-list" />
          <BapsStep value={8} label="Features" icon="settings" />
        </BapsStepList>
        <BapsStepPanels>
          <BapsStepPanel value={1}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Basic Info panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={2}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Eligibility panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={3}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Payment panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={4}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Promo Code panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={5}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Rooming panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={6}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Daycare panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={7}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Forms panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={8}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Features panel</div>
          </BapsStepPanel>
        </BapsStepPanels>
      </BapsStepper>
    </div>
  );
}`,
  },
  RequiredSteps: {
    primeng: `<div style="width:56rem; max-width:100%">
  <baps-stepper [value]="1">
    <baps-step [value]="1" label="Basic info" icon="info-circle" [required]="true">
      <div style="padding:1.5rem 0; font-size:0.875rem">Basic Info panel</div>
    </baps-step>
    <baps-step [value]="2" label="Eligibility" icon="checklist" [required]="true">
      <div style="padding:1.5rem 0; font-size:0.875rem">Eligibility panel</div>
    </baps-step>
    <baps-step [value]="3" label="Payment" icon="wallet-money">
      <div style="padding:1.5rem 0; font-size:0.875rem">Payment panel</div>
    </baps-step>
    <baps-step [value]="4" label="Promo code" icon="bill-list">
      <div style="padding:1.5rem 0; font-size:0.875rem">Promo Code panel</div>
    </baps-step>
    <baps-step [value]="5" label="Rooming" icon="bedside-table">
      <div style="padding:1.5rem 0; font-size:0.875rem">Rooming panel</div>
    </baps-step>
    <baps-step [value]="6" label="Daycare" icon="confetti">
      <div style="padding:1.5rem 0; font-size:0.875rem">Daycare panel</div>
    </baps-step>
    <baps-step [value]="7" label="Forms" icon="clipboard-list">
      <div style="padding:1.5rem 0; font-size:0.875rem">Forms panel</div>
    </baps-step>
    <baps-step [value]="8" label="Features" icon="settings">
      <div style="padding:1.5rem 0; font-size:0.875rem">Features panel</div>
    </baps-step>
  </baps-stepper>
</div>`,
    react: `${SETUP}

import { BapsStepper, BapsStepList, BapsStep, BapsStepPanels, BapsStepPanel } from '@org/ui-kit-react';

export function RequiredSteps() {
  return (
    <div style={{ width: '56rem', maxWidth: '100%' }}>
      <BapsStepper defaultValue={1}>
        <BapsStepList>
          <BapsStep value={1} label="Basic info" icon="info-circle" required={true} />
          <BapsStep value={2} label="Eligibility" icon="checklist" required={true} />
          <BapsStep value={3} label="Payment" icon="wallet-money" />
          <BapsStep value={4} label="Promo code" icon="bill-list" />
          <BapsStep value={5} label="Rooming" icon="bedside-table" />
          <BapsStep value={6} label="Daycare" icon="confetti" />
          <BapsStep value={7} label="Forms" icon="clipboard-list" />
          <BapsStep value={8} label="Features" icon="settings" />
        </BapsStepList>
        <BapsStepPanels>
          <BapsStepPanel value={1}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Basic Info panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={2}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Eligibility panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={3}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Payment panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={4}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Promo Code panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={5}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Rooming panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={6}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Daycare panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={7}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Forms panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={8}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Features panel</div>
          </BapsStepPanel>
        </BapsStepPanels>
      </BapsStepper>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

/* 'use client': BapsStepper keeps the active step in React state and the step
   headers are buttons, so it has to run in the browser. */
import { BapsStepper, BapsStepList, BapsStep, BapsStepPanels, BapsStepPanel } from '@org/ui-kit-react';

export default function RequiredSteps() {
  return (
    <div style={{ width: '56rem', maxWidth: '100%' }}>
      <BapsStepper defaultValue={1}>
        <BapsStepList>
          <BapsStep value={1} label="Basic info" icon="info-circle" required={true} />
          <BapsStep value={2} label="Eligibility" icon="checklist" required={true} />
          <BapsStep value={3} label="Payment" icon="wallet-money" />
          <BapsStep value={4} label="Promo code" icon="bill-list" />
          <BapsStep value={5} label="Rooming" icon="bedside-table" />
          <BapsStep value={6} label="Daycare" icon="confetti" />
          <BapsStep value={7} label="Forms" icon="clipboard-list" />
          <BapsStep value={8} label="Features" icon="settings" />
        </BapsStepList>
        <BapsStepPanels>
          <BapsStepPanel value={1}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Basic Info panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={2}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Eligibility panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={3}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Payment panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={4}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Promo Code panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={5}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Rooming panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={6}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Daycare panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={7}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Forms panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={8}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Features panel</div>
          </BapsStepPanel>
        </BapsStepPanels>
      </BapsStepper>
    </div>
  );
}`,
  },
  Linear: {
    primeng: `<div style="width:56rem; max-width:100%">
  <baps-stepper [value]="1" [linear]="true">
    <baps-step [value]="1" label="Basic info" icon="info-circle" status="completed">
      <div style="padding:1.5rem 0; font-size:0.875rem">Basic Info panel</div>
    </baps-step>
    <baps-step [value]="2" label="Eligibility" icon="checklist" [required]="true">
      <div style="padding:1.5rem 0; font-size:0.875rem">Eligibility panel</div>
    </baps-step>
    <baps-step [value]="3" label="Payment" icon="wallet-money">
      <div style="padding:1.5rem 0; font-size:0.875rem">Payment panel</div>
    </baps-step>
    <baps-step [value]="4" label="Promo code" icon="bill-list">
      <div style="padding:1.5rem 0; font-size:0.875rem">Promo Code panel</div>
    </baps-step>
    <baps-step [value]="5" label="Rooming" icon="bedside-table">
      <div style="padding:1.5rem 0; font-size:0.875rem">Rooming panel</div>
    </baps-step>
    <baps-step [value]="6" label="Daycare" icon="confetti">
      <div style="padding:1.5rem 0; font-size:0.875rem">Daycare panel</div>
    </baps-step>
    <baps-step [value]="7" label="Forms" icon="clipboard-list">
      <div style="padding:1.5rem 0; font-size:0.875rem">Forms panel</div>
    </baps-step>
    <baps-step [value]="8" label="Features" icon="settings">
      <div style="padding:1.5rem 0; font-size:0.875rem">Features panel</div>
    </baps-step>
  </baps-stepper>
</div>`,
    react: `${SETUP}

import { BapsStepper, BapsStepList, BapsStep, BapsStepPanels, BapsStepPanel } from '@org/ui-kit-react';

export function Linear() {
  return (
    <div style={{ width: '56rem', maxWidth: '100%' }}>
      <BapsStepper defaultValue={1} linear={true}>
        <BapsStepList>
          <BapsStep value={1} label="Basic info" icon="info-circle" status="completed" />
          <BapsStep value={2} label="Eligibility" icon="checklist" required={true} />
          <BapsStep value={3} label="Payment" icon="wallet-money" />
          <BapsStep value={4} label="Promo code" icon="bill-list" />
          <BapsStep value={5} label="Rooming" icon="bedside-table" />
          <BapsStep value={6} label="Daycare" icon="confetti" />
          <BapsStep value={7} label="Forms" icon="clipboard-list" />
          <BapsStep value={8} label="Features" icon="settings" />
        </BapsStepList>
        <BapsStepPanels>
          <BapsStepPanel value={1}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Basic Info panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={2}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Eligibility panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={3}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Payment panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={4}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Promo Code panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={5}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Rooming panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={6}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Daycare panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={7}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Forms panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={8}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Features panel</div>
          </BapsStepPanel>
        </BapsStepPanels>
      </BapsStepper>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

/* 'use client': BapsStepper keeps the active step in React state and the step
   headers are buttons, so it has to run in the browser. */
import { BapsStepper, BapsStepList, BapsStep, BapsStepPanels, BapsStepPanel } from '@org/ui-kit-react';

export default function Linear() {
  return (
    <div style={{ width: '56rem', maxWidth: '100%' }}>
      <BapsStepper defaultValue={1} linear={true}>
        <BapsStepList>
          <BapsStep value={1} label="Basic info" icon="info-circle" status="completed" />
          <BapsStep value={2} label="Eligibility" icon="checklist" required={true} />
          <BapsStep value={3} label="Payment" icon="wallet-money" />
          <BapsStep value={4} label="Promo code" icon="bill-list" />
          <BapsStep value={5} label="Rooming" icon="bedside-table" />
          <BapsStep value={6} label="Daycare" icon="confetti" />
          <BapsStep value={7} label="Forms" icon="clipboard-list" />
          <BapsStep value={8} label="Features" icon="settings" />
        </BapsStepList>
        <BapsStepPanels>
          <BapsStepPanel value={1}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Basic Info panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={2}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Eligibility panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={3}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Payment panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={4}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Promo Code panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={5}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Rooming panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={6}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Daycare panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={7}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Forms panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={8}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Features panel</div>
          </BapsStepPanel>
        </BapsStepPanels>
      </BapsStepper>
    </div>
  );
}`,
  },
  FirstStep: {
    primeng: `<div style="width:56rem; max-width:100%">
  <baps-stepper [value]="1">
    <baps-step [value]="1" label="Basic info" icon="info-circle">
      <div style="padding:1.5rem 0; font-size:0.875rem">Basic Info panel</div>
    </baps-step>
    <baps-step [value]="2" label="Eligibility" icon="checklist" [required]="true">
      <div style="padding:1.5rem 0; font-size:0.875rem">Eligibility panel</div>
    </baps-step>
    <baps-step [value]="3" label="Payment" icon="wallet-money">
      <div style="padding:1.5rem 0; font-size:0.875rem">Payment panel</div>
    </baps-step>
    <baps-step [value]="4" label="Promo code" icon="bill-list">
      <div style="padding:1.5rem 0; font-size:0.875rem">Promo Code panel</div>
    </baps-step>
    <baps-step [value]="5" label="Rooming" icon="bedside-table">
      <div style="padding:1.5rem 0; font-size:0.875rem">Rooming panel</div>
    </baps-step>
    <baps-step [value]="6" label="Daycare" icon="confetti">
      <div style="padding:1.5rem 0; font-size:0.875rem">Daycare panel</div>
    </baps-step>
    <baps-step [value]="7" label="Forms" icon="clipboard-list">
      <div style="padding:1.5rem 0; font-size:0.875rem">Forms panel</div>
    </baps-step>
    <baps-step [value]="8" label="Features" icon="settings">
      <div style="padding:1.5rem 0; font-size:0.875rem">Features panel</div>
    </baps-step>
  </baps-stepper>
</div>`,
    react: `${SETUP}

import { BapsStepper, BapsStepList, BapsStep, BapsStepPanels, BapsStepPanel } from '@org/ui-kit-react';

export function FirstStep() {
  return (
    <div style={{ width: '56rem', maxWidth: '100%' }}>
      <BapsStepper defaultValue={1}>
        <BapsStepList>
          <BapsStep value={1} label="Basic info" icon="info-circle" />
          <BapsStep value={2} label="Eligibility" icon="checklist" required={true} />
          <BapsStep value={3} label="Payment" icon="wallet-money" />
          <BapsStep value={4} label="Promo code" icon="bill-list" />
          <BapsStep value={5} label="Rooming" icon="bedside-table" />
          <BapsStep value={6} label="Daycare" icon="confetti" />
          <BapsStep value={7} label="Forms" icon="clipboard-list" />
          <BapsStep value={8} label="Features" icon="settings" />
        </BapsStepList>
        <BapsStepPanels>
          <BapsStepPanel value={1}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Basic Info panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={2}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Eligibility panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={3}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Payment panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={4}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Promo Code panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={5}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Rooming panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={6}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Daycare panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={7}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Forms panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={8}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Features panel</div>
          </BapsStepPanel>
        </BapsStepPanels>
      </BapsStepper>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

/* 'use client': BapsStepper keeps the active step in React state and the step
   headers are buttons, so it has to run in the browser. */
import { BapsStepper, BapsStepList, BapsStep, BapsStepPanels, BapsStepPanel } from '@org/ui-kit-react';

export default function FirstStep() {
  return (
    <div style={{ width: '56rem', maxWidth: '100%' }}>
      <BapsStepper defaultValue={1}>
        <BapsStepList>
          <BapsStep value={1} label="Basic info" icon="info-circle" />
          <BapsStep value={2} label="Eligibility" icon="checklist" required={true} />
          <BapsStep value={3} label="Payment" icon="wallet-money" />
          <BapsStep value={4} label="Promo code" icon="bill-list" />
          <BapsStep value={5} label="Rooming" icon="bedside-table" />
          <BapsStep value={6} label="Daycare" icon="confetti" />
          <BapsStep value={7} label="Forms" icon="clipboard-list" />
          <BapsStep value={8} label="Features" icon="settings" />
        </BapsStepList>
        <BapsStepPanels>
          <BapsStepPanel value={1}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Basic Info panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={2}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Eligibility panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={3}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Payment panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={4}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Promo Code panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={5}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Rooming panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={6}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Daycare panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={7}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Forms panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={8}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Features panel</div>
          </BapsStepPanel>
        </BapsStepPanels>
      </BapsStepper>
    </div>
  );
}`,
  },
  Numbered: {
    primeng: `<div style="width:40rem; max-width:100%">
  <p-stepper bapsStepper [value]="2">
    <p-step-list>
      <p-step [value]="1">Details</p-step>
      <p-step [value]="2">Departments</p-step>
      <p-step [value]="3">Review</p-step>
    </p-step-list>
    <p-step-panels>
      <p-step-panel [value]="1">
        <ng-template #content>
          <div style="padding:1.5rem 0; font-size:0.875rem">Name the template and pick its type.</div>
        </ng-template>
      </p-step-panel>
      <p-step-panel [value]="2">
        <ng-template #content>
          <div style="padding:1.5rem 0; font-size:0.875rem">Choose which departments it applies to.</div>
        </ng-template>
      </p-step-panel>
      <p-step-panel [value]="3">
        <ng-template #content>
          <div style="padding:1.5rem 0; font-size:0.875rem">Check everything, then publish.</div>
        </ng-template>
      </p-step-panel>
    </p-step-panels>
  </p-stepper>
</div>`,
    react: `${SETUP}

import { BapsStepper, BapsStepList, BapsStep, BapsStepPanels, BapsStepPanel } from '@org/ui-kit-react';

export function Numbered() {
  return (
    <div style={{ width: '40rem', maxWidth: '100%' }}>
      {/* No icon on a BapsStep = the numbered header (number, then label). */}
      <BapsStepper defaultValue={2} brand="mybky">
        <BapsStepList>
          <BapsStep value={1} label="Details" />
          <BapsStep value={2} label="Departments" />
          <BapsStep value={3} label="Review" />
        </BapsStepList>
        <BapsStepPanels>
          <BapsStepPanel value={1}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Name the template and pick its type.</div>
          </BapsStepPanel>
          <BapsStepPanel value={2}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Choose which departments it applies to.</div>
          </BapsStepPanel>
          <BapsStepPanel value={3}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Check everything, then publish.</div>
          </BapsStepPanel>
        </BapsStepPanels>
      </BapsStepper>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

/* 'use client': BapsStepper keeps the active step in React state and the step
   headers are buttons, so it has to run in the browser. */
import { BapsStepper, BapsStepList, BapsStep, BapsStepPanels, BapsStepPanel } from '@org/ui-kit-react';

export default function Numbered() {
  return (
    <div style={{ width: '40rem', maxWidth: '100%' }}>
      {/* No icon on a BapsStep = the numbered header (number, then label). */}
      <BapsStepper defaultValue={2} brand="mybky">
        <BapsStepList>
          <BapsStep value={1} label="Details" />
          <BapsStep value={2} label="Departments" />
          <BapsStep value={3} label="Review" />
        </BapsStepList>
        <BapsStepPanels>
          <BapsStepPanel value={1}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Name the template and pick its type.</div>
          </BapsStepPanel>
          <BapsStepPanel value={2}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Choose which departments it applies to.</div>
          </BapsStepPanel>
          <BapsStepPanel value={3}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Check everything, then publish.</div>
          </BapsStepPanel>
        </BapsStepPanels>
      </BapsStepper>
    </div>
  );
}`,
  },
  NumberedSampark: {
    primeng: `<div style="width:40rem; max-width:100%">
  <p-stepper bapsStepper brand="sampark" [value]="2">
    <p-step-list>
      <p-step [value]="1">Details</p-step>
      <p-step [value]="2">Departments</p-step>
      <p-step [value]="3">Review</p-step>
    </p-step-list>
    <p-step-panels>
      <p-step-panel [value]="1">
        <ng-template #content>
          <div style="padding:1.5rem 0; font-size:0.875rem">Name the template and pick its type.</div>
        </ng-template>
      </p-step-panel>
      <p-step-panel [value]="2">
        <ng-template #content>
          <div style="padding:1.5rem 0; font-size:0.875rem">Choose which departments it applies to.</div>
        </ng-template>
      </p-step-panel>
      <p-step-panel [value]="3">
        <ng-template #content>
          <div style="padding:1.5rem 0; font-size:0.875rem">Check everything, then publish.</div>
        </ng-template>
      </p-step-panel>
    </p-step-panels>
  </p-stepper>
</div>`,
    react: `${SETUP}

import { BapsStepper, BapsStepList, BapsStep, BapsStepPanels, BapsStepPanel } from '@org/ui-kit-react';

export function NumberedSampark() {
  return (
    <div style={{ width: '40rem', maxWidth: '100%' }}>
      {/* brand="sampark" puts the Sampark numbered skin on this stepper. */}
      <BapsStepper defaultValue={2} brand="sampark">
        <BapsStepList>
          <BapsStep value={1} label="Details" />
          <BapsStep value={2} label="Departments" />
          <BapsStep value={3} label="Review" />
        </BapsStepList>
        <BapsStepPanels>
          <BapsStepPanel value={1}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Name the template and pick its type.</div>
          </BapsStepPanel>
          <BapsStepPanel value={2}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Choose which departments it applies to.</div>
          </BapsStepPanel>
          <BapsStepPanel value={3}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Check everything, then publish.</div>
          </BapsStepPanel>
        </BapsStepPanels>
      </BapsStepper>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

/* 'use client': BapsStepper keeps the active step in React state and the step
   headers are buttons, so it has to run in the browser. */
import { BapsStepper, BapsStepList, BapsStep, BapsStepPanels, BapsStepPanel } from '@org/ui-kit-react';

export default function NumberedSampark() {
  return (
    <div style={{ width: '40rem', maxWidth: '100%' }}>
      {/* brand="sampark" puts the Sampark numbered skin on this stepper. */}
      <BapsStepper defaultValue={2} brand="sampark">
        <BapsStepList>
          <BapsStep value={1} label="Details" />
          <BapsStep value={2} label="Departments" />
          <BapsStep value={3} label="Review" />
        </BapsStepList>
        <BapsStepPanels>
          <BapsStepPanel value={1}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Name the template and pick its type.</div>
          </BapsStepPanel>
          <BapsStepPanel value={2}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Choose which departments it applies to.</div>
          </BapsStepPanel>
          <BapsStepPanel value={3}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Check everything, then publish.</div>
          </BapsStepPanel>
        </BapsStepPanels>
      </BapsStepper>
    </div>
  );
}`,
  },
  Wrapper: {
    primeng: `<div style="width:56rem; max-width:100%">
  <baps-stepper [value]="2">
    <baps-step [value]="1" label="Basic info" icon="info-circle" status="completed">
      <div style="padding:1.5rem 0; font-size:0.875rem">Basic Info panel</div>
    </baps-step>
    <baps-step [value]="2" label="Eligibility" icon="checklist" [required]="true">
      <div style="padding:1.5rem 0; font-size:0.875rem">Eligibility panel</div>
    </baps-step>
    <baps-step [value]="3" label="Payment" icon="wallet-money">
      <div style="padding:1.5rem 0; font-size:0.875rem">Payment panel</div>
    </baps-step>
    <baps-step [value]="4" label="Promo code" icon="bill-list">
      <div style="padding:1.5rem 0; font-size:0.875rem">Promo Code panel</div>
    </baps-step>
    <baps-step [value]="5" label="Features" icon="settings" [locked]="true">
      <div style="padding:1.5rem 0; font-size:0.875rem">Features panel</div>
    </baps-step>
  </baps-stepper>
</div>`,
    react: `${SETUP}

import { useState } from 'react';
import { BapsStepper, BapsStepList, BapsStep, BapsStepPanels, BapsStepPanel } from '@org/ui-kit-react';

export function Wrapper() {
  const [current, setCurrent] = useState(2);

  return (
    <div style={{ width: '56rem', maxWidth: '100%' }}>
      <BapsStepper value={current} onValueChange={(next) => setCurrent(Number(next))} brand="mybky">
        <BapsStepList>
          <BapsStep value={1} label="Basic info" icon="info-circle" status="completed" />
          <BapsStep value={2} label="Eligibility" icon="checklist" required={true} />
          <BapsStep value={3} label="Payment" icon="wallet-money" />
          <BapsStep value={4} label="Promo code" icon="bill-list" />
          <BapsStep value={5} label="Features" icon="settings" locked={true} />
        </BapsStepList>
        <BapsStepPanels>
          <BapsStepPanel value={1}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Basic Info panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={2}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Eligibility panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={3}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Payment panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={4}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Promo Code panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={5}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Features panel</div>
          </BapsStepPanel>
        </BapsStepPanels>
      </BapsStepper>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

import { useState } from 'react';
import { BapsStepper, BapsStepList, BapsStep, BapsStepPanels, BapsStepPanel } from '@org/ui-kit-react';

export default function Wrapper() {
  const [current, setCurrent] = useState(2);

  return (
    <div style={{ width: '56rem', maxWidth: '100%' }}>
      <BapsStepper value={current} onValueChange={(next) => setCurrent(Number(next))} brand="mybky">
        <BapsStepList>
          <BapsStep value={1} label="Basic info" icon="info-circle" status="completed" />
          <BapsStep value={2} label="Eligibility" icon="checklist" required={true} />
          <BapsStep value={3} label="Payment" icon="wallet-money" />
          <BapsStep value={4} label="Promo code" icon="bill-list" />
          <BapsStep value={5} label="Features" icon="settings" locked={true} />
        </BapsStepList>
        <BapsStepPanels>
          <BapsStepPanel value={1}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Basic Info panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={2}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Eligibility panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={3}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Payment panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={4}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Promo Code panel</div>
          </BapsStepPanel>
          <BapsStepPanel value={5}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Features panel</div>
          </BapsStepPanel>
        </BapsStepPanels>
      </BapsStepper>
    </div>
  );
}`,
  },
  WrapperNumbered: {
    primeng: `<div style="width:40rem; max-width:100%">
  <baps-stepper [value]="2">
    <baps-step [value]="1" label="Details">
      <div style="padding:1.5rem 0; font-size:0.875rem">Name the template and pick its type.</div>
    </baps-step>
    <baps-step [value]="2" label="Departments">
      <div style="padding:1.5rem 0; font-size:0.875rem">Choose which departments it applies to.</div>
    </baps-step>
    <baps-step [value]="3" label="Review">
      <div style="padding:1.5rem 0; font-size:0.875rem">Check everything, then publish.</div>
    </baps-step>
  </baps-stepper>
</div>`,
    react: `${SETUP}

import { useState } from 'react';
import { BapsStepper, BapsStepList, BapsStep, BapsStepPanels, BapsStepPanel } from '@org/ui-kit-react';

export function WrapperNumbered() {
  const [current, setCurrent] = useState(2);

  return (
    <div style={{ width: '40rem', maxWidth: '100%' }}>
      <BapsStepper value={current} onValueChange={(next) => setCurrent(Number(next))} brand="mybky">
        <BapsStepList>
          <BapsStep value={1} label="Details" />
          <BapsStep value={2} label="Departments" />
          <BapsStep value={3} label="Review" />
        </BapsStepList>
        <BapsStepPanels>
          <BapsStepPanel value={1}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Name the template and pick its type.</div>
          </BapsStepPanel>
          <BapsStepPanel value={2}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Choose which departments it applies to.</div>
          </BapsStepPanel>
          <BapsStepPanel value={3}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Check everything, then publish.</div>
          </BapsStepPanel>
        </BapsStepPanels>
      </BapsStepper>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

import { useState } from 'react';
import { BapsStepper, BapsStepList, BapsStep, BapsStepPanels, BapsStepPanel } from '@org/ui-kit-react';

export default function WrapperNumbered() {
  const [current, setCurrent] = useState(2);

  return (
    <div style={{ width: '40rem', maxWidth: '100%' }}>
      <BapsStepper value={current} onValueChange={(next) => setCurrent(Number(next))} brand="mybky">
        <BapsStepList>
          <BapsStep value={1} label="Details" />
          <BapsStep value={2} label="Departments" />
          <BapsStep value={3} label="Review" />
        </BapsStepList>
        <BapsStepPanels>
          <BapsStepPanel value={1}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Name the template and pick its type.</div>
          </BapsStepPanel>
          <BapsStepPanel value={2}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Choose which departments it applies to.</div>
          </BapsStepPanel>
          <BapsStepPanel value={3}>
            <div style={{ padding: '1.5rem 0', fontSize: '0.875rem' }}>Check everything, then publish.</div>
          </BapsStepPanel>
        </BapsStepPanels>
      </BapsStepper>
    </div>
  );
}`,
  },
};
