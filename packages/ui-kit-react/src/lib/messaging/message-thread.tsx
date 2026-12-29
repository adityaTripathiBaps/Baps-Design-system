import { createElement, useRef, useState, type HTMLAttributes, type ReactElement, type ReactNode } from 'react';

import { BapsAvatar } from '../avatar/avatar.js';
import { bapsReadableFileSize } from '../file-upload/file-upload-item.js';
import { BapsIcon } from '../icon/icon.js';
import {
  BAPS_CHAT_DEFAULT_WAVEFORM,
  STATUS_LABEL,
  bapsChatDuration,
  bapsChatInitials,
  bapsChatRows,
  type BapsChatAuthor,
  type BapsChatMessage,
  type BapsChatReactionToggle,
  type BapsChatRow,
} from './message-thread-model.js';

export type BapsMessageThreadBrand = 'mybky' | 'sampark';

export type BapsMessageThreadProps = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
  messages?: readonly BapsChatMessage[];
  /** Messages from this author id sit on the right, in the brand colour. */
  currentUserId?: string;
  /** Who is typing now, or null. */
  typing?: BapsChatAuthor | null;
  /** Decides "Today" and "Yesterday" in the dividers. */
  today?: Date;
  youLabel?: string;
  brand?: BapsMessageThreadBrand;
  onReactionToggle?: (toggle: BapsChatReactionToggle) => void;
};

const ext = (name: string) => {
  const dot = name.lastIndexOf('.');
  return dot > 0 ? name.slice(dot + 1, dot + 5).toUpperCase() : 'FILE';
};

function Avatar({
  author,
  brand,
}: {
  author: Omit<BapsChatAuthor, 'status'> & { status?: BapsChatAuthor['status'] | undefined };
  brand: BapsMessageThreadBrand;
}): ReactElement {
  const common = { 'aria-hidden': true, shape: 'circle', size: 's', statusDot: author.status ?? false, brand } as const;
  return author.avatar ? <BapsAvatar {...common} image={author.avatar} imageAlt="" /> : <BapsAvatar {...common} label={bapsChatInitials(author.name)} />;
}

function Voice({ id, src, duration, waveform }: { id: string; src: string; duration: number; waveform?: number[] | undefined }): ReactElement {
  const player = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const bars = waveform ?? BAPS_CHAT_DEFAULT_WAVEFORM;
  const toggle = () => {
    const el = player.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => undefined);
    else el.pause();
  };
  return (
    <div className="baps-message-thread__audio">
      <button type="button" className="baps-message-thread__play" aria-label={`${playing ? 'Pause' : 'Play'} voice message, ${bapsChatDuration(duration)}`} onClick={toggle}>
        <BapsIcon name={playing ? 'pause' : 'play'} size={16} />
      </button>
      <span className="baps-message-thread__wave" aria-hidden="true">
        {bars.map((bar, i) => (
          <span
            key={`${id}-${i}`}
            className={['baps-message-thread__bar', i / bars.length < progress && 'baps-message-thread__bar--played'].filter(Boolean).join(' ')}
            style={{ height: `${bar * 100}%` }}
          />
        ))}
      </span>
      <span className="baps-message-thread__duration">{bapsChatDuration(duration)}</span>
      <audio
        ref={player}
        preload="metadata"
        src={src}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setProgress(e.currentTarget.duration ? e.currentTarget.currentTime / e.currentTarget.duration : 0)}
      />
    </div>
  );
}

function Attachment({ row }: { row: BapsChatRow }): ReactNode {
  const { file, image, audio, link } = row;
  if (file)
    return (
      <a className="baps-message-thread__file" href={file.url} download={file.url ? file.name : undefined}>
        <svg className="baps-message-thread__file-icon" viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false">
          <path className="baps-message-thread__file-page" d="M7.75 4A3.25 3.25 0 0 1 11 .75h16c.121 0 .238.048.323.134l10.793 10.793a.457.457 0 0 1 .134.323V36A3.25 3.25 0 0 1 35 39.25H11A3.25 3.25 0 0 1 7.75 36V4Z" />
          <path className="baps-message-thread__file-page" d="M27 .5V8a4 4 0 0 0 4 4h7.5" />
          <rect className="baps-message-thread__file-badge" x="1" y="18" width="27" height="16" rx="2" />
          <text className="baps-message-thread__file-ext" x="14.5" y="29" textAnchor="middle">
            {ext(file.name)}
          </text>
        </svg>
        <span className="baps-message-thread__file-text">
          <span className="baps-message-thread__file-name">{file.name}</span>
          <span className="baps-message-thread__file-size">{bapsReadableFileSize(file.size)}</span>
        </span>
      </a>
    );
  if (image) return <img className="baps-message-thread__image" src={image.src} alt={image.alt} loading="lazy" />;
  if (audio) return <Voice id={row.message.id} src={audio.src} duration={audio.duration} waveform={audio.waveform} />;
  if (link)
    return (
      <a className="baps-message-thread__link" href={link.url} target="_blank" rel="noopener noreferrer">
        {link.image && <img className="baps-message-thread__link-image" src={link.image} alt="" loading="lazy" />}
        <span className="baps-message-thread__link-body">
          {link.site && <span className="baps-message-thread__link-site">{link.site}</span>}
          <span className="baps-message-thread__link-title">{link.title}</span>
          {link.description && <span className="baps-message-thread__link-description">{link.description}</span>}
        </span>
      </a>
    );
  return null;
}

