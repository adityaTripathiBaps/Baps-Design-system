import {
  createElement,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { BapsIcon } from '../icon/icon.js';
import { BapsProgressBar } from '../progress-bar/progress-bar.js';

export type BapsFileUploadItemBrand = 'mybky' | 'sampark';
export type BapsFileUploadItemVariant = 'bar' | 'fill';

type NativeProps = Omit<HTMLAttributes<HTMLElement>, 'children' | 'role'>;

export type BapsFileUploadItemProps = NativeProps & {
  name: string;
  /** Bytes. Shown as "720 KB". */
  size?: number;
  /** 0–100. */
  progress?: number;
  failed?: boolean;
  /** `bar`: progress bar under the name. `fill`: the item's background fills. */
  variant?: BapsFileUploadItemVariant;
  deleteLabel?: string;
  retryLabel?: ReactNode;
  /** Replaces the size in the fill variant when the upload fails. */
  failedMessage?: ReactNode;
  brand?: BapsFileUploadItemBrand;
  onDelete?: () => void;
  onRetry?: () => void;
  ref?: Ref<HTMLElement>;
};

/** Untitled UI getReadableFileSize: whole units, 1024 steps. */
export function bapsReadableFileSize(bytes: number): string {
  if (!bytes || bytes < 0) return '0 KB';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
  return `${Math.floor(bytes / Math.pow(1024, i))} ${units[i]}`;
}

const extensionOf = (name: string): string => {
  const dot = name.lastIndexOf('.');
  return dot > 0 ? name.slice(dot + 1, dot + 5).toUpperCase() : 'FILE';
};

/** One file in an upload list; same host contract as Angular `baps-file-upload-item`. */
export function BapsFileUploadItem({
  name,
  size = 0,
  progress = 0,
  failed = false,
  variant = 'bar',
  deleteLabel = 'Delete',
  retryLabel = 'Try again',
  failedMessage = 'Upload failed, please try again',
  brand = 'mybky',
  onDelete,
  onRetry,
  className,
  ref,
  ...nativeProps
}: BapsFileUploadItemProps): ReactElement {
  const n = Number(progress);
  const value = Number.isFinite(n) ? Math.round(Math.min(100, Math.max(0, n))) : 0;
  const complete = !failed && value === 100;

  let status: ReactElement;
  if (variant === 'fill') {
    status = (
      <span className="baps-file-upload-item__status">
        <BapsIcon
          name={complete ? 'check-circle' : 'cloud-upload'}
          size={16}
          className={complete ? 'baps-file-upload-item__ok' : undefined}
        />
        {value}%
      </span>
    );
  } else if (failed) {
    status = (
      <span className="baps-file-upload-item__status baps-file-upload-item__status--error">
        <BapsIcon name="close-circle" size={16} /> Failed
      </span>
    );
  } else if (complete) {
    status = (
      <span className="baps-file-upload-item__status baps-file-upload-item__status--success">
        <BapsIcon name="check-circle" size={16} /> Complete
      </span>
    );
  } else {
    status = (
      <span className="baps-file-upload-item__status">
        <BapsIcon name="cloud-upload" size={16} /> Uploading...
      </span>
    );
  }

  return createElement(
    'baps-file-upload-item',
    {
      ...nativeProps,
      ref,
      role: 'listitem',
      className: [
        `baps-file-upload-item--${variant}`,
        failed && 'baps-file-upload-item--failed',
        complete && 'baps-file-upload-item--complete',
        brand === 'sampark' && 'baps-sampark',
        className,
      ]
        .filter(Boolean)
        .join(' '),
    },
    variant === 'fill' && !failed ? (
      <span
        className="baps-file-upload-item__fill"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        aria-label={name}
        style={{ transform: `translateX(-${100 - value}%)` }}
      />
    ) : null,
    <span className="baps-file-upload-item__file" aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none">
        <path className="baps-file-upload-item__page" d="M7.75 4A3.25 3.25 0 0 1 11 .75h16c.121 0 .238.048.323.134l10.793 10.793a.457.457 0 0 1 .134.323V36A3.25 3.25 0 0 1 35 39.25H11A3.25 3.25 0 0 1 7.75 36V4Z" />
        <path className="baps-file-upload-item__page" d="M27 .5V8a4 4 0 0 0 4 4h7.5" />
        <rect className="baps-file-upload-item__badge" x="1" y="18" width="27" height="16" rx="2" />
        <text className="baps-file-upload-item__ext" x="14.5" y="29" textAnchor="middle">
          {extensionOf(name)}
        </text>
      </svg>
    </span>,
    <div className="baps-file-upload-item__body">
      <div className="baps-file-upload-item__row">
        <div className="baps-file-upload-item__info">
          <p className="baps-file-upload-item__name">{name}</p>
          <div className="baps-file-upload-item__meta">
            {variant === 'fill' && failed ? (
              <span className="baps-file-upload-item__size">{failedMessage}</span>
            ) : (
              <>
                <span className="baps-file-upload-item__size">{bapsReadableFileSize(size)}</span>
                <span className="baps-file-upload-item__divider" aria-hidden="true" />
                {status}
              </>
            )}
          </div>
        </div>
        <button
          type="button"
          className="baps-file-upload-item__delete"
          aria-label={`${deleteLabel} ${name}`}
          onClick={onDelete}
        >
          <BapsIcon name="trash" size={16} />
        </button>
      </div>
      {variant === 'bar' && !failed ? (
        <BapsProgressBar
          className="baps-file-upload-item__bar"
          value={value}
          labelLayout="compact"
          aria-label={name}
          brand={brand}
        />
      ) : null}
      {failed ? (
        <button type="button" className="baps-file-upload-item__retry" onClick={onRetry}>
          {retryLabel}
        </button>
      ) : null}
    </div>,
  );
}

BapsFileUploadItem.displayName = 'BapsFileUploadItem';
