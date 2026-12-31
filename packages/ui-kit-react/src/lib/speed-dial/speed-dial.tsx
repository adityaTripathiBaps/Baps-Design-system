'use client';

import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactElement,
  type ReactNode,
  type SyntheticEvent,
} from 'react';
import { BapsTooltip } from '../tooltip/tooltip.js';

type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';

export interface BapsSpeedDialItem {
  /** Names the action for screen readers, and is its tooltip text. */
  label?: string;
  /** An icon class, for example `pi pi-pencil`. */
  icon?: string;
  disabled?: boolean;
  visible?: boolean;
  tabindex?: string;
  /** This action's own tooltip, in place of the dial's `tooltipOptions`. */
  tooltipOptions?: { tooltipLabel?: string; tooltipPosition?: TooltipPosition };
  command?: (event: { originalEvent: SyntheticEvent; item: BapsSpeedDialItem }) => void;
}

type Direction = 'up' | 'down' | 'left' | 'right' | 'up-left' | 'up-right' | 'down-left' | 'down-right';

export interface BapsSpeedDialProps {
  model?: BapsSpeedDialItem[];
  /** Open state. Leave it out to let the dial keep its own. */
  visible?: boolean;
  onVisibleChange?: (visible: boolean) => void;
  direction?: Direction;
  type?: 'linear' | 'circle' | 'semi-circle' | 'quarter-circle';
  /** Distance of the actions from the button in a circle layout, px. */
  radius?: number;
  /** Stagger between the actions, ms. */
  transitionDelay?: number;
  /** Dim the container while open. */
  mask?: boolean;
  disabled?: boolean;
  hideOnClickOutside?: boolean;
  /** Turn the main icon 45deg while open (a plus becomes a close). */
  rotateAnimation?: boolean;
  /** Icon class of the closed button. */
  showIcon?: string;
  /** Icon class of the open button; set it and the button stops rotating. */
  hideIcon?: string;
  buttonClassName?: string;
  buttonStyle?: CSSProperties;
  maskClassName?: string;
  maskStyle?: CSSProperties;
  className?: string;
  style?: CSSProperties;
  /** Tooltip on every action, naming it. */
  tooltipOptions?: { tooltipPosition?: TooltipPosition };
  ariaLabel?: string;
  ariaLabelledBy?: string;
  id?: string;
  brand?: 'mybky' | 'sampark';
  /** Draws the main button's icon. */
  icon?: ReactNode;
  /** Replaces the main button; call `toggle` to open and close. */
  button?: (toggle: (event: SyntheticEvent) => void) => ReactNode;
  /** Replaces an action; call `run` to fire its command and close. */
  item?: (item: BapsSpeedDialItem, index: number, run: (event: SyntheticEvent, item: BapsSpeedDialItem) => void) => ReactNode;
  /** The main button was clicked. */
  onClick?: (event: SyntheticEvent) => void;
  onShow?: () => void;
  onHide?: () => void;
}

const PLUS =
  'M7.67742 6.32258V0.677419C7.67742 0.497757 7.60605 0.325452 7.47901 0.198411C7.35197 0.0713707 7.17966 0 7 0C6.82034 0 6.64803 0.0713707 6.52099 0.198411C6.39395 0.325452 6.32258 0.497757 6.32258 0.677419V6.32258H0.677419C0.497757 6.32258 0.325452 6.39395 0.198411 6.52099C0.0713707 6.64803 0 6.82034 0 7C0 7.17966 0.0713707 7.35197 0.198411 7.47901C0.325452 7.60605 0.497757 7.67742 0.677419 7.67742H6.32258V13.3226C6.32492 13.5015 6.39704 13.6725 6.52358 13.799C6.65012 13.9255 6.82106 13.9977 7 14C7.17966 14 7.35197 13.9286 7.47901 13.8016C7.60605 13.6745 7.67742 13.5022 7.67742 13.3226V7.67742H13.3226C13.5022 7.67742 13.6745 7.60605 13.8016 7.47901C13.9286 7.35197 14 7.17966 14 7C13.9977 6.82106 13.9255 6.65012 13.799 6.52358C13.6725 6.39704 13.5015 6.32492 13.3226 6.32258H7.67742Z';

const flow = (d: Direction) =>
  d === 'up' ? 'column-reverse' : d === 'down' ? 'column' : d === 'left' ? 'row-reverse' : d === 'right' ? 'row' : undefined;

/** PrimeNG's placement of action `i` on a circle, half or quarter arc. */
function point(type: string, direction: Direction, radius: number, length: number, i: number): CSSProperties {
  if (type === 'linear') return {};
  const r = radius || length * 20;
  const at = (step: number) => ({
    x: `calc(${r * Math.cos(step * i)}px + var(--item-diff-x, 0px))`,
    y: `calc(${r * Math.sin(step * i)}px + var(--item-diff-y, 0px))`,
  });
  if (type === 'circle') {
    const { x, y } = at((2 * Math.PI) / length);
    return { left: x, top: y };
  }
  if (type === 'semi-circle') {
    const { x, y } = at(Math.PI / (length - 1));
    if (direction === 'up') return { left: x, bottom: y };
    if (direction === 'down') return { left: x, top: y };
    if (direction === 'left') return { right: y, top: x };
    if (direction === 'right') return { left: y, top: x };
  }
  if (type === 'quarter-circle') {
    const { x, y } = at(Math.PI / (2 * (length - 1)));
    if (direction === 'up-left') return { right: x, bottom: y };
    if (direction === 'up-right') return { left: x, bottom: y };
    if (direction === 'down-left') return { right: y, top: x };
    if (direction === 'down-right') return { left: y, top: x };
  }
  return {};
}

