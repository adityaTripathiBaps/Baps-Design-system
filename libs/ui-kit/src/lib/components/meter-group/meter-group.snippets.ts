/**
 * Framework snippets for the MeterGroup docs page, keyed by story export name.
 *
 * React / Next: BapsMeterGroup from @org/ui-kit-react, same markup as the
 * Angular wrapper, styled by meter-group.css.
 *
 * Custom: the static markup BapsMeterGroup renders for that data, generated
 * from the component. Widths and the legend percentages are
 * value / (max - min), rounded; recompute them when the data changes.
 * Icon legends need PrimeIcons CSS. The Template example uses baps-card too,
 * so load card.css (or the whole kit).
 *
 * Colours come from the kit's brand-aware --baps-meter-group-primary /
 * -success / -warning / -info, defined by meter-group.css.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const STORAGE = `const value: MeterItem[] = [
  { label: 'Apps', value: 14, color: 'var(--baps-meter-group-primary)', icon: 'pi pi-table' },
  { label: 'Messages', value: 16, color: 'var(--baps-meter-group-success)', icon: 'pi pi-inbox' },
  { label: 'Media', value: 24, color: 'var(--baps-meter-group-warning)', icon: 'pi pi-image' },
  { label: 'System', value: 10, color: 'var(--baps-meter-group-info)', icon: 'pi pi-cog' },
];`;

const BASIC = `const value: MeterItem[] = [
  { label: 'Space used', value: 15, color: 'var(--baps-meter-group-primary)' },
];`;

const setup = (icons: boolean, names = 'BapsMeterGroup, type MeterItem') => `${setupFor('meter-group', icons, '@org/ui-kit-react/styles')}

import { ${names} } from '@org/ui-kit-react';`;

const react = (data: string, jsx: string, icons = true, names?: string) => `${setup(icons, names)}

${data}

export function Example() {
  return (
${jsx}
  );
}`;

const next = (source: string) =>
  source.replace('export function Example()', 'export default function Example()');

const field = (attrs: string) => `    <BapsMeterGroup aria-label="Storage" value={value}${attrs} />`;

const set = (r: string, primeng: string, custom: string): SnippetSet => ({ react: r, next: next(r), primeng, custom });

const TEMPLATE_REACT = `    <BapsMeterGroup
      aria-label="Storage"
      value={value}
      labelPosition="start"
      label={({ value }) => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
          {value.map((item) => (
            <BapsCard key={item.label} style={{ flex: 1, minWidth: '8rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 'var(--space-4)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
                  <span>{item.label}</span>
                  <span style={{ fontWeight: 'var(--font-weight-semibold, 600)' }}>{item.value}%</span>
                </div>
                <i className={item.icon} style={{ color: item.color }} aria-hidden="true" />
              </div>
            </BapsCard>
          ))}
        </div>
      )}
      start={({ totalPercent }) => (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBlock: 'var(--space-4) var(--space-2)' }}>
          <span>Storage</span>
          <span>{totalPercent}% of 1 TB</span>
        </div>
      )}
      end={() => (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'var(--space-2)' }}>
          <span>0 GB</span>
          <span>1 TB</span>
        </div>
      )}
    />`;

const CUSTOM = {
  Playground: `<baps-meter-group>
  <div role="meter" aria-label="Storage" aria-valuemin="0" aria-valuemax="100" aria-valuenow="64" class="p-metergroup p-component p-metergroup-horizontal">
    <div class="p-metergroup-meters">
      <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-primary);width:14%"></span>
      <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-success);width:16%"></span>
      <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-warning);width:24%"></span>
      <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-info);width:10%"></span>
    </div>
    <p-metergrouplabel>
      <ol class="p-metergroup-label-list p-metergroup-label-list-horizontal">
        <li class="p-metergroup-label">
          <i class="pi pi-table p-metergroup-label-icon" style="color:var(--baps-meter-group-primary)" aria-hidden="true"></i>
          <span class="p-metergroup-label-text">Apps (14%)</span>
        </li>
        <li class="p-metergroup-label">
          <i class="pi pi-inbox p-metergroup-label-icon" style="color:var(--baps-meter-group-success)" aria-hidden="true"></i>
          <span class="p-metergroup-label-text">Messages (16%)</span>
        </li>
        <li class="p-metergroup-label">
          <i class="pi pi-image p-metergroup-label-icon" style="color:var(--baps-meter-group-warning)" aria-hidden="true"></i>
          <span class="p-metergroup-label-text">Media (24%)</span>
        </li>
        <li class="p-metergroup-label">
          <i class="pi pi-cog p-metergroup-label-icon" style="color:var(--baps-meter-group-info)" aria-hidden="true"></i>
          <span class="p-metergroup-label-text">System (10%)</span>
        </li>
      </ol>
    </p-metergrouplabel>
  </div>
</baps-meter-group>`,
  Basic: `<baps-meter-group>
  <div role="meter" aria-label="Storage" aria-valuemin="0" aria-valuemax="100" aria-valuenow="15" class="p-metergroup p-component p-metergroup-horizontal">
    <div class="p-metergroup-meters">
      <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-primary);width:15%"></span>
    </div>
    <p-metergrouplabel>
      <ol class="p-metergroup-label-list p-metergroup-label-list-horizontal">
        <li class="p-metergroup-label">
          <span class="p-metergroup-label-marker" style="background-color:var(--baps-meter-group-primary)"></span>
          <span class="p-metergroup-label-text">Space used (15%)</span>
        </li>
      </ol>
    </p-metergrouplabel>
  </div>
</baps-meter-group>`,
  Multiple: `<baps-meter-group>
  <div role="meter" aria-label="Storage" aria-valuemin="0" aria-valuemax="100" aria-valuenow="64" class="p-metergroup p-component p-metergroup-horizontal">
    <div class="p-metergroup-meters">
      <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-primary);width:14%"></span>
      <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-success);width:16%"></span>
      <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-warning);width:24%"></span>
      <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-info);width:10%"></span>
    </div>
    <p-metergrouplabel>
      <ol class="p-metergroup-label-list p-metergroup-label-list-horizontal">
        <li class="p-metergroup-label">
          <i class="pi pi-table p-metergroup-label-icon" style="color:var(--baps-meter-group-primary)" aria-hidden="true"></i>
          <span class="p-metergroup-label-text">Apps (14%)</span>
        </li>
        <li class="p-metergroup-label">
          <i class="pi pi-inbox p-metergroup-label-icon" style="color:var(--baps-meter-group-success)" aria-hidden="true"></i>
          <span class="p-metergroup-label-text">Messages (16%)</span>
        </li>
        <li class="p-metergroup-label">
          <i class="pi pi-image p-metergroup-label-icon" style="color:var(--baps-meter-group-warning)" aria-hidden="true"></i>
          <span class="p-metergroup-label-text">Media (24%)</span>
        </li>
        <li class="p-metergroup-label">
          <i class="pi pi-cog p-metergroup-label-icon" style="color:var(--baps-meter-group-info)" aria-hidden="true"></i>
          <span class="p-metergroup-label-text">System (10%)</span>
        </li>
      </ol>
    </p-metergrouplabel>
  </div>
</baps-meter-group>`,
  Icon: `<baps-meter-group>
  <div role="meter" aria-label="Storage" aria-valuemin="0" aria-valuemax="100" aria-valuenow="64" class="p-metergroup p-component p-metergroup-horizontal">
    <div class="p-metergroup-meters">
      <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-primary);width:14%"></span>
      <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-success);width:16%"></span>
      <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-warning);width:24%"></span>
      <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-info);width:10%"></span>
    </div>
    <p-metergrouplabel>
      <ol class="p-metergroup-label-list p-metergroup-label-list-horizontal">
        <li class="p-metergroup-label">
          <i class="pi pi-table p-metergroup-label-icon" style="color:var(--baps-meter-group-primary)" aria-hidden="true"></i>
          <span class="p-metergroup-label-text">Apps (14%)</span>
        </li>
        <li class="p-metergroup-label">
          <i class="pi pi-inbox p-metergroup-label-icon" style="color:var(--baps-meter-group-success)" aria-hidden="true"></i>
          <span class="p-metergroup-label-text">Messages (16%)</span>
        </li>
        <li class="p-metergroup-label">
          <i class="pi pi-image p-metergroup-label-icon" style="color:var(--baps-meter-group-warning)" aria-hidden="true"></i>
          <span class="p-metergroup-label-text">Media (24%)</span>
        </li>
        <li class="p-metergroup-label">
          <i class="pi pi-cog p-metergroup-label-icon" style="color:var(--baps-meter-group-info)" aria-hidden="true"></i>
          <span class="p-metergroup-label-text">System (10%)</span>
        </li>
      </ol>
    </p-metergrouplabel>
  </div>
</baps-meter-group>`,
  Label: `<baps-meter-group>
  <div role="meter" aria-label="Storage" aria-valuemin="0" aria-valuemax="100" aria-valuenow="64" class="p-metergroup p-component p-metergroup-horizontal">
    <p-metergrouplabel>
      <ol class="p-metergroup-label-list p-metergroup-label-list-vertical">
        <li class="p-metergroup-label">
          <i class="pi pi-table p-metergroup-label-icon" style="color:var(--baps-meter-group-primary)" aria-hidden="true"></i>
          <span class="p-metergroup-label-text">Apps (14%)</span>
        </li>
        <li class="p-metergroup-label">
          <i class="pi pi-inbox p-metergroup-label-icon" style="color:var(--baps-meter-group-success)" aria-hidden="true"></i>
          <span class="p-metergroup-label-text">Messages (16%)</span>
        </li>
        <li class="p-metergroup-label">
          <i class="pi pi-image p-metergroup-label-icon" style="color:var(--baps-meter-group-warning)" aria-hidden="true"></i>
          <span class="p-metergroup-label-text">Media (24%)</span>
        </li>
        <li class="p-metergroup-label">
          <i class="pi pi-cog p-metergroup-label-icon" style="color:var(--baps-meter-group-info)" aria-hidden="true"></i>
          <span class="p-metergroup-label-text">System (10%)</span>
        </li>
      </ol>
    </p-metergrouplabel>
    <div class="p-metergroup-meters">
      <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-primary);width:14%"></span>
      <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-success);width:16%"></span>
      <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-warning);width:24%"></span>
      <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-info);width:10%"></span>
    </div>
  </div>
</baps-meter-group>`,
  Vertical: `<div style="height: 22rem">
  <baps-meter-group>
    <div role="meter" aria-label="Storage" aria-valuemin="0" aria-valuemax="100" aria-valuenow="64" class="p-metergroup p-component p-metergroup-vertical">
      <div class="p-metergroup-meters">
        <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-primary);height:14%"></span>
        <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-success);height:16%"></span>
        <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-warning);height:24%"></span>
        <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-info);height:10%"></span>
      </div>
      <p-metergrouplabel>
        <ol class="p-metergroup-label-list p-metergroup-label-list-vertical">
          <li class="p-metergroup-label">
            <i class="pi pi-table p-metergroup-label-icon" style="color:var(--baps-meter-group-primary)" aria-hidden="true"></i>
            <span class="p-metergroup-label-text">Apps (14%)</span>
          </li>
          <li class="p-metergroup-label">
            <i class="pi pi-inbox p-metergroup-label-icon" style="color:var(--baps-meter-group-success)" aria-hidden="true"></i>
            <span class="p-metergroup-label-text">Messages (16%)</span>
          </li>
          <li class="p-metergroup-label">
            <i class="pi pi-image p-metergroup-label-icon" style="color:var(--baps-meter-group-warning)" aria-hidden="true"></i>
            <span class="p-metergroup-label-text">Media (24%)</span>
          </li>
          <li class="p-metergroup-label">
            <i class="pi pi-cog p-metergroup-label-icon" style="color:var(--baps-meter-group-info)" aria-hidden="true"></i>
            <span class="p-metergroup-label-text">System (10%)</span>
          </li>
        </ol>
      </p-metergrouplabel>
    </div>
  </baps-meter-group>
</div>`,
  MinMax: `<baps-meter-group>
  <div role="meter" aria-label="Storage" aria-valuemin="0" aria-valuemax="200" aria-valuenow="32" class="p-metergroup p-component p-metergroup-horizontal">
    <div class="p-metergroup-meters">
      <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-primary);width:7%"></span>
      <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-success);width:8%"></span>
      <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-warning);width:12%"></span>
      <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-info);width:5%"></span>
    </div>
    <p-metergrouplabel>
      <ol class="p-metergroup-label-list p-metergroup-label-list-horizontal">
        <li class="p-metergroup-label">
          <i class="pi pi-table p-metergroup-label-icon" style="color:var(--baps-meter-group-primary)" aria-hidden="true"></i>
          <span class="p-metergroup-label-text">Apps (7%)</span>
        </li>
        <li class="p-metergroup-label">
          <i class="pi pi-inbox p-metergroup-label-icon" style="color:var(--baps-meter-group-success)" aria-hidden="true"></i>
          <span class="p-metergroup-label-text">Messages (8%)</span>
        </li>
        <li class="p-metergroup-label">
          <i class="pi pi-image p-metergroup-label-icon" style="color:var(--baps-meter-group-warning)" aria-hidden="true"></i>
          <span class="p-metergroup-label-text">Media (12%)</span>
        </li>
        <li class="p-metergroup-label">
          <i class="pi pi-cog p-metergroup-label-icon" style="color:var(--baps-meter-group-info)" aria-hidden="true"></i>
          <span class="p-metergroup-label-text">System (5%)</span>
        </li>
      </ol>
    </p-metergrouplabel>
  </div>
</baps-meter-group>`,
  Template: `<baps-meter-group>
  <div role="meter" aria-label="Storage" aria-valuemin="0" aria-valuemax="100" aria-valuenow="64" class="p-metergroup p-component p-metergroup-horizontal">
    <div style="display:flex;flex-wrap:wrap;gap:var(--space-4)">
      <baps-card style="flex:1;min-width:8rem">
        <div class="baps-card__header"></div>
        <div class="baps-card__body">
          <div style="display:flex;justify-content:space-between;gap:var(--space-4)">
            <div style="display:flex;flex-direction:column;gap:var(--space-1)">
              <span>Apps</span>
              <span style="font-weight:var(--font-weight-semibold, 600)">14%</span>
            </div>
            <i class="pi pi-table" style="color:var(--baps-meter-group-primary)" aria-hidden="true"></i>
          </div>
        </div>
        <div class="baps-card__footer"></div>
      </baps-card>
      <baps-card style="flex:1;min-width:8rem">
        <div class="baps-card__header"></div>
        <div class="baps-card__body">
          <div style="display:flex;justify-content:space-between;gap:var(--space-4)">
            <div style="display:flex;flex-direction:column;gap:var(--space-1)">
              <span>Messages</span>
              <span style="font-weight:var(--font-weight-semibold, 600)">16%</span>
            </div>
            <i class="pi pi-inbox" style="color:var(--baps-meter-group-success)" aria-hidden="true"></i>
          </div>
        </div>
        <div class="baps-card__footer"></div>
      </baps-card>
      <baps-card style="flex:1;min-width:8rem">
        <div class="baps-card__header"></div>
        <div class="baps-card__body">
          <div style="display:flex;justify-content:space-between;gap:var(--space-4)">
            <div style="display:flex;flex-direction:column;gap:var(--space-1)">
              <span>Media</span>
              <span style="font-weight:var(--font-weight-semibold, 600)">24%</span>
            </div>
            <i class="pi pi-image" style="color:var(--baps-meter-group-warning)" aria-hidden="true"></i>
          </div>
        </div>
        <div class="baps-card__footer"></div>
      </baps-card>
      <baps-card style="flex:1;min-width:8rem">
        <div class="baps-card__header"></div>
        <div class="baps-card__body">
          <div style="display:flex;justify-content:space-between;gap:var(--space-4)">
            <div style="display:flex;flex-direction:column;gap:var(--space-1)">
              <span>System</span>
              <span style="font-weight:var(--font-weight-semibold, 600)">10%</span>
            </div>
            <i class="pi pi-cog" style="color:var(--baps-meter-group-info)" aria-hidden="true"></i>
          </div>
        </div>
        <div class="baps-card__footer"></div>
      </baps-card>
    </div>
    <div style="display:flex;justify-content:space-between;margin-block:var(--space-4) var(--space-2)">
      <span>Storage</span>
      <span>64% of 1 TB</span>
    </div>
    <div class="p-metergroup-meters">
      <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-primary);width:14%"></span>
      <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-success);width:16%"></span>
      <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-warning);width:24%"></span>
      <span class="p-metergroup-meter" style="background-color:var(--baps-meter-group-info);width:10%"></span>
    </div>
    <div style="display:flex;justify-content:space-between;margin-top:var(--space-2)">
      <span>0 GB</span>
      <span>1 TB</span>
    </div>
  </div>
</baps-meter-group>`,
};

const BUDGET = `const value: MeterItem[] = [
  { label: 'Venue', value: 35, color: 'var(--baps-meter-group-primary)', icon: 'pi pi-building' },
  { label: 'Food', value: 25, color: 'var(--baps-meter-group-success)', icon: 'pi pi-shopping-cart' },
  { label: 'Decoration', value: 10, color: 'var(--baps-meter-group-warning)', icon: 'pi pi-star' },
  { label: 'Transport', value: 8, color: 'var(--baps-meter-group-info)', icon: 'pi pi-car' },
];`;

const BUDGET_REACT = react(BUDGET, `    <BapsMeterGroup aria-label="Event budget used" value={value} />`);

export const meterGroupSnippets: Record<string, SnippetSet> = {
  Example: {
    react: BUDGET_REACT,
    next: next(BUDGET_REACT),
    primeng: `<baps-meter-group ariaLabel="Event budget used" [value]="value" />

<!-- ${BUDGET} -->`,
  },
  Playground: set(
    react(STORAGE, field(' min={0} max={100} orientation="horizontal" labelPosition="end" labelOrientation="horizontal"')),
    `<!-- value = [{ label: 'Apps', value: 14, color: 'var(--baps-meter-group-primary)', icon: 'pi pi-table' }, …] -->
<baps-meter-group ariaLabel="Storage" [value]="value" [min]="0" [max]="100" orientation="horizontal" labelPosition="end" labelOrientation="horizontal" />`,
    CUSTOM.Playground,
  ),
  Basic: set(
    react(BASIC, field(''), false),
    `<!-- value = [{ label: 'Space used', value: 15, color: 'var(--baps-meter-group-primary)' }] -->
<baps-meter-group ariaLabel="Storage" [value]="value" />`,
    CUSTOM.Basic,
  ),
  Multiple: set(react(STORAGE, field('')), `<baps-meter-group ariaLabel="Storage" [value]="value" />`, CUSTOM.Multiple),
  Icon: set(
    react(STORAGE, field('')),
    `<!-- each item carries icon: 'pi pi-table' -->
<baps-meter-group ariaLabel="Storage" [value]="value" />`,
    CUSTOM.Icon,
  ),
  Label: set(
    react(STORAGE, field(' labelPosition="start" labelOrientation="vertical"')),
    `<baps-meter-group ariaLabel="Storage" [value]="value" labelPosition="start" labelOrientation="vertical" />`,
    CUSTOM.Label,
  ),
  Vertical: set(
    react(STORAGE, `    <div style={{ height: '22rem' }}>
  ${field(' orientation="vertical" labelOrientation="vertical"')}
    </div>`),
    `<div style="height: 22rem">
  <baps-meter-group ariaLabel="Storage" [value]="value" orientation="vertical" labelOrientation="vertical" />
</div>`,
    CUSTOM.Vertical,
  ),
  MinMax: set(react(STORAGE, field(' max={200}')), `<baps-meter-group ariaLabel="Storage" [value]="value" [max]="200" />`, CUSTOM.MinMax),
  Template: set(
    react(STORAGE, TEMPLATE_REACT, true, 'BapsCard, BapsMeterGroup, type MeterItem'),
    `<baps-meter-group ariaLabel="Storage" [value]="value" labelPosition="start">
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
    CUSTOM.Template,
  ),
};
