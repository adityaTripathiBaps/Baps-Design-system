'use client';

import {
  Children,
  cloneElement,
  isValidElement,
  useId,
  useState,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import type { BapsTagBrand, BapsTagProps, BapsTagSize } from './tag.js';

export type BapsTagSelectionMode = 'none' | 'single' | 'multiple';

export type BapsTagGroupProps = Omit<HTMLAttributes<HTMLElement>, 'children' | 'onChange'> & {
  /** BapsTag children. Each needs a React key; that key is what is selected and removed. */
  children: ReactNode;
  /** Visible label above the row; also the row's accessible name. */
  label?: ReactNode;
  /** Accessible name when there is no visible label. */
  ariaLabel?: string;
  /** Size for every tag. Unset: each tag keeps its own. */
  size?: BapsTagSize;
  selectionMode?: BapsTagSelectionMode;
  selectedKeys?: readonly string[];
  defaultSelectedKeys?: readonly string[];
  onSelectionChange?: (keys: string[]) => void;
  /** Gives every tag an X; called with the tag's key. The group removes nothing itself. */
  onRemove?: (key: string) => void;
  brand?: BapsTagBrand;
  ref?: Ref<HTMLElement>;
};

/** Pure selection rule shared with the tests: single replaces, multiple adds or removes. */
export function getNextTagSelection(
  mode: BapsTagSelectionMode,
  current: readonly string[],
  key: string,
  selected: boolean,
): string[] {
  if (mode === 'single') return selected ? [key] : [];
  const rest = current.filter((k) => k !== key);
  return selected ? [...rest, key] : rest;
}

/** A labelled row of BapsTag, after Untitled UI TagGroup. */
export function BapsTagGroup({
  children,
  label,
  ariaLabel,
  size,
  selectionMode = 'none',
  selectedKeys,
  defaultSelectedKeys = [],
  onSelectionChange,
  onRemove,
  brand = 'mybky',
  className,
  ref,
  ...nativeProps
}: BapsTagGroupProps): ReactElement {
  const id = useId();
  const labelId = `${id}-label`;
  const [internal, setInternal] = useState<readonly string[]>(defaultSelectedKeys);
  const current = selectedKeys ?? internal;

  const tags = Children.map(children, (child) => {
    if (!isValidElement<BapsTagProps>(child)) return child;
    const key = String(child.key ?? '').replace(/^\.\$/, '');
    const extra: Partial<BapsTagProps> = { brand: child.props.brand ?? brand };
    if (size) extra.size = size;
    if (selectionMode !== 'none') {
      extra.selectionMode = selectionMode;
      extra.name = `${id}-option`;
      extra.selected = current.includes(key);
      extra.onSelectedChange = (selected) => {
        const next = getNextTagSelection(selectionMode, current, key, selected);
        if (selectedKeys === undefined) setInternal(next);
        onSelectionChange?.(next);
      };
    }
    if (onRemove) extra.onRemove = () => onRemove(key);
    return cloneElement(child, extra);
  });

  return (
    <div
      {...nativeProps}
      ref={ref as Ref<HTMLDivElement>}
      className={['baps-tag-group', brand === 'sampark' && 'baps-sampark', className]
        .filter(Boolean)
        .join(' ')}
    >
      {label !== undefined && label !== null && (
        <span className="baps-tag-group__label" id={labelId}>
          {label}
        </span>
      )}
      <div
        className="baps-tag-group__list"
        role={selectionMode === 'single' ? 'radiogroup' : 'group'}
        aria-labelledby={label !== undefined && label !== null ? labelId : undefined}
        aria-label={label !== undefined && label !== null ? undefined : ariaLabel}
      >
        {tags}
      </div>
    </div>
  );
}

BapsTagGroup.displayName = 'BapsTagGroup';
