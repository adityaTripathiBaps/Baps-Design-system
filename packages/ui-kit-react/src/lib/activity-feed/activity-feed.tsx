import { createElement, type ReactElement, type ReactNode, type Ref } from 'react';
import { BapsAvatar } from '../avatar/avatar.js';
import { BapsButton } from '../button/button.js';
import { BapsFeaturedIcon, type BapsFeaturedIconSeverity } from '../featured-icon/featured-icon.js';
import { BapsIcon, type BapsIconName } from '../icon/icon.js';
import { BapsTag } from '../tag/tag.js';

export type BapsActivityFeedLayout = 'divided' | 'connected' | 'spaced';
export type BapsActivityFeedVariant = 'feed' | 'messages';
export type BapsActivityFeedBrand = 'mybky' | 'sampark';

export interface BapsActivityAttachment {
  name: string;
  size?: string;
  icon?: BapsIconName;
  href?: string;
}

export interface BapsActivityTag {
  value: string;
  severity?: 'secondary' | 'success' | 'info' | 'warn' | 'danger';
}

export interface BapsActivityAction {
  label: string;
  key?: string;
  severity?: 'primary' | 'secondary';
}

/** Same shape as Angular's BapsActivityItem. */
export interface BapsActivityItem {
  name: string;
  time: string;
  datetime?: string;
  avatar?: string;
  initials?: string;
  icon?: BapsIconName;
  iconSeverity?: BapsFeaturedIconSeverity;
  online?: boolean;
  text?: string;
  target?: string;
  comment?: string;
  attachment?: BapsActivityAttachment;
  tags?: BapsActivityTag[];
  actions?: BapsActivityAction[];
  unread?: boolean;
  self?: boolean;
}

export interface BapsActivityActionEvent {
  item: BapsActivityItem;
  index: number;
  key: string;
}

export type BapsActivityFeedProps = {
  items: BapsActivityItem[];
  layout?: BapsActivityFeedLayout;
  variant?: BapsActivityFeedVariant;
  /** Names the list when no heading above it does. */
  'aria-label'?: string;
  onActionClick?: (event: BapsActivityActionEvent) => void;
  brand?: BapsActivityFeedBrand;
  className?: string;
  ref?: Ref<HTMLElement>;
};

/** BapsButton discriminates its props on a literal brand. */
const buttonBrand = (brand: BapsActivityFeedBrand) =>
  brand === 'sampark' ? ({ brand: 'sampark' } as const) : ({ brand: 'mybky' } as const);

function Lead({ item, brand }: { item: BapsActivityItem; brand: BapsActivityFeedBrand }): ReactElement {
  if (item.icon) return <BapsFeaturedIcon icon={item.icon} severity={item.iconSeverity ?? 'primary'} size="md" brand={brand} />;
  const common = { size: 'm', shape: 'circle', statusDot: item.online ? 'online' : false, brand } as const;
  if (item.avatar) return <BapsAvatar {...common} image={item.avatar} imageAlt="" />;
  if (item.initials) return <BapsAvatar {...common} label={item.initials} />;
  return <BapsAvatar {...common} />;
}

function File({ file }: { file: BapsActivityAttachment }): ReactElement {
  const body: ReactNode = (
    <>
      <span className="baps-activity-feed__file-icon">
        <BapsIcon name={file.icon ?? 'file'} size="md" />
      </span>
      <span className="baps-activity-feed__file-text">
        <span className="baps-activity-feed__file-name">{file.name}</span>
        {file.size && <span className="baps-activity-feed__file-size">{file.size}</span>}
      </span>
    </>
  );
  return file.href ? (
    <a className="baps-activity-feed__file" href={file.href}>
      {body}
    </a>
  ) : (
    <span className="baps-activity-feed__file">{body}</span>
  );
}

/** Activity feed (divided, connected, spaced; feed or messages); same markup as Angular baps-activity-feed. */
export function BapsActivityFeed({
  items,
  layout = 'divided',
  variant = 'feed',
  onActionClick,
  brand = 'mybky',
  className,
  ref,
  'aria-label': ariaLabel,
}: BapsActivityFeedProps): ReactElement {
  return createElement(
    'baps-activity-feed',
    {
      ref,
      className: [
        'baps-activity-feed',
        `baps-activity-feed--${layout}`,
        `baps-activity-feed--${variant}`,
        brand === 'sampark' && 'baps-sampark',
        className,
      ]
        .filter(Boolean)
        .join(' '),
    },
    <ol className="baps-activity-feed__list" aria-label={ariaLabel}>
      {items.map((item, index) => (
        <li
          key={index}
          className={`baps-activity-feed__item${variant === 'messages' && item.self ? ' baps-activity-feed__item--self' : ''}`}
        >
          <span className="baps-activity-feed__lead" aria-hidden={true}>
            <Lead item={item} brand={brand} />
          </span>
          <div className="baps-activity-feed__content">
            <div className="baps-activity-feed__header">
              <span className="baps-activity-feed__name">{item.name}</span>
              <time className="baps-activity-feed__time" dateTime={item.datetime}>
                {item.time}
              </time>
              {item.unread && (
                <span className="baps-activity-feed__unread">
                  <span className="baps-activity-feed__sr">Unread</span>
                </span>
              )}
            </div>
            {(item.text || item.target) && (
              <p className="baps-activity-feed__text">
                {item.text} {item.target && <strong className="baps-activity-feed__target">{item.target}</strong>}
              </p>
            )}
            {item.comment && <p className="baps-activity-feed__bubble">{item.comment}</p>}
            {item.attachment && <File file={item.attachment} />}
            {item.tags && item.tags.length > 0 && (
              <span className="baps-activity-feed__tags">
                {item.tags.map((tag, t) => (
                  <BapsTag key={t} value={tag.value} severity={tag.severity ?? 'secondary'} brand={brand} />
                ))}
              </span>
            )}
            {item.actions && item.actions.length > 0 && (
              <span className="baps-activity-feed__actions">
                {item.actions.map((action, a) => (
                  <BapsButton
                    key={a}
                    label={action.label}
                    severity={action.severity === 'primary' ? 'primary' : 'secondary'}
                    outlined={action.severity !== 'primary'}
                    size="small"
                    {...buttonBrand(brand)}
                    onClick={() => onActionClick?.({ item, index, key: action.key ?? action.label })}
                  />
                ))}
              </span>
            )}
          </div>
        </li>
      ))}
    </ol>,
  );
}

BapsActivityFeed.displayName = 'BapsActivityFeed';
