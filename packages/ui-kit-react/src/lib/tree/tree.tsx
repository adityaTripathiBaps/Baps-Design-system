'use client';

import {
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type CSSProperties,
  type DragEvent as ReactDragEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactElement,
  type ReactNode,
  type SyntheticEvent,
} from 'react';

export interface BapsTreeItem<T = unknown> {
  key?: string;
  label?: string;
  data?: T;
  /** Icon class, for example `pi pi-folder`. */
  icon?: string;
  expandedIcon?: string;
  collapsedIcon?: string;
  children?: BapsTreeItem<T>[];
  /** false draws a toggle even with no children yet (lazy loading). */
  leaf?: boolean;
  /** Starts open. The tree keeps its own open state after that. */
  expanded?: boolean;
  /** Free tag for the `node` render prop to switch on. */
  type?: string;
  selectable?: boolean;
  draggable?: boolean;
  droppable?: boolean;
  /** Children are on their way: with loadingMode="icon" the toggle spins. */
  loading?: boolean;
  /** Half-checked in checkbox mode when propagateSelectionUp is off. */
  partialSelected?: boolean;
  styleClass?: string;
  style?: CSSProperties;
}

type Selection<T> = BapsTreeItem<T> | BapsTreeItem<T>[] | null;
type NodeEvent<T> = { originalEvent: SyntheticEvent; node: BapsTreeItem<T> };
type DropEvent<T> = {
  originalEvent: SyntheticEvent;
  dragNode: BapsTreeItem<T>;
  dropNode: BapsTreeItem<T> | null;
  index: number;
  /** Present with validateDrop: call it to let the drop happen. */
  accept?: () => void;
};
type Scope = string | string[] | undefined;

export interface BapsTreeProps<T = unknown> {
  value?: BapsTreeItem<T>[];
  selectionMode?: 'single' | 'multiple' | 'checkbox' | null;
  /** Leave it out to let the tree keep its own selection. */
  selection?: Selection<T>;
  onSelectionChange?: (selection: Selection<T>) => void;
  /** Ctrl / Cmd is needed to add to or remove from the selection. */
  metaKeySelection?: boolean;
  propagateSelectionUp?: boolean;
  propagateSelectionDown?: boolean;
  filter?: boolean;
  /** Comma separated fields to search, dotted paths allowed. */
  filterBy?: string;
  /** lenient keeps a matching node's children; strict keeps only matching leaves. */
  filterMode?: 'lenient' | 'strict';
  filterPlaceholder?: string;
  filterLocale?: string;
  filterInputAutoFocus?: boolean;
  draggableNodes?: boolean;
  droppableNodes?: boolean;
  draggableScope?: Scope;
  droppableScope?: Scope;
  /** Hold every drop until onNodeDrop calls `accept`. */
  validateDrop?: boolean;
  loading?: boolean;
  /** Icon class for the loading mask, for example `pi pi-spinner`. */
  loadingIcon?: string;
  loadingMode?: 'mask' | 'icon';
  /** Max height of the scrolling node area; "flex" fills the parent. */
  scrollHeight?: string;
  emptyMessage?: ReactNode;
  /** In checkbox mode, tint checked rows too. */
  highlightOnSelect?: boolean;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  className?: string;
  style?: CSSProperties;
  brand?: 'mybky' | 'sampark';
  /** Draws a node's label; switch on `node.type` for per-type looks. */
  node?: (node: BapsTreeItem<T>) => ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  togglerIcon?: (expanded: boolean, loading: boolean) => ReactNode;
  onNodeSelect?: (event: NodeEvent<T>) => void;
  onNodeUnselect?: (event: NodeEvent<T>) => void;
  onNodeExpand?: (event: NodeEvent<T>) => void;
  onNodeCollapse?: (event: NodeEvent<T>) => void;
  onNodeDoubleClick?: (event: NodeEvent<T>) => void;
  /** A node was dropped. The tree has already moved it in `value` unless validateDrop is on. */
  onNodeDrop?: (event: DropEvent<T>) => void;
  onFilter?: (event: { filter: string; filteredValue: BapsTreeItem<T>[] | null }) => void;
}

