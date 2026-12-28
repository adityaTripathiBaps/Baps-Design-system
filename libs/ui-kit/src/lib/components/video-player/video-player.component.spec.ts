import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BapsVideoPlayer, formatVideoTime } from './video-player.component';

@Component({
  imports: [BapsVideoPlayer],
  template: `
    <baps-video-player id="sm" size="sm" src="clip.webm" label="Sabha highlights" />
    <baps-video-player id="md" src="clip.webm" thumbnail="thumb.jpg" [thumbnailOverlay]="true" label="Sabha highlights" />
    <baps-video-player id="lg" size="lg" src="clip.webm" label="Sabha highlights" brand="sampark" />
  `,
})
class HostComponent {}

describe('BapsVideoPlayer', () => {
  let fixture: ComponentFixture<HostComponent>;
  const el = (sel: string) => fixture.nativeElement.querySelector(sel) as HTMLElement;
  const labels = (id: string) =>
    Array.from(fixture.nativeElement.querySelectorAll(`#${id} .baps-video-player__controls [aria-label]`)).map((n) =>
      (n as HTMLElement).getAttribute('aria-label'),
    );
  let playSpy: jest.SpyInstance;

  beforeEach(() => {
    // jsdom has no media pipeline: play() resolves and fires 'play'; pause() fires 'pause'.
    playSpy = jest.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(function (this: HTMLMediaElement) {
      Object.defineProperty(this, 'paused', { configurable: true, value: false });
      this.dispatchEvent(new Event('play'));
      return Promise.resolve();
    });
    jest.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(function (this: HTMLMediaElement) {
      Object.defineProperty(this, 'paused', { configurable: true, value: true });
      this.dispatchEvent(new Event('pause'));
    });
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
  });

  afterEach(() => jest.restoreAllMocks());

  it('formats time as m:ss and h:mm:ss', () => {
    expect(formatVideoTime(0)).toBe('0:00');
    expect(formatVideoTime(75.9)).toBe('1:15');
    expect(formatVideoTime(3725)).toBe('1:02:05');
    expect(formatVideoTime(NaN)).toBe('0:00');
  });

  it('sm has play, mute and full screen only', () => {
    expect(labels('sm')).toEqual(['Play', 'Mute', 'Full screen']);
  });

  it('md adds the seek slider; lg adds volume and speed', () => {
    expect(labels('md')).toEqual(['Play', 'Seek', 'Mute', 'Full screen']);
    expect(labels('lg')).toEqual(['Play', 'Seek', 'Mute', 'Volume', 'Playback speed 1x', 'Full screen']);
    expect(el('#md .baps-video-player__time')?.textContent?.trim()).toBe('0:00 / 0:00');
    expect(el('#lg').classList.contains('baps-sampark')).toBe(true);
  });

  it('shows the thumbnail cover with a named play button until playback starts', () => {
    expect(el('#md .baps-video-player__thumbnail').getAttribute('alt')).toBe('');
    expect(el('#md .baps-video-player__cover').classList.contains('baps-video-player__cover--overlay')).toBe(true);
    const big = el('#md .baps-video-player__big-play');
    expect(big.getAttribute('aria-label')).toBe('Play Sabha highlights');
    big.click();
    fixture.detectChanges();
    expect(playSpy).toHaveBeenCalled();
    expect(el('#md .baps-video-player__cover')).toBeNull();
    expect(labels('md')[0]).toBe('Pause');
  });

  it('keyboard: K toggles play, M mutes, arrows seek and change volume', () => {
    const frame = el('#lg .baps-video-player__frame');
    const video = el('#lg video') as HTMLVideoElement;
    const key = (k: string, target: HTMLElement = frame) => {
      target.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));
      fixture.detectChanges();
    };
    key('k');
    expect(playSpy).toHaveBeenCalledTimes(1);
    key('K');
    expect(video.paused).toBe(true);
    key('m');
    expect(video.muted).toBe(true);
    key('M');
    expect(video.muted).toBe(false);
    video.volume = 0.5;
    key('ArrowUp');
    expect(video.volume).toBeCloseTo(0.6, 5);
    key('ArrowDown');
    key('ArrowDown');
    expect(video.volume).toBeCloseTo(0.4, 5);
    Object.defineProperty(video, 'duration', { configurable: true, value: 120 });
    video.currentTime = 30;
    key('ArrowRight');
    expect(video.currentTime).toBe(40);
    key('ArrowLeft');
    key('ArrowLeft');
    expect(video.currentTime).toBe(20);
  });

  it('Space on a button is left to the button; arrows on a slider are left to the slider', () => {
    const playButton = el('#lg .baps-video-player__controls button');
    const event = new KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true });
    playButton.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
    expect(playSpy).not.toHaveBeenCalled();
    const slider = el('#lg .baps-video-player__volume');
    const arrow = new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true, cancelable: true });
    slider.dispatchEvent(arrow);
    expect(arrow.defaultPrevented).toBe(false);
  });

  it('speed cycles 1x to 2x and back', () => {
    const video = el('#lg video') as HTMLVideoElement;
    const speed = () => el('#lg .baps-video-player__speed');
    const seen: string[] = [];
    for (let i = 0; i < 5; i++) {
      speed().click();
      fixture.detectChanges();
      seen.push(speed().textContent?.trim() ?? '');
    }
    expect(seen).toEqual(['1.25x', '1.5x', '1.75x', '2x', '1x']);
    expect(video.playbackRate).toBe(1);
  });
});
