/**
 * Framework snippets for the CascadeSelect docs page, keyed by story export name.
 *
 * Angular only: there is no React port of baps-cascade-select yet.
 *
 * Route B: no Custom tab. The field and its nested panels are PrimeNG's own
 * markup, restyled by the shared select skin; raw markup would get the skin
 * without the base PrimeNG generates at runtime.
 *
 * Every example assumes `countries` shaped as
 * `{ name, states: [{ name, cities: [{ cname, code }] }] }` and a `value` field.
 */
import type { SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const field = (label: string, extra: string, model = 'value') => `<baps-cascade-select
  ariaLabel="${label}"
  [options]="countries"
  optionLabel="cname"
  optionGroupLabel="name"
  [optionGroupChildren]="['states', 'cities']"
${extra}
  [(ngModel)]="${model}"
/>`;

export const cascadeSelectSnippets: Record<string, SnippetSet> = {
  Playground: { primeng: field('City', '  placeholder="Select a city"\n  variant="outlined"') },
  Basic: { primeng: field('City', '  placeholder="Select a city"') },
  Template: {
    primeng: `<baps-cascade-select
  ariaLabel="City"
  [options]="countries"
  optionLabel="cname"
  optionGroupLabel="name"
  [optionGroupChildren]="['states', 'cities']"
  placeholder="Select a city"
  [(ngModel)]="value"
>
  <ng-template pTemplate="option" let-option>
    <i class="pi" [class.pi-globe]="option.states" [class.pi-map]="option.cities" [class.pi-map-marker]="option.cname"></i>
    {{ option.cname || option.name }}
  </ng-template>
</baps-cascade-select>`,
  },
  LoadingAndClear: {
    primeng: `${field('Loading', '  [loading]="true"\n  placeholder="Loading…"', 'loadingValue')}

${field('Clear icon', '  [showClear]="true"')}`,
  },
  Sizes: {
    primeng: `${field('Small', '  size="small"\n  placeholder="Small"', 'small')}

${field('Normal', '  placeholder="Normal"', 'normal')}

${field('Large', '  size="large"\n  placeholder="Large"', 'large')}`,
  },
  States: {
    primeng: `${field('Filled', '  variant="filled"\n  placeholder="Select a city"', 'filled')}

${field('Invalid', '  [invalid]="true"\n  placeholder="Select a city"', 'invalid')}

${field('Disabled', '  [disabled]="true"\n  placeholder="Disabled"', 'disabled')}`,
  },
  Fluid: { primeng: field('City', '  [fluid]="true"\n  placeholder="Select a city"') },
  ReactiveForm: {
    primeng: `<!-- city = new FormControl(null, Validators.required) -->
<baps-cascade-select
  ariaLabel="City"
  [options]="countries"
  optionLabel="cname"
  optionGroupLabel="name"
  [optionGroupChildren]="['states', 'cities']"
  placeholder="Select a city"
  [formControl]="city"
/>
@if (city.invalid && city.touched) {
  <small>City is required</small>
}`,
  },
};
