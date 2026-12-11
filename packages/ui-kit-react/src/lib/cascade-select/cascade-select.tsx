'use client';

import {
  createElement,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
  type SyntheticEvent,
} from 'react';
import { createPortal } from 'react-dom';
import { type BapsPortalTarget, useAnchoredOverlay } from '../internal/overlay.js';

type AccessibleName =
  | { ariaLabel: string; ariaLabelledBy?: string }
  | { ariaLabel?: undefined; ariaLabelledBy: string };

export type BapsCascadeSelectProps<Option = unknown> = AccessibleName & {
  /** The top level of the tree. */
  options: readonly Option[];
  /** Field shown for a leaf option. */
  optionLabel?: string;
  /** Field picked as the value of a leaf. Omit to pick the option itself. */
  optionValue?: string;
  /** Field shown for a group. */
  optionGroupLabel?: string;
  /** Field holding each level's children: one name per level, or one for all. */
  optionGroupChildren: string | readonly string[];
  /** Field marking an option disabled. */
  optionDisabled?: string;
  value?: unknown;
  defaultValue?: unknown;
  onValueChange?: (value: unknown, event: SyntheticEvent) => void;
  /** A group opened. */
  onGroupChange?: (group: NoInfer<Option>, event: SyntheticEvent) => void;
  onClear?: () => void;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  showClear?: boolean;
  /** Swap the chevron for a spinner and ignore clicks. */
  loading?: boolean;
  fluid?: boolean;
  size?: 'small' | 'large';
  variant?: 'outlined' | 'filled';
  inputId?: string;
  tabIndex?: number;
  /** Below this width the levels stack inline instead of flying out. */
  breakpoint?: string;
  /** Option row content. `level` is 0 for the top list. */
  renderOption?: (option: NoInfer<Option>, state: { level: number }) => ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  /** The pointer moves the highlight and opens groups. Default true. */
  focusOnHover?: boolean;
  appendTo?: BapsPortalTarget;
  panelClassName?: string;
  className?: string;
  brand?: 'mybky' | 'sampark';
};

const field = (item: unknown, key: string | undefined): unknown =>
  key && item !== null && typeof item === 'object' ? (item as Record<string, unknown>)[key] : item;

/** PrimeNG compares values deeply, so a value rebuilt from data still matches its option. */
// ponytail: JSON compare is key-order sensitive; a real deep-equal if consumers hit that.
const same = (a: unknown, b: unknown) =>
  Object.is(a, b) || (typeof a === 'object' && typeof b === 'object' && a !== null && b !== null && JSON.stringify(a) === JSON.stringify(b));

const join = (...names: Array<string | false | null | undefined>) => names.filter(Boolean).join(' ');

const svg = (className: string, d: string) => (
  <svg className={className} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" focusable="false">
    <path d={d} fill="currentColor" />
  </svg>
);

/** PrimeNG's ChevronDownIcon, TimesIcon, AngleRightIcon and SpinnerIcon. */
const CHEVRON_D =
  'M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z';
const TIMES_D =
  'M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z';
const ANGLE_D =
  'M5.25 11.1728C5.14929 11.1694 5.05033 11.1455 4.9592 11.1025C4.86806 11.0595 4.78666 10.9984 4.72 10.9228C4.57955 10.7822 4.50066 10.5916 4.50066 10.3928C4.50066 10.1941 4.57955 10.0035 4.72 9.86283L7.72 6.86283L4.72 3.86283C4.66067 3.71882 4.64765 3.55991 4.68275 3.40816C4.71785 3.25642 4.79932 3.11936 4.91585 3.01602C5.03238 2.91268 5.17819 2.84819 5.33305 2.83149C5.4879 2.81479 5.64411 2.84671 5.78 2.92283L9.28 6.42283C9.42045 6.56346 9.49934 6.75408 9.49934 6.95283C9.49934 7.15158 9.42045 7.34221 9.28 7.48283L5.78 10.9228C5.71333 10.9984 5.63193 11.0595 5.5408 11.1025C5.44966 11.1455 5.35071 11.1694 5.25 11.1728Z';
