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

const SETUP = `${setupFor('segmented', false, '@org/ui-kit-react/styles')}

import { BapsSegmented } from '@org/ui-kit-react';`;

const examples = (
  name: string,
  jsx: string,
): Pick<SnippetSet, 'react' | 'next'> => ({
  react: `'use client';

${SETUP}

export function ${name}() {
  return ${jsx};
}`,
  next: `'use client';

${SETUP}

export default function ${name}() {
  return ${jsx};
}`,
});

export const segmentedSnippets: Record<string, SnippetSet> = {
  Example: {
    primeng: `<span id="shift-label">Preferred shift</span>
<baps-segmented
  ariaLabelledBy="shift-label"
  [allowEmpty]="false"
  [options]="['Morning', 'Afternoon', 'Evening']"
  [(ngModel)]="shift"
/>`,
    ...examples(
      'PreferredShift',
      `(
    <>
      <span id="shift-label">Preferred shift</span>
      <BapsSegmented
        ariaLabelledBy="shift-label"
        allowEmpty={false}
        options={['Morning', 'Afternoon', 'Evening']}
        defaultValue="Morning"
      />
    </>
  )`,
    ),
  },
  Default: {
    primeng: `<baps-segmented [options]="views" [(ngModel)]="view" ariaLabel="View" />`,
    ...examples(
      'DefaultSegmented',
      "<BapsSegmented ariaLabel=\"View\" options={['List', 'Grid', 'Map']} defaultValue=\"List\" />",
    ),
  },
  TwoUp: {
    primeng: `<baps-segmented [options]="['Active', 'Archived']" ariaLabel="Record status" />`,
    ...examples(
      'TwoUpSegmented',
      '<BapsSegmented ariaLabel="Record status" options={[\'Active\', \'Archived\']} defaultValue="Active" />',
    ),
  },
  Multiple: {
    primeng: `<baps-segmented [options]="filters" [multiple]="true" ariaLabel="Filters" />`,
    ...examples(
      'MultipleSegmented',
      "<BapsSegmented ariaLabel=\"Filters\" options={['Open', 'Assigned', 'Urgent']} multiple defaultValue={['Open']} />",
    ),
  },
  ObjectOptions: {
    primeng: `<baps-segmented [options]="views" optionLabel="label" optionValue="value" ariaLabel="View" />`,
    ...examples(
      'ObjectOptionsSegmented',
      `<BapsSegmented
      ariaLabel="View"
      options={[
        { label: 'List view', value: 'list' },
        { label: 'Grid view', value: 'grid' },
        { label: 'Map view', value: 'map', disabled: true },
      ]}
      defaultValue="list"
    />`,
    ),
  },
  Brands: {
    primeng: `<baps-segmented brand="sampark" [options]="views" ariaLabel="Sampark view" />`,
    ...examples(
      'SegmentedBrands',
      `<>
      <BapsSegmented ariaLabel="MyBKY view" options={['List', 'Grid']} defaultValue="List" />
      <BapsSegmented brand="sampark" ariaLabel="Sampark view" options={['List', 'Grid']} defaultValue="List" />
    </>`,
    ),
  },
  Tabs: {
    primeng: `<baps-segmented
  variant="tabs"
  ariaLabel="Karyakar status"
  [allowEmpty]="false"
  [options]="statuses"
  optionLabel="label"
  optionValue="value"
  optionCount="count"
  [(ngModel)]="status"
/>`,
    ...examples(
      'TabsSegmented',
      `<BapsSegmented
      variant="tabs"
      ariaLabel="Karyakar status"
      allowEmpty={false}
      options={[
        { label: 'All', value: 'all', count: 0 },
        { label: 'Pending', value: 'pending', count: 0 },
        { label: 'Completed', value: 'completed', count: 0 },
      ]}
      defaultValue="all"
    />`,
    ),
  },
  Disabled: {
    primeng: `<baps-segmented [options]="views" [disabled]="true" ariaLabel="View" />`,
    ...examples(
      'DisabledSegmented',
      '<BapsSegmented ariaLabel="View" options={[\'List\', \'Grid\']} defaultValue="List" disabled />',
    ),
  },
};
