/**
 * Framework snippets for the Tree docs page, keyed by story export name.
 *
 * Angular only: there is no React port of baps-tree yet.
 *
 * Route B: no Custom tab. Expand, selection, filtering and drag-and-drop are
 * PrimeNG behaviour over the TreeNode data at runtime; static markup would
 * be a frozen list.
 *
 * Every example assumes `nodes: TreeNode[]` (key, label, icon, children).
 */
import type { SnippetSet } from '../../docs/snippet-setup';

export type { SnippetSet };

export const treeSnippets: Record<string, SnippetSet> = {
  Playground: {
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
    primeng: `<baps-button label="Expand all" icon="pi pi-plus" severity="secondary" [outlined]="true" (click)="nodes = expandAll(nodes, true)" />
<baps-button label="Collapse all" icon="pi pi-minus" severity="secondary" [outlined]="true" (click)="nodes = expandAll(nodes, false)" />
<baps-tree [value]="nodes" />

<!-- In the component: -->
expandAll(nodes: TreeNode[], open: boolean): TreeNode[] {
  return nodes.map((n) => ({ ...n, expanded: open, children: n.children && this.expandAll(n.children, open) }));
}`,
  },
  Selection: {
    primeng: `<!-- one: TreeNode | null = null; many: TreeNode[] = [] -->
<baps-tree [value]="nodes" selectionMode="single" [(selection)]="one" />
<baps-tree [value]="nodes" selectionMode="checkbox" [(selection)]="many" />`,
  },
  Filter: {
    primeng: `<baps-tree [value]="nodes" [filter]="true" filterPlaceholder="Search centres" />`,
  },
  Template: {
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
    primeng: `<baps-tree
  [value]="nodes"
  [draggableNodes]="true"
  [droppableNodes]="true"
  draggableScope="self"
  droppableScope="self"
/>`,
  },
};
