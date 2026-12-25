/**
 * Framework snippets for the Accordion docs page.
 *
 * ## How it maps
 *
 * Angular uses PrimeNG element tags (`p-accordion`, `p-accordion-panel`,
 * `p-accordion-header`, `p-accordion-content`) with the `bapsAccordion`
 * directive. The BAPS SCSS in `_accordion.scss` keys off PrimeNG's rendered
 * CSS classes: `.p-accordionpanel`, `.p-accordionheader`,
 * `.p-accordioncontent`, etc.
 *
 * In React, replicate the same class structure using `<details>` / `<summary>`
 * or custom `<div>` elements. The design-system CSS classes
 * (`.baps-accordion-count`, `.baps-accordion-label`, `.baps-accordion-body`,
 * `.baps-accordion-divider`, `.baps-accordion-row`, `.baps-accordion-cell`)
 * are framework-agnostic and work in React as-is.
 *
 * ### Sampark scope
 *
 *   The `.baps-ds-sampark` class on a parent or the `baps-sampark` class on
 *   the accordion itself activates the Sampark skin.
 */
/*
 * Route B: no Custom tab.
 *
 * Measured: accordion.css is 9 rule blocks and every one of them touches a
 * PrimeNG selector. The panels also open and close through PrimeNG at
 * runtime.
 *
 *
 * The React component emits the same class names, so a consuming app that
 * loads the kit's CSS gets the full look.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };
const SETUP = setupFor('accordion', true);

export const accordionSnippets: Record<string, SnippetSet> = {
  // The page's opening example: a shibir FAQ, one answer open at a time.
  Example: {
    primeng: `<div style="width: 452px">
  <baps-accordion value="parking">
    <baps-accordion-panel value="parking" label="Where do I park?">
      <div style="margin: 0; padding: 0 var(--space-2) var(--space-2); font-size: var(--font-size-sm); line-height: var(--font-line-height-normal)">Use the north car park on Mandir Road. Volunteers guide you from the gate.</div>
    </baps-accordion-panel>
    <baps-accordion-panel value="bring" label="What should I bring?">
      <div style="margin: 0; padding: 0 var(--space-2) var(--space-2); font-size: var(--font-size-sm); line-height: var(--font-line-height-normal)">A water bottle, a notebook and your registration QR code.</div>
    </baps-accordion-panel>
    <baps-accordion-panel value="children" label="Can my children attend?">
      <div style="margin: 0; padding: 0 var(--space-2) var(--space-2); font-size: var(--font-size-sm); line-height: var(--font-line-height-normal)">Yes. Bal Sabha runs alongside every session for ages 5 to 12.</div>
    </baps-accordion-panel>
  </baps-accordion>
</div>`,
    react: `${SETUP}

import { BapsAccordion, BapsAccordionPanel } from '@org/ui-kit-react';

export function AccordionExample() {
  return (
    <div style={{ width: 452 }}>
      <BapsAccordion defaultValue="parking">
        <BapsAccordionPanel value="parking" label="Where do I park?">
          <div style={{ margin: 0, padding: '0 var(--space-2) var(--space-2)', fontSize: 'var(--font-size-sm)', lineHeight: 'var(--font-line-height-normal)' }}>Use the north car park on Mandir Road. Volunteers guide you from the gate.</div>
        </BapsAccordionPanel>
        <BapsAccordionPanel value="bring" label="What should I bring?">
          <div style={{ margin: 0, padding: '0 var(--space-2) var(--space-2)', fontSize: 'var(--font-size-sm)', lineHeight: 'var(--font-line-height-normal)' }}>A water bottle, a notebook and your registration QR code.</div>
        </BapsAccordionPanel>
        <BapsAccordionPanel value="children" label="Can my children attend?">
          <div style={{ margin: 0, padding: '0 var(--space-2) var(--space-2)', fontSize: 'var(--font-size-sm)', lineHeight: 'var(--font-line-height-normal)' }}>Yes. Bal Sabha runs alongside every session for ages 5 to 12.</div>
        </BapsAccordionPanel>
      </BapsAccordion>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

import { BapsAccordion, BapsAccordionPanel } from '@org/ui-kit-react';

export default function AccordionExample() {
  return (
    <div style={{ width: 452 }}>
      <BapsAccordion defaultValue="parking">
        <BapsAccordionPanel value="parking" label="Where do I park?">
          <div style={{ margin: 0, padding: '0 var(--space-2) var(--space-2)', fontSize: 'var(--font-size-sm)', lineHeight: 'var(--font-line-height-normal)' }}>Use the north car park on Mandir Road. Volunteers guide you from the gate.</div>
        </BapsAccordionPanel>
        <BapsAccordionPanel value="bring" label="What should I bring?">
          <div style={{ margin: 0, padding: '0 var(--space-2) var(--space-2)', fontSize: 'var(--font-size-sm)', lineHeight: 'var(--font-line-height-normal)' }}>A water bottle, a notebook and your registration QR code.</div>
        </BapsAccordionPanel>
        <BapsAccordionPanel value="children" label="Can my children attend?">
          <div style={{ margin: 0, padding: '0 var(--space-2) var(--space-2)', fontSize: 'var(--font-size-sm)', lineHeight: 'var(--font-line-height-normal)' }}>Yes. Bal Sabha runs alongside every session for ages 5 to 12.</div>
        </BapsAccordionPanel>
      </BapsAccordion>
    </div>
  );
}`,
  },

  // The reason the component exists: the Sampark filter panel, where each
  // section holds a real control rather than text.
  //
  // Two details are load-bearing and look like styling. `count` is the number
  // of filters ACTIVE in that section, not the number of options — that is
  // what lets a reader see what is filtering a closed panel. And `divider`
  // goes off on a section whose body is a single bordered control, because
  // the control's own top border already draws the rule; leaving it on is
  // the 89px-instead-of-88px row in the Figma frames.
  FilterPanel: {
    primeng: `<div style="width: 452px">
  <baps-accordion [multiple]="true" [value]="['category', 'visit', 'response', 'submitted', 'status']">
    <baps-accordion-panel value="category" label="Category" [count]="2" [divider]="false">
      <baps-multi-select
        ariaLabel="Filter values"
        display="chip"
        optionLabel="name"
        appendTo="body"
        placeholder="Select categories"
        [options]="categories"
        [(ngModel)]="category"
      ></baps-multi-select>
    </baps-accordion-panel>

    <baps-accordion-panel value="visit" label="Was the Sampark visit completed successfully?" [count]="2">
      <div class="baps-accordion-row">
        <div class="baps-accordion-cell"><baps-checkbox label="Yes" [(ngModel)]="visitYes" /></div>
        <div class="baps-accordion-cell"><baps-checkbox label="No" [(ngModel)]="visitNo" /></div>
      </div>
    </baps-accordion-panel>

    <baps-accordion-panel value="response" label="How was the overall response from the family?" [count]="1" [divider]="false">
      <baps-multi-select
        ariaLabel="Filter values"
        display="chip"
        optionLabel="name"
        appendTo="body"
        placeholder="Select response"
        [options]="responses"
        [(ngModel)]="response"
      ></baps-multi-select>
    </baps-accordion-panel>

    <baps-accordion-panel value="submitted" label="Submitted at" [count]="1">
      <div class="baps-accordion-row">
        <div class="baps-accordion-cell"><baps-radio name="period" radioValue="week" label="Last week" [(ngModel)]="period" /></div>
        <div class="baps-accordion-cell"><baps-radio name="period" radioValue="month" label="Last month" [(ngModel)]="period" /></div>
      </div>
      <div class="baps-accordion-row">
        <div class="baps-accordion-cell"><baps-radio name="period" radioValue="quarter" label="Last quarter" [(ngModel)]="period" /></div>
        <div class="baps-accordion-cell"><baps-radio name="period" radioValue="6month" label="Last 6 months" [(ngModel)]="period" /></div>
      </div>
      <div class="baps-accordion-row">
        <div class="baps-accordion-cell"><baps-radio name="period" radioValue="custom" label="Custom date range" [(ngModel)]="period" /></div>
      </div>
      <div class="baps-accordion-daterange">
        <baps-datepicker appendTo="body" ariaLabel="From date" [(ngModel)]="from"></baps-datepicker>
        <span aria-hidden="true">-</span>
        <baps-datepicker appendTo="body" ariaLabel="To date" [(ngModel)]="to"></baps-datepicker>
      </div>
    </baps-accordion-panel>

    <baps-accordion-panel value="status" label="Status" [count]="4">
      <div class="baps-accordion-row">
        <div class="baps-accordion-cell"><baps-checkbox label="Complete" [(ngModel)]="complete" /></div>
        <div class="baps-accordion-cell"><baps-checkbox label="Pending" [(ngModel)]="pending" /></div>
      </div>
    </baps-accordion-panel>
  </baps-accordion>
</div>`,
    react: `${SETUP}

import { useState } from 'react';
import {
  BapsAccordion,
  BapsAccordionPanel,
  BapsMultiSelect,
  BapsCheckbox,
  BapsRadio,
  BapsDatepicker,
} from '@org/ui-kit-react';

const CATEGORIES = ['G-Sampark', 'G-Focus', 'G-Yuva'];
const RESPONSES = ['Positive', 'Neutral', 'Negative'];

export function FilterPanel() {
  const [category, setCategory] = useState(['G-Sampark', 'G-Focus']);
  const [response, setResponse] = useState(['Positive']);
  const [visit, setVisit] = useState({ yes: true, no: false });
  const [status, setStatus] = useState({ complete: true, pending: true });
  const [period, setPeriod] = useState('custom');
  const [from, setFrom] = useState(new Date(2025, 5, 5));
  const [to, setTo] = useState(new Date(2025, 10, 30));

  return (
    <div style={{ width: 452 }}>
      <BapsAccordion
        multiple
        defaultValue={['category', 'visit', 'response', 'submitted', 'status']}
      >
        {/* divider off: the multi-select draws its own top border. */}
        <BapsAccordionPanel
          value="category"
          label="Category"
          count={category.length}
          divider={false}
        >
          <BapsMultiSelect
            ariaLabel="Filter values"
            display="chip"
            appendTo="body"
            placeholder="Select categories"
            options={CATEGORIES.map(name => ({ label: name, value: name }))}
            value={category}
            onValueChange={v => setCategory([...v])}
          />
        </BapsAccordionPanel>

        <BapsAccordionPanel
          value="visit"
          label="Was the Sampark visit completed successfully?"
          count={Object.values(visit).filter(Boolean).length}
        >
          <div className="baps-accordion-row">
            <div className="baps-accordion-cell">
              <BapsCheckbox
                id="visit-yes"
                label="Yes"
                checked={visit.yes}
                onChange={e => setVisit(v => ({ ...v, yes: e.target.checked }))}
              />
            </div>
            <div className="baps-accordion-cell">
              <BapsCheckbox
                id="visit-no"
                label="No"
                checked={visit.no}
                onChange={e => setVisit(v => ({ ...v, no: e.target.checked }))}
              />
            </div>
          </div>
        </BapsAccordionPanel>

        <BapsAccordionPanel
          value="response"
          label="How was the overall response from the family?"
          count={response.length}
          divider={false}
        >
          <BapsMultiSelect
            ariaLabel="Filter values"
            display="chip"
            appendTo="body"
            placeholder="Select response"
            options={RESPONSES.map(name => ({ label: name, value: name }))}
            value={response}
            onValueChange={v => setResponse([...v])}
          />
        </BapsAccordionPanel>

        <BapsAccordionPanel value="submitted" label="Submitted at" count={1}>
          {/* One name across all five, so the browser groups them and the
              arrow keys move between them without any JS. */}
          <div className="baps-accordion-row">
            <div className="baps-accordion-cell">
              <BapsRadio
                id="period-week"
                name="period"
                label="Last week"
                value="week"
                checked={period === 'week'}
                onChange={() => setPeriod('week')}
              />
            </div>
            <div className="baps-accordion-cell">
              <BapsRadio
                id="period-month"
                name="period"
                label="Last month"
                value="month"
                checked={period === 'month'}
                onChange={() => setPeriod('month')}
              />
            </div>
          </div>
          <div className="baps-accordion-row">
            <div className="baps-accordion-cell">
              <BapsRadio
                id="period-custom"
                name="period"
                label="Custom date range"
                value="custom"
                checked={period === 'custom'}
                onChange={() => setPeriod('custom')}
              />
            </div>
          </div>
          <div className="baps-accordion-daterange">
            <BapsDatepicker
              appendTo="body"
              ariaLabel="From date"
              value={from}
              onValueChange={setFrom}
            />
            <span aria-hidden="true">-</span>
            <BapsDatepicker
              appendTo="body"
              ariaLabel="To date"
              value={to}
              onValueChange={setTo}
            />
          </div>
        </BapsAccordionPanel>

        <BapsAccordionPanel
          value="status"
          label="Status"
          count={Object.values(status).filter(Boolean).length}
        >
          <div className="baps-accordion-row">
            <div className="baps-accordion-cell">
              <BapsCheckbox
                id="status-complete"
                label="Complete"
                checked={status.complete}
                onChange={e => setStatus(s => ({ ...s, complete: e.target.checked }))}
              />
            </div>
            <div className="baps-accordion-cell">
              <BapsCheckbox
                id="status-pending"
                label="Pending"
                checked={status.pending}
                onChange={e => setStatus(s => ({ ...s, pending: e.target.checked }))}
              />
            </div>
          </div>
        </BapsAccordionPanel>
      </BapsAccordion>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

