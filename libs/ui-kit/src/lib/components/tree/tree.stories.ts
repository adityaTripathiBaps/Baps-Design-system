import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { SharedModule, TreeNode } from 'primeng/api';

import { BapsTree } from './tree.component';
import { BapsButton } from '../button/button.component';
import { BapsTag } from '../tag/tag.component';

const meta: Meta<BapsTree> = {
  title: 'Components/Molecules/Tree',
  id: 'components-tree',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsTree,
  argTypes: {
    selectionMode: { control: 'select', options: [undefined, 'single', 'multiple', 'checkbox'] },
    filterMode: { control: 'inline-radio', options: ['lenient', 'strict'] },
    loadingMode: { control: 'inline-radio', options: ['mask', 'icon'] },
    // The toolbar's Design-system toggle drives brand through the page scope.
    brand: { control: false },
  },
  decorators: [moduleMetadata({ imports: [BapsTree, BapsButton, BapsTag, SharedModule] })],
};
export default meta;
type Story = StoryObj;

const NODES = (): TreeNode[] => [
  {
    key: 'na', label: 'North America', icon: 'pi pi-globe',
    children: [
      { key: 'ne', label: 'Northeast', icon: 'pi pi-map', children: [{ key: 'rb', label: 'Robbinsville', icon: 'pi pi-building' }, { key: 'ed', label: 'Edison', icon: 'pi pi-building' }] },
      { key: 'se', label: 'Southeast', icon: 'pi pi-map', children: [{ key: 'at', label: 'Atlanta', icon: 'pi pi-building' }] },
    ],
  },
  {
    key: 'in', label: 'India', icon: 'pi pi-globe',
    children: [{ key: 'gj', label: 'Gujarat', icon: 'pi pi-map', children: [{ key: 'sa', label: 'Sarangpur', icon: 'pi pi-building' }] }],
  },
];
const expandAll = (nodes: TreeNode[], open: boolean): TreeNode[] =>
  nodes.map((n) => ({ ...n, expanded: open, children: n.children ? expandAll(n.children, open) : undefined }));
const labels = (s: TreeNode | TreeNode[] | null) => (Array.isArray(s) ? s.map((n) => n.label).join(', ') : s?.label) || 'none';
const out = (v: string) => `<code style="display:block;margin-top:var(--space-3)">${v}</code>`;
const box = 'style="max-width:28rem"';

/** Drive the inputs from the Controls panel. */
export const Playground: Story = {
  args: {
    selectionMode: 'single',
    metaKeySelection: false,
    filter: true,
    filterMode: 'lenient',
    filterPlaceholder: 'Search centres',
    emptyMessage: 'No centres found',
    loading: false,
    loadingMode: 'mask',
    highlightOnSelect: false,
    indentation: 1.5,
  },
  render: (args) => ({
    // The nodes are story data, not a control: a control edit re-renders and resets them.
    props: { ...args, nodes: NODES(), selection: null },
    template: `<baps-tree [value]="nodes" [selectionMode]="selectionMode" [(selection)]="selection" [metaKeySelection]="metaKeySelection"
      [filter]="filter" [filterMode]="filterMode" [filterPlaceholder]="filterPlaceholder" [emptyMessage]="emptyMessage"
      [loading]="loading" [loadingMode]="loadingMode" [highlightOnSelect]="highlightOnSelect" [indentation]="indentation" ${box}></baps-tree>`,
  }),
  parameters: {
    controls: {
      include: ['selectionMode', 'metaKeySelection', 'filter', 'filterMode', 'filterPlaceholder', 'emptyMessage', 'loading', 'loadingMode', 'highlightOnSelect', 'indentation'],
    },
  },
};

/** PrimeNG "Basic". */
export const Basic: Story = {
  args: { selectionMode: undefined, filter: false, filterMode: 'lenient', loading: false, loadingMode: 'mask', highlightOnSelect: false },
  render: (args) => ({
    // The nodes are story data, not a control: a control edit re-renders and resets them.
    props: { ...args, nodes: NODES(), selection: null },
    template: `<baps-tree [value]="nodes" [selectionMode]="selectionMode" [(selection)]="selection" [filter]="filter"
      [filterMode]="filterMode" [loading]="loading" [loadingMode]="loadingMode" [highlightOnSelect]="highlightOnSelect" ${box}></baps-tree>`,
  }),
  parameters: {
    controls: { include: ['selectionMode', 'filter', 'filterMode', 'loading', 'loadingMode', 'highlightOnSelect'] },
  },
};

/** PrimeNG "Controlled": expand or collapse everything from outside. */
export const Controlled: Story = {
  render: () => ({
    props: { nodes: NODES(), expandAll },
    template: `<div style="display:flex;gap:var(--space-2);margin-bottom:var(--space-3)">
        <baps-button label="Expand all" icon="pi pi-plus" severity="secondary" [outlined]="true" (click)="nodes = expandAll(nodes, true)" />
        <baps-button label="Collapse all" icon="pi pi-minus" severity="secondary" [outlined]="true" (click)="nodes = expandAll(nodes, false)" />
      </div>
      <baps-tree [value]="nodes" ${box}></baps-tree>`,
  }),
};

