/**
 * Framework snippets for the Filter bar docs page.
 *
 *   [bapsFilterBarStart] / [bapsFilterBarEnd]   -> React start / end
 *   [bapsFilterBarPanel] / [bapsFilterBarApplied] -> React panel / applied
 *   [(filtersOpen)]                              -> React filtersOpen + onFiltersOpenChange
 *   (clearAll)                                   -> React onClearAll
 *   baps-filter-rows [(rows)]                    -> BapsFilterRows rows + onRowsChange
 *
 * No Custom tab yet: the bar composes kit button groups, inputs, selects and
 * date pickers, so its markup is generated from the React port once it is
 * exported, by tools/gen-custom-snippets.mjs.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const react = (name: string, imports: string, body: string, jsx: string) => {
  const src = `${setupFor('filter-bar', false, '@org/ui-kit-react/styles')}

import { useState } from 'react';
import { ${imports} } from '@org/ui-kit-react';
${body}
export function ${name}() {
${jsx}
}`;
  return {
    react: src,
    next: `'use client';\n\n${src.replace(`export function ${name}()`, `export default function ${name}()`)}`,
  };
};

const FIELDS_TS = `
const fields: BapsFilterField[] = [
  { label: 'Mandir', value: 'mandir', options: [{ label: 'Neasden', value: 'neasden' }, { label: 'Leicester', value: 'leicester' }] },
  { label: 'Seva', value: 'seva', options: [{ label: 'Kitchen', value: 'kitchen' }, { label: 'Parking', value: 'parking' }] },
  { label: 'Name', value: 'name' },
];
`;

const SEARCH_JSX = `<BapsIconField>
          <BapsInputIcon><BapsIcon name="search-2" size={16} /></BapsInputIcon>
          <BapsInputText type="search" placeholder="Search volunteers" aria-label="Search volunteers" />
        </BapsIconField>`;

const SEARCH_NG = `<baps-iconfield bapsFilterBarStart>
    <baps-inputicon><baps-icon name="search-2" [size]="16" /></baps-inputicon>
    <input bapsInputText type="search" placeholder="Search volunteers" aria-label="Search volunteers" />
  </baps-iconfield>`;

const SEARCH_IMPORTS = 'BapsIcon, BapsIconField, BapsInputIcon, BapsInputText';

const rowsSet = (name: string, initial: string, extra = '') =>
  react(
    name,
    `BapsFilterBar, BapsFilterRows, ${SEARCH_IMPORTS}, type BapsFilterField, type BapsFilterRow`,
    FIELDS_TS,
    `  const [rows, setRows] = useState<BapsFilterRow[]>(${initial});
  return (
    <BapsFilterBar
      appliedCount={rows.length}
      onClearAll={() => setRows([])}${extra}
      start={${SEARCH_JSX}}
      panel={<BapsFilterRows fields={fields} rows={rows} onRowsChange={setRows} />}
    />
  );`,
  );

const tabsJsx = (labels: string[]) => `<BapsButtonGroup ariaLabel="Show">
          {${JSON.stringify(labels).replace(/"/g, "'").replace(/,/g, ', ')}.map((label) => (
            <BapsButton key={label} label={label} severity="secondary" outlined pressed={tab === label} onClick={() => setTab(label)} />
          ))}
        </BapsButtonGroup>`;

const tabsNg = (labels: string[]) => `<baps-button-group bapsFilterBarStart ariaLabel="Show">
    ${labels.map((l) => `<baps-button label="${l}" severity="secondary" [outlined]="true" [pressed]="tab === '${l}'" (click)="tab = '${l}'" />`).join('\n    ')}
  </baps-button-group>`;

export const filterBarSnippets: Record<string, SnippetSet> = {
  Playground: {
    ...rowsSet('VolunteerFilters', '[]'),
    primeng: `<baps-filter-bar [appliedCount]="rows.length" (clearAll)="rows = []">
  ${SEARCH_NG}
  <baps-filter-rows bapsFilterBarPanel [fields]="fields" [(rows)]="rows" />
</baps-filter-bar>`,
  },
  Simple: {
    ...rowsSet('VolunteerFilters', '[]'),
    primeng: `<baps-filter-bar [appliedCount]="rows.length" (clearAll)="rows = []">
  ${SEARCH_NG}
  <baps-filter-rows bapsFilterBarPanel [fields]="fields" [(rows)]="rows" />
</baps-filter-bar>`,
  },
  TabsSearch: {
    ...react(
      'VolunteerTabs',
      `BapsButton, BapsButtonGroup, BapsFilterBar, ${SEARCH_IMPORTS}`,
      '',
      `  const [tab, setTab] = useState('All volunteers');
  return (
    <BapsFilterBar
      filtersButton={false}
      ariaLabel="Volunteer filters"
      start={${tabsJsx(['All volunteers', 'Active', 'On leave'])}}
      end={${SEARCH_JSX}}
    />
  );`,
    ),
    primeng: `<baps-filter-bar [filtersButton]="false" ariaLabel="Volunteer filters">
  ${tabsNg(['All volunteers', 'Active', 'On leave'])}
  <baps-iconfield bapsFilterBarEnd>
    <baps-inputicon><baps-icon name="search-2" [size]="16" /></baps-inputicon>
    <input bapsInputText type="search" placeholder="Search" aria-label="Search volunteers" />
  </baps-iconfield>
</baps-filter-bar>`,
  },
  TabsDatePicker: {
    ...react(
      'EventFilters',
      'BapsButton, BapsButtonGroup, BapsDatepicker, BapsFilterBar',
      '',
      `  const [tab, setTab] = useState('Upcoming');
  return (
    <BapsFilterBar
      ariaLabel="Event filters"
      start={${tabsJsx(['Upcoming', 'Past', 'Drafts'])}}
      end={<BapsDatepicker selectionMode="range" showIcon placeholder="Select dates" ariaLabel="Event dates" />}
    />
  );`,
    ),
    primeng: `<baps-filter-bar ariaLabel="Event filters" [appliedCount]="rows.length" (clearAll)="rows = []">
  ${tabsNg(['Upcoming', 'Past', 'Drafts'])}
  <baps-datepicker bapsFilterBarEnd selectionMode="range" [showIcon]="true" iconDisplay="input" placeholder="Select dates" ariaLabel="Event dates" [(ngModel)]="range" />
  <baps-filter-rows bapsFilterBarPanel [fields]="fields" [(rows)]="rows" />
</baps-filter-bar>`,
  },
  DateFilters: {
    ...react(
      'AttendanceDates',
      'BapsButton, BapsButtonGroup, BapsDatepicker, BapsFilterBar',
      '',
      `  const [tab, setTab] = useState('30 days');
  return (
    <BapsFilterBar
      filtersButton={false}
      ariaLabel="Sabha attendance dates"
      start={${tabsJsx(['12 months', '30 days', '7 days', '24 hours'])}}
      end={<BapsDatepicker selectionMode="range" showIcon placeholder="Custom dates" ariaLabel="Custom dates" />}
    />
  );`,
    ),
    primeng: `<baps-filter-bar [filtersButton]="false" ariaLabel="Sabha attendance dates">
  ${tabsNg(['12 months', '30 days', '7 days', '24 hours'])}
  <baps-datepicker bapsFilterBarEnd selectionMode="range" [showIcon]="true" iconDisplay="input" placeholder="Custom dates" ariaLabel="Custom dates" [(ngModel)]="range" />
</baps-filter-bar>`,
  },
  DropdownFilters: {
    ...react(
      'RosterFilters',
      'BapsFilterBar, BapsSelect',
      `
const mandirs = [{ label: 'All mandirs', value: 'all' }, { label: 'Neasden', value: 'neasden' }];
const sevas = [{ label: 'All seva', value: 'all' }, { label: 'Kitchen', value: 'kitchen' }];
`,
      `  const [mandir, setMandir] = useState('all');
  const [seva, setSeva] = useState('all');
  const applied = (mandir !== 'all' ? 1 : 0) + (seva !== 'all' ? 1 : 0);
  return (
    <BapsFilterBar
      filtersButton={false}
      appliedCount={applied}
      onClearAll={() => { setMandir('all'); setSeva('all'); }}
      ariaLabel="Seva roster filters"
      start={<>
        <BapsSelect ariaLabel="Mandir" options={mandirs} value={mandir} onChange={(v) => setMandir(v ?? 'all')} />
        <BapsSelect ariaLabel="Seva" options={sevas} value={seva} onChange={(v) => setSeva(v ?? 'all')} />
      </>}
    />
  );`,
    ),
    primeng: `<baps-filter-bar [filtersButton]="false" [appliedCount]="applied" (clearAll)="reset()" ariaLabel="Seva roster filters">
  <baps-select bapsFilterBarStart ariaLabel="Mandir" appendTo="body" [options]="mandirs" optionLabel="label" optionValue="value" [(ngModel)]="mandir" />
  <baps-select bapsFilterBarStart ariaLabel="Seva" appendTo="body" [options]="sevas" optionLabel="label" optionValue="value" [(ngModel)]="seva" />
</baps-filter-bar>`,
  },
  AdvancedRows: {
    ...rowsSet('AdvancedFilters', "[{ field: 'mandir', operator: 'is', value: 'neasden' }]", '\n      defaultFiltersOpen'),
    primeng: `<baps-filter-bar [appliedCount]="rows.length" [(filtersOpen)]="open" (clearAll)="rows = []">
  ${SEARCH_NG}
  <baps-filter-rows bapsFilterBarPanel [fields]="fields" [(rows)]="rows" [maxRows]="5" />
</baps-filter-bar>`,
  },
  DropdownStates: {
    ...react(
      'AppliedFilters',
      `BapsChip, BapsFilterBar, BapsFilterRows, ${SEARCH_IMPORTS}, type BapsFilterField, type BapsFilterRow`,
      FIELDS_TS,
      `  const [rows, setRows] = useState<BapsFilterRow[]>([{ field: 'mandir', operator: 'is', value: 'neasden' }]);
  return (
    <BapsFilterBar
      appliedCount={rows.length}
      onClearAll={() => setRows([])}
      start={${SEARCH_JSX}}
      panel={<BapsFilterRows fields={fields} rows={rows} onRowsChange={setRows} />}
      applied={rows.map((row, i) => (
        <BapsChip key={i} label={\`\${row.field} \${row.operator} \${row.value}\`} removable onRemove={() => setRows(rows.filter((r) => r !== row))} />
      ))}
    />
  );`,
    ),
    primeng: `<baps-filter-bar [appliedCount]="rows.length" (clearAll)="rows = []">
  ${SEARCH_NG}
  <baps-filter-rows bapsFilterBarPanel [fields]="fields" [(rows)]="rows" />
  <div bapsFilterBarApplied>
    @for (row of rows; track $index) {
      <baps-chip [label]="tagOf(row)" [removable]="true" (remove)="drop(row)" />
    }
  </div>
</baps-filter-bar>`,
  },
};