/* 'use client': every panel's open state is React state, and the filter
   controls inside are interactive, so the whole subtree is a client
   component. The accordion renders no markup on the server. */
import { useState } from 'react';
import {
  BapsAccordion,
  BapsAccordionPanel,
  BapsMultiSelect,
  BapsCheckbox,
  BapsRadio,
  BapsDatepicker,
} from '@org/ui-kit-react';

const CATEGORIES = ['G-Sampark', 'G-Focus', 'G-Yuva'];
const RESPONSES = ['Positive', 'Neutral', 'Negative'];

export default function FilterPanel() {
  const [category, setCategory] = useState(['G-Sampark', 'G-Focus']);
  const [response, setResponse] = useState(['Positive']);
  const [visit, setVisit] = useState({ yes: true, no: false });
  const [status, setStatus] = useState({ complete: true, pending: true });
  const [period, setPeriod] = useState('custom');
  const [from, setFrom] = useState(new Date(2025, 5, 5));
  const [to, setTo] = useState(new Date(2025, 10, 30));

  return (
    <div style={{ width: 452 }}>
      <BapsAccordion
        multiple
        defaultValue={['category', 'visit', 'response', 'submitted', 'status']}
      >
        {/* divider off: the multi-select draws its own top border. */}
        <BapsAccordionPanel
          value="category"
          label="Category"
          count={category.length}
          divider={false}
        >
          <BapsMultiSelect
            ariaLabel="Filter values"
            display="chip"
            appendTo="body"
            placeholder="Select categories"
            options={CATEGORIES.map(name => ({ label: name, value: name }))}
            value={category}
            onValueChange={v => setCategory([...v])}
          />
        </BapsAccordionPanel>

        <BapsAccordionPanel
          value="visit"
          label="Was the Sampark visit completed successfully?"
          count={Object.values(visit).filter(Boolean).length}
        >
          <div className="baps-accordion-row">
            <div className="baps-accordion-cell">
              <BapsCheckbox
                id="visit-yes"
                label="Yes"
                checked={visit.yes}
                onChange={e => setVisit(v => ({ ...v, yes: e.target.checked }))}
              />
            </div>
            <div className="baps-accordion-cell">
              <BapsCheckbox
                id="visit-no"
                label="No"
                checked={visit.no}
                onChange={e => setVisit(v => ({ ...v, no: e.target.checked }))}
              />
            </div>
          </div>
        </BapsAccordionPanel>

        <BapsAccordionPanel
          value="response"
          label="How was the overall response from the family?"
          count={response.length}
          divider={false}
        >
          <BapsMultiSelect
            ariaLabel="Filter values"
            display="chip"
            appendTo="body"
            placeholder="Select response"
            options={RESPONSES.map(name => ({ label: name, value: name }))}
            value={response}
            onValueChange={v => setResponse([...v])}
          />
        </BapsAccordionPanel>

        <BapsAccordionPanel value="submitted" label="Submitted at" count={1}>
          {/* One name across all five, so the browser groups them and the
              arrow keys move between them without any JS. */}
          <div className="baps-accordion-row">
            <div className="baps-accordion-cell">
              <BapsRadio
                id="period-week"
                name="period"
                label="Last week"
                value="week"
                checked={period === 'week'}
                onChange={() => setPeriod('week')}
              />
            </div>
            <div className="baps-accordion-cell">
              <BapsRadio
                id="period-month"
                name="period"
                label="Last month"
                value="month"
                checked={period === 'month'}
                onChange={() => setPeriod('month')}
              />
            </div>
          </div>
          <div className="baps-accordion-row">
            <div className="baps-accordion-cell">
              <BapsRadio
                id="period-custom"
                name="period"
                label="Custom date range"
                value="custom"
                checked={period === 'custom'}
                onChange={() => setPeriod('custom')}
              />
            </div>
          </div>
          <div className="baps-accordion-daterange">
            <BapsDatepicker
              appendTo="body"
              ariaLabel="From date"
              value={from}
              onValueChange={setFrom}
            />
            <span aria-hidden="true">-</span>
            <BapsDatepicker
              appendTo="body"
              ariaLabel="To date"
              value={to}
              onValueChange={setTo}
            />
          </div>
        </BapsAccordionPanel>

        <BapsAccordionPanel
          value="status"
          label="Status"
          count={Object.values(status).filter(Boolean).length}
        >
          <div className="baps-accordion-row">
            <div className="baps-accordion-cell">
              <BapsCheckbox
                id="status-complete"
                label="Complete"
                checked={status.complete}
                onChange={e => setStatus(s => ({ ...s, complete: e.target.checked }))}
              />
            </div>
            <div className="baps-accordion-cell">
              <BapsCheckbox
                id="status-pending"
                label="Pending"
                checked={status.pending}
                onChange={e => setStatus(s => ({ ...s, pending: e.target.checked }))}
              />
            </div>
          </div>
        </BapsAccordionPanel>
      </BapsAccordion>
    </div>
  );
}`,
  },
  Default: {
    primeng: `<div style="width: 452px">
  <p-accordion bapsAccordion value="region">
    <p-accordion-panel value="region">
      <p-accordion-header>
        <span class="baps-accordion-count" aria-hidden="true">3</span>
        <span class="baps-accordion-label">Region</span>
      </p-accordion-header>
      <p-accordion-content>
        <div class="baps-accordion-body">
          <span class="baps-accordion-divider"></span>
          <div style="padding: 0 0.5rem">Ahmedabad, London, Nairobi</div>
        </div>
      </p-accordion-content>
    </p-accordion-panel>
    <p-accordion-panel value="sabha">
      <p-accordion-header>
        <span class="baps-accordion-count" aria-hidden="true">2</span>
        <span class="baps-accordion-label">Sabha</span>
      </p-accordion-header>
      <p-accordion-content>
        <div class="baps-accordion-body">
          <span class="baps-accordion-divider"></span>
          <div style="padding: 0 0.5rem">Yuva Sabha, Bal Sabha</div>
        </div>
      </p-accordion-content>
    </p-accordion-panel>
    <p-accordion-panel value="status">
      <p-accordion-header>
        <span class="baps-accordion-count" aria-hidden="true">4</span>
        <span class="baps-accordion-label">Status</span>
      </p-accordion-header>
      <p-accordion-content>
        <div class="baps-accordion-body">
          <span class="baps-accordion-divider"></span>
          <div style="padding: 0 0.5rem">Complete, Pending, Draft, Archived</div>
        </div>
      </p-accordion-content>
    </p-accordion-panel>
  </p-accordion>
