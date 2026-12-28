'use client';

import {
  createElement,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { BapsIcon } from '../icon/icon.js';

export type BapsVideoPlayerSize = 'sm' | 'md' | 'lg';
export type BapsVideoPlayerBrand = 'mybky' | 'sampark';

/** Playback speeds the lg speed button cycles through. */
export const BAPS_VIDEO_PLAYER_SPEEDS = [1, 1.25, 1.5, 1.75, 2] as const;

/** 75 -> "1:15", 3725 -> "1:02:05". */
export function formatVideoTime(seconds: number): string {
  const s = Math.max(0, Math.floor(Number.isFinite(seconds) ? seconds : 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`;
}

export type BapsVideoPlayerKeyAction = 'toggle' | 'mute' | 'back' | 'forward' | 'louder' | 'quieter' | null;

/**
 * The player's keyboard map, as the Angular component: Space/K play-pause
 * (Space is left to a focused button), M mute, arrows seek 10s / volume 10%
 * (left to a focused slider). null = not handled.
 */
export function getVideoPlayerKeyAction(key: string, targetTag: string): BapsVideoPlayerKeyAction {
  const onButton = targetTag === 'BUTTON';
  const onRange = targetTag === 'INPUT';
  if ((key === ' ' && !onButton && !onRange) || key === 'k' || key === 'K') return 'toggle';
  if (key === 'm' || key === 'M') return 'mute';
  if (onRange && key.startsWith('Arrow')) return null;
  if (key === 'ArrowLeft') return 'back';
  if (key === 'ArrowRight') return 'forward';
  if (key === 'ArrowUp') return 'louder';
  if (key === 'ArrowDown') return 'quieter';
  return null;
}

export type BapsVideoPlayerProps = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
  src: string;
  /** Image shown with the play button until playback starts, and again at the end. */
  thumbnail?: string;
  /** A light scrim over the thumbnail. */
  thumbnailOverlay?: boolean;
  size?: BapsVideoPlayerSize;
  /** What the video is; names the player and the big play button. */
  label?: string;
  /** <track> elements, rendered inside the <video>. */
  children?: ReactNode;
  brand?: BapsVideoPlayerBrand;
  ref?: Ref<HTMLElement>;
};

const pct = (value: number, max: number) => `${max ? Math.min(100, (value / max) * 100) : 0}%`;
type FillStyle = CSSProperties & { '--baps-video-player-fill': string };

/** Native video with kit controls; same host contract and CSS as the Angular component. */
export function BapsVideoPlayer({
  src,
  thumbnail,
  thumbnailOverlay = false,
  size = 'md',
  label = 'Video',
  children,
  brand = 'mybky',
  className,
  ref,
  ...nativeProps
}: BapsVideoPlayerProps): ReactElement {
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolumeState] = useState(1);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState<number>(1);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    const doc = frameRef.current?.ownerDocument;
    if (!doc) return;
    const sync = () => setFullscreen(!!doc.fullscreenElement && doc.fullscreenElement === frameRef.current);
    doc.addEventListener('fullscreenchange', sync);
    return () => doc.removeEventListener('fullscreenchange', sync);
  }, []);

  const video = () => videoRef.current;
  const play = () => {
    setStarted(true);
    video()?.play()?.catch(() => setPlaying(false));
  };
  const toggle = () => {
    const v = video();
    if (!v) return;
    if (v.paused) play();
    else v.pause();
  };
  const toggleMute = () => {
    const v = video();
    if (!v) return;
    v.muted = !v.muted;
    if (!v.muted && v.volume === 0) v.volume = 1;
  };
  const seekTo = (seconds: number) => {
    const v = video();
    if (!v) return;
    const end = Number.isFinite(v.duration) ? v.duration : seconds;
    v.currentTime = Math.min(Math.max(0, seconds), end);
    setCurrent(v.currentTime);
  };
  const setVolume = (value: number) => {
    const v = video();
    if (!v) return;
    const next = Math.round(Math.min(1, Math.max(0, value)) * 100) / 100;
    v.volume = next;
    v.muted = next === 0;
  };
  const nextSpeed = () => {
    const i = BAPS_VIDEO_PLAYER_SPEEDS.indexOf(speed as (typeof BAPS_VIDEO_PLAYER_SPEEDS)[number]);
    const next = BAPS_VIDEO_PLAYER_SPEEDS[(i + 1) % BAPS_VIDEO_PLAYER_SPEEDS.length];
    if (next === undefined) return;
    setSpeed(next);
    const v = video();
    if (v) v.playbackRate = next;
  };
  const toggleFullscreen = () => {
    const frame = frameRef.current;
    if (!frame) return;
    if (frame.ownerDocument.fullscreenElement) void frame.ownerDocument.exitFullscreen?.();
    else void frame.requestFullscreen?.();
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const v = video();
    const action = getVideoPlayerKeyAction(event.key, (event.target as HTMLElement).tagName);
    if (!action || !v) return;
    event.preventDefault();
    const level = v.muted ? 0 : v.volume;
    if (action === 'toggle') toggle();
    else if (action === 'mute') toggleMute();
    else if (action === 'back') seekTo(v.currentTime - 10);
    else if (action === 'forward') seekTo(v.currentTime + 10);
    else if (action === 'louder') setVolume(level + 0.1);
    else setVolume(level - 0.1);
  };

  const hostClassName = [
    `baps-video-player--${size}`,
    brand === 'sampark' && 'baps-sampark',
    playing && 'baps-video-player--playing',
    className,
  ]
    .filter(Boolean)
    .join(' ');
  const shownVolume = muted ? 0 : volume;
  const time = (s: number) => formatVideoTime(s);

  return createElement(
    'baps-video-player',
    { ...nativeProps, ref, className: hostClassName },
    <div
      ref={frameRef}
      className="baps-video-player__frame"
      role="group"
      tabIndex={0}
      aria-label={`Video player: ${label}`}
      onKeyDown={onKeyDown}
    >
      <video
        ref={videoRef}
        className="baps-video-player__video"
        src={src}
        preload="metadata"
        playsInline
        aria-label={label}
        onPlay={() => {
          setPlaying(true);
          setStarted(true);
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false);
          setStarted(false);
        }}
        onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onDurationChange={(e) => setDuration(e.currentTarget.duration)}
        onVolumeChange={(e) => {
          setMuted(e.currentTarget.muted || e.currentTarget.volume === 0);
          setVolumeState(e.currentTarget.volume);
        }}
        onClick={toggle}
      >
        {children}
      </video>

      {!started && (
        <div className={['baps-video-player__cover', thumbnailOverlay && 'baps-video-player__cover--overlay'].filter(Boolean).join(' ')}>
          {thumbnail && <img className="baps-video-player__thumbnail" src={thumbnail} alt="" />}
          <button type="button" className="baps-video-player__big-play" aria-label={`Play ${label}`} onClick={play}>
            <BapsIcon name="play" size={size === 'sm' ? 20 : 24} />
          </button>
        </div>
      )}

      <div className="baps-video-player__controls">
        <button type="button" className="baps-video-player__button" aria-label={playing ? 'Pause' : 'Play'} onClick={toggle}>
          <BapsIcon name={playing ? 'pause' : 'play'} size={20} />
        </button>

        {size !== 'sm' ? (
          <>
            <span className="baps-video-player__time" aria-hidden="true">
              {time(current)} / {time(duration)}
            </span>
            <input
              type="range"
              className="baps-video-player__range baps-video-player__progress"
              aria-label="Seek"
              min={0}
              max={duration || 0}
              step={0.1}
              value={current}
              aria-valuetext={`${time(current)} of ${time(duration)}`}
              style={{ '--baps-video-player-fill': pct(current, duration) } as FillStyle}
              onChange={(e) => seekTo(e.currentTarget.valueAsNumber)}
            />
          </>
        ) : (
          <span className="baps-video-player__spacer" />
        )}

        <button type="button" className="baps-video-player__button" aria-label={muted ? 'Unmute' : 'Mute'} onClick={toggleMute}>
          <BapsIcon name={muted ? 'volume-cross' : 'volume-loud'} size={20} />
        </button>

        {size === 'lg' && (
          <>
            <input
              type="range"
              className="baps-video-player__range baps-video-player__volume"
              aria-label="Volume"
              min={0}
              max={1}
              step={0.1}
              value={shownVolume}
              aria-valuetext={`${Math.round(shownVolume * 100)}%`}
              style={{ '--baps-video-player-fill': pct(shownVolume, 1) } as FillStyle}
              onChange={(e) => setVolume(e.currentTarget.valueAsNumber)}
            />
            <button
              type="button"
              className="baps-video-player__button baps-video-player__speed"
              aria-label={`Playback speed ${speed}x`}
              onClick={nextSpeed}
            >
              {speed}x
            </button>
          </>
        )}

        <button
          type="button"
          className="baps-video-player__button"
          aria-label={fullscreen ? 'Exit full screen' : 'Full screen'}
          onClick={toggleFullscreen}
        >
          <BapsIcon name={fullscreen ? 'quit-full-screen' : 'full-screen'} size={20} />
        </button>
      </div>
    </div>,
  );
}

BapsVideoPlayer.displayName = 'BapsVideoPlayer';
