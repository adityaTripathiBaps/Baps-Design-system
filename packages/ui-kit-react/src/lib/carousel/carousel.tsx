'use client';

import {
  useEffect,
  useId,
  useReducer,
  useRef,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactElement,
  type ReactNode,
  type TouchEvent as ReactTouchEvent,
} from 'react';

const CHEVRON = {
  left: 'M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z',
  right: 'M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z',
  up: 'M12.2097 10.4113C12.1057 10.4118 12.0027 10.3915 11.9067 10.3516C11.8107 10.3118 11.7237 10.2532 11.6506 10.1792L6.93602 5.46461L2.22139 10.1476C2.07272 10.244 1.89599 10.2877 1.71953 10.2717C1.54307 10.2556 1.3771 10.1808 1.24822 10.0593C1.11933 9.93766 1.035 9.77633 1.00874 9.6011C0.982477 9.42587 1.0158 9.2469 1.10338 9.09287L6.37701 3.81923C6.52533 3.6711 6.72639 3.58789 6.93602 3.58789C7.14565 3.58789 7.3467 3.6711 7.49502 3.81923L12.7687 9.09287C12.9168 9.24119 13 9.44225 13 9.65187C13 9.8615 12.9168 10.0626 12.7687 10.2109C12.616 10.3487 12.4151 10.4207 12.2097 10.4113Z',
  down: 'M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z',
};

export interface BapsCarouselResponsiveOption {
  /** Applies at and below this width, e.g. '767px'. */
  breakpoint: string;
  numVisible: number;
  numScroll: number;
}

export interface BapsCarouselProps<T> {
  /** The items; `item` draws each one. */
  value?: T[];
  item: (item: T) => ReactNode;
  /** The page shown. With `onPageChange`, controls it; otherwise the first page. */
  page?: number;
  onPageChange?: (page: number) => void;
  /** Items visible at once. */
  numVisible?: number;
  /** Items moved per step. */
  numScroll?: number;
  /** Different numVisible / numScroll below given widths. */
  responsiveOptions?: BapsCarouselResponsiveOption[];
  orientation?: 'horizontal' | 'vertical';
  /** Height of the viewport when vertical. */
  verticalViewPortHeight?: string;
  /** Wrap from the last page to the first. */
  circular?: boolean;
  /** Advance every this many ms; 0 is off. Any navigation stops it. */
  autoplayInterval?: number;
  showIndicators?: boolean;
  showNavigators?: boolean;
  header?: ReactNode;
  footer?: ReactNode;
  previousIcon?: ReactNode;
  nextIcon?: ReactNode;
  prevLabel?: string;
  nextLabel?: string;
  /** Name of each dot; {page} is replaced by its number. */
  pageLabel?: string;
  contentClassName?: string;
  indicatorsClassName?: string;
  indicatorClassName?: string;
  className?: string;
  style?: CSSProperties;
  brand?: 'mybky' | 'sampark';
}

function Chevron({ d }: { d: string }): ReactElement {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="p-icon" aria-hidden="true">
      <path d={d} fill="currentColor" />
    </svg>
  );
}

/** PrimeNG's pick: the smallest breakpoint that is still at least the window width. */
function matchResponsive(options: BapsCarouselResponsiveOption[] | undefined, numVisible: number, numScroll: number) {
  let match = { numVisible, numScroll };
  if (!options || typeof window === 'undefined') return match;
  const sorted = [...options].sort((a, b) => parseInt(b.breakpoint, 10) - parseInt(a.breakpoint, 10));
  for (const o of sorted) if (parseInt(o.breakpoint, 10) >= window.innerWidth) match = o;
  return match;
}

/**
 * Shows a few items of a list at a time with arrows and page dots to move
 * through the rest. Same markup, paging maths (circular clones, a short
 * last page, responsive steps, autoplay, swipe) and keyboard model as
 * PrimeNG Carousel inside baps-carousel, styled by carousel.css.
 */
