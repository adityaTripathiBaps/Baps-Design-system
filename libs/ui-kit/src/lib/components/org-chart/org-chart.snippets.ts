/**
 * Framework snippets for the OrgChart docs page, keyed by story export name.
 *
 * React / Next use BapsOrganizationChart from @org/ui-kit-react: the same
 * table markup, folding and selection. Interactive, so Next needs
 * 'use client'.
 *
 * Route B: no Custom tab. PrimeNG draws the node table and its connector
 * lines from the TreeNode data at runtime, and owns collapse and selection;
 * static markup would be a frozen picture of one tree.
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const REGIONS = `regions: TreeNode[] = [
  {
    label: 'North America',
    expanded: true,
    children: [
      { label: 'Northeast', expanded: true, children: [{ label: 'Robbinsville' }, { label: 'Edison' }] },
      { label: 'Southeast', expanded: true, children: [{ label: 'Atlanta' }, { label: 'Lilburn' }] },
    ],
  },
];`;

const SETUP = `${setupFor('org-chart', false, '@org/ui-kit-react/styles')}

import { BapsOrganizationChart, type BapsOrganizationChartNode } from '@org/ui-kit-react';`;

const REGIONS_REACT = `const regions: BapsOrganizationChartNode[] = [
  {
    label: 'North America',
    expanded: true,
    children: [
      { label: 'Northeast', expanded: true, children: [{ label: 'Robbinsville' }, { label: 'Edison' }] },
      { label: 'Southeast', expanded: true, children: [{ label: 'Atlanta' }, { label: 'Lilburn' }] },
    ],
  },
];`;

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example(', 'export default function Example(')}`;

const BASIC_REACT = `${SETUP}

${REGIONS_REACT}

export function Example() {
  return <BapsOrganizationChart value={regions} collapsible />;
}`;

const TEMPLATE_REACT = `${SETUP.replace('import { BapsOrganizationChart,', 'import { BapsAvatar, BapsOrganizationChart,')}

interface Person {
  name: string;
  title: string;
}

// A node with type: 'person' draws the person card.
const people: BapsOrganizationChartNode<Person>[] = [
  {
    expanded: true,
    type: 'person',
    data: { name: 'Hari Patel', title: 'Regional coordinator' },
    children: [
      { expanded: true, type: 'person', data: { name: 'Mira Shah', title: 'Northeast lead' }, children: [{ label: 'Edison' }] },
    ],
  },
];

export function Example() {
  return (
    <BapsOrganizationChart
      value={people}
      collapsible
      node={(node) =>
        node.type === 'person' && node.data ? (
          <>
            <BapsAvatar label={node.data.name.charAt(0)} shape="circle" />
            <strong>{node.data.name}</strong>
            <small>{node.data.title}</small>
          </>
        ) : (
          node.label
        )
      }
    />
  );
}`;

const SELECTION_REACT = `${SETUP}
import { useState } from 'react';

${REGIONS_REACT}

export function Example() {
  const [selection, setSelection] = useState<BapsOrganizationChartNode | BapsOrganizationChartNode[] | null>([]);
  return <BapsOrganizationChart value={regions} selectionMode="multiple" selection={selection} onSelectionChange={setSelection} />;
}`;

const COLORED_REACT = `${SETUP}

// styleClass on a node gives it the primary accent.
const regions: BapsOrganizationChartNode[] = [
  {
    label: 'North America',
    expanded: true,
    styleClass: 'baps-org-chart-node-primary',
    children: [{ label: 'Northeast' }, { label: 'Southeast' }],
  },
];

export function Example() {
  return <BapsOrganizationChart value={regions} />;
}`;

const COMMITTEE = `[
  {
    label: 'Diwali festival committee',
    expanded: true,
    children: [
      { label: 'Food and kitchen', expanded: true, children: [{ label: 'Cooking' }, { label: 'Serving' }] },
      { label: 'Guest services', expanded: true, children: [{ label: 'Registration desk' }, { label: 'Parking' }] },
      { label: 'Programme', expanded: true, children: [{ label: 'Stage' }, { label: 'Sound and lighting' }] },
    ],
  },
];`;

const EXAMPLE_REACT = `${SETUP}

const committee: BapsOrganizationChartNode[] = ${COMMITTEE}

export function Example() {
  return <BapsOrganizationChart value={committee} collapsible />;
}`;

export const orgChartSnippets: Record<string, SnippetSet> = {
  Example: {
    react: EXAMPLE_REACT,
    next: next(EXAMPLE_REACT),
    primeng: `<baps-organization-chart [value]="committee" [collapsible]="true" />

<!-- In the component: -->
committee: TreeNode[] = ${COMMITTEE}`,
  },
  Basic: {
    react: BASIC_REACT,
    next: next(BASIC_REACT),
    primeng: `<baps-organization-chart [value]="regions" [collapsible]="true" />

<!-- In the component: -->
${REGIONS}`,
  },
  Template: {
    react: TEMPLATE_REACT,
    next: next(TEMPLATE_REACT),
    primeng: `<baps-organization-chart [value]="people" [collapsible]="true">
  <ng-template let-node pTemplate="person">
    <baps-avatar [label]="node.data.name.charAt(0)" shape="circle" />
    <strong>{{ node.data.name }}</strong>
    <small>{{ node.data.title }}</small>
  </ng-template>
  <ng-template let-node pTemplate="default">{{ node.label }}</ng-template>
</baps-organization-chart>

<!-- In the component: a node with type: 'person' uses the person template -->
people: TreeNode[] = [
  {
    expanded: true,
    type: 'person',
    data: { name: 'Hari Patel', title: 'Regional coordinator' },
    children: [
      { expanded: true, type: 'person', data: { name: 'Mira Shah', title: 'Northeast lead' }, children: [{ label: 'Edison' }] },
    ],
  },
];`,
  },
  Selection: {
    react: SELECTION_REACT,
    next: next(SELECTION_REACT),
    primeng: `<!-- selection: TreeNode[] = [] -->
<baps-organization-chart [value]="regions" selectionMode="multiple" [(selection)]="selection" />`,
  },
  Colored: {
    react: COLORED_REACT,
    next: next(COLORED_REACT),
    primeng: `<baps-organization-chart [value]="regions" />

<!-- In the component: styleClass on a node gives it the primary accent -->
regions: TreeNode[] = [
  {
    label: 'North America',
    expanded: true,
    styleClass: 'baps-org-chart-node-primary',
    children: [{ label: 'Northeast' }, { label: 'Southeast' }],
  },
];`,
  },
};
