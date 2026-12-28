import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Input,
  ViewChild,
  ViewEncapsulation,
  signal,
} from '@angular/core';

import { BapsBrand, injectBapsBrand } from '../../theme/brand';
import { BapsIcon } from '../icon/icon.component';

/** sm: play, mute, full screen · md: + time and progress · lg: + volume slider and speed. */
export type BapsVideoPlayerSize = 'sm' | 'md' | 'lg';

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

/**
 * baps-video-player — a native <video> with the kit's own controls.
 *
 * Untitled UI "Video player": sizes sm (play, mute, full screen), md (+ time
 * and progress bar), lg (+ volume slider and a speed button cycling 1x to
 * 2x); a thumbnail with a play button covers the video until it starts and
 * comes back when it ends. The player takes the width of its container at
 * 16:9.
 *
 * Keyboard, with focus anywhere in the player: Space or K play/pause, M
 * mute, Left/Right seek 10 seconds, Up/Down volume 10%. On a slider the
 * arrows move that slider instead, as a native range input does.
 *
 * Captions: project <track> elements; they land inside the <video>. Mark
 * one default to show it; there is no captions button yet.
 *
 * ## Usage
 *   <baps-video-player src="/media/sabha-highlights.mp4" thumbnail="/media/sabha.jpg" label="Sabha highlights" />
 */
