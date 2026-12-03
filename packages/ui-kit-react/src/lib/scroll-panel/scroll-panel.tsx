'use client';

import {
  createElement,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  type HTMLAttributes,
  type KeyboardEvent,
  type PointerEvent,
  type ReactElement,
  type Ref,
} from 'react';

export type BapsScrollPanelBrand = 'mybky' | 'sampark';

export interface BapsScrollPanelRef {
  /** Scroll the content to a y offset, px. */
  scrollTop: (y: number) => void;
  /** Re-measure the bars after the content changes size. */
  refresh: () => void;
}

export type BapsScrollPanelProps = HTMLAttributes<HTMLElement> & {
  /** Pixels per arrow-key press on the focused bar (PrimeNG default 5). */
  step?: number;
  brand?: BapsScrollPanelBrand;
  ref?: Ref<BapsScrollPanelRef>;
};

const HIDDEN = 'p-scrollpanel-hidden';
const GRABBED = 'p-scrollpanel-grabbed';

/**
 * Scroll area with a thin scrollbar that looks the same on every OS, using
 * the shared p-scrollpanel markup and BAPS skin. Give it a height. Bar sizing
 * and dragging are ported from PrimeNG ScrollPanel (primeng-scrollpanel.mjs).
 */
export function BapsScrollPanel({
  step = 5,
  brand = 'mybky',
  className,
  children,
  ref,
  ...hostProps
}: BapsScrollPanelProps): ReactElement {
  const root = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const xBar = useRef<HTMLDivElement>(null);
  const yBar = useRef<HTMLDivElement>(null);
  const drag = useRef<{ axis: 'x' | 'y'; last: number } | null>(null);
  const contentId = `${useId()}-content`;
  const sampark = brand === 'sampark' ? 'baps-sampark' : undefined;

  // PrimeNG's moveBar: thumb size is the visible share (min 10%), position follows the scroll.
  const moveBar = () => {
    const box = root.current;
    const c = content.current;
    const x = xBar.current;
    const y = yBar.current;
    if (!box || !c || !x || !y) return;
    const xRatio = c.clientWidth / c.scrollWidth;
    const yRatio = c.clientHeight / c.scrollHeight;
    const bottom = (box.clientHeight - x.clientHeight) * -1;
    const right = (box.clientWidth - y.clientWidth) * -1;
    requestAnimationFrame(() => {
      x.classList.toggle(HIDDEN, !(xRatio < 1));
      if (xRatio < 1) {
        const w = Math.max(xRatio * 100, 10);
        const left = Math.abs((c.scrollLeft * (100 - w)) / (c.scrollWidth - c.clientWidth));
        x.style.cssText = `width:${w}%; inset-inline-start:${left}%;bottom:${bottom}px;`;
      }
      y.classList.toggle(HIDDEN, !(yRatio < 1));
      if (yRatio < 1) {
        const h = Math.max(yRatio * 100, 10);
        const top = (c.scrollTop * (100 - h)) / (c.scrollHeight - c.clientHeight);
        y.style.cssText = `height:${h}%; top: calc(${top}% - ${x.clientHeight}px); inset-inline-end:${right}px;`;
      }
    });
  };

  useEffect(() => {
    moveBar();
    window.addEventListener('resize', moveBar);
    return () => window.removeEventListener('resize', moveBar);
  });

  useImperativeHandle(ref, () => ({
    scrollTop: (top: number) => {
      const c = content.current;
      if (!c) return;
      c.scrollTop = Math.max(0, Math.min(top, c.scrollHeight - c.clientHeight));
      moveBar();
    },
    refresh: moveBar,
  }));

  const grab = (axis: 'x' | 'y') => (event: PointerEvent<HTMLDivElement>) => {
    drag.current = { axis, last: axis === 'y' ? event.pageY : event.pageX };
    event.currentTarget.setPointerCapture?.(event.pointerId);
    event.currentTarget.classList.add(GRABBED);
    root.current?.classList.add(GRABBED);
    event.preventDefault();
  };

  const move = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const c = content.current;
    if (!d || !c) return;
    const page = d.axis === 'y' ? event.pageY : event.pageX;
    if (d.axis === 'y') c.scrollTop += (page - d.last) / (c.clientHeight / c.scrollHeight);
    else c.scrollLeft += (page - d.last) / (c.clientWidth / c.scrollWidth);
    d.last = page;
    moveBar();
  };

  const release = (event: PointerEvent<HTMLDivElement>) => {
    drag.current = null;
    event.currentTarget.classList.remove(GRABBED);
    root.current?.classList.remove(GRABBED);
  };

  // One step per key press (PrimeNG debounces to 40ms after keydown, so a fast tap does nothing).
  const keys = (axis: 'x' | 'y') => (event: KeyboardEvent<HTMLDivElement>) => {
    const c = content.current;
    if (!c) return;
    const [back, forward, other] = axis === 'y' ? ['ArrowUp', 'ArrowDown', ['ArrowLeft', 'ArrowRight']] : ['ArrowLeft', 'ArrowRight', ['ArrowUp', 'ArrowDown']];
    if (event.code === back || event.code === forward) {
      const delta = event.code === forward ? step : -step;
      if (axis === 'y') c.scrollTop += delta;
      else c.scrollLeft += delta;
      moveBar();
    } else if (!other.includes(event.code)) return;
    event.preventDefault();
  };

  const bar = (axis: 'x' | 'y') => (
    <div
      ref={axis === 'x' ? xBar : yBar}
      className={`p-scrollpanel-bar p-scrollpanel-bar-${axis}`}
      tabIndex={0}
      role="scrollbar"
      aria-orientation={axis === 'x' ? 'horizontal' : 'vertical'}
      aria-valuenow={0}
      aria-controls={contentId}
      onPointerDown={grab(axis)}
      onPointerMove={move}
      onPointerUp={release}
      onKeyDown={keys(axis)}
    />
  );

  return createElement(
    'baps-scrollpanel',
    { ...hostProps, className: [sampark, className].filter(Boolean).join(' ') || undefined },
    <div ref={root} className={['p-scrollpanel p-component', sampark].filter(Boolean).join(' ')} style={{ height: '100%', width: '100%' }}>
      <div className="p-scrollpanel-content-container">
        <div
          ref={content}
          id={contentId}
          className="p-scrollpanel-content"
          onMouseEnter={moveBar}
          onScroll={(event) => {
            const c = event.currentTarget;
            xBar.current?.setAttribute('aria-valuenow', String(c.scrollLeft));
            yBar.current?.setAttribute('aria-valuenow', String(c.scrollTop));
            moveBar();
          }}
        >
          {children}
        </div>
      </div>
      {bar('x')}
      {bar('y')}
    </div>,
  );
}