/**
 * A floating button that fans out a few related actions in a line or on an
 * arc. Same markup, layout maths and keyboard model as PrimeNG SpeedDial
 * inside baps-speed-dial, styled by speed-dial.css. Place it with `style`
 * inside a positioned container.
 */
export function BapsSpeedDial({
  model = [],
  visible: visibleProp,
  onVisibleChange,
  direction = 'up',
  type = 'linear',
  radius = 0,
  transitionDelay = 30,
  mask = false,
  disabled = false,
  hideOnClickOutside = true,
  rotateAnimation = true,
  showIcon,
  hideIcon,
  buttonClassName,
  buttonStyle,
  maskClassName,
  maskStyle,
  className,
  style,
  tooltipOptions,
  ariaLabel,
  ariaLabelledBy,
  id: idProp,
  brand = 'mybky',
  icon,
  button,
  item: renderItem,
  onClick,
  onShow,
  onHide,
}: BapsSpeedDialProps): ReactElement {
  const autoId = useId();
  const id = idProp ?? `pn_id_${autoId.replace(/[^a-zA-Z0-9]/g, '')}`;
  const [own, setOwn] = useState(false);
  const visible = visibleProp ?? own;
  // PrimeNG starts at null and parks at -1 after a blur: the two differ on
  // the first Up from the button, which does nothing until a blur happened.
  const [focusedId, setFocusedId] = useState<string | null | -1>(null);
  const [focused, setFocused] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const itemClicked = useRef(false);
  const live = useRef({ visible, focusedId });
  live.current = { visible, focusedId };

  const setVisible = (v: boolean) => {
    if (visibleProp === undefined) setOwn(v);
    onVisibleChange?.(v);
    (v ? onShow : onHide)?.();
  };

  const toggle = (event: SyntheticEvent) => {
    setVisible(!live.current.visible);
    onClick?.(event);
    itemClicked.current = true;
  };

  const run = (event: SyntheticEvent, item: BapsSpeedDialItem) => {
    item.command?.({ originalEvent: event, item });
    setVisible(false);
    itemClicked.current = true;
  };

  // Outside click closes; a click that came from the dial itself does not.
  useEffect(() => {
    if (!visible || !hideOnClickOutside) return;
    // PrimeNG binds inside the opening click, which then clears the flag; here
    // that click is already over.
    itemClicked.current = false;
    const onDoc = (e: MouseEvent) => {
      const c = container.current;
      if (live.current.visible && c && !(c === e.target || c.contains(e.target as Node) || itemClicked.current)) setVisible(false);
      itemClicked.current = false;
    };
    document.addEventListener('click', onDoc);
    return () => document.removeEventListener('click', onDoc);
  });

  const ids = () => [...(list.current?.querySelectorAll<HTMLElement>('.p-speeddial-item') ?? [])].map((li) => li.id);
  const next = (cur: string | null | -1) => {
    const all = ids();
    const at = all.indexOf(cur as string);
    return all[cur === -1 ? 0 : at + 1];
  };
  const prev = (cur: string | null | -1) => {
    const all = ids();
    const at = all.indexOf(cur as string);
    return all[cur === -1 ? all.length - 1 : at - 1];
  };
  const move = (e: ReactKeyboardEvent, to: string | undefined) => {
    if (to) {
      live.current.focusedId = to;
      setFocusedId(to);
    }
    e.preventDefault();
  };
  const goNext = (e: ReactKeyboardEvent) => move(e, next(live.current.focusedId));
  const goPrev = (e: ReactKeyboardEvent) => move(e, prev(live.current.focusedId));
  const focusButton = () => container.current?.querySelector<HTMLElement>('button')?.focus();
  const blur = () => {
    setFocused(false);
    queueMicrotask(() => setFocusedId(-1));
  };

  const LEFT_NEXT = ['left', 'up-right', 'down-left'];

  const onListKeyDown = (e: ReactKeyboardEvent<HTMLUListElement>) => {
    switch (e.code) {
      case 'ArrowDown':
        return direction === 'down' ? goNext(e) : goPrev(e);
      case 'ArrowUp':
        return direction === 'down' ? goPrev(e) : goNext(e);
      case 'ArrowLeft':
        return LEFT_NEXT.includes(direction) ? goNext(e) : goPrev(e);
      case 'ArrowRight':
        return LEFT_NEXT.includes(direction) ? goPrev(e) : goNext(e);
      case 'Home':
        e.preventDefault();
        live.current.focusedId = -1;
        return goNext(e);
      case 'End':
        e.preventDefault();
        live.current.focusedId = -1;
        return goPrev(e);
      case 'Enter':
      case 'Space': {
        const at = ids().indexOf(live.current.focusedId as string);
        if (at !== -1 && model[at]) run(e, model[at]);
        blur();
        focusButton();
        return;
      }
      case 'Escape':
        setVisible(false);
        focusButton();
        return;
    }
  };

  const onTogglerKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    const open = (step: (cur: string | null | -1) => string | undefined) => {
      setFocused(true);
      list.current?.focus();
      setVisible(true);
      move(e, step(live.current.focusedId));
    };
    if (e.code === 'ArrowDown' || e.code === 'ArrowLeft') open(next);
    else if (e.code === 'ArrowUp' || e.code === 'ArrowRight') open(prev);
    else if (e.code === 'Escape') {
      setVisible(false);
      focusButton();
    }
  };

  const iconClass = !visible && showIcon ? showIcon : visible && hideIcon ? hideIcon : showIcon;
  const activeId = focusedId === -1 ? null : focusedId;

  const action = (it: BapsSpeedDialItem) => {
    const btn = (
      <button
        type="button"
        className="p-speeddial-action p-button-icon-only p-button p-component p-button-secondary p-button-rounded p-button-sm"
        role="menuitem"
        disabled={it.disabled}
        aria-label={it.label}
        tabIndex={it.disabled || !visible ? undefined : Number(it.tabindex ?? 0)}
        onClick={(e) => run(e, it)}
        onKeyDown={(e) => e.key === 'Enter' && run(e, it)}
      >
        {it.icon && <span className={`${it.icon} p-button-icon`} />}
      </button>
    );
    const tip = it.tooltipOptions ?? (tooltipOptions ? { ...tooltipOptions, tooltipLabel: it.label } : undefined);
    return tip?.tooltipLabel ? (
      <BapsTooltip content={tip.tooltipLabel} tooltipPosition={tip.tooltipPosition ?? 'right'} brand={brand}>
        {btn}
      </BapsTooltip>
    ) : (
      btn
    );
  };

  return (
    <>
      <div
        ref={container}
        className={[
          `p-speeddial p-component p-speeddial-${type}`,
          type !== 'circle' && `p-speeddial-direction-${direction}`,
          visible && 'p-speeddial-open',
          disabled && 'p-disabled',
          brand === 'sampark' && 'baps-sampark',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        style={{
          ...style,
          alignItems: direction === 'up' || direction === 'down' ? 'center' : undefined,
          justifyContent: direction === 'left' || direction === 'right' ? 'center' : undefined,
          flexDirection: flow(direction),
        }}
      >
        {button ? (
          button(toggle)
        ) : (
          <button
            type="button"
            className={[
              'p-button-rounded p-speeddial-button p-button p-component p-button-icon-only',
              rotateAnimation && !hideIcon && 'p-speeddial-rotate',
              buttonClassName,
            ]
              .filter(Boolean)
              .join(' ')}
            style={buttonStyle}
            disabled={disabled}
            aria-expanded={visible}
            aria-haspopup
            aria-controls={`${id}_list`}
            aria-label={ariaLabel}
            aria-labelledby={ariaLabelledBy}
            onClick={toggle}
            onKeyDown={onTogglerKeyDown}
          >
            {iconClass ? (
              <span className={`p-button-icon ${iconClass}`} aria-hidden="true" />
            ) : (
              icon ?? (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="p-icon p-button-icon" aria-hidden="true">
                  <path d={PLUS} fill="currentColor" />
                </svg>
              )
            )}
          </button>
        )}
        <ul
          ref={list}
          className="p-speeddial-list"
          role="menu"
          id={`${id}_list`}
          tabIndex={-1}
          aria-activedescendant={focused ? (activeId ?? undefined) : undefined}
          style={{ flexDirection: flow(direction) }}
          onFocus={(e) => e.target === e.currentTarget && setFocused(true)}
          onBlur={blur}
          onKeyDown={onListKeyDown}
        >
          {model.map((it, i) => {
            const liId = `${id}_${i}`;
            return (
              <li
                key={liId}
                id={liId}
                // The default action button is the menuitem; a second one on the
                // <li> would nest items. A custom renderItem keeps it on the <li>.
                role={renderItem ? 'menuitem' : 'none'}
                data-p-active={activeId === liId}
                className={['p-speeddial-item', it.visible === false && 'p-hidden', activeId === liId && 'p-focus'].filter(Boolean).join(' ')}
                style={{
                  transitionDelay: `${(visible ? i : model.length - i - 1) * transitionDelay}ms`,
                  ...point(type, direction, radius, model.length, i),
                }}
              >
                {renderItem ? renderItem(it, i, run) : action(it)}
              </li>
            );
          })}
        </ul>
      </div>
      {mask && visible && (
        <div className={['p-speeddial-mask p-overlay-mask', maskClassName].filter(Boolean).join(' ')} style={maskStyle} />
      )}
    </>
  );
}