@Component({
  selector: 'baps-video-player',
  imports: [BapsIcon],
  template: `
    <div
      class="baps-video-player__frame"
      role="group"
      tabindex="0"
      [attr.aria-label]="'Video player: ' + label"
      (keydown)="onKey($event)"
    >
      <video
        #video
        class="baps-video-player__video"
        [src]="src"
        preload="metadata"
        playsinline
        [attr.aria-label]="label"
        (play)="playing.set(true); started.set(true)"
        (pause)="playing.set(false)"
        (ended)="playing.set(false); started.set(false)"
        (timeupdate)="current.set(video.currentTime)"
        (loadedmetadata)="duration.set(video.duration)"
        (durationchange)="duration.set(video.duration)"
        (volumechange)="muted.set(video.muted || video.volume === 0); volume.set(video.volume)"
        (click)="toggle()"
      >
        <ng-content select="track" />
      </video>

      @if (!started()) {
        <div class="baps-video-player__cover" [class.baps-video-player__cover--overlay]="thumbnailOverlay">
          @if (thumbnail) {
            <img class="baps-video-player__thumbnail" [src]="thumbnail" alt="" />
          }
          <button type="button" class="baps-video-player__big-play" [attr.aria-label]="'Play ' + label" (click)="play()">
            <baps-icon name="play" [size]="size === 'sm' ? 20 : 24" />
          </button>
        </div>
      }

      <div class="baps-video-player__controls">
        <button type="button" class="baps-video-player__button" [attr.aria-label]="playing() ? 'Pause' : 'Play'" (click)="toggle()">
          <baps-icon [name]="playing() ? 'pause' : 'play'" [size]="20" />
        </button>

        @if (size !== 'sm') {
          <span class="baps-video-player__time" aria-hidden="true">{{ time(current()) }} / {{ time(duration()) }}</span>
          <input
            type="range"
            class="baps-video-player__range baps-video-player__progress"
            aria-label="Seek"
            min="0"
            [max]="duration() || 0"
            step="0.1"
            [value]="current()"
            [attr.aria-valuetext]="time(current()) + ' of ' + time(duration())"
            [style.--baps-video-player-fill]="percent(current(), duration())"
            (input)="seekTo($any($event.target).valueAsNumber)"
          />
        } @else {
          <span class="baps-video-player__spacer"></span>
        }

        <button type="button" class="baps-video-player__button" [attr.aria-label]="muted() ? 'Unmute' : 'Mute'" (click)="toggleMute()">
          <baps-icon [name]="muted() ? 'volume-cross' : 'volume-loud'" [size]="20" />
        </button>

        @if (size === 'lg') {
          <input
            type="range"
            class="baps-video-player__range baps-video-player__volume"
            aria-label="Volume"
            min="0"
            max="1"
            step="0.1"
            [value]="muted() ? 0 : volume()"
            [attr.aria-valuetext]="(muted() ? 0 : round(volume() * 100)) + '%'"
            [style.--baps-video-player-fill]="percent(muted() ? 0 : volume(), 1)"
            (input)="setVolume($any($event.target).valueAsNumber)"
          />
          <button
            type="button"
            class="baps-video-player__button baps-video-player__speed"
            [attr.aria-label]="'Playback speed ' + speed() + 'x'"
            (click)="nextSpeed()"
          >
            {{ speed() }}x
          </button>
        }

        <button
          type="button"
          class="baps-video-player__button"
          [attr.aria-label]="fullscreen() ? 'Exit full screen' : 'Full screen'"
          (click)="toggleFullscreen()"
        >
          <baps-icon [name]="fullscreen() ? 'quit-full-screen' : 'full-screen'" [size]="20" />
        </button>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../styles/components/video-player/_video-player.scss'],
  host: {
    '[class]': "'baps-video-player--' + size",
    '[class.baps-sampark]': "brand === 'sampark'",
    '[class.baps-video-player--playing]': 'playing()',
    '(document:fullscreenchange)': 'syncFullscreen()',
  },
})
export class BapsVideoPlayer {
  @ViewChild('video', { static: true }) videoRef!: ElementRef<HTMLVideoElement>;

  @Input({ required: true }) src!: string;
  /** Image shown with the play button until playback starts, and again at the end. */
  @Input() thumbnail?: string;
  /** Untitled "showThumbnailOverlay": a light scrim over the thumbnail. */
  @Input() thumbnailOverlay = false;
  @Input() size: BapsVideoPlayerSize = 'md';
  /** What the video is, e.g. "Sabha highlights". Names the player and the big play button. */
  @Input() label = 'Video';
  /** Visual skin. Defaults to the app's provided brand, else mybky. */
  @Input() brand: BapsBrand = injectBapsBrand();

  readonly playing = signal(false);
  readonly started = signal(false);
  readonly muted = signal(false);
  readonly volume = signal(1);
  readonly current = signal(0);
  readonly duration = signal(0);
  readonly speed = signal<number>(1);
  readonly fullscreen = signal(false);

  readonly time = formatVideoTime;
  readonly round = Math.round;

  private get video(): HTMLVideoElement {
    return this.videoRef.nativeElement;
  }

  frameEl(): HTMLElement | null {
    return this.video.parentElement;
  }

  syncFullscreen(): void {
    const frame = this.frameEl();
    this.fullscreen.set(!!frame && frame.ownerDocument.fullscreenElement === frame);
  }

  percent(value: number, max: number): string {
    return `${max ? Math.min(100, (value / max) * 100) : 0}%`;
  }

  play(): void {
    this.started.set(true);
    // play() rejects when the browser blocks it or the source is missing; the controls stay usable.
    this.video.play()?.catch(() => this.playing.set(false));
  }

  toggle(): void {
    if (this.video.paused) this.play();
    else this.video.pause();
  }

  toggleMute(): void {
    this.video.muted = !this.video.muted;
    if (!this.video.muted && this.video.volume === 0) this.video.volume = 1;
  }

  seekTo(seconds: number): void {
    const end = Number.isFinite(this.video.duration) ? this.video.duration : seconds;
    this.video.currentTime = Math.min(Math.max(0, seconds), end);
    this.current.set(this.video.currentTime);
  }

  setVolume(value: number): void {
    const v = Math.round(Math.min(1, Math.max(0, value)) * 100) / 100;
    this.video.volume = v;
    this.video.muted = v === 0;
  }

  nextSpeed(): void {
    const i = BAPS_VIDEO_PLAYER_SPEEDS.indexOf(this.speed() as (typeof BAPS_VIDEO_PLAYER_SPEEDS)[number]);
    const next = BAPS_VIDEO_PLAYER_SPEEDS[(i + 1) % BAPS_VIDEO_PLAYER_SPEEDS.length];
    this.speed.set(next);
    this.video.playbackRate = next;
  }

  toggleFullscreen(): void {
    const frame = this.frameEl();
    if (!frame) return;
    const doc = frame.ownerDocument;
    if (doc.fullscreenElement) void doc.exitFullscreen?.();
    else void frame.requestFullscreen?.();
  }

  onKey(event: KeyboardEvent): void {
    const target = event.target as HTMLElement;
    const onButton = target.tagName === 'BUTTON';
    const onRange = target.tagName === 'INPUT';
    const key = event.key;
    let handled = true;
    if ((key === ' ' && !onButton && !onRange) || key === 'k' || key === 'K') this.toggle();
    else if (key === 'm' || key === 'M') this.toggleMute();
    else if (onRange && key.startsWith('Arrow')) handled = false; // the slider moves itself
    else if (key === 'ArrowLeft') this.seekTo(this.video.currentTime - 10);
    else if (key === 'ArrowRight') this.seekTo(this.video.currentTime + 10);
    else if (key === 'ArrowUp') this.setVolume((this.video.muted ? 0 : this.video.volume) + 0.1);
    else if (key === 'ArrowDown') this.setVolume((this.video.muted ? 0 : this.video.volume) - 0.1);
    else handled = false;
    if (handled) event.preventDefault();
  }
}
