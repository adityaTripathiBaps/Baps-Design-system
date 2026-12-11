'use client';

import {
  createElement,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FocusEvent,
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

export interface BapsAutocompleteCompleteEvent {
  query: string;
  event: SyntheticEvent;
}

export type BapsAutocompleteProps<Item = string> = AccessibleName & {
  /** The matches to show; set them from `onComplete`. */
  suggestions: readonly Item[];
  /** Ask for matches. Fires `delay` ms after the last keystroke, or at once from the dropdown button. */
  onComplete?: (event: BapsAutocompleteCompleteEvent) => void;
  /** The picked item, or the typed text while nothing is picked. */
  value?: NoInfer<Item> | string | null;
  defaultValue?: NoInfer<Item> | string | null;
  onValueChange?: (value: NoInfer<Item> | string | null, event: SyntheticEvent) => void;
  onSelect?: (item: NoInfer<Item>, event: SyntheticEvent) => void;
  onClear?: () => void;
  /** Field of an object item to show. Omit for string items. */
  optionLabel?: string;
  /** Field marking an item disabled. */
  optionDisabled?: string;
  /** Suggestions are groups: `optionGroupLabel` names them, `optionGroupChildren` holds their items. */
  group?: boolean;
  optionGroupLabel?: string;
  optionGroupChildren?: string;
  /** A button that opens the panel with every suggestion. */
  dropdown?: boolean;
  /** 'blank' asks with an empty query; 'current' with the typed text. */
  dropdownMode?: 'blank' | 'current';
  dropdownAriaLabel?: string;
  /** Clear the field on blur unless the text matches a suggestion. */
  forceSelection?: boolean;
  minQueryLength?: number;
  /** Milliseconds after the last keystroke before `onComplete`. */
  delay?: number;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  invalid?: boolean;
  showClear?: boolean;
  fluid?: boolean;
  size?: 'small' | 'large';
  variant?: 'outlined' | 'filled';
  inputId?: string;
  name?: string;
  maxLength?: number;
  showEmptyMessage?: boolean;
  emptyMessage?: ReactNode;
  scrollHeight?: string;
  renderItem?: (item: NoInfer<Item>, state: { active: boolean; index: number }) => ReactNode;
  renderGroup?: (group: unknown) => ReactNode;
  /** Content above and below the list, inside the panel. */
  header?: ReactNode;
  footer?: ReactNode;
  /** Highlight the first option as the panel opens. */
  autoOptionFocus?: boolean;
  /** Arrow keys pick the option they move to. */
  selectOnFocus?: boolean;
  /** The pointer moves the highlight. Default true. */
  focusOnHover?: boolean;
  appendTo?: BapsPortalTarget;
  panelClassName?: string;
  className?: string;
  brand?: 'mybky' | 'sampark';
};

const field = (item: unknown, key: string | undefined): unknown =>
  key && item !== null && typeof item === 'object'
    ? (item as Record<string, unknown>)[key]
    : item;

const join = (...names: Array<string | false | null | undefined>) =>
  names.filter(Boolean).join(' ');

/** PrimeNG's ChevronDownIcon, the dropdown button's glyph. */
const CHEVRON = (
  <svg className="p-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" focusable="false">
    <path
      d="M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z"
      fill="currentColor"
    />
  </svg>
);

/** PrimeNG's TimesIcon, the clear control's glyph. */
const TIMES = (
  <svg className="p-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" focusable="false">
    <path
      d="M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z"
      fill="currentColor"
    />
  </svg>
);

/**
 * PrimeNG AutoComplete's markup and behaviour, styled by autocomplete.css:
 * a combobox input that asks `onComplete` for matches as people type, and a
 * listbox panel of `suggestions` portalled to <body>. Arrow keys move,
 * Enter picks, Escape closes. The consumer filters.
 */
export function BapsAutocomplete<Item = string>({
  suggestions,
  onComplete,
  value: controlled,
  defaultValue = null,
  onValueChange,
  onSelect,
  onClear,
  optionLabel,
  optionDisabled,
  group = false,
  optionGroupLabel,
  optionGroupChildren,
  dropdown = false,
  dropdownMode = 'blank',
  dropdownAriaLabel,
  forceSelection = false,
  minQueryLength = 1,
  delay = 300,
  placeholder,
  disabled = false,
  readOnly = false,
  invalid = false,
  showClear = false,
  fluid = false,
  size,
  variant,
  inputId,
  name,
  maxLength,
  showEmptyMessage = true,
  emptyMessage = 'No results found',
  scrollHeight = '200px',
  renderItem,
  renderGroup,
  header,
  footer,
  autoOptionFocus = false,
  selectOnFocus = false,
  focusOnHover = true,
  appendTo = 'body',
  panelClassName,
  className,
  brand = 'mybky',
  ariaLabel,
  ariaLabelledBy,
}: BapsAutocompleteProps<Item>): ReactElement {
  const id = useId();
  const listId = `${id}-list`;
  const [internal, setInternal] = useState<Item | string | null>(defaultValue);
  const value = controlled === undefined ? internal : controlled;
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const [active, setActive] = useState(-1);
  const searching = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const overlay = useAnchoredOverlay({ open, setOpen, triggerRef: rootRef, overlayRef, appendTo });

  const labelOf = (item: unknown) => String(field(item, optionLabel) ?? '');
  const text = value === null || value === undefined ? '' : typeof value === 'string' ? value : labelOf(value);

  /** Groups and options in display order; `index` counts options only. */
  const rows = useMemo(() => {
    const out: Array<{ group: unknown } | { item: Item; index: number }> = [];
    let index = 0;
    for (const entry of suggestions) {
      if (group) {
        out.push({ group: entry });
        const children = field(entry, optionGroupChildren);
        if (Array.isArray(children)) for (const item of children as Item[]) out.push({ item, index: index++ });
      } else out.push({ item: entry, index: index++ });
    }
    return out;
  }, [suggestions, group, optionGroupChildren]);
  const options = rows.flatMap((row) => ('item' in row ? [row.item] : []));
  const isDisabled = (item: Item) => !!(optionDisabled && field(item, optionDisabled));

  // Suggestions answer a search: show them (or the empty message) if the field still has focus.
  useEffect(() => {
    if (!searching.current) return;
    searching.current = false;
    setActive(autoOptionFocus ? firstEnabled() : -1);
    if (document.activeElement === inputRef.current && (suggestions.length > 0 || showEmptyMessage)) {
      setOpen(true);
    } else setOpen(false);
  }, [suggestions, showEmptyMessage]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const commit = (next: Item | string | null, event: SyntheticEvent) => {
    if (controlled === undefined) setInternal(next);
    onValueChange?.(next, event);
  };

  const search = (query: string, event: SyntheticEvent) => {
    searching.current = true;
    onComplete?.({ query, event });
  };

  const pick = (item: Item, event: SyntheticEvent) => {
    if (isDisabled(item)) return;
    commit(item, event);
    onSelect?.(item, event);
    setOpen(false);
    inputRef.current?.focus();
  };

  const firstEnabled = () => options.findIndex((item) => !isDisabled(item));

  const move = (step: 1 | -1, event: SyntheticEvent) => {
    if (!options.length) return;
    let next = active;
    for (let i = 0; i < options.length; i++) {
      next = next < 0 ? (step === 1 ? 0 : options.length - 1) : (next + step + options.length) % options.length;
      const candidate = options[next];
      if (candidate !== undefined && !isDisabled(candidate)) break;
    }
    setActive(next);
    const item = options[next];
    if (selectOnFocus && item !== undefined && !isDisabled(item)) commit(item, event);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        if (options.length) setOpen(true);
        return;
      }
      move(event.key === 'ArrowDown' ? 1 : -1, event);
    } else if (event.key === 'Enter' && open) {
      event.preventDefault();
      const item = options[active];
      if (item !== undefined) pick(item, event);
      else setOpen(false);
    } else if (event.key === 'Escape' && open) {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === 'Tab' && open) {
      setOpen(false);
    }
  };

  const onBlur = (event: FocusEvent<HTMLInputElement>) => {
    setFocused(false);
    if (!forceSelection || typeof value !== 'string' || value === '') return;
    const match = options.find((item) => labelOf(item) === value);
    commit(match ?? null, event);
  };

  const filled = text !== '';
  const activeId = open && active >= 0 ? `${id}-option-${active}` : undefined;

  const panel =
    open && overlay.portalTarget
      ? createPortal(
          <div
            ref={overlayRef}
            className={join(
              'p-autocomplete-overlay p-component p-component-overlay',
              brand === 'sampark' && 'baps-ds-sampark',
              panelClassName,
            )}
            style={{ ...overlay.positionStyle, zIndex: 1001 }}
            onPointerDown={(event) => event.preventDefault()}
          >
            {header}
            <div className="p-autocomplete-list-container" style={{ maxHeight: scrollHeight }}>
              <ul role="listbox" className="p-autocomplete-list" id={listId} aria-label="Option List">
                {rows.map((row, i) =>
                  'group' in row ? (
                    <li key={`g${i}`} className="p-autocomplete-option-group" role="option" aria-selected={false}>
                      {renderGroup?.(row.group) ?? <span>{String(field(row.group, optionGroupLabel) ?? '')}</span>}
                    </li>
                  ) : (
                    <li
                      key={`o${i}`}
                      id={`${id}-option-${row.index}`}
                      role="option"
                      className={join(
                        'p-autocomplete-option',
                        row.index === active && 'p-focus',
                        Object.is(row.item, value) && 'p-autocomplete-option-selected',
                        isDisabled(row.item) && 'p-disabled',
                      )}
                      aria-label={labelOf(row.item)}
                      aria-selected={Object.is(row.item, value)}
                      aria-disabled={isDisabled(row.item)}
                      aria-setsize={options.length}
                      aria-posinset={row.index + 1}
                      onPointerMove={() => focusOnHover && !isDisabled(row.item) && setActive(row.index)}
                      onClick={(event) => pick(row.item, event)}
                    >
                      {renderItem?.(row.item, { active: row.index === active, index: row.index }) ?? (
                        <span>{labelOf(row.item)}</span>
                      )}
                    </li>
                  ),
                )}
                {options.length === 0 && showEmptyMessage && (
                  <li className="p-autocomplete-empty-message" role="option" aria-selected={false}>
                    {emptyMessage}
                  </li>
                )}
              </ul>
            </div>
            {footer}
          </div>,
          overlay.portalTarget,
        )
      : null;

  return createElement(
    'baps-autocomplete',
    { className: join(brand === 'sampark' && 'baps-sampark', className) || undefined },
    <div
      ref={rootRef}
      className={join(
        'p-autocomplete p-component p-inputwrapper',
        fluid && 'p-autocomplete-fluid',
        focused && 'p-focus p-inputwrapper-focus',
        filled && 'p-inputwrapper-filled',
        open && 'p-autocomplete-open',
      )}
      style={{ position: 'relative' }}
    >
      <input
        ref={inputRef}
        id={inputId}
        name={name}
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={activeId}
        aria-invalid={invalid || undefined}
        autoComplete="off"
        className={join(
          'p-autocomplete-input p-component p-inputtext',
          filled && 'p-filled',
          invalid && 'p-invalid',
          variant === 'filled' && 'p-variant-filled',
          size === 'small' && 'p-inputtext-sm',
          size === 'large' && 'p-inputtext-lg',
          fluid && 'p-inputtext-fluid',
        )}
        value={text}
        placeholder={placeholder}
        disabled={disabled}
        readOnly={readOnly}
        maxLength={maxLength}
        onChange={(event) => {
          const query = event.currentTarget.value;
          commit(query, event);
          if (timer.current) clearTimeout(timer.current);
          if (query.length === 0) {
            setOpen(false);
            onClear?.();
          } else if (query.length >= minQueryLength) {
            timer.current = setTimeout(() => search(query, event), delay);
          }
        }}
        onKeyDown={onKeyDown}
        onFocus={() => setFocused(true)}
        onBlur={onBlur}
      />
      {showClear && filled && !disabled && (
        <button
          type="button"
          className="p-autocomplete-clear-icon baps-selection-clear"
          aria-label="Clear"
          onClick={(event) => {
            commit(null, event);
            setOpen(false);
            onClear?.();
            inputRef.current?.focus();
          }}
        >
          {TIMES}
        </button>
      )}
      {dropdown && (
        <button
          type="button"
          className="p-autocomplete-dropdown"
          aria-label={dropdownAriaLabel ?? 'Show suggestions'}
          disabled={disabled}
          onClick={(event) => {
            inputRef.current?.focus();
            search(dropdownMode === 'blank' ? '' : text, event);
          }}
        >
          {CHEVRON}
        </button>
      )}
      {panel}
    </div>,
  );
}

BapsAutocomplete.displayName = 'BapsAutocomplete';
