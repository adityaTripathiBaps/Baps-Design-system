'use client';

import {
  Children,
  Fragment,
  createElement,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent,
  type PointerEvent,
  type ReactElement,
  type SyntheticEvent,
} from 'react';

export type BapsSplitterBrand = 'mybky' | 'sampark';

export interface BapsSplitterResizeEvent {
  originalEvent: SyntheticEvent;
  /** Panel sizes in percent. */
  sizes: number[];
}

export type BapsSplitterProps = HTMLAttributes<HTMLElement> & {
  layout?: 'horizontal' | 'vertical';
  /** Gutter thickness, px. */
  gutterSize?: number;
  /** Pixels per arrow-key press on the focused gutter. */
  step?: number;
  /** Initial sizes in percent, one per panel, e.g. [25, 75]. */
  panelSizes?: number[];
  /** Minimum sizes in percent (PrimeNG checks the first two against the panels either side of the gutter). */
  minSizes?: number[];
  /** Remember the sizes under this key. */
  stateKey?: string;
  stateStorage?: 'session' | 'local';
  panelClassName?: string;
  panelStyle?: CSSProperties;
  onResizeStart?: (event: BapsSplitterResizeEvent) => void;
  onResizeEnd?: (event: BapsSplitterResizeEvent) => void;
  brand?: BapsSplitterBrand;
};

type Drag = { index: number; total: number; prev: number; next: number; start: number; keyboard: boolean };

/**
 * Panels side by side (or stacked) with a draggable gutter, using the shared
 * p-splitter markup and BAPS skin. Each child is a panel. Give it a height.
 * Resize math is ported from PrimeNG Splitter (primeng-splitter.mjs).
 */
export function BapsSplitter({
  layout = 'horizontal',
  gutterSize = 4,
  step = 5,
  panelSizes = [],
  minSizes = [],
  stateKey,
  stateStorage = 'session',
  panelClassName,
  panelStyle,
  onResizeStart,
  onResizeEnd,
  brand = 'mybky',
  className,
  children,
  ...hostProps
}: BapsSplitterProps): ReactElement {
  const panels = Children.toArray(children);
  const count = panels.length;
  const horizontal = layout === 'horizontal';
  const [sizes, setSizes] = useState<number[]>(() => panels.map((_, i) => panelSizes[i] || 100 / count));
  const current = useRef(sizes);
  current.current = sizes;
  const root = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  const storage = () => (stateStorage === 'local' ? window.localStorage : window.sessionStorage);

  useEffect(() => {
    const saved = stateKey ? storage().getItem(stateKey) : null;
    if (saved) setSizes(JSON.parse(saved));
  }, [stateKey, stateStorage]);

  const outer = (el: Element) => {
    const box = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return horizontal
      ? box.width + parseFloat(cs.marginLeft) + parseFloat(cs.marginRight)
      : box.height + parseFloat(cs.marginTop) + parseFloat(cs.marginBottom);
  };

  const begin = (event: SyntheticEvent<HTMLElement>, index: number, keyboard: boolean, gutter: Element) => {
    const el = root.current!;
    const cs = getComputedStyle(el);
    const total = horizontal
      ? el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
      : el.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    const prev = outer(gutter.previousElementSibling!);
    const next = outer(gutter.nextElementSibling!);
    const pos = event as unknown as { pageX: number; pageY: number };
    drag.current = {
      index,
      total,
      prev: keyboard ? prev : (100 * prev) / total,
      next: keyboard ? next : (100 * next) / total,
      start: keyboard ? 0 : horizontal ? pos.pageX : pos.pageY,
      keyboard,
    };
    el.classList.add('p-splitter-resizing');
    gutter.classList.add('p-splitter-gutter-resizing');
    onResizeStart?.({ originalEvent: event, sizes });
  };

  const resize = (by: number) => {
    const d = drag.current;
    if (!d) return;
    let prev: number;
    let next: number;
    if (d.keyboard) {
      prev = (100 * (d.prev + by)) / d.total;
      next = (100 * (d.next - by)) / d.total;
    } else {
      const rtl = horizontal && getComputedStyle(root.current!).direction === 'rtl';
      const moved = ((rtl ? d.start - by : by - d.start) * 100) / d.total;
      prev = d.prev + moved;
      next = d.next - moved;
    }
    if ((minSizes[0] && minSizes[0] > prev) || (minSizes.length > 1 && minSizes[1] && minSizes[1] > next)) return;
    const updated = [...current.current];
    updated[d.index] = prev;
    updated[d.index + 1] = next;
    current.current = updated;
    setSizes(updated);
  };

  const end = (event: SyntheticEvent) => {
    if (!drag.current) return;
    drag.current = null;
    root.current?.classList.remove('p-splitter-resizing');
    root.current?.querySelectorAll(':scope > .p-splitter-gutter-resizing').forEach((g) => g.classList.remove('p-splitter-gutter-resizing'));
    if (stateKey) storage().setItem(stateKey, JSON.stringify(current.current));
    onResizeEnd?.({ originalEvent: event, sizes: current.current });
  };

  // One step per key press (PrimeNG waits 40ms after keydown, so a quick tap did nothing).
  const onKeyDown = (index: number) => (event: KeyboardEvent<HTMLDivElement>) => {
    const moves: Record<string, number | undefined> = horizontal
      ? { ArrowLeft: -step, ArrowRight: step, ArrowUp: undefined, ArrowDown: undefined }
      : { ArrowUp: -step, ArrowDown: step, ArrowLeft: undefined, ArrowRight: undefined };
    if (!(event.code in moves)) return;
    event.preventDefault();
    const by = moves[event.code];
    if (by === undefined) return;
    begin(event, index, true, event.currentTarget.parentElement!);
    resize(by);
  };

  const sampark = brand === 'sampark' ? 'baps-sampark' : undefined;
  const basis = (size: number) => `calc(${size}% - ${(count - 1) * gutterSize}px)`;

  return createElement(
    'baps-splitter',
    { ...hostProps, className: [sampark, className].filter(Boolean).join(' ') || undefined },
    <div ref={root} className={['p-splitter p-component', `p-splitter-${layout}`, sampark].filter(Boolean).join(' ')}>
      {panels.map((panel, i) => (
        <Fragment key={i}>
          <div
            className={['p-splitterpanel', panelClassName].filter(Boolean).join(' ')}
            style={{ ...panelStyle, flexBasis: basis(sizes[i] ?? 100 / count) }}
            tabIndex={-1}
          >
            {panel}
          </div>
          {i < count - 1 && (
            <div
              className="p-splitter-gutter"
              tabIndex={-1}
              onPointerDown={(event) => {
                event.currentTarget.setPointerCapture?.(event.pointerId);
                begin(event, i, false, event.currentTarget);
                event.preventDefault();
              }}
              onPointerMove={(event: PointerEvent<HTMLDivElement>) => {
                if (drag.current && !drag.current.keyboard) resize(horizontal ? event.pageX : event.pageY);
              }}
              onPointerUp={end}
            >
              <div
                className="p-splitter-gutter-handle"
                tabIndex={0}
                style={horizontal ? { width: gutterSize } : { height: gutterSize }}
                // The focusable handle is the separator; its orientation is the
                // bar's own, so a horizontal layout has a vertical bar.
                role="separator"
                aria-orientation={horizontal ? 'vertical' : 'horizontal'}
                aria-valuenow={Number((sizes[i] ?? 0).toFixed(4))}
                onKeyDown={onKeyDown(i)}
                onKeyUp={end}
              />
            </div>
          )}
        </Fragment>
      ))}
    </div>,
  );
}
