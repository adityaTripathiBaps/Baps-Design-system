import {
  type ChangeEvent,
  type HTMLAttributes,
  type MouseEventHandler,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { BapsIcon, type BapsIconName } from '../icon/icon.js';

export type BapsTagBrand = 'mybky' | 'sampark';
export type BapsTagSeverity =
  'secondary' | 'success' | 'info' | 'warn' | 'danger' | 'contrast';
export type BapsTagSize = 'xs' | 's' | 'm' | 'l';

type ActionProps =
  | {
      action?: false;
      actionLabel?: never;
      actionIcon?: never;
      onAction?: never;
    }
  | {
      action: true;
      actionLabel: string;
      actionIcon?: BapsIconName | ReactElement;
      onAction?: MouseEventHandler<HTMLButtonElement>;
    };

export type BapsTagProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> &
  ActionProps & {
    value?: ReactNode;
    children?: ReactNode;
    severity?: BapsTagSeverity;
    rounded?: boolean;
    icon?: BapsIconName | ReactElement;
    chevron?: boolean;
    /** Untitled "Icon right": a decorative icon after the label. For a clickable one use action. */
    iconRight?: BapsIconName | ReactElement;
    /** Untitled "Icon=Country": URL of a flag image, drawn round before the label. Decorative: the label names the country. */
    flag?: string;
    size?: BapsTagSize;
    /** Untitled "Count": a number after the label. */
    count?: number;
    /**
     * Draws a checkbox and a native input over the whole tag: a checkbox for
     * multiple, a radio (share a name) for single. BapsTagGroup sets this.
     */
    selectionMode?: 'single' | 'multiple';
    selected?: boolean;
    /** The native input's name; radios in one group share it. */
    name?: string;
    onSelectedChange?: (selected: boolean, event: ChangeEvent<HTMLInputElement>) => void;
    /** An X button after the label. BapsTagGroup's onRemove sets it. */
    onRemove?: MouseEventHandler<HTMLButtonElement>;
    /** Accessible name of the X. Default "Remove <value>". */
    removeLabel?: string;
    disabled?: boolean;
    brand?: BapsTagBrand;
    ref?: Ref<HTMLSpanElement>;
  };

const severityClass = (severity: BapsTagSeverity | undefined) => {
  if (severity === 'contrast') return 'baps-tag--primary';
  if (severity === 'warn') return 'baps-tag--warning';
  if (severity === 'danger') return 'baps-tag--error';
  return severity ? `baps-tag--${severity}` : 'baps-tag--grey';
};

const renderIcon = (
  icon: BapsIconName | ReactElement | undefined,
  className: string,
) => {
  if (!icon) return null;
  return (
    <span className={className} aria-hidden={true}>
      {typeof icon === 'string' ? <BapsIcon name={icon} /> : icon}
    </span>
  );
};

/** Token-backed React tag with a native optional trailing action button. */
export function BapsTag({
  value,
  children,
  severity,
  rounded = false,
  icon,
  chevron = false,
  iconRight,
  flag,
  action = false,
  actionLabel,
  actionIcon,
  onAction,
  size = 's',
  count,
  selectionMode,
  selected = false,
  name,
  onSelectedChange,
  onRemove,
  removeLabel,
  disabled = false,
  brand = 'mybky',
  className,
  ref,
  ...nativeProps
}: BapsTagProps): ReactElement {
  const content = value ?? children;
  const iconOnly = content === undefined || content === null;

  return (
    <span
      {...nativeProps}
      ref={ref}
      aria-disabled={disabled || undefined}
      className={[
        'baps-tag',
        severityClass(severity),
        size !== 's' && `baps-tag--${size}`,
        brand === 'sampark' && 'baps-sampark',
        rounded && 'baps-tag--rounded',
        disabled && 'baps-tag--disabled',
        iconOnly && 'baps-tag--icon-only',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {selectionMode && (
        <>
          <input
            className="baps-tag-check__input"
            type={selectionMode === 'single' ? 'radio' : 'checkbox'}
            name={name}
            checked={selected}
            disabled={disabled}
            aria-label={
              (typeof content === 'string' ? content : '') +
              (count === undefined ? '' : `, ${count}`)
            }
            onChange={(event) => onSelectedChange?.(event.currentTarget.checked, event)}
          />
          <span className="baps-tag-check" aria-hidden={true}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </span>
        </>
      )}
      {flag && <img className="baps-tag-flag" src={flag} alt="" />}
      {renderIcon(icon, 'baps-tag__icon')}
      {!iconOnly && <span className="baps-tag__label">{content}</span>}
      {count !== undefined && <span className="baps-tag-count">{count}</span>}
      {iconRight && (
        <span className="baps-tag-icon-right" aria-hidden={true}>
          {typeof iconRight === 'string' ? <BapsIcon name={iconRight} size="inherit" /> : iconRight}
        </span>
      )}
      {chevron && (
        <span className="baps-tag-chevron" aria-hidden={true}>
          <BapsIcon name="arrow-down" />
        </span>
      )}
      {action && (
        <button
          type="button"
          className="baps-tag-action"
          aria-label={actionLabel}
          disabled={disabled}
          onClick={onAction}
        >
          {renderIcon(
            actionIcon ?? 'corner-arrow-up-right',
            'baps-tag-action__icon',
          )}
        </button>
      )}
      {onRemove && (
        <button
          type="button"
          className="baps-tag-action"
          aria-label={removeLabel ?? `Remove ${typeof content === 'string' ? content : ''}`.trim()}
          disabled={disabled}
          onClick={onRemove}
        >
          {renderIcon('x', 'baps-tag-action__icon')}
        </button>
      )}
    </span>
  );
}

BapsTag.displayName = 'BapsTag';