const DOWN = 'M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z';
const RIGHT = 'M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z';
const SEARCH = 'M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z';
const CHECK = 'M4.86199 11.5948C4.78717 11.5923 4.71366 11.5745 4.64596 11.5426C4.57826 11.5107 4.51779 11.4652 4.46827 11.4091L0.753985 7.69483C0.683167 7.64891 0.623706 7.58751 0.580092 7.51525C0.536478 7.44299 0.509851 7.36177 0.502221 7.27771C0.49459 7.19366 0.506156 7.10897 0.536046 7.03004C0.565935 6.95111 0.613367 6.88 0.674759 6.82208C0.736151 6.76416 0.8099 6.72095 0.890436 6.69571C0.970973 6.67046 1.05619 6.66385 1.13966 6.67635C1.22313 6.68886 1.30266 6.72017 1.37226 6.76792C1.44186 6.81567 1.4997 6.8786 1.54141 6.95197L4.86199 10.2503L12.6397 2.49483C12.7444 2.42694 12.8689 2.39617 12.9932 2.40745C13.1174 2.41873 13.2343 2.47141 13.3251 2.55705C13.4159 2.64268 13.4753 2.75632 13.4938 2.87973C13.5123 3.00315 13.4888 3.1292 13.4271 3.23768L5.2557 11.4091C5.20618 11.4652 5.14571 11.5107 5.07801 11.5426C5.01031 11.5745 4.9368 11.5923 4.86199 11.5948Z';
const MINUS = 'M13.2222 7.77778H0.777778C0.571498 7.77778 0.373667 7.69584 0.227806 7.54998C0.0819442 7.40412 0 7.20629 0 7.00001C0 6.79373 0.0819442 6.5959 0.227806 6.45003C0.373667 6.30417 0.571498 6.22223 0.777778 6.22223H13.2222C13.4285 6.22223 13.6263 6.30417 13.7722 6.45003C13.9181 6.5959 14 6.79373 14 7.00001C14 7.20629 13.9181 7.40412 13.7722 7.54998C13.6263 7.69584 13.4285 7.77778 13.2222 7.77778Z';
const SPIN = 'M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z';

const svg = (d: string, className: string, extra?: Record<string, string>) => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <path d={d} fill="currentColor" {...extra} />
  </svg>
);

