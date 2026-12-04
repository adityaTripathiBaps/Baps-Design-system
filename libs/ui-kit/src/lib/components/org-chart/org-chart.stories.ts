import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { SharedModule, TreeNode } from 'primeng/api';
import { BapsOrganizationChart } from './organization-chart.component';

import { BapsAvatar } from '../avatar/avatar.component';

const meta: Meta<BapsOrganizationChart> = {
  title: 'Components/Molecules/OrgChart',
  id: 'components-orgchart',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsOrganizationChart,
  argTypes: {
    selectionMode: { control: 'select', options: [undefined, 'single', 'multiple'] },
    // The toolbar's Design-system toggle drives brand through the page scope.
    brand: { control: false },
  },
  decorators: [moduleMetadata({ imports: [BapsOrganizationChart, BapsAvatar, SharedModule] })],
};
export default meta;
type Story = StoryObj;

const REGIONS = (): TreeNode[] => [
  {
    label: 'North America',
    expanded: true,
    children: [
      { label: 'Northeast', expanded: true, children: [{ label: 'Robbinsville' }, { label: 'Edison' }] },
      { label: 'Southeast', expanded: true, children: [{ label: 'Atlanta' }, { label: 'Lilburn' }] },
    ],
  },
];

const PEOPLE = (): TreeNode[] => [
  {
    expanded: true,
    type: 'person',
    data: { name: 'Hari Patel', title: 'Regional coordinator' },
    children: [
      {
        expanded: true,
        type: 'person',
        data: { name: 'Mira Shah', title: 'Northeast lead' },
        children: [
          { label: 'Robbinsville' },
          { label: 'Edison' },
        ],
      },
      {
        expanded: true,
        type: 'person',
        data: { name: 'Dev Joshi', title: 'Southeast lead' },
        children: [{ label: 'Atlanta' }],
      },
    ],
  },
];

/** PrimeNG "Basic": click a node's toggle to fold its branch. */
export const Basic: Story = {
  args: { collapsible: true, selectionMode: undefined, preserveSpace: true },
  render: (args) => ({
    // The tree is story data, not a control: a control edit re-renders and resets it.
    props: { ...args, tree: REGIONS(), selection: null },
    template: `<baps-organizationchart [value]="tree" [collapsible]="collapsible" [selectionMode]="selectionMode"
      [(selection)]="selection" [preserveSpace]="preserveSpace" />`,
  }),
  parameters: {
    controls: { include: ['collapsible', 'selectionMode', 'preserveSpace'] },
  },
};

/** PrimeNG "Template": a person card for `type: 'person'`, plain label otherwise. */
export const Template: Story = {
  render: () => ({
    props: { tree: PEOPLE() },
    template: `<baps-organizationchart [value]="tree" [collapsible]="true">
      <ng-template let-node pTemplate="person">
        <div style="display:flex;flex-direction:column;align-items:center;gap:var(--space-2)">
          <baps-avatar [label]="node.data.name.charAt(0)" shape="circle" />
          <div style="font-weight:600">{{ node.data.name }}</div>
          <div style="color:var(--p-text-muted-color);font-size:0.875rem">{{ node.data.title }}</div>
        </div>
      </ng-template>
      <ng-template let-node pTemplate="default">{{ node.label }}</ng-template>
    </baps-organizationchart>`,
  }),
};

/** PrimeNG "Selection": click nodes to select several. */
export const Selection: Story = {
  render: () => ({
    props: { tree: REGIONS(), selection: [], names: (s: TreeNode[]) => s.map((n) => n.label).join(', ') || 'none' },
    template: `<baps-organizationchart [value]="tree" selectionMode="multiple" [(selection)]="selection" />
      <code style="display:block;margin-top:var(--space-3)">selected: {{ names(selection) }}</code>`,
  }),
};

/** PrimeNG "Colored": per-node `styleClass` for emphasis. */
export const Colored: Story = {
  render: () => ({
    props: {
      tree: [
        {
          label: 'North America',
          expanded: true,
          styleClass: 'baps-org-chart-node-primary',
          children: [
            { label: 'Northeast', expanded: true, children: [{ label: 'Robbinsville' }, { label: 'Edison' }] },
            { label: 'Southeast', expanded: true, children: [{ label: 'Atlanta' }] },
          ],
        },
      ],
    },
    template: `
      <baps-organizationchart [value]="tree" />`,
  }),
};
