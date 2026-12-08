/**
 * Framework snippets for the AutoComplete docs page, keyed by story export name.
 *
 * Angular only: there is no React port of baps-autocomplete yet.
 *
 * Route B: no Custom tab. The field and its panel are PrimeNG's own markup,
 * restyled by the shared select skin; raw markup would get the skin without
 * the base PrimeNG generates at runtime, and no suggestions behaviour.
 *
 * Every example assumes the host component has `items`, `value` and a
 * `search(query)` that returns the matching suggestions (strings for Basic,
 * `{ name, code }` objects otherwise).
 */
import type { SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const field = (attrs: string) => `<baps-autocomplete
  ariaLabel="City"
${attrs}
  [suggestions]="items"
  (completeMethod)="items = search($event.query)"
  [(ngModel)]="value"
/>`;

export const autocompleteSnippets: Record<string, SnippetSet> = {
  Playground: { primeng: field('  optionLabel="name"\n  placeholder="Search a city"') },
  Basic: {
    primeng: `@Component({
  imports: [BapsAutocomplete, FormsModule],
  template: \`
    ${field('  placeholder="Type a city"').replace(/\n/g, '\n    ')}
  \`,
})
export class CityField {
  items: string[] = [];
  value: string | null = null;
  private readonly cities = ['Robbinsville', 'Edison', 'Atlanta', 'Toronto', 'London'];

  search(query: string): string[] {
    const q = query.toLowerCase();
    return this.cities.filter((c) => c.toLowerCase().includes(q));
  }
}`,
  },
  Objects: { primeng: field('  optionLabel="name"\n  placeholder="Search a city"') },
  Dropdown: { primeng: field('  optionLabel="name"\n  [dropdown]="true"') },
  ForceSelection: { primeng: field('  optionLabel="name"\n  [forceSelection]="true"') },
  Group: {
    primeng: field(`  [group]="true"
  optionLabel="label"
  optionGroupLabel="label"
  optionGroupChildren="items"
  scrollHeight="250px"`),
  },
  Template: {
    primeng: `<baps-autocomplete
  ariaLabel="City"
  optionLabel="name"
  [suggestions]="items"
  (completeMethod)="items = search($event.query)"
  [(ngModel)]="value"
>
  <ng-template pTemplate="header">
    <div>Available cities</div>
  </ng-template>
  <ng-template pTemplate="item" let-city>
    <span>{{ city.name }} <small>{{ city.code }}</small></span>
  </ng-template>
  <ng-template pTemplate="footer">
    <div>Type to narrow the list</div>
  </ng-template>
</baps-autocomplete>`,
  },
  ClearIcon: { primeng: field('  optionLabel="name"\n  [showClear]="true"') },
  Sizes: {
    primeng: `<baps-autocomplete ariaLabel="Small" optionLabel="name" size="small" [suggestions]="items" (completeMethod)="items = search($event.query)" [(ngModel)]="small" />
<baps-autocomplete ariaLabel="Normal" optionLabel="name" [suggestions]="items" (completeMethod)="items = search($event.query)" [(ngModel)]="normal" />
<baps-autocomplete ariaLabel="Large" optionLabel="name" size="large" [suggestions]="items" (completeMethod)="items = search($event.query)" [(ngModel)]="large" />`,
  },
  States: {
    primeng: `<baps-autocomplete ariaLabel="Filled" optionLabel="name" variant="filled" [suggestions]="items" (completeMethod)="items = search($event.query)" [(ngModel)]="filled" />
<baps-autocomplete ariaLabel="Invalid" optionLabel="name" [invalid]="true" [suggestions]="items" (completeMethod)="items = search($event.query)" [(ngModel)]="invalid" />
<baps-autocomplete ariaLabel="Disabled" optionLabel="name" [disabled]="true" [suggestions]="items" [(ngModel)]="disabled" />`,
  },
  Fluid: { primeng: field('  optionLabel="name"\n  [fluid]="true"') },
  VirtualScroll: {
    primeng: `<baps-autocomplete
  ariaLabel="Item"
  optionLabel="label"
  [dropdown]="true"
  [virtualScroll]="true"
  [virtualScrollItemSize]="34"
  [suggestions]="items"
  (completeMethod)="items = search($event.query)"
  [(ngModel)]="value"
/>`,
  },
  FocusBehavior: {
    primeng: field(`  optionLabel="name"
  [autoOptionFocus]="true"
  [selectOnFocus]="true"
  [focusOnHover]="false"`),
  },
  ReactiveForm: {
    primeng: `<!-- city = new FormControl(null, Validators.required) -->
<baps-autocomplete
  ariaLabel="City"
  optionLabel="name"
  [suggestions]="items"
  (completeMethod)="items = search($event.query)"
  [formControl]="city"
/>
@if (city.invalid && city.touched) {
  <small>City is required</small>
}`,
  },
};
