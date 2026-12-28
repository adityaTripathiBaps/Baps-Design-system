'use client';

import {
  createElement,
  Fragment,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
  type SyntheticEvent,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { BapsIcon } from '../icon/icon.js';
import {
  filterOptions,
  flattenCollection,
  findEdgeEnabledIndex,
  findEnabledIndex,
  getOptionText,
  type BapsCollectionOption,
  type BapsCollectionGroup,
} from '../internal/collection.js';
import {
  type BapsPortalTarget,
  useAnchoredOverlay,
} from '../internal/overlay.js';

export type BapsSelectBrand = 'mybky' | 'sampark';
export type BapsSelectSize = 'small' | 'large';
export type BapsSelectOption<Value> = BapsCollectionOption<Value>;
export type BapsSelectGroup<Value> = BapsCollectionGroup<Value>;
export type BapsSelectItem<Value> =
  BapsSelectOption<Value> | BapsSelectGroup<Value>;

type BapsSelectNativeProps = Omit<
  HTMLAttributes<HTMLElement>,
  'aria-label' | 'aria-labelledby' | 'children' | 'defaultValue' | 'onChange'
>;

type BapsSelectAccessibleName =
  | { ariaLabel: string; ariaLabelledBy?: string }
  | { ariaLabel?: undefined; ariaLabelledBy: string };

export type BapsSelectProps<Value = string> = BapsSelectNativeProps &
  BapsSelectAccessibleName & {
    options: readonly BapsSelectItem<Value>[];
    value?: Value | null;
    defaultValue?: Value | null;
    onValueChange?: (
      value: Value | null,
      event: SyntheticEvent<HTMLElement>,
    ) => void;
    onOpenChange?: (open: boolean) => void;
    onFilterChange?: (
      query: string,
      event: SyntheticEvent<HTMLInputElement>,
    ) => void;
    renderOption?: (
      option: BapsSelectOption<Value>,
      state: { active: boolean; selected: boolean },
    ) => ReactNode;
    placeholder?: string;
    filter?: boolean;
    filterPlaceholder?: string;
    emptyMessage?: ReactNode;
    /**
     * Content under the list, inside the panel, as Angular's
     * pTemplate="footer". Wrap actions in .baps-select-footer for Untitled's
     * footer row.
     */
    footer?: ReactNode;
    showClear?: boolean;
    /** A check at the end of the selected option (Untitled Check=True). */
    checkmark?: boolean;
    /** Swaps the dropdown chevron for a spinning loading icon. */
    loading?: boolean;
    /**
     * A click on the field selects the next option (wrapping) instead of
     * opening the panel, as Angular's toggleOnClick. Keyboard opening is
     * unchanged.
     */
    toggleOnClick?: boolean;
    disabled?: boolean;
    invalid?: boolean;
    required?: boolean;
    name?: string;
    inputId?: string;
    size?: BapsSelectSize;
    brand?: BapsSelectBrand;
    controlClassName?: string;
    panelClassName?: string;
    appendTo?: BapsPortalTarget;
    getFormValue?: (value: Value) => string;
    ref?: Ref<HTMLElement>;
  };

/** PrimeNG's SpinnerIcon, the loading glyph. */
const SPINNER_D =
  'M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z';

const joinClassNames = (
  ...names: Array<string | false | null | undefined>
): string => names.filter(Boolean).join(' ');

/** Pure selection helper shared with the runtime tests. */
export function getSelectOptionIndex<Value>(
  options: readonly BapsSelectItem<Value>[],
  value: Value | null,
): number {
  return flattenCollection(options).findIndex((entry) =>
    Object.is(entry.option.value, value),
  );
}

export function BapsSelect<Value = string>({
  options,
  value: controlledValue,
  defaultValue = null,
  onValueChange,
  onOpenChange,
  onFilterChange,
  renderOption,
  placeholder = 'Select an option',
  filter = false,
  filterPlaceholder = 'Search',
  emptyMessage = 'No results found',
  footer,
  showClear = false,
  checkmark = false,
  loading = false,
  toggleOnClick = false,
  disabled = false,
  invalid = false,
  required = false,
  name,
  inputId,
  size,
  brand = 'mybky',
  controlClassName,
  panelClassName,
  appendTo = 'body',
  getFormValue = String,
  ariaLabel,
  ariaLabelledBy,
  className,
  ref,
  ...nativeProps
}: BapsSelectProps<Value>): ReactElement {
  const generatedId = useId();
  const triggerId = inputId ?? `${generatedId}-trigger`;
  const listboxId = `${generatedId}-listbox`;
  const [internalValue, setInternalValue] = useState<Value | null>(
    defaultValue,
  );
  const selectedValue =
    controlledValue === undefined ? internalValue : controlledValue;
  const optionEntries = useMemo(() => flattenCollection(options), [options]);
  const allOptions = useMemo(
    () => optionEntries.map((entry) => entry.option),
    [optionEntries],
  );
  const selectedIndex = getSelectOptionIndex(options, selectedValue);
  const selectedOption =
    selectedIndex < 0 ? undefined : allOptions[selectedIndex];
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const [query, setQuery] = useState('');
  const visibleEntries = useMemo(() => {
    const allowed = filter
      ? new Set(filterOptions(allOptions, query))
      : new Set(allOptions);
    return optionEntries.filter((entry) => allowed.has(entry.option));
  }, [allOptions, filter, optionEntries, query]);
  const visibleOptions = useMemo(
    () => visibleEntries.map((entry) => entry.option),
    [visibleEntries],
  );
  const [activeIndex, setActiveIndex] = useState(-1);
  const triggerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const filterRef = useRef<HTMLInputElement>(null);
  const typeaheadRef = useRef('');
  const typeaheadTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const overlay = useAnchoredOverlay({
    open,
    setOpen,
    triggerRef,
    overlayRef,
    appendTo,
    ...(onOpenChange === undefined ? {} : { onOpenChange }),
  });

  useEffect(() => {
    if (!open) return;
    const selectedVisibleIndex = visibleOptions.findIndex((option) =>
      Object.is(option.value, selectedValue),
    );
    setActiveIndex(
      selectedVisibleIndex >= 0 &&
        !visibleOptions[selectedVisibleIndex]?.disabled
        ? selectedVisibleIndex
        : findEdgeEnabledIndex(visibleOptions, 'first'),
    );
    if (filter) {
      window.requestAnimationFrame(() => filterRef.current?.focus());
    }
  }, [filter, open, selectedValue, visibleOptions]);

  useEffect(
    () => () => {
      if (typeaheadTimerRef.current) clearTimeout(typeaheadTimerRef.current);
    },
    [],
  );

  const setOpenState = (next: boolean) => {
    if (open === next) return;
    setOpen(next);
    onOpenChange?.(next);
  };

  const commitValue = (
    nextValue: Value | null,
    event: SyntheticEvent<HTMLElement>,
  ) => {
    if (controlledValue === undefined) setInternalValue(nextValue);
    onValueChange?.(nextValue, event);
  };

  const selectOption = (
    option: BapsSelectOption<Value>,
    event: SyntheticEvent<HTMLElement>,
  ) => {
    if (option.disabled) return;
    commitValue(option.value, event);
    setOpenState(false);
    triggerRef.current?.focus();
  };

  const moveActive = (direction: 1 | -1) => {
    setActiveIndex((current) =>
      findEnabledIndex(visibleOptions, current, direction),
    );
  };

  const openPanel = (edge?: 'first' | 'last') => {
    if (disabled) return;
    setOpenState(true);
    if (edge) setActiveIndex(findEdgeEnabledIndex(visibleOptions, edge));
  };

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) openPanel(event.key === 'ArrowDown' ? 'first' : 'last');
      else moveActive(event.key === 'ArrowDown' ? 1 : -1);
      return;
    }
    if (event.key === 'Home' && open) {
      event.preventDefault();
      setActiveIndex(findEdgeEnabledIndex(visibleOptions, 'first'));
      return;
    }
    if (event.key === 'End' && open) {
      event.preventDefault();
      setActiveIndex(findEdgeEnabledIndex(visibleOptions, 'last'));
      return;
    }
    if (event.key === 'Escape' && open) {
      event.preventDefault();
      overlay.dismiss(true);
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (!open) openPanel();
      else {
        const option = visibleOptions[activeIndex];
        if (option) selectOption(option, event);
      }
      return;
    }

    if (!filter && event.key.length === 1 && !event.altKey && !event.ctrlKey) {
      typeaheadRef.current += event.key.toLocaleLowerCase();
      if (typeaheadTimerRef.current) clearTimeout(typeaheadTimerRef.current);
      typeaheadTimerRef.current = setTimeout(() => {
        typeaheadRef.current = '';
      }, 500);
      const match = visibleOptions.findIndex(
        (option) =>
          !option.disabled &&
          getOptionText(option)
            .toLocaleLowerCase()
            .startsWith(typeaheadRef.current),
      );
      if (match >= 0) {
        if (!open) openPanel();
        setActiveIndex(match);
      }
    }
  };

  const panel =
    open && overlay.portalTarget
      ? createPortal(
          <div
            ref={overlayRef}
            className={joinClassNames(
              'p-select-overlay p-component',
              brand === 'sampark' && 'baps-ds-sampark',
              panelClassName,
            )}
            style={overlay.positionStyle}
          >
            {filter && (
              <div className="p-select-header">
                <input
                  ref={filterRef}
                  className="p-select-filter p-inputtext p-component"
                  type="search"
                  value={query}
                  placeholder={filterPlaceholder}
                  aria-label={filterPlaceholder}
                  onChange={(event) => {
                    setQuery(event.currentTarget.value);
                    onFilterChange?.(event.currentTarget.value, event);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'ArrowDown') {
                      event.preventDefault();
                      setActiveIndex(
                        findEdgeEnabledIndex(visibleOptions, 'first'),
                      );
                      triggerRef.current?.focus();
                    } else if (event.key === 'Escape') {
                      event.preventDefault();
                      overlay.dismiss(true);
                    }
                  }}
                />
              </div>
            )}
            <div className="p-select-list-container">
              <ul
                id={listboxId}
                className="p-select-list"
                role="listbox"
                aria-label={ariaLabel}
                aria-labelledby={ariaLabelledBy}
              >
                {visibleEntries.map((entry, index) => {
                  const option = entry.option;
                  const selected = Object.is(option.value, selectedValue);
                  const active = index === activeIndex;
                  const optionId = `${generatedId}-option-${index}`;
                  const previousGroup = visibleEntries[index - 1]?.groupKey;
                  return (
                    <Fragment key={`${getOptionText(option)}-${index}`}>
                      {entry.groupKey && entry.groupKey !== previousGroup && (
                        <li
                          className="p-select-option-group"
                          role="presentation"
                        >
                          {entry.groupLabel}
                        </li>
                      )}
                      <li
                        id={optionId}
                        role="option"
                        aria-selected={selected}
                        aria-disabled={option.disabled || undefined}
                        className={joinClassNames(
                          'p-select-option',
                          selected && 'p-select-option-selected',
                          active && 'p-focus',
                          option.disabled && 'p-disabled',
                        )}
                        onPointerMove={() => {
                          if (!option.disabled) setActiveIndex(index);
                        }}
                        onClick={(event) => selectOption(option, event)}
                      >
                        {renderOption?.(option, { active, selected }) ??
                          option.label}
                        {checkmark &&
                          (selected ? (
                            <span
                              className="p-select-option-check-icon"
                              aria-hidden="true"
                            >
                              <BapsIcon name="check" size={20} />
                            </span>
                          ) : (
                            <span
                              className="p-select-option-blank-icon"
                              aria-hidden="true"
                            />
                          ))}
                      </li>
                    </Fragment>
                  );
                })}
                {visibleOptions.length === 0 && (
                  <li className="p-select-empty-message">{emptyMessage}</li>
                )}
              </ul>
            </div>
            {footer}
          </div>,
          overlay.portalTarget,
        )
      : null;

  const activeOptionId =
    open && activeIndex >= 0
      ? `${generatedId}-option-${activeIndex}`
      : undefined;
  const serializedValue =
    selectedValue === null ? '' : getFormValue(selectedValue);

  return createElement(
    'baps-select',
    {
      ...nativeProps,
      ref,
      className: joinClassNames(
        brand === 'sampark' && 'baps-sampark',
        className,
      ),
    },
    <>
      <div
        ref={triggerRef}
        id={triggerId}
        role="combobox"
        tabIndex={disabled ? undefined : 0}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-controls={listboxId}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-activedescendant={activeOptionId}
        aria-disabled={disabled || undefined}
        aria-invalid={invalid || undefined}
        aria-required={required || undefined}
        className={joinClassNames(
          'p-select p-component p-inputwrapper',
          selectedOption && 'p-inputwrapper-filled p-filled',
          open && 'p-select-open',
          focused && 'p-focus',
          disabled && 'p-disabled',
          invalid && 'p-invalid',
          size === 'small' && 'p-select-sm',
          size === 'large' && 'p-select-lg',
          controlClassName,
        )}
        onClick={(event) => {
          if (toggleOnClick && !disabled && optionEntries.length) {
            const enabled = optionEntries.filter((entry) => !entry.option.disabled);
            const index = enabled.findIndex((entry) => Object.is(entry.option.value, selectedValue));
            const next = enabled[(index + 1) % enabled.length];
            if (open) overlay.dismiss();
            if (next) commitValue(next.option.value, event);
            return;
          }
          if (open) overlay.dismiss();
          else openPanel();
        }}
        onKeyDown={handleTriggerKeyDown}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      >
        <span className="p-select-label-container">
          <span
            className={joinClassNames(
              'p-select-label',
              !selectedOption && 'p-placeholder p-select-label-empty',
            )}
          >
            {selectedOption?.label ?? placeholder}
          </span>
        </span>
        {showClear && selectedOption && !disabled && (
          <button
            type="button"
            className="p-select-clear-icon baps-selection-clear"
            aria-label="Clear selection"
            onClick={(event) => {
              event.stopPropagation();
              commitValue(null, event);
            }}
          >
            <BapsIcon name="close-circle" size="inherit" />
          </button>
        )}
        <span className="p-select-dropdown" aria-hidden="true">
          {loading ? (
            <svg className="p-select-loading-icon p-icon p-icon-spin" width="14" height="14" viewBox="0 0 14 14" fill="none" focusable="false">
              <path d={SPINNER_D} fill="currentColor" />
            </svg>
          ) : (
            <BapsIcon name="angle-down" size="inherit" />
          )}
        </span>
      </div>
      {name && (
        <input
          type="hidden"
          name={name}
          value={serializedValue}
          disabled={disabled}
          required={required}
        />
      )}
      {panel}
    </>,
  );
}

BapsSelect.displayName = 'BapsSelect';
