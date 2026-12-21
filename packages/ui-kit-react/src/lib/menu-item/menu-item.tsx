import {
  createElement,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  forwardRef,
} from 'react';
import { BapsAvatar } from '../avatar/avatar.js';

export interface BapsMenuItemProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'title'
> {
  title?: ReactNode;
  subtitle?: ReactNode;
  control?: 'none' | 'checkbox' | 'radio';
  checked?: boolean;
  media?: 'none' | 'icon' | 'avatar';
  icon?: string;
  avatarLabel?: string;
  avatarIcon?: string;
  severity?: 'default' | 'danger';
  selected?: boolean;
  disabled?: boolean;
  brand?: 'mybky' | 'sampark';
  /** Keyboard shortcut shown at the end of the row, e.g. "⌘C". */
  shortcut?: string;
  /** Before the control, e.g. a status-dot BapsIndicator (Angular's
   *  menu-item-leading slot). */
  leading?: ReactNode;
  /** After the text and shortcut, e.g. a count or a chevron (Angular's
   *  menu-item-trailing slot). */
  trailing?: ReactNode;
  onActivated?: (
    event: MouseEvent<HTMLDivElement> | KeyboardEvent<HTMLDivElement>,
  ) => void;
  children?: ReactNode;
}

const joinClassNames = (
  ...names: Array<string | false | null | undefined>
): string => names.filter(Boolean).join(' ');

export const BapsMenuItem = forwardRef<HTMLDivElement, BapsMenuItemProps>(
  (
    {
      title,
      subtitle,
      control = 'none',
      checked = false,
      media = 'none',
      icon,
      avatarLabel,
      avatarIcon,
      severity = 'default',
      selected = false,
      disabled = false,
      brand = 'mybky',
      shortcut,
      leading,
      trailing,
      onActivated,
      // Taken out of nativeProps: spread after the handlers below, a caller's
      // onClick or onKeyDown replaced them, losing the disabled guard and
      // Enter / Space activation.
      onClick,
      onKeyDown,
      className,
      children,
      ...nativeProps
    },
    ref,
  ) => {
    const role =
      control === 'checkbox'
        ? 'menuitemcheckbox'
        : control === 'radio'
          ? 'menuitemradio'
          : 'menuitem';

    const ariaChecked =
      control === 'checkbox' || control === 'radio' ? checked : undefined;

    const handleActivate = (
      event: MouseEvent<HTMLDivElement> | KeyboardEvent<HTMLDivElement>,
    ) => {
      if (disabled) return;
      onActivated?.(event);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'Enter') {
        handleActivate(e);
      } else if (e.key === ' ') {
        e.preventDefault();
        handleActivate(e);
      }

      onKeyDown?.(e);
    };

    const content = (
      <div
        className={joinClassNames(
          'menu-item',
          selected && 'menu-item--selected',
          severity === 'danger' && 'menu-item--danger',
          disabled && 'menu-item--disabled',
          !!subtitle && 'menu-item--two-line',
          className,
        )}
        role={role}
        aria-checked={ariaChecked}
        aria-disabled={disabled ? true : undefined}
        tabIndex={disabled ? undefined : 0}
        onClick={(e) => {
          handleActivate(e);
          onClick?.(e);
        }}
        onKeyDown={handleKeyDown}
        {...nativeProps}
      >
        <span className="menu-item__bar" aria-hidden="true"></span>
        {leading}

        {control === 'checkbox' && (
          <span
            className={joinClassNames(
              'menu-item__control menu-item__control--check',
              checked && 'is-checked',
            )}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </span>
        )}
        {control === 'radio' && (
          <span
            className={joinClassNames(
              'menu-item__control menu-item__control--radio',
              checked && 'is-checked',
            )}
            aria-hidden="true"
          ></span>
        )}

        {media === 'icon' &&
          (icon ? (
            <i className={`menu-item__icon pi ${icon}`} aria-hidden="true"></i>
          ) : (
            <svg
              className="menu-item__icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v4" />
              <path d="M12 16h.01" />
            </svg>
          ))}
        {media === 'avatar' &&
          (avatarIcon ? (
            <BapsAvatar
              className="menu-item__avatar"
              brand={brand}
              size="s"
              variant="secondary"
              aria-hidden={true}
            >
              {avatarIcon === 'pi-envelope' && (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              )}
              {avatarIcon === 'pi-user' && (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="8" r="5" />
                  <path d="M20 21a8 8 0 0 0-16 0" />
                </svg>
              )}
            </BapsAvatar>
          ) : (
            <BapsAvatar
              className="menu-item__avatar"
              brand={brand}
              size="s"
              variant="primary"
              label={avatarLabel ?? ''}
            />
          ))}

        <span className="menu-item__text">
          <span className="menu-item__title">
            {title}
            {children}
          </span>
          {subtitle && <span className="menu-item__subtitle">{subtitle}</span>}
        </span>
        {shortcut && <kbd className="menu-item__shortcut">{shortcut}</kbd>}
        {trailing}
      </div>
    );

    return createElement(
      'baps-menu-item',
      {
        ref,
        className: joinClassNames(
          brand === 'mybky' && 'baps-mybky',
          brand === 'sampark' && 'baps-sampark',
        ),
      },
      content,
    );
  },
);
BapsMenuItem.displayName = 'BapsMenuItem';
