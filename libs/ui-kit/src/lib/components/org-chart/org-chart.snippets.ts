/**
 * Framework snippets for the OrgChart docs page, keyed by story export name.
 *
 * Angular only: there is no React port of baps-organization-chart yet.
 *
 * Route B: no Custom tab. PrimeNG draws the node table and its connector
 * lines from the TreeNode data at runtime, and owns collapse and selection;
 * static markup would be a frozen picture of one tree.
 */
import type { SnippetSet } from '../../docs/snippet-setup';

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

export const orgChartSnippets: Record<string, SnippetSet> = {
  Basic: {
    primeng: `<baps-organization-chart [value]="regions" [collapsible]="true" />

<!-- In the component: -->
${REGIONS}`,
  },
  Template: {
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
    primeng: `<!-- selection: TreeNode[] = [] -->
<baps-organization-chart [value]="regions" selectionMode="multiple" [(selection)]="selection" />`,
  },
  Colored: {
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
