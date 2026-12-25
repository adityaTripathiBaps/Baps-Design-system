/**
 * Framework snippets for the SpeedDial docs page, keyed by story export name.
 *
 * React / Next use BapsSpeedDial from @org/ui-kit-react: the same markup,
 * layout maths and keyboard model. Interactive, so Next needs 'use client'.
 *
 * Route B: no Custom tab. PrimeNG places each action on its line or arc
 * from `type`, `direction` and `radius` at runtime; static markup would be
 * a stack of buttons in the corner.
 *
 * Every example assumes `items: MenuItem[]` (label, icon, command) and a
 * positioned container: the dial sits wherever its style puts it.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('speed-dial', false, '@org/ui-kit-react/styles')}

import { BapsSpeedDial, type BapsSpeedDialItem } from '@org/ui-kit-react';`;

const ITEMS = `const items: BapsSpeedDialItem[] = [
  { label: 'Add', icon: 'pi pi-pencil' },
  { label: 'Update', icon: 'pi pi-refresh' },
  { label: 'Delete', icon: 'pi pi-trash' },
  { label: 'Upload', icon: 'pi pi-upload' },
  { label: 'Website', icon: 'pi pi-external-link' },
];`;

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example(', 'export default function Example(')}`;

const PLAYGROUND_REACT = `${SETUP}

${ITEMS}

// The dial is absolutely placed: give its container position: relative and a height.
export function Example() {
  return (
    <div style={{ position: 'relative', height: '22rem' }}>
      <BapsSpeedDial
        model={items}
        direction="up"
        showIcon="pi pi-plus"
        hideIcon="pi pi-times"
        ariaLabel="Actions"
        style={{ position: 'absolute', top: 'calc(50% - 2rem)', left: 'calc(50% - 2rem)' }}
      />
    </div>
  );
}`;

const LINEAR_REACT = `${SETUP}

${ITEMS}

// The dial is absolutely placed: give its container position: relative and a height.
export function Example() {
  return (
    <div style={{ position: 'relative', height: '22rem' }}>
      <BapsSpeedDial model={items} direction="up" style={{ position: 'absolute', left: 'calc(50% - 2rem)', bottom: 0 }} />
      <BapsSpeedDial model={items} direction="right" style={{ position: 'absolute', left: 0, top: 'calc(50% - 2rem)' }} />
      <BapsSpeedDial model={items} direction="down" style={{ position: 'absolute', left: 'calc(50% - 2rem)', top: 0 }} />
      <BapsSpeedDial model={items} direction="left" style={{ position: 'absolute', right: 0, top: 'calc(50% - 2rem)' }} />
    </div>
  );
}`;

const CIRCLE_REACT = `${SETUP}

${ITEMS}

// The dial is absolutely placed: give its container position: relative and a height.
export function Example() {
  return (
    <div style={{ position: 'relative', height: '22rem' }}>
      <BapsSpeedDial model={items} type="circle" radius={80} style={{ position: 'absolute', top: 'calc(50% - 2rem)', left: 'calc(50% - 2rem)' }} />
    </div>
  );
}`;

const SEMI_REACT = `${SETUP}

${ITEMS}

// The dial is absolutely placed: give its container position: relative and a height.
export function Example() {
  return (
    <div style={{ position: 'relative', height: '22rem' }}>
      <BapsSpeedDial model={items} direction="up" type="semi-circle" radius={80} style={{ position: 'absolute', left: 'calc(50% - 2rem)', bottom: 0 }} />
      <BapsSpeedDial model={items} direction="right" type="semi-circle" radius={80} style={{ position: 'absolute', left: 0, top: 'calc(50% - 2rem)' }} />
      <BapsSpeedDial model={items} direction="down" type="semi-circle" radius={80} style={{ position: 'absolute', left: 'calc(50% - 2rem)', top: 0 }} />
      <BapsSpeedDial model={items} direction="left" type="semi-circle" radius={80} style={{ position: 'absolute', right: 0, top: 'calc(50% - 2rem)' }} />
    </div>
  );
}`;

const QUARTER_REACT = `${SETUP}

${ITEMS}

// The dial is absolutely placed: give its container position: relative and a height.
export function Example() {
  return (
    <div style={{ position: 'relative', height: '22rem' }}>
      <BapsSpeedDial model={items} direction="up-left" type="quarter-circle" radius={120} style={{ position: 'absolute', right: 0, bottom: 0 }} />
      <BapsSpeedDial model={items} direction="up-right" type="quarter-circle" radius={120} style={{ position: 'absolute', left: 0, bottom: 0 }} />
      <BapsSpeedDial model={items} direction="down-right" type="quarter-circle" radius={120} style={{ position: 'absolute', left: 0, top: 0 }} />
      <BapsSpeedDial model={items} direction="down-left" type="quarter-circle" radius={120} style={{ position: 'absolute', right: 0, top: 0 }} />
    </div>
  );
}`;

const TOOLTIP_REACT = `${SETUP}

${ITEMS}

// The dial is absolutely placed: give its container position: relative and a height.
export function Example() {
  return (
    <div style={{ position: 'relative', height: '22rem' }}>
      {/* each action shows its label on hover and focus */}
      <BapsSpeedDial
        model={items}
        direction="up"
        tooltipOptions={{ tooltipPosition: 'left' }}
        ariaLabel="Actions"
        style={{ position: 'absolute', right: 0, bottom: 0 }}
      />
    </div>
  );
}`;

const MASK_REACT = `${SETUP}

