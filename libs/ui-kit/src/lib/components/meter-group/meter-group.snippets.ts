/**
 * Framework snippets for the MeterGroup docs page, keyed by story export name.
 *
 * Angular only: there is no React port of baps-meter-group yet.
 *
 * Route B: no Custom tab. PrimeNG computes each segment's width and the
 * legend percentages from `value`, `min` and `max` at runtime.
 *
 * Every example assumes `value: MeterItem[]` ({ label, value, color, icon }),
 * with colours from the preset, e.g. `var(--p-primary-color)`.
 */
import type { SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

export const meterGroupSnippets: Record<string, SnippetSet> = {
  Playground: {
    primeng: `<!-- value = [{ label: 'Apps', value: 14, color: 'var(--p-primary-color)', icon: 'pi pi-table' }, …] -->
<baps-meter-group ariaLabel="Storage" [value]="value" [min]="0" [max]="100" orientation="horizontal" labelPosition="end" labelOrientation="horizontal" />`,
  },
  Basic: {
    primeng: `<!-- value = [{ label: 'Space used', value: 15, color: 'var(--p-primary-color)' }] -->
<baps-meter-group ariaLabel="Storage" [value]="value" />`,
  },
  Multiple: {
    primeng: `<baps-meter-group ariaLabel="Storage" [value]="value" />`,
  },
  Icon: {
    primeng: `<!-- each item carries icon: 'pi pi-table' -->
<baps-meter-group ariaLabel="Storage" [value]="value" />`,
  },
  Label: {
    primeng: `<baps-meter-group ariaLabel="Storage" [value]="value" labelPosition="start" labelOrientation="vertical" />`,
  },
  Vertical: {
    primeng: `<div style="height: 22rem">
  <baps-meter-group ariaLabel="Storage" [value]="value" orientation="vertical" labelOrientation="vertical" />
</div>`,
  },
  MinMax: {
    primeng: `<baps-meter-group ariaLabel="Storage" [value]="value" [max]="200" />`,
  },
  Template: {
    primeng: `<baps-meter-group ariaLabel="Storage" [value]="value" labelPosition="start">
  <ng-template pTemplate="label" let-value>
    @for (item of value; track item.label) {
      <baps-card>{{ item.label }} {{ item.value }}%</baps-card>
    }
  </ng-template>
  <ng-template pTemplate="start" let-totalPercent="totalPercent">
    <span>Storage</span> <span>{{ totalPercent }}% of 1 TB</span>
  </ng-template>
  <ng-template pTemplate="end">
    <span>0 GB</span> <span>1 TB</span>
  </ng-template>
</baps-meter-group>`,
  },
};
