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
    <baps-step [value]="1" label="Basic Info" icon="info-circle" status="completed">
      <div style="padding:1.5rem 0; font-size:0.875rem">Basic Info panel</div>
    </baps-step>
    <baps-step [value]="2" label="Eligibility" icon="checklist" [required]="true">
      <div style="padding:1.5rem 0; font-size:0.875rem">Eligibility panel</div>
    </baps-step>
    <baps-step [value]="3" label="Payment" icon="wallet-money">
      <div style="padding:1.5rem 0; font-size:0.875rem">Payment panel</div>
    </baps-step>
    <baps-step [value]="4" label="Promo Code" icon="bill-list">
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

import { useState } from 'react';

export function Default() {
  const [active, setActive] = useState(1);

  return (
    <div className="p-stepper p-component">
      <ul className="p-stepper-nav" role="tablist">
        {[1, 2, 3].map(step => (
          <li key={step} className={\`p-stepper-action \${active === step ? 'p-highlight' : ''}\`} role="presentation">
            <button className="p-stepper-action" role="tab" aria-selected={active === step} onClick={() => setActive(step)}>
              <span className="p-stepper-number">{step}</span>
              <span className="p-stepper-title">Header {step}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="p-stepper-panels">
        <div className="p-stepper-panel" role="tabpanel">
          Content {active}
        </div>
      </div>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

/* 'use client': which step is active is React state and the step headers
   are buttons, so this renders nothing useful on the server. */
import { useState } from 'react';

export default function Default() {
  const [active, setActive] = useState(1);

  return (
    <div className="p-stepper p-component">
      <ul className="p-stepper-nav" role="tablist">
        {[1, 2, 3].map(step => (
          <li key={step} className={\`p-stepper-action \${active === step ? 'p-highlight' : ''}\`} role="presentation">
            <button className="p-stepper-action" role="tab" aria-selected={active === step} onClick={() => setActive(step)}>
              <span className="p-stepper-number">{step}</span>
              <span className="p-stepper-title">Header {step}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="p-stepper-panels">
        <div className="p-stepper-panel" role="tabpanel">
          Content {active}
        </div>
      </div>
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
    <baps-step [value]="3" label="In Progress" icon="wallet-money" status="in-progress">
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

export function States() {
  return (
    <div className="p-stepper p-component">
      <ul className="p-stepper-nav" role="tablist">
        <li className="p-stepper-action p-highlight" role="presentation">
          <button className="p-stepper-action" role="tab" aria-selected={true}>
            <span className="p-stepper-number">1</span>
            <span className="p-stepper-title">Active</span>
          </button>
        </li>
        <li className="p-stepper-action" role="presentation">
          <button className="p-stepper-action" role="tab" disabled>
            <span className="p-stepper-number">2</span>
            <span className="p-stepper-title">Disabled</span>
          </button>
        </li>
      </ul>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

export function States() {
  return (
    <div className="p-stepper p-component">
      <ul className="p-stepper-nav" role="tablist">
        <li className="p-stepper-action p-highlight" role="presentation">
          <button className="p-stepper-action" role="tab" aria-selected={true}>
            <span className="p-stepper-number">1</span>
            <span className="p-stepper-title">Active</span>
          </button>
        </li>
        <li className="p-stepper-action" role="presentation">
          <button className="p-stepper-action" role="tab" disabled>
            <span className="p-stepper-number">2</span>
            <span className="p-stepper-title">Disabled</span>
          </button>
        </li>
      </ul>
    </div>
  );
}`,
  },
  ActiveAndCompleted: {
    primeng: `<div style="width:56rem; max-width:100%">
  <baps-stepper [value]="1">
    <baps-step [value]="1" label="Basic Info" icon="info-circle" status="completed">
      <div style="padding:1.5rem 0; font-size:0.875rem">Basic Info panel</div>
    </baps-step>
    <baps-step [value]="2" label="Eligibility" icon="checklist" [required]="true">
      <div style="padding:1.5rem 0; font-size:0.875rem">Eligibility panel</div>
    </baps-step>
    <baps-step [value]="3" label="Payment" icon="wallet-money">
      <div style="padding:1.5rem 0; font-size:0.875rem">Payment panel</div>
    </baps-step>
    <baps-step [value]="4" label="Promo Code" icon="bill-list">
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

export function ActiveAndCompleted() {
  return (
    <div className="p-stepper p-component">
      <ul className="p-stepper-nav" role="tablist">
        <li className="p-stepper-action p-stepper-completed" role="presentation">
          <button className="p-stepper-action" role="tab">
            <span className="p-stepper-number">1</span>
            <span className="p-stepper-title">Completed</span>
          </button>
        </li>
        <li className="p-stepper-action p-highlight" role="presentation">
          <button className="p-stepper-action" role="tab" aria-selected={true}>
            <span className="p-stepper-number">2</span>
            <span className="p-stepper-title">Active</span>
          </button>
        </li>
      </ul>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

export function ActiveAndCompleted() {
  return (
    <div className="p-stepper p-component">
      <ul className="p-stepper-nav" role="tablist">
        <li className="p-stepper-action p-stepper-completed" role="presentation">
          <button className="p-stepper-action" role="tab">
            <span className="p-stepper-number">1</span>
            <span className="p-stepper-title">Completed</span>
          </button>
        </li>
        <li className="p-stepper-action p-highlight" role="presentation">
          <button className="p-stepper-action" role="tab" aria-selected={true}>
            <span className="p-stepper-number">2</span>
            <span className="p-stepper-title">Active</span>
          </button>
        </li>
      </ul>
    </div>
  );
}`,
  },
  RequiredSteps: {
    primeng: `<div style="width:56rem; max-width:100%">
  <baps-stepper [value]="1">
    <baps-step [value]="1" label="Basic Info" icon="info-circle" [required]="true">
      <div style="padding:1.5rem 0; font-size:0.875rem">Basic Info panel</div>
    </baps-step>
    <baps-step [value]="2" label="Eligibility" icon="checklist" [required]="true">
      <div style="padding:1.5rem 0; font-size:0.875rem">Eligibility panel</div>
    </baps-step>
    <baps-step [value]="3" label="Payment" icon="wallet-money">
      <div style="padding:1.5rem 0; font-size:0.875rem">Payment panel</div>
    </baps-step>
    <baps-step [value]="4" label="Promo Code" icon="bill-list">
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

export function RequiredSteps() {
  return (
    <div className="p-stepper p-component">
      <ul className="p-stepper-nav" role="tablist">
        <li className="p-stepper-action" role="presentation">
          <button className="p-stepper-action" role="tab">
            <span className="p-stepper-number">1</span>
            <span className="p-stepper-title">
              Header
              <span style={{ color: 'red', marginLeft: '4px' }}>*</span>
            </span>
          </button>
        </li>
      </ul>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

export function RequiredSteps() {
  return (
    <div className="p-stepper p-component">
      <ul className="p-stepper-nav" role="tablist">
        <li className="p-stepper-action" role="presentation">
          <button className="p-stepper-action" role="tab">
            <span className="p-stepper-number">1</span>
            <span className="p-stepper-title">
              Header
              <span style={{ color: 'red', marginLeft: '4px' }}>*</span>
            </span>
          </button>
        </li>
      </ul>
    </div>
  );
}`,
  },
  Linear: {
    primeng: `<div style="width:56rem; max-width:100%">
  <baps-stepper [value]="1" [linear]="true">
    <baps-step [value]="1" label="Basic Info" icon="info-circle" status="completed">
      <div style="padding:1.5rem 0; font-size:0.875rem">Basic Info panel</div>
    </baps-step>
    <baps-step [value]="2" label="Eligibility" icon="checklist" [required]="true">
      <div style="padding:1.5rem 0; font-size:0.875rem">Eligibility panel</div>
    </baps-step>
    <baps-step [value]="3" label="Payment" icon="wallet-money">
      <div style="padding:1.5rem 0; font-size:0.875rem">Payment panel</div>
    </baps-step>
    <baps-step [value]="4" label="Promo Code" icon="bill-list">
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

export function Linear() {
  return (
    <div className="p-stepper p-component p-stepper-linear">
      <ul className="p-stepper-nav" role="tablist">
        <li className="p-stepper-action p-highlight" role="presentation">
          <button className="p-stepper-action" role="tab" aria-selected={true}>
            <span className="p-stepper-number">1</span>
            <span className="p-stepper-title">Linear Flow</span>
          </button>
        </li>
      </ul>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

export function Linear() {
  return (
    <div className="p-stepper p-component p-stepper-linear">
      <ul className="p-stepper-nav" role="tablist">
        <li className="p-stepper-action p-highlight" role="presentation">
          <button className="p-stepper-action" role="tab" aria-selected={true}>
            <span className="p-stepper-number">1</span>
            <span className="p-stepper-title">Linear Flow</span>
          </button>
        </li>
      </ul>
    </div>
  );
}`,
  },
  FirstStep: {
    primeng: `<div style="width:56rem; max-width:100%">
  <baps-stepper [value]="1">
    <baps-step [value]="1" label="Basic Info" icon="info-circle">
      <div style="padding:1.5rem 0; font-size:0.875rem">Basic Info panel</div>
    </baps-step>
    <baps-step [value]="2" label="Eligibility" icon="checklist" [required]="true">
      <div style="padding:1.5rem 0; font-size:0.875rem">Eligibility panel</div>
    </baps-step>
    <baps-step [value]="3" label="Payment" icon="wallet-money">
      <div style="padding:1.5rem 0; font-size:0.875rem">Payment panel</div>
    </baps-step>
    <baps-step [value]="4" label="Promo Code" icon="bill-list">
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

export function FirstStep() {
  return (
    <div className="p-stepper p-component">
      <ul className="p-stepper-nav" role="tablist">
        <li className="p-stepper-action p-highlight" role="presentation">
          <button className="p-stepper-action" role="tab" aria-selected={true}>
            <span className="p-stepper-number">1</span>
            <span className="p-stepper-title">First Step Active</span>
          </button>
        </li>
      </ul>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

export function FirstStep() {
  return (
    <div className="p-stepper p-component">
      <ul className="p-stepper-nav" role="tablist">
        <li className="p-stepper-action p-highlight" role="presentation">
          <button className="p-stepper-action" role="tab" aria-selected={true}>
            <span className="p-stepper-number">1</span>
            <span className="p-stepper-title">First Step Active</span>
          </button>
        </li>
      </ul>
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

export function Numbered() {
  return (
    <div className="p-stepper p-component">
      <ul className="p-stepper-nav" role="tablist">
        <li className="p-stepper-action p-highlight" role="presentation">
          <button className="p-stepper-action" role="tab" aria-selected={true}>
            <span className="p-stepper-number">1</span>
            <span className="p-stepper-title">Numbered</span>
          </button>
        </li>
      </ul>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

export function Numbered() {
  return (
    <div className="p-stepper p-component">
      <ul className="p-stepper-nav" role="tablist">
        <li className="p-stepper-action p-highlight" role="presentation">
          <button className="p-stepper-action" role="tab" aria-selected={true}>
            <span className="p-stepper-number">1</span>
            <span className="p-stepper-title">Numbered</span>
          </button>
        </li>
      </ul>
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

export function NumberedSampark() {
  return (
    <div className="baps-ds-sampark">
      <div className="p-stepper p-component">
        <ul className="p-stepper-nav" role="tablist">
          <li className="p-stepper-action p-highlight" role="presentation">
            <button className="p-stepper-action" role="tab" aria-selected={true}>
              <span className="p-stepper-number">1</span>
              <span className="p-stepper-title">Sampark Variant</span>
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

export function NumberedSampark() {
  return (
    <div className="baps-ds-sampark">
      <div className="p-stepper p-component">
        <ul className="p-stepper-nav" role="tablist">
          <li className="p-stepper-action p-highlight" role="presentation">
            <button className="p-stepper-action" role="tab" aria-selected={true}>
              <span className="p-stepper-number">1</span>
              <span className="p-stepper-title">Sampark Variant</span>
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}`,
  },
  Wrapper: {
    primeng: `<div style="width:56rem; max-width:100%">
  <baps-stepper [value]="2">
    <baps-step [value]="1" label="Basic Info" icon="info-circle" status="completed">
      <div style="padding:1.5rem 0; font-size:0.875rem">Basic Info panel</div>
    </baps-step>
    <baps-step [value]="2" label="Eligibility" icon="checklist" [required]="true">
      <div style="padding:1.5rem 0; font-size:0.875rem">Eligibility panel</div>
    </baps-step>
    <baps-step [value]="3" label="Payment" icon="wallet-money">
      <div style="padding:1.5rem 0; font-size:0.875rem">Payment panel</div>
    </baps-step>
    <baps-step [value]="4" label="Promo Code" icon="bill-list">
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
      <BapsStepper value={current} onValueChange={setCurrent} brand="mybky">
        <BapsStepList>
          <BapsStep value={1} label="Basic Info" icon="info-circle" status="completed" />
          <BapsStep value={2} label="Eligibility" icon="checklist" required={true} />
          <BapsStep value={3} label="Payment" icon="wallet-money" />
          <BapsStep value={4} label="Promo Code" icon="bill-list" />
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
      <BapsStepper value={current} onValueChange={setCurrent} brand="mybky">
        <BapsStepList>
          <BapsStep value={1} label="Basic Info" icon="info-circle" status="completed" />
          <BapsStep value={2} label="Eligibility" icon="checklist" required={true} />
          <BapsStep value={3} label="Payment" icon="wallet-money" />
          <BapsStep value={4} label="Promo Code" icon="bill-list" />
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
      <BapsStepper value={current} onValueChange={setCurrent} brand="mybky">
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
      <BapsStepper value={current} onValueChange={setCurrent} brand="mybky">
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
