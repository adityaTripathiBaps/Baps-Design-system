/**
 * Framework snippets for the Tree docs page, keyed by story export name.
 *
 * React / Next use BapsTree from @org/ui-kit-react: the same markup,
 * selection, filtering, keyboard and drag-and-drop. Interactive, so Next
 * needs 'use client'.
 *
 * Route B: no Custom tab. Expand, selection, filtering and drag-and-drop are
 * PrimeNG behaviour over the TreeNode data at runtime; static markup would
 * be a frozen list.
 *
 * Every example assumes `nodes: TreeNode[]` (key, label, icon, children).
 */
import { setupFor, type SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

const SETUP = `${setupFor('tree', false, '@org/ui-kit-react/styles')}

import { BapsTree, type BapsTreeItem } from '@org/ui-kit-react';`;

const next = (source: string) =>
  `'use client';\n\n${source.replace('export function Example(', 'export default function Example(')}`;

const PLAYGROUND_REACT = `${SETUP}
import { useState } from 'react';

const nodes: BapsTreeItem[] = [
  {
    key: 'na',
    label: 'North America',
    icon: 'pi pi-globe',
    children: [
      { key: 'rb', label: 'Robbinsville', icon: 'pi pi-building' },
      { key: 'ed', label: 'Edison', icon: 'pi pi-building' },
    ],
  },
];

export function Example() {
  const [selection, setSelection] = useState<BapsTreeItem | BapsTreeItem[] | null>(null);
  return (
    <BapsTree
      value={nodes}
      selectionMode="single"
      selection={selection}
      onSelectionChange={setSelection}
      filter
      filterMode="lenient"
      filterPlaceholder="Search centres"
      emptyMessage="No centres found"
    />
  );
}`;

const BASIC_REACT = `${SETUP}

const nodes: BapsTreeItem[] = [
  {
    key: 'na',
    label: 'North America',
    icon: 'pi pi-globe',
    children: [
      { key: 'rb', label: 'Robbinsville', icon: 'pi pi-building' },
      { key: 'ed', label: 'Edison', icon: 'pi pi-building' },
    ],
  },
];

export function Example() {
  return <BapsTree value={nodes} />;
}`;

const CONTROLLED_REACT = `${SETUP.replace('import { BapsTree,', 'import { BapsButton, BapsTree,')}
import { useState } from 'react';

const nodes: BapsTreeItem[] = [
  {
    key: 'na',
    label: 'North America',
    icon: 'pi pi-globe',
    children: [
      { key: 'rb', label: 'Robbinsville', icon: 'pi pi-building' },
      { key: 'ed', label: 'Edison', icon: 'pi pi-building' },
    ],
  },
];

// New node objects take their expanded flag afresh.
const expandAll = (list: BapsTreeItem[], open: boolean): BapsTreeItem[] =>
  list.map((n) => ({ ...n, expanded: open, ...(n.children && { children: expandAll(n.children, open) }) }));

export function Example() {
  const [tree, setTree] = useState(nodes);
  return (
    <>
      <BapsButton label="Expand all" severity="secondary" onClick={() => setTree(expandAll(tree, true))} />
      <BapsButton label="Collapse all" severity="secondary" onClick={() => setTree(expandAll(tree, false))} />
      <BapsTree value={tree} />
    </>
  );
}`;

const SELECTION_REACT = `${SETUP}
import { useState } from 'react';

const nodes: BapsTreeItem[] = [
  {
    key: 'na',
    label: 'North America',
    icon: 'pi pi-globe',
    children: [
      { key: 'rb', label: 'Robbinsville', icon: 'pi pi-building' },
      { key: 'ed', label: 'Edison', icon: 'pi pi-building' },
    ],
  },
];

export function Example() {
  const [one, setOne] = useState<BapsTreeItem | BapsTreeItem[] | null>(null);
  const [many, setMany] = useState<BapsTreeItem | BapsTreeItem[] | null>([]);
  return (
    <>
      <BapsTree value={nodes} selectionMode="single" selection={one} onSelectionChange={setOne} />
      <BapsTree value={nodes} selectionMode="checkbox" selection={many} onSelectionChange={setMany} />
    </>
  );
}`;

const FILTER_REACT = `${SETUP}

const nodes: BapsTreeItem[] = [
  {
    key: 'na',
    label: 'North America',
    icon: 'pi pi-globe',
    children: [
      { key: 'rb', label: 'Robbinsville', icon: 'pi pi-building' },
      { key: 'ed', label: 'Edison', icon: 'pi pi-building' },
    ],
  },
];

export function Example() {
  return <BapsTree value={nodes} filter filterPlaceholder="Search centres" />;
}`;

const TEMPLATE_REACT = `${SETUP.replace('import { BapsTree,', 'import { BapsTag, BapsTree,')}

interface Centre {
  families?: number;
  status?: string;
}

const nodes: BapsTreeItem<Centre>[] = [
  {
    key: 'na',
    label: 'North America',
    type: 'region',
    expanded: true,
    data: { families: 1621 },
    children: [
      { key: 'rb', label: 'Robbinsville', type: 'centre', data: { status: 'Active' } },
      { key: 'ch', label: 'Chicago', type: 'centre', data: { status: 'Review' } },
    ],
  },
];

export function Example() {
  return (
    <BapsTree
      value={nodes}
      node={(node) =>
        node.type === 'region' ? (
          <>
            <strong>{node.label}</strong> · {node.data?.families} families
          </>
        ) : (
          <>
            {node.label} <BapsTag value={node.data?.status} severity={node.data?.status === 'Active' ? 'success' : 'warn'} />
          </>
        )
      }
    />
  );
}`;

const DRAGDROP_REACT = `${SETUP}

const nodes: BapsTreeItem[] = [
  {
    key: 'na',
    label: 'North America',
    icon: 'pi pi-globe',
    children: [
      { key: 'rb', label: 'Robbinsville', icon: 'pi pi-building' },
      { key: 'ed', label: 'Edison', icon: 'pi pi-building' },
    ],
  },
];

export function Example() {
  return (
    <BapsTree value={nodes} draggableNodes droppableNodes draggableScope="self" droppableScope="self" />
  );
}`;

const UNTITLED_NODES = `const nodes: BapsTreeItem[] = [
  {
    key: 'na',
    label: 'North America',
    expanded: true,
    children: [
      {
        key: 'ne',
        label: 'Northeast',
        expanded: true,
        children: [
          { key: 'rb', label: 'Robbinsville' },
          { key: 'ed', label: 'Edison' },
        ],
      },
      { key: 'se', label: 'Southeast', expanded: true, children: [{ key: 'at', label: 'Atlanta' }] },
    ],
  },
];`;

const CONNECTORS_REACT = `${SETUP}

${UNTITLED_NODES}

export function Example() {
  return <BapsTree value={nodes} className="baps-tree--connectors baps-tree--sm" ariaLabel="Centres" />;
}`;

const CASCADE_REACT = `${SETUP}
import { useState } from 'react';

${UNTITLED_NODES}

const northeast = nodes[0].children![0];

export function Example() {
  // Northeast and its centres start checked, so North America is half checked.
  const [checked, setChecked] = useState<BapsTreeItem | BapsTreeItem[] | null>([
    northeast,
    ...northeast.children!,
  ]);
  return (
    <BapsTree
      value={nodes}
      selectionMode="checkbox"
      selection={checked}
      onSelectionChange={setChecked}
      className="baps-tree--connectors baps-tree--sm"
      ariaLabel="Centres to notify"
    />
  );
}`;

const SIZES_REACT = `${SETUP}

${UNTITLED_NODES}

export function Example() {
  return (
    <>
      <BapsTree value={nodes} className="baps-tree--sm baps-tree--connectors" ariaLabel="Centres, small" />
      <BapsTree value={nodes} className="baps-tree--md baps-tree--connectors" ariaLabel="Centres, medium" />
    </>
  );
}`;

export const treeSnippets: Record<string, SnippetSet> = {
  Playground: {
    react: PLAYGROUND_REACT,
    next: next(PLAYGROUND_REACT),
    primeng: `<baps-tree
  [value]="nodes"
  selectionMode="single"
  [(selection)]="selection"
  [filter]="true"
  filterMode="lenient"
  filterPlaceholder="Search centres"
  emptyMessage="No centres found"
/>`,
  },
  Basic: {
    react: BASIC_REACT,
    next: next(BASIC_REACT),
    primeng: `<baps-tree [value]="nodes" />

<!-- In the component: -->
nodes: TreeNode[] = [
  {
    key: 'na',
    label: 'North America',
    icon: 'pi pi-globe',
    children: [
      { key: 'rb', label: 'Robbinsville', icon: 'pi pi-building' },
      { key: 'ed', label: 'Edison', icon: 'pi pi-building' },
    ],
  },
];`,
  },
  Controlled: {
    react: CONTROLLED_REACT,
    next: next(CONTROLLED_REACT),
    primeng: `<baps-button label="Expand all" icon="pi pi-plus" severity="secondary" [outlined]="true" (click)="nodes = expandAll(nodes, true)" />
<baps-button label="Collapse all" icon="pi pi-minus" severity="secondary" [outlined]="true" (click)="nodes = expandAll(nodes, false)" />
<baps-tree [value]="nodes" />

<!-- In the component: -->
expandAll(nodes: TreeNode[], open: boolean): TreeNode[] {
  return nodes.map((n) => ({ ...n, expanded: open, children: n.children && this.expandAll(n.children, open) }));
}`,
  },
  Selection: {
    react: SELECTION_REACT,
    next: next(SELECTION_REACT),
    primeng: `<!-- one: TreeNode | null = null; many: TreeNode[] = [] -->
<baps-tree [value]="nodes" selectionMode="single" [(selection)]="one" />
<baps-tree [value]="nodes" selectionMode="checkbox" [(selection)]="many" />`,
  },
  Filter: {
    react: FILTER_REACT,
    next: next(FILTER_REACT),
    primeng: `<baps-tree [value]="nodes" [filter]="true" filterPlaceholder="Search centres" />`,
  },
  Template: {
    react: TEMPLATE_REACT,
    next: next(TEMPLATE_REACT),
    primeng: `<!-- nodes carry type: 'region' | 'centre' and data -->
<baps-tree [value]="nodes">
  <ng-template let-node pTemplate="region">
    <strong>{{ node.label }}</strong> · {{ node.data.families }} families
  </ng-template>
  <ng-template let-node pTemplate="centre">
    {{ node.label }}
    <baps-tag [value]="node.data.status" [severity]="node.data.status === 'Active' ? 'success' : 'warn'" />
  </ng-template>
</baps-tree>`,
  },
  DragDrop: {
    react: DRAGDROP_REACT,
    next: next(DRAGDROP_REACT),
    primeng: `<baps-tree
  [value]="nodes"
  [draggableNodes]="true"
  [droppableNodes]="true"
  draggableScope="self"
  droppableScope="self"
/>`,
  },
  Connectors: {
    react: CONNECTORS_REACT,
    next: next(CONNECTORS_REACT),
    primeng: `<baps-tree [value]="nodes" styleClass="baps-tree--connectors baps-tree--sm" ariaLabel="Centres" />`,
  },
  CheckboxCascade: {
    react: CASCADE_REACT,
    next: next(CASCADE_REACT),
    primeng: `<baps-tree
  [value]="nodes"
  selectionMode="checkbox"
  [(selection)]="checked"
  styleClass="baps-tree--connectors baps-tree--sm"
  ariaLabel="Centres to notify"
/>

<!-- In the component: Northeast and its centres start checked, and
     North America carries partialSelected: true, so it shows the
     indeterminate mark until a click recomputes it. -->`,
  },
  Sizes: {
    react: SIZES_REACT,
    next: next(SIZES_REACT),
    primeng: `<baps-tree [value]="nodes" styleClass="baps-tree--sm baps-tree--connectors" ariaLabel="Centres, small" />
<baps-tree [value]="nodes" styleClass="baps-tree--md baps-tree--connectors" ariaLabel="Centres, medium" />`,
  },
};