/** PrimeNG "Selection": single and checkbox. */
export const Selection: Story = {
  render: () => ({
    props: { a: expandAll(NODES(), true), b: expandAll(NODES(), true), one: null, many: [], labels },
    template: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-6)">
      <div><baps-tree [value]="a" selectionMode="single" [(selection)]="one"></baps-tree>${out('single: {{ labels(one) }}')}</div>
      <div><baps-tree [value]="b" selectionMode="checkbox" [(selection)]="many"></baps-tree>${out('checkbox: {{ labels(many) }}')}</div>
    </div>`,
  }),
};

/** PrimeNG "Filter": search the labels; matching branches stay open. */
export const Filter: Story = {
  render: () => ({
    props: { nodes: NODES() },
    template: `<baps-tree [value]="nodes" [filter]="true" filterPlaceholder="Search centres" ${box}></baps-tree>`,
  }),
};

/** PrimeNG "Template": a template per node type. */
export const Template: Story = {
  render: () => ({
    props: {
      nodes: [
        {
          key: 'na', label: 'North America', type: 'region', expanded: true, data: { families: 1621 },
          children: [
            { key: 'rb', label: 'Robbinsville', type: 'centre', data: { status: 'Active' } },
            { key: 'ch', label: 'Chicago', type: 'centre', data: { status: 'Review' } },
          ],
        },
      ],
    },
    template: `<baps-tree [value]="nodes" ${box}>
      <ng-template let-node pTemplate="region"><strong>{{ node.label }}</strong> <span style="color:var(--p-text-muted-color)">· {{ node.data.families }} families</span></ng-template>
      <ng-template let-node pTemplate="centre">
        <span style="display:inline-flex;gap:var(--space-2);align-items:center">{{ node.label }} <baps-tag [value]="node.data.status" [severity]="node.data.status === 'Active' ? 'success' : 'warn'" /></span>
      </ng-template>
    </baps-tree>`,
  }),
};

/** PrimeNG "Drag Drop": move nodes within the tree. */
export const DragDrop: Story = {
  render: () => ({
    props: { nodes: expandAll(NODES(), true) },
    template: `<baps-tree [value]="nodes" [draggableNodes]="true" [droppableNodes]="true" draggableScope="self" droppableScope="self" ${box}></baps-tree>`,
  }),
};

/* ── Untitled UI "Tree views" ──────────────────────────────────────────────
   Sizes and connector lines are classes on the tree root (styleClass here,
   className in React); the default tree is unchanged without them. */

/** baps-tree--connectors: a guide line down each branch, an elbow to each row. */
export const Connectors: Story = {
  render: (args) => ({
    props: { ...args, nodes: expandAll(NODES(), true) },
    template: `<baps-tree [brand]="brand" [value]="nodes" styleClass="baps-tree--connectors baps-tree--sm" ariaLabel="Centres" ${box}></baps-tree>`,
  }),
};

/** Find a node by key in an expanded copy, so the selection holds the rendered objects. */
const byKey = (nodes: TreeNode[], key: string): TreeNode | undefined => {
  for (const n of nodes) {
    if (n.key === key) return n;
    const hit = n.children && byKey(n.children, key);
    if (hit) return hit;
  }
  return undefined;
};
const cascade = () => {
  const nodes = expandAll(NODES(), true);
  const picked = ['ne', 'rb', 'ed'].map((k) => byKey(nodes, k)!);
  // PrimeNG computes the half state on a click; preset data states it.
  byKey(nodes, 'na')!.partialSelected = true;
  return { nodes, picked };
};

/**
 * Checkbox cascade: checking a branch checks everything under it, and a
 * parent with only some children checked shows the indeterminate mark.
 */
export const CheckboxCascade: Story = {
  render: (args) => ({
    props: { ...args, ...cascade(), labels },
    template: `<baps-tree [brand]="brand" [value]="nodes" selectionMode="checkbox" [(selection)]="picked"
      styleClass="baps-tree--connectors baps-tree--sm" ariaLabel="Centres to notify" ${box}></baps-tree>${out('checked: {{ labels(picked) }}')}`,
  }),
};

/** baps-tree--sm (14px text, 32px rows) and baps-tree--md (16px text, 40px rows). */
export const Sizes: Story = {
  render: (args) => ({
    props: { ...args, a: expandAll(NODES(), true), b: expandAll(NODES(), true) },
    template: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-6)">
      <baps-tree [brand]="brand" [value]="a" styleClass="baps-tree--sm baps-tree--connectors" ariaLabel="Centres, small"></baps-tree>
      <baps-tree [brand]="brand" [value]="b" styleClass="baps-tree--md baps-tree--connectors" ariaLabel="Centres, medium"></baps-tree>
    </div>`,
  }),
};