const leafOf = (n: BapsTreeItem<unknown>) => (n.leaf === false ? false : !n.children?.length);
const same = (a: BapsTreeItem<unknown>, b: BapsTreeItem<unknown>) => (a.key != null && a.key === b.key) || a === b;
const fold = (s: string, locale?: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase(locale);
const field = (o: unknown, path: string): unknown => path.split('.').reduce<unknown>((v, k) => (v == null ? v : (v as Record<string, unknown>)[k]), o);

/** The dragged node, shared so one tree can drop into another. */
let drag: { node: BapsTreeItem<unknown>; subNodes: BapsTreeItem<unknown>[]; index: number; scope: Scope } | null = null;
const dragListeners = new Set<() => void>();
const stopDrag = () => {
  drag = null;
  dragListeners.forEach((f) => f());
};

function commonScope(dragScope: Scope, dropScope: Scope): boolean {
  if (typeof dropScope === 'string') return typeof dragScope === 'string' ? dropScope === dragScope : Array.isArray(dragScope) && dragScope.includes(dropScope);
  if (Array.isArray(dropScope)) return typeof dragScope === 'string' ? dropScope.includes(dragScope) : Array.isArray(dragScope) && dropScope.some((s) => dragScope.includes(s));
  return false;
}

/**
 * A collapsible hierarchy with optional single, multiple or checkbox
 * selection, filtering, lazy children and drag and drop. Same markup and
 * keyboard model as PrimeNG Tree inside baps-tree, styled by tree.css.
 */
export function BapsTree<T = unknown>({
  value = [],
  selectionMode = null,
  selection: selectionProp,
  onSelectionChange,
  metaKeySelection = false,
  propagateSelectionUp = true,
  propagateSelectionDown = true,
  filter = false,
  filterBy = 'label',
  filterMode = 'lenient',
  filterPlaceholder,
  filterLocale,
  filterInputAutoFocus = false,
  draggableNodes = false,
  droppableNodes = false,
  draggableScope,
  droppableScope,
  validateDrop = false,
  loading = false,
  loadingIcon,
  loadingMode = 'mask',
  scrollHeight,
  emptyMessage,
  highlightOnSelect = false,
  ariaLabel,
  ariaLabelledBy,
  className,
  style,
  brand = 'mybky',
  node: renderNode,
  header,
  footer,
  togglerIcon,
  onNodeSelect,
  onNodeUnselect,
  onNodeExpand,
  onNodeCollapse,
  onNodeDoubleClick,
  onNodeDrop,
  onFilter,
}: BapsTreeProps<T>): ReactElement {
  type N = BapsTreeItem<T>;
  const [, bump] = useReducer((x: number) => x + 1, 0);
  // Open state, keyed by node object: a new value object starts from its own flag.
  const open = useRef(new WeakMap<N, boolean>());
  const isOpen = (n: N) => open.current.get(n) ?? !!n.expanded;
  const [query, setQuery] = useState('');
  const [tabNode, setTabNode] = useState<N | null>(null);
  const [dragHover, setDragHover] = useState(false);
  const [dropAt, setDropAt] = useState<{ node: N; pos: -1 | 0 | 1 } | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  // Uncontrolled unless `selection` is passed, like PrimeNG's selection model.
  const [ownSel, setOwnSel] = useState<Selection<T>>(null);
  const selection = selectionProp !== undefined ? selectionProp : ownSel;
  const sel = useRef(selection);
  sel.current = selection;

  useEffect(() => {
    dragListeners.add(bump);
    return () => void dragListeners.delete(bump);
  }, []);

  // Parent links for the whole value, rebuilt on every render (PrimeNG keeps node.parent).
  const parents = new Map<N, N | null>();
  const link = (list: N[] | undefined, parent: N | null) => list?.forEach((n) => (parents.set(n, parent), link(n.children, n)));
  link(value, null);

  // Filtering copies the matching branches, as PrimeNG does.
  const filtered = useMemo(() => {
    if (!filter || query === '') return null;
    const fields = filterBy.split(',');
    const text = fold(query, filterLocale);
    const strict = filterMode === 'strict';
    const origin = new Map<N, N>();
    const copy = (n: N) => {
      const c = { ...n };
      origin.set(c, origin.get(n) ?? n);
      return c;
    };
    const findIn = (n: N): boolean => {
      let hit = false;
      if (n.children) {
        const kids = n.children;
        n.children = [];
        for (const k of kids) {
          const c = copy(k);
          if (matches(c)) {
            hit = true;
            n.children.push(c);
          }
        }
      }
      if (hit) n.expanded = true;
      return hit;
    };
    const matches = (n: N): boolean => {
      let hit = fields.some((f) => fold(String(field(n, f.trim())), filterLocale).includes(text));
      if (!hit || (strict && !leafOf(n))) hit = findIn(n) || hit;
      return hit;
    };
    const out: N[] = [];
    for (const n of value) {
      const c = copy(n);
      if (strict ? findIn(c) || matches(c) : matches(c) || findIn(c)) out.push(c);
    }
    return { nodes: out, origin };
  }, [filter, query, value, filterBy, filterMode, filterLocale]);
  const rootNodes = filtered?.nodes ?? value;
  const typed = useRef(false);
  useEffect(() => {
    if (typed.current) onFilter?.({ filter: query, filteredValue: filtered?.nodes ?? null });
    typed.current = true;
    // Fires per keystroke, like PrimeNG's (input) handler.
  }, [query]);
  const real = (n: N) => filtered?.origin.get(n) ?? n;
  if (filtered) link(filtered.nodes, null);

  const list = (s: Selection<T>): N[] => (Array.isArray(s) ? s : s ? [s] : []);
  const indexIn = (s: Selection<T>, n: N) => {
    if (!selectionMode || !s) return -1;
    return list(s).findIndex((x) => same(x as BapsTreeItem<unknown>, n as BapsTreeItem<unknown>));
  };
  const isSelected = (n: N) => indexIn(sel.current, real(n)) !== -1;

  // Checkbox half state: some of a branch is checked, not all of it.
  const partial = (n: N): boolean => {
    if (selectionMode !== 'checkbox') return false;
    if (!propagateSelectionUp) return !!real(n).partialSelected;
    if (!n.children?.length || isSelected(n)) return false;
    const picked = n.children.filter(isSelected).length;
    return n.children.some(partial) || (picked > 0 && picked !== n.children.length);
  };

  const emitSelection = (next: Selection<T>) => {
    sel.current = next;
    if (selectionProp === undefined) setOwnSel(next);
    onSelectionChange?.(next);
  };

  const onNodeClick = (event: SyntheticEvent, clicked: N) => {
    const section = (event.target as HTMLElement).closest?.('.p-tree-node-toggle-button');
    if (section) return;
    if (selectionMode) {
      if (clicked.selectable === false) return;
      const n = real(clicked);
      const current = sel.current;
      const at = indexIn(current, n);
      const selected = at >= 0;
      if (selectionMode === 'checkbox') {
        let next: N[] = list(current).slice();
        const down = (x: N, on: boolean) => {
          const i = indexIn(next, x);
          if (on && i === -1) next.push(x);
          else if (!on && i > -1) next.splice(i, 1);
          x.children?.forEach((c) => down(c, on));
        };
        const up = (x: N, on: boolean) => {
          const kids = x.children ?? [];
          if (kids.length) {
            const count = kids.filter((c) => indexIn(next, c) !== -1).length;
            const i = indexIn(next, x);
            if (on && count === kids.length) {
              if (i === -1) next.push(x);
            } else if (!on && i >= 0) next.splice(i, 1);
          }
          const p = parents.get(x);
          if (p) up(p, on);
        };
        if (propagateSelectionDown) down(n, !selected);
        else next = selected ? next.filter((_, i) => i !== at) : [...next, n];
        const parent = parents.get(n);
        if (propagateSelectionUp && parent) up(parent, !selected);
        emitSelection(next);
        (selected ? onNodeUnselect : onNodeSelect)?.({ originalEvent: event, node: n });
      } else {
        const metaSel = touched.current ? false : metaKeySelection;
        const meta = (event as ReactMouseEvent).metaKey || (event as ReactMouseEvent).ctrlKey;
        if (metaSel) {
          if (selected && meta) {
            emitSelection(selectionMode === 'single' ? null : list(current).filter((_, i) => i !== at));
            onNodeUnselect?.({ originalEvent: event, node: n });
          } else {
            emitSelection(selectionMode === 'single' ? n : [...(meta ? list(current) : []), n]);
            onNodeSelect?.({ originalEvent: event, node: n });
          }
        } else if (selected) {
          emitSelection(selectionMode === 'single' ? null : list(current).filter((_, i) => i !== at));
          onNodeUnselect?.({ originalEvent: event, node: n });
        } else {
          emitSelection(selectionMode === 'single' ? n : [...list(current), n]);
          setTimeout(() => onNodeSelect?.({ originalEvent: event, node: n }));
        }
      }
      bump();
    }
    touched.current = false;
  };

  const setOpen = (event: SyntheticEvent, n: N, on: boolean) => {
    open.current.set(n, on);
    if (filtered) open.current.set(real(n), on);
    bump();
    (on ? onNodeExpand : onNodeCollapse)?.({ originalEvent: event, node: real(n) });
  };

  // ---- keyboard (PrimeNG's walk, over the rendered rows) ----
  const rows = () => [...(root.current?.querySelectorAll<HTMLElement>('[role="treeitem"]') ?? [])];
  const byEl = useRef(new Map<HTMLElement, N>());
  byEl.current.clear();
  const focusRow = (el: HTMLElement | undefined) => {
    if (!el) return;
    const n = byEl.current.get(el);
    if (n) setTabNode(n);
    el.focus();
  };
  // One row is in the tab order: the last one walked to, else the first selected, else the first.
  const shown: N[] = [];
  const walk = (l: N[]) => l.forEach((n) => (shown.push(n), isOpen(n) && n.children && walk(n.children)));
  walk(rootNodes);
  const activeTab =
    (tabNode && shown.includes(tabNode) ? tabNode : null) ?? shown.find((n) => selectionMode && isSelected(n)) ?? rootNodes[0] ?? null;

  const onKeyDown = (e: ReactKeyboardEvent<HTMLLIElement>, n: N, level: number) => {
    if (e.target !== e.currentTarget) return;
    const all = rows();
    const at = all.indexOf(e.currentTarget);
    switch (e.code) {
      case 'ArrowDown':
        focusRow(all[at + 1]);
        e.preventDefault();
        break;
      case 'ArrowUp':
        focusRow(all[at - 1]);
        e.preventDefault();
        break;
      case 'ArrowRight':
        if (!isOpen(n) && !leafOf(n as BapsTreeItem<unknown>)) {
          setOpen(e, n, true);
          const li = e.currentTarget;
          setTimeout(() => focusRow(rows()[rows().indexOf(li) + 1]), 1);
        }
        e.preventDefault();
        break;
      case 'ArrowLeft': {
        if (level === 0 && !isOpen(n)) return;
        if (isOpen(n)) {
          setOpen(e, n, false);
          return;
        }
        focusRow(e.currentTarget.parentElement?.closest<HTMLElement>('[role="treeitem"]') ?? undefined);
        e.preventDefault();
        break;
      }
      case 'Enter':
      case 'Space':
      case 'NumpadEnter':
        onNodeClick(e, n);
        setTabNode(rootNodes[0] ?? null);
        e.preventDefault();
        break;
      case 'Tab':
        setTabNode(null);
        break;
    }
  };

  // ---- drag and drop ----
  const allowDrop = (dropNode: N | null) => {
    if (!drag) return false;
    if (droppableScope && !commonScope(drag.scope, droppableScope)) return false;
    for (let p: N | null | undefined = dropNode; p; p = parents.get(p)) if (p === (drag.node as N)) return false;
    return true;
  };
  const insert = (target: N, pos: -1 | 0 | 1, subNodes: N[], index: number) => {
    if (!drag) return;
    const { node: dragNode, subNodes: from, index: fromIndex } = drag;
    const dropIndex = from === subNodes ? (fromIndex > index ? index : index - 1) : index;
    from.splice(fromIndex, 1);
    if (pos < 0) subNodes.splice(dropIndex, 0, dragNode as N);
    else if (pos > 0) subNodes.splice(dropIndex + 1, 0, dragNode as N);
    else (target.children ??= []).push(dragNode as N);
    stopDrag();
  };
  const onRowDrop = (e: ReactDragEvent<HTMLDivElement>, n: N, subNodes: N[], index: number) => {
    e.preventDefault();
    e.stopPropagation();
    const pos = dropAt?.node === n ? dropAt.pos : 0;
    setDropAt(null);
    if (!drag || !allowDrop(n)) return;
    if (pos === 0 && n.droppable === false) return;
    const dragNode = drag.node as N;
    if (validateDrop) {
      const d = drag;
      onNodeDrop?.({ originalEvent: e, dragNode, dropNode: n, index, accept: () => ((drag = d), insert(n, pos, subNodes, index), bump()) });
    } else {
      insert(n, pos, subNodes, index);
      onNodeDrop?.({ originalEvent: e, dragNode, dropNode: n, index });
    }
    bump();
  };
  const onRowDragOver = (e: ReactDragEvent<HTMLDivElement>, n: N) => {
    if (droppableNodes && allowDrop(n)) {
      e.dataTransfer.dropEffect = 'copy';
      const rect = e.currentTarget.getBoundingClientRect();
      const y = e.clientY - rect.top;
      const pos = y < rect.height * 0.25 ? -1 : y > rect.height * 0.75 ? 1 : n.droppable !== false ? 0 : null;
      if (pos === null) setDropAt(null);
      else if (dropAt?.node !== n || dropAt.pos !== pos) setDropAt({ node: n, pos });
    } else e.dataTransfer.dropEffect = 'none';
    if (droppableNodes) {
      e.preventDefault();
      e.stopPropagation();
    }
  };
  const onRowDragStart = (e: ReactDragEvent<HTMLDivElement>, n: N, subNodes: N[], index: number) => {
    if (!draggableNodes || n.draggable === false) return e.preventDefault();
    e.dataTransfer.effectAllowed = 'all';
    e.dataTransfer.setData('text', 'data');
    const target = e.currentTarget;
    const ghost = target.cloneNode(true) as HTMLElement;
    target.setAttribute('data-p-dragging', 'true');
    ghost.style.width = `${target.offsetWidth}px`;
    ghost.style.height = `${target.offsetHeight}px`;
    ghost.setAttribute('data-pc-section', 'drag-image');
    const toggle = ghost.querySelector<HTMLElement>('.p-tree-node-toggle-button');
    if (toggle) toggle.style.visibility = 'hidden';
    ghost.querySelector('.p-tree-node-checkbox')?.remove();
    (root.current ?? document.body).appendChild(ghost);
    e.dataTransfer.setDragImage(ghost, 0, 0);
    setTimeout(() => ghost.remove(), 0);
    drag = { node: n as BapsTreeItem<unknown>, subNodes: subNodes as BapsTreeItem<unknown>[], index, scope: draggableScope };
    dragListeners.forEach((f) => f());
  };

  const onRootDrop = (e: ReactDragEvent<HTMLDivElement>) => {
    if (!droppableNodes) return;
    e.preventDefault();
    if (!drag || commonScope(drag.scope, draggableScope) || !allowDrop(null)) return;
    const { node, index } = drag;
    const done = () => {
      drag?.subNodes.splice(index, 1);
      value.push(node as N);
      stopDrag();
      bump();
    };
    if (validateDrop) {
      const d = drag;
      onNodeDrop?.({ originalEvent: e, dragNode: node as N, dropNode: null, index, accept: () => ((drag = d), done()) });
    } else {
      onNodeDrop?.({ originalEvent: e, dragNode: node as N, dropNode: null, index });
      done();
    }
  };

  // ---- rendering ----
  const nodeIcon = (n: N) => n.icon ?? (isOpen(n) && n.children?.length ? n.expandedIcon : n.collapsedIcon);

  const renderRow = (n: N, index: number, level: number, siblings: N[]): ReactElement => {
    const expanded = isOpen(n);
    const leaf = leafOf(n as BapsTreeItem<unknown>);
    const picked = selectionMode ? isSelected(n) : false;
    const selected = selectionMode === 'single' || selectionMode === 'multiple' ? picked : undefined;
    const checked = selectionMode === 'checkbox' ? picked : undefined;
    const half = partial(n);
    const icon = nodeIcon(n);
    const drop = dropAt?.node === n && droppableNodes && allowDrop(n) ? dropAt.pos : null;
    return (
      <li
        key={n.key ?? index}
        ref={(el) => void (el && byEl.current.set(el, n))}
        className={['p-tree-node', leaf && 'p-tree-node-leaf', n.styleClass].filter(Boolean).join(' ')}
        style={n.style}
        aria-label={n.label}
        aria-checked={checked}
        aria-setsize={n.children ? n.children.length : 0}
        aria-selected={selected}
        aria-expanded={n.expanded === undefined && !open.current.has(n) ? undefined : expanded}
        aria-posinset={index + 1}
        aria-level={level + 1}
        tabIndex={n === activeTab ? 0 : -1}
        data-id={n.key}
        role="treeitem"
        onKeyDown={(e) => onKeyDown(e, n, level)}
      >
        {drop === -1 && <div className="p-tree-node-drop-point" aria-hidden="true" />}
        <div
          className={[
            'p-tree-node-content',
            n.selectable !== false && selectionMode != null && 'p-tree-node-selectable',
            drop === 0 && 'p-tree-node-dragover',
            (selectionMode === 'checkbox' && highlightOnSelect ? checked : selected) && 'p-tree-node-selected',
          ]
            .filter(Boolean)
            .join(' ')}
          draggable={draggableNodes}
          onClick={(e) => onNodeClick(e, n)}
          onDoubleClick={(e) => onNodeDoubleClick?.({ originalEvent: e, node: real(n) })}
          onTouchEnd={() => (touched.current = true)}
          onDrop={(e) => onRowDrop(e, n, siblings, index)}
          onDragStart={(e) => onRowDragStart(e, n, siblings, index)}
          onDragOver={(e) => onRowDragOver(e, n)}
          onDragLeave={() => dropAt?.node === n && setDropAt(null)}
          onDragEnd={(e) => {
            e.currentTarget.removeAttribute('data-p-dragging');
            stopDrag();
          }}
        >
          <button
            type="button"
            className="p-tree-node-toggle-button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={(e) => {
              setOpen(e, n, !expanded);
              e.stopPropagation();
            }}
          >
            {togglerIcon ? (
              <span className="p-tree-node-toggle-icon">{togglerIcon(expanded, !!n.loading)}</span>
            ) : loadingMode === 'icon' && n.loading ? (
              svg(SPIN, 'p-tree-node-toggle-icon p-icon p-icon-spin')
            ) : !n.loading ? (
              svg(expanded ? DOWN : RIGHT, 'p-tree-node-toggle-icon p-icon')
            ) : null}
          </button>
          {selectionMode === 'checkbox' && (
            // PrimeNG's own p-checkbox markup: the row click does the toggling.
            <div
              className={['p-checkbox p-component p-tree-node-checkbox', checked && 'p-checkbox-checked', n.selectable === false && 'p-disabled'].filter(Boolean).join(' ')}
              data-p-partialchecked={half}
              onClick={(e) => e.preventDefault()}
            >
              <input type="checkbox" className="p-checkbox-input" tabIndex={-1} aria-hidden="true" checked={!!checked} disabled={n.selectable === false} readOnly />
              <div className="p-checkbox-box">
                {checked ? svg(CHECK, 'p-checkbox-icon') : half ? svg(MINUS, 'p-checkbox-icon') : null}
              </div>
            </div>
          )}
          {icon && <span className={`p-tree-node-icon ${icon}`} />}
          <span className="p-tree-node-label">
            <span>{renderNode ? renderNode(real(n)) : n.label}</span>
          </span>
        </div>
        {drop === 1 && <div className="p-tree-node-drop-point" aria-hidden="true" />}
        {n.children && expanded && (
          <ul className="p-tree-node-children" role="group">
            {n.children.map((c, i) => renderRow(c, i, level + 1, n.children as N[]))}
          </ul>
        )}
      </li>
    );
  };

  const flex = scrollHeight === 'flex';
  const empty = !loading && rootNodes.length === 0;

  return (
    <div
      ref={root}
      {...{ bapstree: '' }}
      className={[
        'p-tree p-component',
        selectionMode != null && 'p-tree-selectable',
        loading && 'p-tree-loading',
        flex && 'p-tree-flex-scrollable',
        dragHover && 'p-tree-node-dragover',
        brand === 'sampark' && 'baps-sampark',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={style}
      onDrop={onRootDrop}
      onDragOver={(e) => {
        if (droppableNodes && allowDrop(null)) {
          e.dataTransfer.dropEffect = 'copy';
          e.preventDefault();
        }
      }}
      onDragEnter={() => droppableNodes && allowDrop(null) && setDragHover(true)}
      onDragLeave={(e) => {
        if (!droppableNodes) return;
        const r = e.currentTarget.getBoundingClientRect();
        if (e.clientX > r.left + r.width || e.clientX < r.left || e.clientY > r.top + r.height || e.clientY < r.top) setDragHover(false);
      }}
    >
      {loading && loadingMode === 'mask' && (
        <div className="p-tree-mask p-overlay-mask">
          {loadingIcon ? <i className={`p-tree-loading-icon pi-spin ${loadingIcon}`} /> : svg(SPIN, 'p-tree-loading-icon p-icon p-icon-spin')}
        </div>
      )}
      {header}
      {filter && (
        <div className="p-iconfield p-iconfield-left">
          <input
            type="search"
            autoComplete="off"
            className="p-tree-filter-input p-component p-inputtext"
            placeholder={filterPlaceholder}
            autoFocus={filterInputAutoFocus}
            value={query}
            onKeyDown={(e) => e.key === 'Enter' && e.preventDefault()}
            onChange={(e) => {
              const q = e.target.value;
              setQuery(q);
              setTabNode(null);
            }}
          />
          <span className="p-inputicon">{svg(SEARCH, 'p-icon', { fillRule: 'evenodd', clipRule: 'evenodd' })}</span>
        </div>
      )}
      {rootNodes.length > 0 && (
        <div className="p-tree-root" style={scrollHeight && !flex ? { maxHeight: scrollHeight } : undefined}>
          <ul className="p-tree-root-children" role="tree" aria-label={ariaLabel} aria-labelledby={ariaLabelledBy}>
            {rootNodes.map((n, i) => renderRow(n, i, 0, rootNodes))}
          </ul>
        </div>
      )}
      {empty && <div className="p-tree-empty-message">{emptyMessage || 'No results found'}</div>}
      {footer}
    </div>
  );
}