${ITEMS}

// The dial is absolutely placed: give its container position: relative and a height.
export function Example() {
  return (
    <div style={{ position: 'relative', height: '22rem' }}>
      <BapsSpeedDial model={items} direction="up" mask ariaLabel="Actions" style={{ position: 'absolute', right: 0, bottom: 0 }} />
    </div>
  );
}`;

const TEMPLATE_REACT = `${SETUP}

${ITEMS}

// The dial is absolutely placed: give its container position: relative and a height.
export function Example() {
  return (
    <div style={{ position: 'relative', height: '22rem' }}>
      <BapsSpeedDial
        model={items}
        direction="up"
        style={{ position: 'absolute', left: 'calc(50% - 2rem)', bottom: 0 }}
        button={(toggle) => (
          <button type="button" onClick={toggle}>
            <i className="pi pi-bolt" />
            <span>Actions</span>
          </button>
        )}
        item={(item, _index, run) => (
          <button type="button" onClick={(event) => run(event, item)}>
            <i className={item.icon} />
            <span>{item.label}</span>
          </button>
        )}
      />
    </div>
  );
}`;

const EXAMPLE_REACT = `${SETUP}

const items: BapsSpeedDialItem[] = [
  { label: 'Mark attendance', icon: 'pi pi-check-square', tooltipOptions: { tooltipLabel: 'Mark attendance', tooltipPosition: 'left' } },
  { label: 'Scan badge', icon: 'pi pi-qrcode', tooltipOptions: { tooltipLabel: 'Scan badge', tooltipPosition: 'left' } },
  { label: 'Report an issue', icon: 'pi pi-flag', tooltipOptions: { tooltipLabel: 'Report an issue', tooltipPosition: 'left' } },
];

// The dial is absolutely placed: give its container position: relative and a height.
export function Example() {
  return (
    <div style={{ position: 'relative', height: '22rem' }}>
      <BapsSpeedDial model={items} direction="up" ariaLabel="Gate actions" style={{ position: 'absolute', right: 0, bottom: 0 }} />
    </div>
  );
}`;

export const speedDialSnippets: Record<string, SnippetSet> = {
  Example: {
    react: EXAMPLE_REACT,
    next: next(EXAMPLE_REACT),
    primeng: `<!-- items: MenuItem[] = [ { label: 'Mark attendance', icon: 'pi pi-check-square', tooltipOptions: { tooltipLabel: 'Mark attendance', tooltipPosition: 'left' } }, { label: 'Scan badge', icon: 'pi pi-qrcode', tooltipOptions: { tooltipLabel: 'Scan badge', tooltipPosition: 'left' } }, { label: 'Report an issue', icon: 'pi pi-flag', tooltipOptions: { tooltipLabel: 'Report an issue', tooltipPosition: 'left' } }, ] -->
<baps-speed-dial
  [model]="items"
  direction="up"
  ariaLabel="Gate actions"
  [style]="{ position: 'absolute', right: 0, bottom: 0 }"
/>`,
  },
  Playground: {
    react: PLAYGROUND_REACT,
    next: next(PLAYGROUND_REACT),
    primeng: `<baps-speed-dial
  [model]="items"
  direction="up"
  type="linear"
  [radius]="80"
  showIcon="pi pi-plus"
  hideIcon="pi pi-times"
  ariaLabel="Actions"
  [style]="{ position: 'absolute', top: 'calc(50% - 2rem)', left: 'calc(50% - 2rem)' }"
