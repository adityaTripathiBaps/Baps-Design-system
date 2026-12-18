'use client';

import {
  createElement,
  Fragment,
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
  type SyntheticEvent,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react';
import { BapsAvatar } from '../avatar/avatar.js';
import { BapsIcon, type BapsIconName } from '../icon/icon.js';
import {
  findEdgeEnabledIndex,
  findEnabledIndex,
  getOptionText,
} from '../internal/collection.js';
import type { BapsSelectBrand, BapsSelectOption } from '../select/select.js';

/** PrimeNG's CheckIcon. */
const CHECK_D =
  'M4.86199 11.5948C4.78717 11.5923 4.71366 11.5745 4.64596 11.5426C4.57826 11.5107 4.51779 11.4652 4.46827 11.4091L0.753985 7.69483C0.683167 7.64891 0.623706 7.58751 0.580092 7.51525C0.536478 7.44299 0.509851 7.36177 0.502221 7.27771C0.49459 7.19366 0.506156 7.10897 0.536046 7.03004C0.565935 6.95111 0.613367 6.88 0.674759 6.82208C0.736151 6.76416 0.8099 6.72095 0.890436 6.69571C0.970973 6.67046 1.05619 6.66385 1.13966 6.67635C1.22313 6.68886 1.30266 6.72017 1.37226 6.76792C1.44186 6.81567 1.4997 6.8786 1.54141 6.95197L4.86199 10.2503L12.6397 2.49483C12.7444 2.42694 12.8689 2.39617 12.9932 2.40745C13.1174 2.41873 13.2343 2.47141 13.3251 2.55705C13.4159 2.64268 13.4753 2.75632 13.4938 2.87973C13.5123 3.00315 13.4888 3.1292 13.4271 3.23768L5.2557 11.4091C5.20618 11.4652 5.14571 11.5107 5.07801 11.5426C5.01031 11.5745 4.9368 11.5923 4.86199 11.5948Z';

export interface BapsListboxOption<
  Value = string,
> extends BapsSelectOption<Value> {
  title?: ReactNode;
  subtitle?: ReactNode;
  avatarLabel?: string;
  avatarIcon?: BapsIconName;
  icon?: BapsIconName;
}

export interface BapsListboxGroup<Value = string> {
  label: ReactNode;
  options: readonly BapsListboxOption<Value>[];
  textValue?: string;
}

type BapsListboxNativeProps = Omit<
  HTMLAttributes<HTMLElement>,
  'aria-label' | 'aria-labelledby' | 'children' | 'defaultValue' | 'onChange'
>;

type BapsListboxAccessibleName =
  | { ariaLabel: string; ariaLabelledBy?: string }
  | { ariaLabel?: undefined; ariaLabelledBy: string };

type BapsListboxBaseProps<Value> = BapsListboxNativeProps &
  BapsListboxAccessibleName & {
    options: readonly (BapsListboxOption<Value> | BapsListboxGroup<Value>)[];
    filter?: boolean;
    filterPlaceholder?: string;
    emptyMessage?: ReactNode;
    disabled?: boolean;
    readOnly?: boolean;
    invalid?: boolean;
    required?: boolean;
    name?: string;
    inputId?: string;
    checkbox?: boolean;
    metaKeySelection?: boolean;
    brand?: BapsSelectBrand;
    listClassName?: string;
    maxHeight?: string;
    /** A check before the selected option; pair with `highlightOnSelect={false}`. */
    checkmark?: boolean;
    /** Tint selected rows. Default true. */
    highlightOnSelect?: boolean;
    /** Alternate row shading. */
    striped?: boolean;
    /** Fill the width of the container. */
    fluid?: boolean;
    /** Render only the rows in view. Needs `virtualScrollItemSize` and `maxHeight`. */
    virtualScroll?: boolean;
    /** Row height in px for `virtualScroll`. */
    virtualScrollItemSize?: number;
    /** Drag rows to reorder; the new order goes to `onReorder`. */
    dragdrop?: boolean;
    onReorder?: (options: BapsListboxOption<Value>[]) => void;
    /** Focus the selected (or first) option when the list takes focus. */
    autoOptionFocus?: boolean;
    /** Moving focus with the arrow keys also selects (single selection). */
    selectOnFocus?: boolean;
    /** The pointer moves the focus ring. Default true. */
    focusOnHover?: boolean;
    /** Shown when a filter query matches nothing. Default `emptyMessage`. */
    emptyFilterMessage?: ReactNode;
    renderOption?: (
      option: BapsListboxOption<Value>,
      state: { active: boolean; selected: boolean },
    ) => ReactNode;
    onFilterChange?: (
      query: string,
      event: SyntheticEvent<HTMLInputElement>,
    ) => void;
    getFormValue?: (value: Value) => string;
    ref?: Ref<HTMLElement>;
  };

type BapsListboxSingleProps<Value> = BapsListboxBaseProps<Value> & {
  multiple?: false;
  value?: Value | null;
  defaultValue?: Value | null;
  onValueChange?: (
    value: Value | null,
    event: SyntheticEvent<HTMLElement>,
  ) => void;
};

type BapsListboxMultipleProps<Value> = BapsListboxBaseProps<Value> & {
  multiple: true;
  value?: readonly Value[];
  defaultValue?: readonly Value[];
  onValueChange?: (
    value: readonly Value[],
    event: SyntheticEvent<HTMLElement>,
  ) => void;
};

export type BapsListboxProps<Value = string> =
  BapsListboxSingleProps<Value> | BapsListboxMultipleProps<Value>;

type BapsListboxSelection<Value> = Value | readonly Value[] | null;

interface FlatOption<Value> {
  option: BapsListboxOption<Value>;
  groupLabel?: ReactNode;
  groupKey?: string;
}

type ListboxHostStyle = CSSProperties & { '--listbox-max-height'?: string };

const joinClassNames = (
  ...names: Array<string | false | null | undefined>
): string => names.filter(Boolean).join(' ');

function isGroup<Value>(
  item: BapsListboxOption<Value> | BapsListboxGroup<Value>,
): item is BapsListboxGroup<Value> {
  return 'options' in item;
}

function groupText<Value>(group: BapsListboxGroup<Value>): string {
  if (group.textValue !== undefined) return group.textValue;
  if (typeof group.label === 'string' || typeof group.label === 'number') {
    return String(group.label);
  }
  return 'group';
}

export function getNextListboxValue<Value>(
  current: BapsListboxSelection<Value>,
  option: Value,
  multiple: boolean,
  metaKeySelection: boolean,
  modifierKey: boolean,
): BapsListboxSelection<Value> {
  if (!multiple) return option;
  const values = Array.isArray(current) ? current : [];
  const selected = values.some((value) => Object.is(value, option));
  if (selected) return values.filter((value) => !Object.is(value, option));
  if (metaKeySelection && !modifierKey) return [option];
  return [...values, option];
}

export function BapsListbox<Value = string>(
  props: BapsListboxProps<Value>,
): ReactElement {
  const {
    options,
    multiple = false,
    filter = false,
    filterPlaceholder = 'Search',
    emptyMessage = 'No results found',
    disabled = false,
    readOnly = false,
    invalid = false,
    required = false,
    name,
    inputId,
    checkbox = false,
    metaKeySelection = false,
    brand = 'mybky',
    listClassName,
    maxHeight,
    checkmark = false,
    highlightOnSelect = true,
    striped = false,
    fluid = false,
    virtualScroll = false,
    virtualScrollItemSize,
    dragdrop = false,
    onReorder,
    autoOptionFocus = false,
    selectOnFocus = false,
    focusOnHover = true,
    emptyFilterMessage,
    renderOption,
    onFilterChange,
    getFormValue = String,
    ariaLabel,
    ariaLabelledBy,
    className,
    style,
    ref,
    ...nativeProps
  } = props;
  const controlledValue = props.value as
    BapsListboxSelection<Value> | undefined;
  const [internalValue, setInternalValue] = useState<
    BapsListboxSelection<Value>
  >(
    () =>
      (props.defaultValue as BapsListboxSelection<Value> | undefined) ??
      (multiple ? [] : null),
  );
  const selection =
    controlledValue === undefined ? internalValue : controlledValue;
  const onValueChange = props.onValueChange as
    | ((
        value: BapsListboxSelection<Value>,
        event: SyntheticEvent<HTMLElement>,
      ) => void)
    | undefined;
  const generatedId = useId();
  const listboxId = inputId ?? `${generatedId}-listbox`;
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(-1);

  const flatOptions = useMemo<readonly FlatOption<Value>[]>(() => {
    const normalized = query.trim().toLocaleLowerCase();
    const entries: FlatOption<Value>[] = [];
    options.forEach((item, groupIndex) => {
      if (isGroup(item)) {
        const groupKey = `${groupText(item)}-${groupIndex}`;
        item.options.forEach((option) => {
          if (
            !filter ||
            !normalized ||
            getOptionText(option).toLocaleLowerCase().includes(normalized)
          ) {
            entries.push({ option, groupLabel: item.label, groupKey });
          }
        });
      } else if (
        !filter ||
        !normalized ||
        getOptionText(item).toLocaleLowerCase().includes(normalized)
      ) {
        entries.push({ option: item });
      }
    });
    return entries;
  }, [filter, options, query]);

  const collectionOptions = flatOptions.map((entry) => entry.option);
  const isSelected = (option: BapsListboxOption<Value>) =>
    multiple
      ? Array.isArray(selection) &&
        selection.some((value) => Object.is(value, option.value))
      : Object.is(selection, option.value);

  const commitOption = (
    option: BapsListboxOption<Value>,
    event: SyntheticEvent<HTMLElement>,
    modifierKey = false,
  ) => {
    if (disabled || readOnly || option.disabled) return;
    const next = getNextListboxValue(
      selection,
      option.value,
      multiple,
      metaKeySelection,
      modifierKey,
    );
    if (controlledValue === undefined) setInternalValue(next);
    onValueChange?.(next, event);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    if (disabled) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const next = findEnabledIndex(
        collectionOptions,
        activeIndex,
        event.key === 'ArrowDown' ? 1 : -1,
      );
      setActiveIndex(next);
      scrollRowIntoView(next);
      const option = flatOptions[next]?.option;
      if (selectOnFocus && !multiple && option) commitOption(option, event);
      return;
    }
    if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      setActiveIndex(
        findEdgeEnabledIndex(
          collectionOptions,
          event.key === 'Home' ? 'first' : 'last',
        ),
      );
      return;
    }
    if ((event.key === 'Enter' || event.key === ' ') && activeIndex >= 0) {
      event.preventDefault();
      const option = flatOptions[activeIndex]?.option;
      if (option) commitOption(option, event, event.ctrlKey || event.metaKey);
      return;
    }
    if (
      multiple &&
      event.key.toLocaleLowerCase() === 'a' &&
      (event.ctrlKey || event.metaKey) &&
      !readOnly
    ) {
      event.preventDefault();
      const next = collectionOptions
        .filter((option) => !option.disabled)
        .map((option) => option.value);
      if (controlledValue === undefined) setInternalValue(next);
      onValueChange?.(next, event);
    }
  };

  const hostStyle: ListboxHostStyle = {
    ...style,
    ...(maxHeight === undefined ? {} : { '--listbox-max-height': maxHeight }),
  };

  // Virtual scroll: a fixed row height windows the list to what is in view.
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = useState(0);
  const rowSize = virtualScroll && virtualScrollItemSize ? virtualScrollItemSize : 0;
  const viewport = Number.parseFloat(maxHeight ?? '') || 0;
  const windowStart = rowSize ? Math.max(0, Math.floor(scrollTop / rowSize) - 5) : 0;
  const windowEnd = rowSize
    ? Math.min(flatOptions.length, windowStart + Math.ceil((viewport || 240) / rowSize) + 10)
    : flatOptions.length;
  const scrollRowIntoView = (index: number) => {
    const container = containerRef.current;
    if (!rowSize || !container || index < 0) return;
    const top = index * rowSize;
    if (top < container.scrollTop) container.scrollTop = top;
    else if (top + rowSize > container.scrollTop + container.clientHeight)
      container.scrollTop = top + rowSize - container.clientHeight;
  };

  // Drag and drop: HTML5 drag events reorder the flat option list.
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const dropAt = (to: number) => {
    if (dragIndex === null || dragIndex === to) return;
    const next = flatOptions.map((entry) => entry.option);
    const [moved] = next.splice(dragIndex, 1);
    if (moved) next.splice(to, 0, moved);
    onReorder?.(next);
  };

  let previousGroup: string | undefined;
  const visible = rowSize ? flatOptions.slice(windowStart, windowEnd) : flatOptions;
  const listItems = visible.map((entry, offset) => {
    const index = offset + windowStart;
    const { option, groupKey, groupLabel } = entry;
    const selected = isSelected(option);
    const active = index === activeIndex;
    const startsGroup = groupKey !== undefined && groupKey !== previousGroup;
    previousGroup = groupKey;
    const optionElement = (
      <li
        id={`${generatedId}-option-${index}`}
        key={`${getOptionText(option)}-${index}`}
        role="option"
        aria-selected={selected}
        aria-disabled={option.disabled || undefined}
        className={joinClassNames(
          'p-listbox-option',
          selected && highlightOnSelect && 'p-listbox-option-selected',
          active && 'p-focus',
          option.disabled && 'p-disabled',
        )}
        style={rowSize ? { height: rowSize, boxSizing: 'border-box' } : undefined}
        draggable={dragdrop && !disabled ? true : undefined}
        onDragStart={dragdrop ? () => setDragIndex(index) : undefined}
        onDragOver={dragdrop ? (event) => event.preventDefault() : undefined}
        onDrop={
          dragdrop
            ? (event) => {
                event.preventDefault();
                dropAt(index);
                setDragIndex(null);
              }
            : undefined
        }
        onDragEnd={dragdrop ? () => setDragIndex(null) : undefined}
        onPointerMove={() => {
          if (focusOnHover && !option.disabled) setActiveIndex(index);
        }}
        onClick={(event) =>
          commitOption(option, event, event.ctrlKey || event.metaKey)
        }
      >
        {checkmark &&
          (selected ? (
            <svg className="p-listbox-option-check-icon p-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" focusable="false">
              <path d={CHECK_D} fill="currentColor" />
            </svg>
          ) : (
            <svg className="p-listbox-option-blank-icon p-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" focusable="false" />
          ))}
        {multiple && checkbox && (
          <span
            className={joinClassNames(
              'p-checkbox p-component',
              selected && 'p-checkbox-checked',
            )}
            aria-hidden="true"
          >
            <span className="p-checkbox-box">
              {selected && <BapsIcon name="check" size="inherit" />}
            </span>
          </span>
        )}
        {renderOption?.(option, { active, selected }) ??
          (option.title ||
          option.subtitle ||
          option.avatarLabel ||
          option.avatarIcon ||
          option.icon ? (
            <span className="menu-item baps-listbox-item">
              {option.avatarIcon ? (
                <BapsAvatar
                  className="menu-item__avatar"
                  brand={brand}
                  size="s"
                  aria-hidden={true}
                >
                  <BapsIcon name={option.avatarIcon} size="inherit" />
                </BapsAvatar>
              ) : option.avatarLabel ? (
                <BapsAvatar
                  className="menu-item__avatar"
                  brand={brand}
                  size="s"
                  label={option.avatarLabel}
                />
              ) : null}
              {option.icon && (
                <BapsIcon
                  className="menu-item__icon"
                  name={option.icon}
                  size="inherit"
                />
              )}
              <span className="menu-item__text">
                <span className="menu-item__title">
                  {option.title ?? option.label}
                </span>
                {option.subtitle && (
                  <span className="menu-item__subtitle">{option.subtitle}</span>
                )}
              </span>
            </span>
          ) : (
            <span className="baps-listbox-default-label">{option.label}</span>
          ))}
      </li>
    );

    return startsGroup ? (
      <Fragment key={groupKey}>
        <li className="p-listbox-option-group" role="presentation">
          {groupLabel}
        </li>
        {optionElement}
      </Fragment>
    ) : (
      optionElement
    );
  });

  const selectedValues = Array.isArray(selection)
    ? selection
    : selection === null
      ? []
      : [selection];

  return createElement(
    'baps-listbox',
    {
      ...nativeProps,
      ref,
      style: hostStyle,
      className: joinClassNames(
        brand === 'sampark' && 'baps-sampark',
        className,
      ),
    },
    <div
      className={joinClassNames(
        'p-listbox p-component',
        striped && 'p-listbox-striped',
        disabled && 'p-disabled',
        invalid && 'p-invalid',
        fluid && 'p-listbox-fluid',
        dragIndex !== null && 'p-listbox-dragging',
        listClassName,
      )}
    >
      {filter && (
        <div className="p-listbox-header">
          <input
            className="p-listbox-filter p-inputtext p-component"
            type="search"
            value={query}
            placeholder={filterPlaceholder}
            aria-label={filterPlaceholder}
            disabled={disabled}
            onChange={(event) => {
              setQuery(event.currentTarget.value);
              setActiveIndex(-1);
              onFilterChange?.(event.currentTarget.value, event);
            }}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown') {
                event.preventDefault();
                setActiveIndex(
                  findEdgeEnabledIndex(collectionOptions, 'first'),
                );
                document.getElementById(listboxId)?.focus();
              }
            }}
          />
        </div>
      )}
      <div
        className="p-listbox-list-container"
        ref={containerRef}
        onScroll={rowSize ? (event) => setScrollTop(event.currentTarget.scrollTop) : undefined}
      >
        <ul
          id={listboxId}
          className="p-listbox-list"
          role="listbox"
          tabIndex={disabled ? undefined : 0}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-multiselectable={multiple || undefined}
          aria-readonly={readOnly || undefined}
          aria-disabled={disabled || undefined}
          aria-invalid={invalid || undefined}
          aria-required={required || undefined}
          aria-activedescendant={
            activeIndex >= 0
              ? `${generatedId}-option-${activeIndex}`
              : undefined
          }
          onKeyDown={handleKeyDown}
          onFocus={(event) => {
            if (!autoOptionFocus || activeIndex >= 0 || event.target !== event.currentTarget) return;
            const selectedIndex = flatOptions.findIndex((entry) => isSelected(entry.option) && !entry.option.disabled);
            setActiveIndex(selectedIndex >= 0 ? selectedIndex : findEdgeEnabledIndex(collectionOptions, 'first'));
          }}
          style={rowSize ? { paddingTop: windowStart * rowSize, paddingBottom: (flatOptions.length - windowEnd) * rowSize } : undefined}
        >
          {listItems}
          {flatOptions.length === 0 && (
            <li className="p-listbox-empty-message">
              {filter && query.trim() ? (emptyFilterMessage ?? emptyMessage) : emptyMessage}
            </li>
          )}
        </ul>
      </div>
      {name &&
        (selectedValues.length === 0 ? (
          <input
            type="hidden"
            name={name}
            value=""
            disabled={disabled}
            required={required}
          />
        ) : (
          selectedValues.map((value, index) => (
            <input
              key={`${getFormValue(value)}-${index}`}
              type="hidden"
              name={name}
              value={getFormValue(value)}
              disabled={disabled}
            />
          ))
        ))}
    </div>,
  );
}

BapsListbox.displayName = 'BapsListbox';
