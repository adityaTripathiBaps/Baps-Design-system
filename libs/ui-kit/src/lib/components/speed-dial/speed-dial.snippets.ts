/**
 * Framework snippets for the SpeedDial docs page, keyed by story export name.
 *
 * Angular only: there is no React port of baps-speed-dial yet.
 *
 * Route B: no Custom tab. PrimeNG places each action on its line or arc
 * from `type`, `direction` and `radius` at runtime; static markup would be
 * a stack of buttons in the corner.
 *
 * Every example assumes `items: MenuItem[]` (label, icon, command) and a
 * positioned container: the dial sits wherever its style puts it.
 */
import type { SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

export const speedDialSnippets: Record<string, SnippetSet> = {
  Playground: {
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
    primeng: `<baps-speed-dial [model]="items" direction="up" [style]="{ position: 'absolute', left: 'calc(50% - 2rem)', bottom: 0 }" />
<baps-speed-dial [model]="items" direction="right" [style]="{ position: 'absolute', left: 0, top: 'calc(50% - 2rem)' }" />
<baps-speed-dial [model]="items" direction="down" [style]="{ position: 'absolute', left: 'calc(50% - 2rem)', top: 0 }" />
<baps-speed-dial [model]="items" direction="left" [style]="{ position: 'absolute', right: 0, top: 'calc(50% - 2rem)' }" />`,
  },
  Circle: {
    primeng: `<baps-speed-dial
  [model]="items"
  type="circle"
  [radius]="80"
  buttonClassName="p-button-warn"
  [style]="{ position: 'absolute', top: 'calc(50% - 2rem)', left: 'calc(50% - 2rem)' }"
/>`,
  },
  SemiCircle: {
    primeng: `<baps-speed-dial [model]="items" direction="up" type="semi-circle" [radius]="80" [style]="{ position: 'absolute', left: 'calc(50% - 2rem)', bottom: 0 }" />
<baps-speed-dial [model]="items" direction="right" type="semi-circle" [radius]="80" [style]="{ position: 'absolute', left: 0, top: 'calc(50% - 2rem)' }" />
<baps-speed-dial [model]="items" direction="down" type="semi-circle" [radius]="80" [style]="{ position: 'absolute', left: 'calc(50% - 2rem)', top: 0 }" />
<baps-speed-dial [model]="items" direction="left" type="semi-circle" [radius]="80" [style]="{ position: 'absolute', right: 0, top: 'calc(50% - 2rem)' }" />`,
  },
  QuarterCircle: {
    primeng: `<baps-speed-dial [model]="items" direction="up-left" type="quarter-circle" [radius]="120" [style]="{ position: 'absolute', right: 0, bottom: 0 }" />
<baps-speed-dial [model]="items" direction="up-right" type="quarter-circle" [radius]="120" [style]="{ position: 'absolute', left: 0, bottom: 0 }" />
<baps-speed-dial [model]="items" direction="down-right" type="quarter-circle" [radius]="120" [style]="{ position: 'absolute', left: 0, top: 0 }" />
<baps-speed-dial [model]="items" direction="down-left" type="quarter-circle" [radius]="120" [style]="{ position: 'absolute', right: 0, top: 0 }" />`,
  },
  Tooltip: {
    primeng: `<!-- each item carries tooltipOptions: { tooltipLabel: 'Add', tooltipPosition: 'left' } -->
<baps-speed-dial
  [model]="items"
  direction="up"
  ariaLabel="Actions"
  [style]="{ position: 'absolute', right: 0, bottom: 0 }"
/>`,
  },
  Mask: {
    primeng: `<baps-speed-dial
  [model]="items"
  direction="up"
  [mask]="true"
  ariaLabel="Actions"
  [style]="{ position: 'absolute', right: 0, bottom: 0 }"
/>`,
  },
  Template: {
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