/** A conversation; same markup and CSS as the Angular baps-message-thread. */
export function BapsMessageThread({
  messages = [],
  currentUserId = '',
  typing = null,
  today = new Date(),
  youLabel = 'You',
  brand = 'mybky',
  onReactionToggle,
  className,
  'aria-label': ariaLabel = 'Conversation',
  ...nativeProps
}: BapsMessageThreadProps): ReactElement {
  const rows = bapsChatRows(messages, currentUserId, today);

  const log = (
    <div className="baps-message-thread__log" role="log" aria-live="polite" aria-label={ariaLabel}>
      {rows.map((row) => {
        const m = row.message;
        const name = row.outgoing ? youLabel : m.author.name;
        return [
          row.divider ? (
            <div key={`${m.id}-divider`} className="baps-message-thread__divider">
              <span>{row.divider}</span>
            </div>
          ) : null,
          <div
            key={m.id}
            className={[
              'baps-message-thread__message',
              row.outgoing && 'baps-message-thread__message--outgoing',
              row.continued && 'baps-message-thread__message--continued',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            {!row.outgoing && <span className="baps-message-thread__avatar">{!row.continued && <Avatar author={m.author} brand={brand} />}</span>}
            <div className="baps-message-thread__body">
              {row.continued ? (
                <span className="baps-message-thread__sr">{`${name}, ${row.time}`}</span>
              ) : (
                <div className="baps-message-thread__meta">
                  <span className="baps-message-thread__name">{name}</span>
                  {!row.outgoing && m.author.status && <span className="baps-message-thread__sr">{m.author.status === 'online' ? 'Online' : 'Offline'}</span>}
                  <time className="baps-message-thread__time" dateTime={m.sentAt.toISOString()}>
                    {row.time}
                  </time>
                </div>
              )}
              {m.replyTo && (
                <blockquote className="baps-message-thread__reply">
                  <span className="baps-message-thread__reply-author">{m.replyTo.author}</span>
                  <span className="baps-message-thread__reply-text">{m.replyTo.text}</span>
                </blockquote>
              )}
              <Attachment row={row} />
              {m.text && <p className="baps-message-thread__bubble">{m.text}</p>}
              {m.reactions?.length ? (
                <div className="baps-message-thread__reactions" role="group" aria-label="Reactions">
                  {m.reactions.map((r) => (
                    <button
                      key={r.emoji}
                      type="button"
                      className="baps-message-thread__reaction"
                      aria-pressed={!!r.reacted}
                      aria-label={r.label}
                      onClick={() => onReactionToggle?.({ message: m, reaction: r })}
                    >
                      <span className="baps-message-thread__reaction-emoji">{r.emoji}</span>
                      <span className="baps-message-thread__reaction-count">{r.count}</span>
                    </button>
                  ))}
                </div>
              ) : null}
              {row.outgoing && m.status && (
                <span className={['baps-message-thread__status', m.status === 'read' && 'baps-message-thread__status--read'].filter(Boolean).join(' ')}>
                  {m.status !== 'sending' && <BapsIcon name={m.status === 'sent' ? 'check' : 'check-read'} size={16} />}
                  <span className={m.status !== 'sending' ? 'baps-message-thread__sr' : undefined}>{STATUS_LABEL[m.status]}</span>
                </span>
              )}
            </div>
          </div>,
        ];
      })}
    </div>
  );

  const typingRow = typing ? (
    <div className="baps-message-thread__message baps-message-thread__typing" role="status">
      <span className="baps-message-thread__avatar">
        <Avatar author={{ ...typing, status: undefined }} brand={brand} />
      </span>
      <div className="baps-message-thread__body">
        <span className="baps-message-thread__bubble baps-message-thread__dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="baps-message-thread__sr">{`${typing.name} is typing`}</span>
      </div>
    </div>
  ) : null;

  return createElement(
    'baps-message-thread',
    { ...nativeProps, className: [brand === 'sampark' && 'baps-sampark', className].filter(Boolean).join(' ') || undefined },
    log,
    typingRow,
  );
}

BapsMessageThread.displayName = 'BapsMessageThread';