const SPINNER_D =
  'M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z';

/** Index path from the top list, e.g. [2, 0, 1]. */
type Path = readonly number[];
const keyOf = (path: Path) => path.join('_');
/** `path` is `outer` or one of its ancestors. */
const within = (outer: Path, path: Path) => outer.length >= path.length && path.every((p, i) => outer[i] === p);

/**
 * PrimeNG CascadeSelect's markup and behaviour, styled by cascade-select.css:
 * a combobox that opens a tree of nested lists portalled to <body>. Groups
 * fly out to the right, or stack inline below `breakpoint`. Arrow keys move
 * within a level, Right / Left enter and leave a group, Enter picks a leaf.
 */
export function BapsCascadeSelect<Option = unknown>({
  options,
  optionLabel,
  optionValue,
  optionGroupLabel,
  optionGroupChildren,
  optionDisabled,
  value: controlled,
  defaultValue = null,
  onValueChange,
  onGroupChange,
  onClear,
  placeholder,
  disabled = false,
  invalid = false,
  showClear = false,
  loading = false,
  fluid = false,
  size,
  variant,
  inputId,
  tabIndex = 0,
  breakpoint = '960px',
  renderOption,
  header,
  footer,
  focusOnHover = true,
  appendTo = 'body',
  panelClassName,
  className,
  brand = 'mybky',
  ariaLabel,
  ariaLabelledBy,
}: BapsCascadeSelectProps<Option>): ReactElement {
  const id = useId();
  const [internal, setInternal] = useState<unknown>(defaultValue);
  const value = controlled === undefined ? internal : controlled;
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  /** The expanded groups, outermost first, as the path of the deepest one. */
  const [expanded, setExpanded] = useState<Path>([]);
  const [active, setActive] = useState<Path | null>(null);
  const [mobile, setMobile] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const overlay = useAnchoredOverlay({ open, setOpen, triggerRef: rootRef, overlayRef, appendTo });

  useEffect(() => {
    const query = window.matchMedia(`(max-width: ${breakpoint})`);
    const sync = () => setMobile(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, [breakpoint]);

  useEffect(() => {
    if (!open) {
      setExpanded([]);
      setActive(null);
    }
  }, [open]);

  const childKey = (level: number) =>
    typeof optionGroupChildren === 'string' ? optionGroupChildren : optionGroupChildren[level];
  const childrenOf = (option: unknown, level: number): unknown[] | null => {
    const children = field(option, childKey(level));
    return Array.isArray(children) ? children : null;
  };
  const listAt = (parent: Path): readonly unknown[] => {
    let list: readonly unknown[] = options;
    parent.forEach((index, level) => {
      list = childrenOf(list[index], level) ?? [];
    });
    return list;
  };
  const optionAt = (path: Path) => listAt(path.slice(0, -1))[path[path.length - 1] ?? -1];
  const isGroup = (path: Path) => childrenOf(optionAt(path), path.length - 1) !== null;
  const isDisabled = (option: unknown) => !!(optionDisabled && field(option, optionDisabled));
  const labelOf = (option: unknown, group: boolean) => String(field(option, group ? optionGroupLabel : optionLabel) ?? '');
  const valueOf = (option: unknown) => (optionValue ? field(option, optionValue) : option);

  /** The leaf whose value is the current value, for the label. */
  const findSelected = (list: readonly unknown[], level: number): unknown => {
    for (const option of list) {
      const children = childrenOf(option, level);
      const hit = children ? findSelected(children, level + 1) : same(valueOf(option), value) ? option : undefined;
      if (hit !== undefined) return hit;
    }
    return undefined;
  };
  const selected = value === null || value === undefined ? undefined : findSelected(options, 0);
  const label = selected !== undefined ? labelOf(selected, false) : (placeholder ?? '');
  const filled = selected !== undefined;

  const commit = (next: unknown, event: SyntheticEvent) => {
    if (controlled === undefined) setInternal(next);
    onValueChange?.(next, event);
  };

  const enterGroup = (path: Path, event: SyntheticEvent) => {
    setExpanded(path);
    onGroupChange?.(optionAt(path) as Option, event);
  };

  const choose = (path: Path, event: SyntheticEvent) => {
    const option = optionAt(path);
    if (isDisabled(option)) return;
    setActive(path);
    if (isGroup(path)) {
      // A second click on an open group folds it.
      if (within(expanded, path)) setExpanded(path.slice(0, -1));
      else enterGroup(path, event);
      return;
    }
    commit(valueOf(option), event);
    setOpen(false);
    inputRef.current?.focus();
  };

  /** Next enabled sibling of `path` in direction `step`, wrapping. */
  const sibling = (path: Path, step: 1 | -1 | 'first' | 'last'): Path | null => {
    const parent = path.slice(0, -1);
    const list = listAt(parent);
    if (!list.length) return null;
    let index = step === 'first' ? -1 : step === 'last' ? list.length : (path[path.length - 1] ?? -1);
    const dir = step === 'first' || step === 1 ? 1 : -1;
    for (let i = 0; i < list.length; i++) {
      index = (index + dir + list.length) % list.length;
      if (!isDisabled(list[index])) return [...parent, index];
    }
    return null;
  };

  const focusPath = (path: Path | null) => {
    if (!path) return;
    setActive(path);
    // Keep the levels above the highlight open; drop anything deeper.
    setExpanded(path.slice(0, -1));
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (disabled || loading) return;
    const current = active ?? [];
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp':
        event.preventDefault();
        if (!open) {
          setOpen(true);
          return;
        }
        focusPath(active ? sibling(active, event.key === 'ArrowDown' ? 1 : -1) : sibling([0], event.key === 'ArrowDown' ? 'first' : 'last'));
        return;
      case 'Home':
      case 'End':
        event.preventDefault();
        setOpen(true);
        focusPath(sibling(active ?? [0], event.key === 'Home' ? 'first' : 'last'));
        return;
      case 'ArrowRight':
        if (!open || !active || !isGroup(active)) return;
        event.preventDefault();
        enterGroup(active, event);
        setActive(sibling([...active, -1], 'first'));
        return;
      case 'ArrowLeft':
        if (!open || current.length < 2) return;
        event.preventDefault();
        focusPath(current.slice(0, -1));
        return;
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (!open) setOpen(true);
        else if (active) {
          if (isGroup(active)) {
            enterGroup(active, event);
            setActive(sibling([...active, -1], 'first'));
          } else choose(active, event);
        }
        return;
      case 'Escape':
        if (open) {
          event.preventDefault();
          setOpen(false);
        }
        return;
      case 'Tab':
        if (open) setOpen(false);
        return;
      case 'Backspace':
        if (filled && showClear) clear(event);
        return;
    }
  };

  const clear = (event: SyntheticEvent) => {
    commit(null, event);
    setOpen(false);
    onClear?.();
    inputRef.current?.focus();
  };

  const treeId = `${id}_tree`;
  const activeId = open && active ? `${id}_${keyOf(active)}` : undefined;

  const renderList = (parent: Path): ReactNode => {
    const list = listAt(parent);
    const level = parent.length;
    return list.map((option, index) => {
      const path = [...parent, index];
      const group = childrenOf(option, level) !== null;
      const isActive = group && within(expanded, path);
      const isSelected = !group && Object.is(option, selected);
      const label = labelOf(option, group);
      return (
        <li
          key={index}
          id={`${id}_${keyOf(path)}`}
          role="treeitem"
          aria-level={level + 1}
          aria-setsize={list.length}
          aria-posinset={index + 1}
          aria-label={label}
          aria-selected={group ? undefined : isSelected}
          aria-expanded={group ? isActive : undefined}
          aria-disabled={isDisabled(option) || undefined}
          className={join(
            'p-cascadeselect-option',
            group && 'p-cascadeselect-option-group',
            isActive && 'p-cascadeselect-option-active',
            isSelected && 'p-cascadeselect-option-selected',
            active && keyOf(active) === keyOf(path) && 'p-focus',
            isDisabled(option) && 'p-disabled',
          )}
        >
          <div
            className="p-cascadeselect-option-content"
            onClick={(event) => choose(path, event)}
            onPointerMove={(event) => {
              if (!focusOnHover || isDisabled(option) || (active && keyOf(active) === keyOf(path))) return;
              setActive(path);
              // Desktop flyouts follow the pointer; the stacked mobile list waits for a click.
              if (!mobile) {
                if (group) enterGroup(path, event);
                else setExpanded(parent);
              }
            }}
          >
            {renderOption?.(option as Option, { level }) ?? <span className="p-cascadeselect-option-text">{label}</span>}
            {group && <span className="p-cascadeselect-group-icon">{svg('p-icon', ANGLE_D)}</span>}
          </div>
          {isActive && (
            <ul role="group" className="p-cascadeselect-list p-cascadeselect-option-list p-cascadeselect-overlay">
              {renderList(path)}
            </ul>
          )}
        </li>
      );
    });
  };

  const panel =
    open && overlay.portalTarget
      ? createPortal(
          <div
            ref={overlayRef}
            className={join(
              'p-cascadeselect-overlay p-component-overlay p-component',
              mobile && 'p-cascadeselect-mobile-active',
              brand === 'sampark' && 'baps-ds-sampark',
              panelClassName,
            )}
            style={{ ...overlay.positionStyle, zIndex: 1001 }}
            onPointerDown={(event) => event.preventDefault()}
          >
            {header}
            <div className="p-cascadeselect-list-container">
              <ul id={treeId} role="tree" aria-orientation="horizontal" className="p-cascadeselect-list">
                {renderList([])}
              </ul>
            </div>
            {footer}
          </div>,
          overlay.portalTarget,
        )
      : null;

  return createElement(
    'baps-cascade-select',
    { className: join(brand === 'sampark' && 'baps-sampark', className) || undefined },
    <div
      ref={rootRef}
      className={join(
        'p-cascadeselect p-component p-inputwrapper',
        showClear && !disabled && 'p-cascadeselect-clearable',
        mobile && 'p-cascadeselect-mobile',
        disabled && 'p-disabled',
        invalid && 'p-invalid',
        focused && 'p-focus',
        filled && 'p-inputwrapper-filled',
        variant === 'filled' && 'p-variant-filled',
        (focused || open) && 'p-inputwrapper-focus',
        open && 'p-cascadeselect-open',
        fluid && 'p-cascadeselect-fluid',
        size === 'small' && 'p-cascadeselect-sm p-inputfield-sm',
        size === 'large' && 'p-cascadeselect-lg p-inputfield-lg',
      )}
      onClick={(event) => {
        if (disabled || loading || overlayRef.current?.contains(event.target as Node)) return;
        if ((event.target as Element).closest('.p-cascadeselect-clear-icon')) return;
        setOpen(!open);
        inputRef.current?.focus();
      }}
    >
      <div className="p-hidden-accessible">
        <input
          ref={inputRef}
          id={inputId}
          readOnly
          type="text"
          role="combobox"
          disabled={disabled}
          placeholder={placeholder}
          tabIndex={disabled ? -1 : tabIndex}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-haspopup="tree"
          aria-expanded={open}
          aria-controls={open ? treeId : undefined}
          aria-activedescendant={focused ? activeId : undefined}
          aria-invalid={invalid || undefined}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onKeyDown={onKeyDown}
        />
      </div>
      <span className={join('p-cascadeselect-label', !filled && 'p-placeholder')}>{label}</span>
      {filled && !disabled && showClear && (
        <button type="button" className="p-cascadeselect-clear-icon baps-selection-clear" aria-label="Clear" onClick={clear}>
          {svg('p-icon', TIMES_D)}
        </button>
      )}
      <div className="p-cascadeselect-dropdown" aria-hidden="true">
        {loading
          ? svg('p-cascadeselect-loading-icon p-icon', SPINNER_D)
          : svg('p-cascadeselect-dropdown-icon p-icon', CHEVRON_D)}
      </div>
      {panel}
    </div>,
  );
}

BapsCascadeSelect.displayName = 'BapsCascadeSelect';
