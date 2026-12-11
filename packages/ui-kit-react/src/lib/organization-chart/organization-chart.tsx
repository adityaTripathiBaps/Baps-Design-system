'use client';

import {
  useEffect,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactElement,
  type ReactNode,
} from 'react';

const CHEVRON_DOWN = 'M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z';
const CHEVRON_UP = 'M12.2097 10.4113C12.1057 10.4118 12.0027 10.3915 11.9067 10.3516C11.8107 10.3118 11.7237 10.2532 11.6506 10.1792L6.93602 5.46461L2.22139 10.1476C2.07272 10.244 1.89599 10.2877 1.71953 10.2717C1.54307 10.2556 1.3771 10.1808 1.24822 10.0593C1.11933 9.93766 1.035 9.77633 1.00874 9.6011C0.982477 9.42587 1.0158 9.2469 1.10338 9.09287L6.37701 3.81923C6.52533 3.6711 6.72639 3.58789 6.93602 3.58789C7.14565 3.58789 7.3467 3.6711 7.49502 3.81923L12.7687 9.09287C12.9168 9.24119 13 9.44225 13 9.65187C13 9.8615 12.9168 10.0626 12.7687 10.2109C12.616 10.3487 12.4151 10.4207 12.2097 10.4113Z';

export interface BapsOrganizationChartNode<T = unknown> {
  label?: string;
  /** Picks the node's look in your `node` render prop. */
  type?: string;
  data?: T;
  children?: BapsOrganizationChartNode<T>[];
  /** Children show only while their parent is expanded (as PrimeNG). */
  expanded?: boolean;
  /** `false` forces a toggle on a node with no children yet. */
  leaf?: boolean;
  selectable?: boolean;
  styleClass?: string;
}

type Node<T> = BapsOrganizationChartNode<T>;
type Selection<T> = Node<T> | Node<T>[] | null;
type NodeEvent<T> = { originalEvent: ReactMouseEvent<HTMLElement> | ReactKeyboardEvent<HTMLElement>; node: Node<T> };

export interface BapsOrganizationChartProps<T = unknown> {
  /** One root node (PrimeNG takes an array and draws its first item). */
  value?: Node<T>[];
  selectionMode?: 'single' | 'multiple' | null;
  /** Selected node (single) or nodes (multiple). With `onSelectionChange`, controls it. */
  selection?: Selection<T>;
  onSelectionChange?: (selection: Selection<T>) => void;
  /** Show a toggle under parents to fold their branch. */
  collapsible?: boolean;
  /** Keep a folded branch's width. */
  preserveSpace?: boolean;
  /** Draws a node's content; defaults to its label. */
  node?: (node: Node<T>) => ReactNode;
  /** Replaces the toggle chevron; gets whether the node is expanded. */
  togglerIcon?: (expanded: boolean) => ReactNode;
  onNodeSelect?: (event: NodeEvent<T>) => void;
  onNodeUnselect?: (event: NodeEvent<T>) => void;
  onNodeExpand?: (event: NodeEvent<T>) => void;
  onNodeCollapse?: (event: NodeEvent<T>) => void;
  className?: string;
  style?: CSSProperties;
  brand?: 'mybky' | 'sampark';
}

/**
 * A tree drawn top-down with connector lines. Same table markup, selection
 * and folding as PrimeNG OrganizationChart inside baps-organizationchart,
 * styled by org-chart.css.
 */
