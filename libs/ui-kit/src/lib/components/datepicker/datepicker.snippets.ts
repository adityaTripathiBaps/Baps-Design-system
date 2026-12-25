/*
 * Route B: no Custom tab.
 *
 * This component's stylesheet is a DELTA over the rules PrimeNG generates at
 * runtime from the preset — it restyles PrimeNG's own class names rather than
 * defining the whole look. Raw markup would pick up the delta and none of the
 * base, so it would render wrong while looking plausible. That is worse than
 * having no Custom tab, so there is none.
 *
 * The React component emits the same class names, so a consuming app that
 * loads the kit's CSS gets both layers.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('datepicker', false, '@org/ui-kit-react/styles')}

import { BapsDatepicker } from '@org/ui-kit-react';`;

const next = (source: string) =>
  `'use client';\n\n${source.replace(
    'export function Example()',
    'export default function Example()',
  )}`;

const example = (props: string) => `${SETUP}

export function Example() {
  return <BapsDatepicker ariaLabel="Visit date" ${props} />;
}`;

const CUSTOM_INPUT_ICON = `${SETUP}

import { BapsIcon } from '@org/ui-kit-react';

export function Example() {
  return (
    <BapsDatepicker
      brand="sampark"
      ariaLabel="From"
      showIcon
      iconDisplay="input"
      inputIcon={<BapsIcon name="calendar-add" size="inherit" />}
    />
  );
}`;

const EXAMPLE = `${SETUP}

export function Example() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 288 }}>
      <label id="event-date-label">Event date</label>
      <BapsDatepicker
        ariaLabelledBy="event-date-label"
        showIcon
        placeholder="Pick a date"
        defaultValue={new Date(2026, 10, 8)}
      />
    </div>
  );
}`;

export const datepickerSnippets: Record<string, SnippetSet> = {
  Example: {
    react: EXAMPLE,
    next: next(EXAMPLE),
    primeng: `<div style="display:flex; flex-direction:column; gap:0.5rem; width:18rem">
  <label id="event-date-label">Event date</label>
  <baps-datepicker
    ariaLabelledBy="event-date-label"
    [showIcon]="true"
    placeholder="Pick a date"
    [(ngModel)]="date"
  />
</div>`,
  },
  Default: {
    react: example('inline'),
    next: next(example('inline')),
    primeng: `<baps-datepicker ariaLabel="Visit date" [inline]="true" [(ngModel)]="value" />`,
  },
  Range: {
    react: example('selectionMode="range" numberOfMonths={2} brand="sampark"'),
    next: next(
      example('selectionMode="range" numberOfMonths={2} brand="sampark"'),
    ),
    primeng: `<baps-datepicker ariaLabel="Visit date range" selectionMode="range" [numberOfMonths]="2" brand="sampark" [(ngModel)]="range" />`,
  },
  RangeMyBKY: {
    react: example('selectionMode="range" numberOfMonths={2} brand="mybky"'),
    next: next(
      example('selectionMode="range" numberOfMonths={2} brand="mybky"'),
    ),
    primeng: `<baps-datepicker ariaLabel="Visit date range" selectionMode="range" [numberOfMonths]="2" brand="mybky" [(ngModel)]="range" />`,
  },
  Overlay: {
    react: example('selectionMode="range" showIcon'),
    next: next(example('selectionMode="range" showIcon')),
    primeng: `<baps-datepicker ariaLabel="Visit date range" selectionMode="range" [showIcon]="true" [(ngModel)]="range" />`,
  },
  CustomInputIcon: {
    primeng: `<baps-datepicker brand="sampark" ariaLabel="From" [showIcon]="true" iconDisplay="input" [(ngModel)]="date">
  <ng-template pTemplate="inputicon" let-clickCallBack="clickCallBack">
    <i class="pi pi-calendar-plus" (click)="clickCallBack($event)"></i>
  </ng-template>
</baps-datepicker>`,
    // inputIcon replaces the glyph; the field still opens on click and keyboard.
    react: CUSTOM_INPUT_ICON,
    next: next(CUSTOM_INPUT_ICON),
  },
  Constrained: {
    react: `${SETUP}

export function Example() {
  return (
    <BapsDatepicker
      ariaLabel="Visit date"
      minDate={new Date(2026, 0, 1)}
      maxDate={new Date(2026, 11, 31)}
      disabledDays={[0, 6]}
      showIcon
    />
  );
}`,
    next: next(`${SETUP}

export function Example() {
  return (
    <BapsDatepicker
      ariaLabel="Visit date"
      minDate={new Date(2026, 0, 1)}
      maxDate={new Date(2026, 11, 31)}
      disabledDays={[0, 6]}
      showIcon
    />
  );
}`),
    primeng: `<baps-datepicker ariaLabel="Visit date" [minDate]="minDate" [maxDate]="maxDate" [disabledDays]="[0, 6]" [showIcon]="true" [(ngModel)]="value" />`,
  },
  SamparkToday: {
    primeng: `<baps-datepicker brand="sampark" ariaLabel="Today marker" [inline]="true" [(ngModel)]="value" />`,
    react: example('brand="sampark" inline'),
    next: next(example('brand="sampark" inline')),
  },
};