/>`,
  },
  Linear: {
    react: LINEAR_REACT,
    next: next(LINEAR_REACT),
    primeng: `<baps-speed-dial [model]="items" direction="up" [style]="{ position: 'absolute', left: 'calc(50% - 2rem)', bottom: 0 }" />
<baps-speed-dial [model]="items" direction="right" [style]="{ position: 'absolute', left: 0, top: 'calc(50% - 2rem)' }" />
<baps-speed-dial [model]="items" direction="down" [style]="{ position: 'absolute', left: 'calc(50% - 2rem)', top: 0 }" />
<baps-speed-dial [model]="items" direction="left" [style]="{ position: 'absolute', right: 0, top: 'calc(50% - 2rem)' }" />`,
  },
  Circle: {
    react: CIRCLE_REACT,
    next: next(CIRCLE_REACT),
    primeng: `<baps-speed-dial
  [model]="items"
  type="circle"
  [radius]="80"
  buttonClassName="p-button-warn"
  [style]="{ position: 'absolute', top: 'calc(50% - 2rem)', left: 'calc(50% - 2rem)' }"
/>`,
  },
  SemiCircle: {
    react: SEMI_REACT,
    next: next(SEMI_REACT),
    primeng: `<baps-speed-dial [model]="items" direction="up" type="semi-circle" [radius]="80" [style]="{ position: 'absolute', left: 'calc(50% - 2rem)', bottom: 0 }" />
<baps-speed-dial [model]="items" direction="right" type="semi-circle" [radius]="80" [style]="{ position: 'absolute', left: 0, top: 'calc(50% - 2rem)' }" />
<baps-speed-dial [model]="items" direction="down" type="semi-circle" [radius]="80" [style]="{ position: 'absolute', left: 'calc(50% - 2rem)', top: 0 }" />
<baps-speed-dial [model]="items" direction="left" type="semi-circle" [radius]="80" [style]="{ position: 'absolute', right: 0, top: 'calc(50% - 2rem)' }" />`,
  },
  QuarterCircle: {
    react: QUARTER_REACT,
    next: next(QUARTER_REACT),
    primeng: `<baps-speed-dial [model]="items" direction="up-left" type="quarter-circle" [radius]="120" [style]="{ position: 'absolute', right: 0, bottom: 0 }" />
<baps-speed-dial [model]="items" direction="up-right" type="quarter-circle" [radius]="120" [style]="{ position: 'absolute', left: 0, bottom: 0 }" />
<baps-speed-dial [model]="items" direction="down-right" type="quarter-circle" [radius]="120" [style]="{ position: 'absolute', left: 0, top: 0 }" />
<baps-speed-dial [model]="items" direction="down-left" type="quarter-circle" [radius]="120" [style]="{ position: 'absolute', right: 0, top: 0 }" />`,
  },
  Tooltip: {
    react: TOOLTIP_REACT,
    next: next(TOOLTIP_REACT),
    primeng: `<!-- each item carries tooltipOptions: { tooltipLabel: 'Add', tooltipPosition: 'left' } -->
<baps-speed-dial
  [model]="items"
  direction="up"
  ariaLabel="Actions"
  [style]="{ position: 'absolute', right: 0, bottom: 0 }"
/>`,
  },
  Mask: {
    react: MASK_REACT,
    next: next(MASK_REACT),
    primeng: `<baps-speed-dial
  [model]="items"
  direction="up"
  [mask]="true"
  ariaLabel="Actions"
  [style]="{ position: 'absolute', right: 0, bottom: 0 }"
/>`,
  },
  Template: {
    react: TEMPLATE_REACT,
    next: next(TEMPLATE_REACT),
    primeng: `<baps-speed-dial [model]="items" direction="up" [style]="{ position: 'absolute', left: 'calc(50% - 2rem)', bottom: 0 }">
  <ng-template pTemplate="button" let-toggleCallback="toggleCallback">
    <button type="button" (click)="toggleCallback($event)">
      <i class="pi pi-bolt"></i>
      <span>Actions</span>
    </button>
  </ng-template>
  <ng-template pTemplate="item" let-item let-toggleCallback="toggleCallback">
    <button type="button" (click)="toggleCallback($event, item)">
      <i [class]="item.icon"></i>
      <span>{{ item.label }}</span>
    </button>
  </ng-template>
</baps-speed-dial>`,
  },
};