export function BapsOrganizationChart<T = unknown>({
  value = [],
  selectionMode,
  selection: selectionProp = null,
  onSelectionChange,
  collapsible = false,
  preserveSpace = true,
  node: renderNode,
  togglerIcon,
  onNodeSelect,
  onNodeUnselect,
  onNodeExpand,
  onNodeCollapse,
  className,
  style,
  brand = 'mybky',
}: BapsOrganizationChartProps<T>): ReactElement {
  const [selection, setSelection] = useState<Selection<T>>(selectionProp);
  useEffect(() => setSelection(selectionProp), [selectionProp]);
  // Folding is the chart's own state, seeded from each node's `expanded`.
  const [folded, setFolded] = useState(() => new Map<Node<T>, boolean>());
  const isExpanded = (n: Node<T>) => (folded.has(n) ? !!folded.get(n) : !!n.expanded);

  const indexIn = (n: Node<T>) => {
    if (!selectionMode || !selection) return -1;
    if (selectionMode === 'single') return selection === n ? 0 : -1;
    return Array.isArray(selection) ? selection.indexOf(n) : -1;
  };

  const onNodeClick = (e: ReactMouseEvent<HTMLElement>, n: Node<T>) => {
    if (!selectionMode || n.selectable === false) return;
    const at = indexIn(n);
    let next: Selection<T>;
    if (selectionMode === 'single') next = at >= 0 ? null : n;
    else {
      const list = Array.isArray(selection) ? selection : [];
      next = at >= 0 ? list.filter((_, i) => i !== at) : [...list, n];
    }
    (at >= 0 ? onNodeUnselect : onNodeSelect)?.({ originalEvent: e, node: n });
    setSelection(next);
    onSelectionChange?.(next);
  };

  const toggle = (e: ReactMouseEvent<HTMLElement> | ReactKeyboardEvent<HTMLElement>, n: Node<T>) => {
    e.preventDefault();
    e.stopPropagation();
    const open = !isExpanded(n);
    setFolded((m) => new Map(m).set(n, open));
    (open ? onNodeExpand : onNodeCollapse)?.({ originalEvent: e, node: n });
  };

  const table = (n: Node<T>, canToggle: boolean): ReactElement => {
    const kids = n.children ?? [];
    const leaf = n.leaf === false ? false : kids.length === 0;
    const colSpan = kids.length ? kids.length * 2 : undefined;
    const open = isExpanded(n);
    const rowStyle: CSSProperties = { visibility: !leaf && open ? 'inherit' : 'hidden' };
    const selected = indexIn(n) !== -1;
    return (
      <table className="p-organizationchart-table">
        <tbody>
          <tr>
            <td colSpan={colSpan}>
              <div
                className={[
                  'p-organizationchart-node',
                  selectionMode && n.selectable !== false && 'p-organizationchart-node-selectable',
                  selected && 'p-organizationchart-node-selected',
                  n.styleClass,
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={(e) => onNodeClick(e, n)}
              >
                <div>{renderNode ? renderNode(n) : n.label}</div>
                {canToggle && !leaf && (
                  <a
                    tabIndex={0}
                    role="button"
                    className="p-organizationchart-node-toggle-button"
                    aria-label={open ? 'Collapse' : 'Expand'}
                    aria-expanded={open}
                    onClick={(e) => toggle(e, n)}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && toggle(e, n)}
                  >
                    {togglerIcon ? (
                      <span className="p-organizationchart-node-toggle-button-icon">{togglerIcon(open)}</span>
                    ) : (
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="p-organizationchart-node-toggle-button-icon p-icon" aria-hidden="true">
                        <path d={open ? CHEVRON_DOWN : CHEVRON_UP} fill="currentColor" />
                      </svg>
                    )}
                  </a>
                )}
              </div>
            </td>
          </tr>
          <tr style={rowStyle} className="p-organizationchart-connectors">
            <td colSpan={colSpan}>
              <div className="p-organizationchart-connector-down" />
            </td>
          </tr>
          <tr style={rowStyle} className="p-organizationchart-connectors">
            {kids.length === 1 && (
              <td colSpan={colSpan}>
                <div className="p-organizationchart-connector-down" />
              </td>
            )}
            {kids.length > 1 &&
              kids.flatMap((_, i) => [
                <td key={`l${i}`} className={['p-organizationchart-connector-left', i !== 0 && 'p-organizationchart-connector-top'].filter(Boolean).join(' ')}>
                  {'\u00a0'}
                </td>,
                <td key={`r${i}`} className={['p-organizationchart-connector-right', i !== kids.length - 1 && 'p-organizationchart-connector-top'].filter(Boolean).join(' ')}>
                  {'\u00a0'}
                </td>,
              ])}
          </tr>
          <tr style={rowStyle} className="p-organizationchart-node-children">
            {kids.map((child, i) => (
              <td key={i} colSpan={2}>
                {table(child, kids.length > 0 && collapsible)}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    );
  };

  const root = value[0];
  return (
    <div
      style={style}
      className={[
        'p-organizationchart p-component',
        preserveSpace && 'p-organizationchart-preservespace',
        brand === 'sampark' && 'baps-sampark',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {root && table(root, collapsible)}
    </div>
  );
}