export function BapsCarousel<T>({
  value = [],
  item,
  page: pageProp,
  onPageChange,
  numVisible = 1,
  numScroll = 1,
  responsiveOptions,
  orientation = 'horizontal',
  verticalViewPortHeight = '300px',
  circular = false,
  autoplayInterval = 0,
  showIndicators = true,
  showNavigators = true,
  header,
  footer,
  previousIcon,
  nextIcon,
  prevLabel = 'Previous Page',
  nextLabel = 'Next Page',
  pageLabel = 'Page {page}',
  contentClassName,
  indicatorsClassName,
  indicatorClassName,
  className,
  style,
  brand = 'mybky',
}: BapsCarouselProps<T>): ReactElement {
  const id = 'baps_' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const [, render] = useReducer((n: number) => n + 1, 0);
  const dotsRef = useRef<HTMLUListElement>(null);
  const vertical = orientation === 'vertical';
  // Mutable paging state, as PrimeNG keeps it.
  const s = useRef({
    page: pageProp ?? 0,
    shifted: 0,
    remaining: 0,
    remainingAdded: false,
    nv: numVisible,
    ns: numScroll,
    prev: null as null | { nv: number; ns: number; len: number },
    transition: '',
    hidden: false,
    allowAutoplay: !!autoplayInterval,
    timer: undefined as ReturnType<typeof setInterval> | undefined,
    touch: { x: 0, y: 0 },
  }).current;

  const len = value.length;
  const isCircular = () => circular && len >= s.nv;
  const totalDots = () => (len ? Math.ceil((len - s.nv) / s.ns) + 1 : 0);
  const firstIndex = () => (isCircular() ? -1 * (s.shifted + s.nv) : -s.shifted);
  const lastIndex = () => firstIndex() + s.nv - 1;

  const emit = (page: number) => onPageChange?.(page);

  const stopAutoplay = (changeAllow = true) => {
    if (s.timer) {
      clearInterval(s.timer);
      s.timer = undefined;
      if (changeAllow) s.allowAutoplay = false;
    }
  };

  const step = (dir: 1 | -1, page?: number) => {
    let shifted = s.shifted;
    const circ = isCircular();
    if (page != null) {
      shifted = s.ns * page * -1;
      if (circ) shifted -= s.nv;
      s.remainingAdded = false;
    } else {
      shifted += s.ns * dir;
      if (s.remainingAdded) {
        shifted += s.remaining - s.ns * dir;
        s.remainingAdded = false;
      }
      const original = circ ? shifted + s.nv : shifted;
      page = Math.abs(Math.floor(original / s.ns));
    }
    if (circ && s.page === totalDots() - 1 && dir === -1) {
      shifted = -1 * (len + s.nv);
      page = 0;
    } else if (circ && s.page === 0 && dir === 1) {
      shifted = 0;
      page = totalDots() - 1;
    } else if (page === totalDots() - 1 && s.remaining > 0) {
      shifted += s.remaining * -1 - s.ns * dir;
      s.remainingAdded = true;
    }
    s.hidden = false;
    s.transition = 'transform 500ms ease 0s';
    s.shifted = shifted;
    s.page = page;
    emit(page);
    render();
  };

  // Re-place the list when the visible count, step or items change
  // (PrimeNG's onAfterContentChecked).
  const settle = () => {
    if (s.prev && s.prev.nv === s.nv && s.prev.ns === s.ns && s.prev.len === len) return;
    stopAutoplay(false);
    s.remaining = (len - s.nv) % s.ns;
    if (totalDots() !== 0 && s.page >= totalDots()) {
      s.page = totalDots() - 1;
      emit(s.page);
    }
    let shifted = s.page * s.ns * -1;
    if (isCircular()) shifted -= s.nv;
    if (s.page === totalDots() - 1 && s.remaining > 0) {
      shifted += -1 * s.remaining + s.ns;
      s.remainingAdded = true;
    } else s.remainingAdded = false;
    s.shifted = shifted;
    s.prev = { nv: s.nv, ns: s.ns, len };
  };
  // Circular: rest on the real first / last item, not its clone.
  const normalise = () => {
    if (!isCircular()) return;
    if (s.page === 0) s.shifted = -1 * s.nv;
    else if (s.shifted === 0) {
      s.shifted = -1 * len;
      if (s.remaining > 0) s.remainingAdded = true;
    }
  };

  const applyResponsive = () => {
    const m = matchResponsive(responsiveOptions, numVisible, numScroll);
    if (m.numScroll !== s.ns) {
      s.page = Math.floor((s.page * s.ns) / m.numScroll);
      s.ns = m.numScroll;
      emit(s.page);
    }
    s.nv = m.numVisible;
  };

  if (!responsiveOptions) {
    s.nv = numVisible;
    s.ns = numScroll;
  }
  settle();
  if (!s.transition) normalise();

  useEffect(() => {
    if (!responsiveOptions) return;
    const on = () => {
      applyResponsive();
      render();
    };
    on();
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, [responsiveOptions, numVisible, numScroll]);

  // A controlled page that moves from outside steps there, as PrimeNG's setter.
  useEffect(() => {
    if (pageProp == null || pageProp === s.page) return;
    stopAutoplay();
    if (pageProp > s.page && pageProp <= totalDots() - 1) step(-1, pageProp);
    else if (pageProp < s.page) step(1, pageProp);
  }, [pageProp]);

  useEffect(() => {
    if (!autoplayInterval || !s.allowAutoplay) return;
    s.timer = setInterval(() => {
      if (totalDots() > 0) step(-1, s.page === totalDots() - 1 ? 0 : s.page + 1);
    }, autoplayInterval);
    return () => stopAutoplay(false);
  }, [autoplayInterval, len]);

  const forwardDisabled = () => len === 0 || (s.page >= totalDots() - 1 && !isCircular());
  const backwardDisabled = () => len === 0 || (s.page <= 0 && !isCircular());
  const navForward = (page?: number) => {
    if (isCircular() || s.page < totalDots() - 1) step(-1, page);
    if (autoplayInterval) stopAutoplay();
  };
  const navBackward = (page?: number) => {
    if (isCircular() || s.page !== 0) step(1, page);
    if (autoplayInterval) stopAutoplay();
  };

  const onTransitionEnd = () => {
    s.hidden = true;
    s.transition = '';
    normalise();
    render();
  };

  const onDotKeyDown = (e: ReactKeyboardEvent<HTMLUListElement>) => {
    if (e.code !== 'ArrowRight' && e.code !== 'ArrowLeft') return;
    const buttons = [...(dotsRef.current?.querySelectorAll<HTMLButtonElement>('.p-carousel-indicator-button') ?? [])];
    const at = buttons.findIndex((b) => b.tabIndex === 0);
    const to = e.code === 'ArrowRight' ? Math.min(at + 1, buttons.length - 1) : Math.max(at - 1, 0);
    const from = buttons[at];
    const next = buttons[to];
    if (from) from.tabIndex = -1;
    if (next) {
      next.tabIndex = 0;
      next.focus();
    }
  };

  const onTouchEnd = (e: ReactTouchEvent<HTMLDivElement>) => {
    const t = e.changedTouches[0];
    if (!t) return;
    const diff = vertical ? t.pageY - s.touch.y : t.pageX - s.touch.x;
    if (Math.abs(diff) > 20) {
      if (diff < 0) navForward();
      else navBackward();
    }
  };

  const basis = `1 0 ${100 / s.nv}%`;
  const shift = s.shifted * (100 / s.nv);
  const clonesStart = isCircular() ? value.slice(-1 * s.nv) : [];
  const clonesEnd = isCircular() ? value.slice(0, s.nv) : [];
  const navButton = (kind: 'prev' | 'next') => {
    const prev = kind === 'prev';
    const disabled = prev ? backwardDisabled() : forwardDisabled();
    return (
      <button
        type="button"
        className={[
          prev ? 'p-carousel-prev-button' : 'p-carousel-next-button',
          disabled && 'p-disabled',
          'p-button p-button-icon-only p-button-rounded p-button-secondary p-button-text p-component',
        ]
          .filter(Boolean)
          .join(' ')}
        aria-label={prev ? prevLabel : nextLabel}
        onClick={(e) => {
          if (prev) navBackward();
          else navForward();
          if (e.cancelable) e.preventDefault();
        }}
      >
        {prev
          ? (previousIcon ?? <Chevron d={vertical ? CHEVRON.up : CHEVRON.left} />)
          : (nextIcon ?? <Chevron d={vertical ? CHEVRON.down : CHEVRON.right} />)}
      </button>
    );
  };

  return (
    <div
      id={id}
      role="region"
      style={style}
      className={[
        'p-carousel p-component',
        vertical ? 'p-carousel-vertical' : 'p-carousel-horizontal',
        brand === 'sampark' && 'baps-sampark',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {header != null && <div className="p-carousel-header">{header}</div>}
      <div className={['p-carousel-content-container', contentClassName].filter(Boolean).join(' ')}>
        <div className="p-carousel-content" aria-live={s.allowAutoplay ? 'polite' : 'off'}>
          {showNavigators && navButton('prev')}
          <div
            className="p-carousel-viewport"
            style={{ height: vertical ? verticalViewPortHeight : 'auto' }}
            onTouchStart={(e) => {
              const t = e.changedTouches[0];
              if (t) s.touch = { x: t.pageX, y: t.pageY };
            }}
            onTouchEnd={onTouchEnd}
          >
            <div
              className={['p-carousel-item-list', s.hidden && 'p-items-hidden'].filter(Boolean).join(' ')}
              style={{
                transform: vertical ? `translate3d(0, ${shift}%, 0)` : `translate3d(${shift}%, 0, 0)`,
                transition: s.transition || undefined,
              }}
              onTransitionEnd={(e) => e.target === e.currentTarget && onTransitionEnd()}
            >
              {clonesStart.map((it, i) => (
                <div
                  key={`s${i}`}
                  className={[
                    'p-carousel-item p-carousel-item-clone',
                    s.shifted * -1 === len && 'p-carousel-item-active',
                    i === 0 && 'p-carousel-item-start',
                    i === clonesStart.length - 1 && 'p-carousel-item-end',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  style={{ flex: basis }}
                  aria-hidden={!(s.shifted * -1 === len)}
                >
                  {item(it)}
                </div>
              ))}
              {value.map((it, i) => {
                const active = firstIndex() <= i && lastIndex() >= i;
                return (
                  <div
                    key={i}
                    role="group"
                    className={[
                      'p-carousel-item',
                      active && 'p-carousel-item-active',
                      firstIndex() === i && 'p-carousel-item-start',
                      lastIndex() === i && 'p-carousel-item-end',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    style={{ flex: basis }}
                    aria-hidden={!active}
                    aria-label={String(i)}
                    aria-roledescription="Slide"
                  >
                    {item(it)}
                  </div>
                );
              })}
              {clonesEnd.map((it, i) => (
                <div key={`e${i}`} className="p-carousel-item p-carousel-item-clone" style={{ flex: basis }} aria-hidden="true">
                  {item(it)}
                </div>
              ))}
            </div>
          </div>
          {showNavigators && navButton('next')}
        </div>
        {showIndicators && (
          <ul ref={dotsRef} className={['p-carousel-indicator-list', indicatorsClassName].filter(Boolean).join(' ')} onKeyDown={onDotKeyDown}>
            {Array.from({ length: Math.max(totalDots(), 0) }, (_, i) => (
              <li key={i} className={['p-carousel-indicator', s.page === i && 'p-carousel-indicator-active'].filter(Boolean).join(' ')}>
                <button
                  type="button"
                  className={['p-carousel-indicator-button', indicatorClassName].filter(Boolean).join(' ')}
                  aria-label={pageLabel.replace(/{page}/g, String(i + 1))}
                  aria-current={s.page === i ? 'page' : undefined}
                  tabIndex={s.page === i ? 0 : -1}
                  onClick={() => {
                    if (autoplayInterval) stopAutoplay();
                    if (i > s.page) navForward(i);
                    else if (i < s.page) navBackward(i);
                  }}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
      {footer != null && <div className="p-carousel-footer">{footer}</div>}
    </div>
  );
}