</div>`,
    react: `${SETUP}

import { BapsAccordion, BapsAccordionPanel } from '@org/ui-kit-react';

export function Accordion() {
  const sections = [
    { value: 'region', label: 'Region', count: 3, content: 'Ahmedabad, London, Nairobi' },
    { value: 'sabha', label: 'Sabha', count: 2, content: 'Yuva Sabha, Bal Sabha' },
    { value: 'status', label: 'Status', count: 4, content: 'Complete, Pending, Draft, Archived' },
  ];

  return (
    <div style={{ width: 452 }}>
      <BapsAccordion defaultValue="region">
        {sections.map(s => (
          <BapsAccordionPanel key={s.value} value={s.value} label={s.label} count={s.count}>
            <div style={{ padding: '0 0.5rem' }}>{s.content}</div>
          </BapsAccordionPanel>
        ))}
      </BapsAccordion>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

import { BapsAccordion, BapsAccordionPanel } from '@org/ui-kit-react';

export default function Accordion() {
  const sections = [
    { value: 'region', label: 'Region', count: 3, content: 'Ahmedabad, London, Nairobi' },
    { value: 'sabha', label: 'Sabha', count: 2, content: 'Yuva Sabha, Bal Sabha' },
    { value: 'status', label: 'Status', count: 4, content: 'Complete, Pending, Draft, Archived' },
  ];

  return (
    <div style={{ width: 452 }}>
      <BapsAccordion defaultValue="region">
        {sections.map(s => (
          <BapsAccordionPanel key={s.value} value={s.value} label={s.label} count={s.count}>
            <div style={{ padding: '0 0.5rem' }}>{s.content}</div>
          </BapsAccordionPanel>
        ))}
      </BapsAccordion>
    </div>
  );
}`,
  },
  Multiple: {
    primeng: `<div style="width: 452px">
  <p-accordion bapsAccordion [multiple]="true" [value]="['region', 'status']">
    <p-accordion-panel value="region">
      <p-accordion-header>
        <span class="baps-accordion-count" aria-hidden="true">2</span>
        <span class="baps-accordion-label">Region</span>
      </p-accordion-header>
      <p-accordion-content>
        <div class="baps-accordion-body">
          <baps-multi-select
            ariaLabel="Filter values"
            display="chip"
            optionLabel="name"
            appendTo="body"
            placeholder="Select regions"
            [options]="regions"
            [(ngModel)]="region"
          ></baps-multi-select>
        </div>
      </p-accordion-content>
    </p-accordion-panel>
    <p-accordion-panel value="status">
      <p-accordion-header>
        <span class="baps-accordion-count" aria-hidden="true">2</span>
        <span class="baps-accordion-label">Status</span>
      </p-accordion-header>
      <p-accordion-content>
        <div class="baps-accordion-body">
          <span class="baps-accordion-divider"></span>
          <div class="baps-accordion-row">
            <div class="baps-accordion-cell"><baps-checkbox label="Complete" [(ngModel)]="complete" /></div>
            <div class="baps-accordion-cell"><baps-checkbox label="Pending" [(ngModel)]="pending" /></div>
          </div>
        </div>
      </p-accordion-content>
    </p-accordion-panel>
  </p-accordion>
</div>`,
    react: `${SETUP}

import { BapsAccordion, BapsAccordionPanel } from '@org/ui-kit-react';

export function AccordionMultiple() {
  return (
    <div style={{ width: 452 }}>
      <BapsAccordion multiple defaultValue={['region', 'status']}>
        {[
          { value: 'region', label: 'Region', count: 2 },
          { value: 'status', label: 'Status', count: 2 },
        ].map(s => (
          <BapsAccordionPanel key={s.value} value={s.value} label={s.label} count={s.count}>
            <div style={{ padding: '0 0.5rem' }}>Content for {s.label}</div>
          </BapsAccordionPanel>
        ))}
      </BapsAccordion>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

import { BapsAccordion, BapsAccordionPanel } from '@org/ui-kit-react';

export default function AccordionMultiple() {
  return (
    <div style={{ width: 452 }}>
      <BapsAccordion multiple defaultValue={['region', 'status']}>
        {[
          { value: 'region', label: 'Region', count: 2 },
          { value: 'status', label: 'Status', count: 2 },
        ].map(s => (
          <BapsAccordionPanel key={s.value} value={s.value} label={s.label} count={s.count}>
            <div style={{ padding: '0 0.5rem' }}>Content for {s.label}</div>
          </BapsAccordionPanel>
        ))}
      </BapsAccordion>
    </div>
  );
}`,
  },
  WithoutCount: {
    primeng: `<div style="width: 452px">
  <p-accordion bapsAccordion value="about">
    <p-accordion-panel value="about">
      <p-accordion-header>
        <span class="baps-accordion-label">About this event</span>
      </p-accordion-header>
      <p-accordion-content>
        <div class="baps-accordion-body">
          <span class="baps-accordion-divider"></span>
          <div style="padding: 0 0.5rem">Projected content, no tally.</div>
        </div>
      </p-accordion-content>
    </p-accordion-panel>
    <p-accordion-panel value="terms">
      <p-accordion-header>
        <span class="baps-accordion-label">Terms</span>
      </p-accordion-header>
      <p-accordion-content>
        <div class="baps-accordion-body">
          <span class="baps-accordion-divider"></span>
          <div style="padding: 0 0.5rem">More projected content.</div>
        </div>
      </p-accordion-content>
    </p-accordion-panel>
  </p-accordion>
</div>`,
    react: `${SETUP}

import { BapsAccordion, BapsAccordionPanel } from '@org/ui-kit-react';

export function AccordionWithoutCount() {
  return (
    <div style={{ width: 452 }}>
      <BapsAccordion defaultValue="about">
        <BapsAccordionPanel value="about" label="About this project">
          <div style={{ padding: '0 0.5rem' }}>Without the count badge the label shifts left.</div>
        </BapsAccordionPanel>
      </BapsAccordion>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

import { BapsAccordion, BapsAccordionPanel } from '@org/ui-kit-react';

export default function AccordionWithoutCount() {
  return (
    <div style={{ width: 452 }}>
      <BapsAccordion defaultValue="about">
        <BapsAccordionPanel value="about" label="About this project">
          <div style={{ padding: '0 0.5rem' }}>Without the count badge the label shifts left.</div>
        </BapsAccordionPanel>
      </BapsAccordion>
    </div>
  );
}`,
  },
  Disabled: {
    primeng: `<div style="width: 452px">
  <p-accordion bapsAccordion value="region">
    <p-accordion-panel value="region">
      <p-accordion-header>
        <span class="baps-accordion-count" aria-hidden="true">3</span>
        <span class="baps-accordion-label">Region</span>
      </p-accordion-header>
      <p-accordion-content>
        <div class="baps-accordion-body">
          <span class="baps-accordion-divider"></span>
          <div style="padding: 0 0.5rem">Ahmedabad, London, Nairobi</div>
        </div>
      </p-accordion-content>
    </p-accordion-panel>
    <p-accordion-panel value="locked" [disabled]="true">
      <p-accordion-header>
        <span class="baps-accordion-count" aria-hidden="true">0</span>
        <span class="baps-accordion-label">Locked section</span>
      </p-accordion-header>
      <p-accordion-content>
        <div class="baps-accordion-body">
          <span class="baps-accordion-divider"></span>
          <div style="padding: 0 0.5rem">Unreachable.</div>
        </div>
      </p-accordion-content>
    </p-accordion-panel>
  </p-accordion>
</div>`,
    react: `${SETUP}

import { BapsAccordion, BapsAccordionPanel } from '@org/ui-kit-react';

export function AccordionDisabled() {
  return (
    <div style={{ width: 452 }}>
      <BapsAccordion>
        <BapsAccordionPanel value="locked" label="Locked section" count="0" disabled>
          <div style={{ padding: '0 0.5rem' }}>This is locked.</div>
        </BapsAccordionPanel>
      </BapsAccordion>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

import { BapsAccordion, BapsAccordionPanel } from '@org/ui-kit-react';

export default function AccordionDisabled() {
  return (
    <div style={{ width: 452 }}>
      <BapsAccordion>
        <BapsAccordionPanel value="locked" label="Locked section" count="0" disabled>
          <div style={{ padding: '0 0.5rem' }}>This is locked.</div>
        </BapsAccordionPanel>
      </BapsAccordion>
    </div>
  );
}`,
  },
  Brands: {
    primeng: `<div style="display: grid; gap: 1.5rem; width: 452px">
  <p-accordion bapsAccordion brand="mybky" value="region">
    <p-accordion-panel value="region">
      <p-accordion-header>
        <span class="baps-accordion-count" aria-hidden="true">3</span>
        <span class="baps-accordion-label">MyBKY</span>
      </p-accordion-header>
      <p-accordion-content>
        <div class="baps-accordion-body">
          <span class="baps-accordion-divider"></span>
          <div style="padding: 0 0.5rem">Mono/10 header, Primary/0 badge.</div>
        </div>
      </p-accordion-content>
    </p-accordion-panel>
  </p-accordion>
  <p-accordion bapsAccordion brand="sampark" value="region">
    <p-accordion-panel value="region">
      <p-accordion-header>
        <span class="baps-accordion-count" aria-hidden="true">3</span>
        <span class="baps-accordion-label">Sampark</span>
      </p-accordion-header>
      <p-accordion-content>
        <div class="baps-accordion-body">
          <span class="baps-accordion-divider"></span>
          <div style="padding: 0 0.5rem">Mono/10 header, Primary/10% badge.</div>
        </div>
      </p-accordion-content>
    </p-accordion-panel>
  </p-accordion>
</div>`,
    react: `${SETUP}

import { BapsAccordion, BapsAccordionPanel } from '@org/ui-kit-react';

export function AccordionBrands() {
  return (
    <div style={{ display: 'flex', gap: 24 }}>
      {/* MyBKY */}
      <div style={{ width: 452 }}>
        <h4>MyBKY</h4>
        <BapsAccordion brand="mybky" defaultValue="a">
          <BapsAccordionPanel value="a" label="Region" count="3">
            <div style={{ padding: '0 0.5rem' }}>Content</div>
          </BapsAccordionPanel>
        </BapsAccordion>
      </div>
      {/* Sampark */}
      <div className="baps-ds-sampark" style={{ width: 452 }}>
        <h4>Sampark</h4>
        <BapsAccordion brand="sampark" defaultValue="a">
          <BapsAccordionPanel value="a" label="Region" count="3">
            <div style={{ padding: '0 0.5rem' }}>Content</div>
          </BapsAccordionPanel>
        </BapsAccordion>
      </div>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

import { BapsAccordion, BapsAccordionPanel } from '@org/ui-kit-react';

export default function AccordionBrands() {
  return (
    <div style={{ display: 'flex', gap: 24 }}>
      {/* MyBKY */}
      <div style={{ width: 452 }}>
        <h4>MyBKY</h4>
        <BapsAccordion brand="mybky" defaultValue="a">
          <BapsAccordionPanel value="a" label="Region" count="3">
            <div style={{ padding: '0 0.5rem' }}>Content</div>
          </BapsAccordionPanel>
        </BapsAccordion>
      </div>
      {/* Sampark */}
      <div className="baps-ds-sampark" style={{ width: 452 }}>
        <h4>Sampark</h4>
        <BapsAccordion brand="sampark" defaultValue="a">
          <BapsAccordionPanel value="a" label="Region" count="3">
            <div style={{ padding: '0 0.5rem' }}>Content</div>
          </BapsAccordionPanel>
        </BapsAccordion>
      </div>
    </div>
  );
}`,
  },

  // `regular` is a boolean on the host component.
  SamparkFilterSections: {
    primeng: `<baps-accordion brand="sampark" [multiple]="true" [value]="['type']">
  <baps-accordion-panel value="type" label="Project type" [count]="1" [divider]="true">
    <baps-checkbox brand="sampark" [binary]="true" label="Regular" [(ngModel)]="regular" />
  </baps-accordion-panel>
  <baps-accordion-panel value="sampark" label="Sampark type" [count]="0" [divider]="true">
    <div>Body</div>
  </baps-accordion-panel>
  <baps-accordion-panel value="scope" label="Location scope" [count]="0">
    <div>Body</div>
  </baps-accordion-panel>
</baps-accordion>`,
    react: `${SETUP}

import { useState } from 'react';
import { BapsAccordion, BapsAccordionPanel, BapsCheckbox } from '@org/ui-kit-react';

export function FilterSections() {
  const [regular, setRegular] = useState(true);

  return (
    <BapsAccordion brand="sampark" multiple defaultValue={['type']}>
      <BapsAccordionPanel value="type" label="Project type" count={regular ? 1 : 0} divider>
        <BapsCheckbox
          brand="sampark"
          id="type-regular"
          label="Regular"
          checked={regular}
          onChange={(e) => setRegular(e.target.checked)}
        />
      </BapsAccordionPanel>
      <BapsAccordionPanel value="sampark" label="Sampark type" count={0} divider>
        <div>Body</div>
      </BapsAccordionPanel>
      <BapsAccordionPanel value="scope" label="Location scope" count={0}>
        <div>Body</div>
      </BapsAccordionPanel>
    </BapsAccordion>
  );
}`,
    next: `'use client';

${SETUP}

import { useState } from 'react';
import { BapsAccordion, BapsAccordionPanel, BapsCheckbox } from '@org/ui-kit-react';

export default function FilterSections() {
  const [regular, setRegular] = useState(true);

  return (
    <BapsAccordion brand="sampark" multiple defaultValue={['type']}>
      <BapsAccordionPanel value="type" label="Project type" count={regular ? 1 : 0} divider>
        <BapsCheckbox
          brand="sampark"
          id="type-regular"
          label="Regular"
          checked={regular}
          onChange={(e) => setRegular(e.target.checked)}
        />
      </BapsAccordionPanel>
      <BapsAccordionPanel value="sampark" label="Sampark type" count={0} divider>
        <div>Body</div>
      </BapsAccordionPanel>
      <BapsAccordionPanel value="scope" label="Location scope" count={0}>
        <div>Body</div>
      </BapsAccordionPanel>
    </BapsAccordion>
  );
}`,
  },

  // The scroller is the host's own container; a collapsed panel adds no
  // height to it.
  SamparkCollapsedInScroller: {
    primeng: `<div style="max-height: 300px; overflow-y: auto">
  <baps-accordion brand="sampark" [multiple]="true" [value]="['location']">
    <baps-accordion-panel value="location" label="Location" [count]="0">
      <div>Robbinsville</div>
    </baps-accordion-panel>
    <baps-accordion-panel value="duration" label="Duration" [count]="0" [divider]="true">
      <div>Tall collapsed body</div>
    </baps-accordion-panel>
  </baps-accordion>
</div>`,
    react: `${SETUP}

import { BapsAccordion, BapsAccordionPanel } from '@org/ui-kit-react';

/* A collapsed panel adds nothing to the scroller's height, so the
   container only scrolls for what is open. */
export function CollapsedInScroller() {
  return (
    <div style={{ maxHeight: 300, overflowY: 'auto' }}>
      <BapsAccordion brand="sampark" multiple defaultValue={['location']}>
        <BapsAccordionPanel value="location" label="Location" count={0}>
          <div>Robbinsville</div>
        </BapsAccordionPanel>
        <BapsAccordionPanel value="duration" label="Duration" count={0} divider>
          <div>Tall collapsed body</div>
        </BapsAccordionPanel>
      </BapsAccordion>
    </div>
  );
}`,
    next: `'use client';

${SETUP}

import { BapsAccordion, BapsAccordionPanel } from '@org/ui-kit-react';

/* A collapsed panel adds nothing to the scroller's height, so the
   container only scrolls for what is open. */
export default function CollapsedInScroller() {
  return (
    <div style={{ maxHeight: 300, overflowY: 'auto' }}>
      <BapsAccordion brand="sampark" multiple defaultValue={['location']}>
        <BapsAccordionPanel value="location" label="Location" count={0}>
          <div>Robbinsville</div>
        </BapsAccordionPanel>
        <BapsAccordionPanel value="duration" label="Duration" count={0} divider>
          <div>Tall collapsed body</div>
        </BapsAccordionPanel>
      </BapsAccordion>
    </div>
  );
}`,
  },
};
