import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BapsAppStoreBadge } from './app-store-badge.component';
import { APP_STORE_BADGES } from './app-store-badges';

@Component({
  imports: [BapsAppStoreBadge],
  template: `
    <baps-app-store-badge id="g" store="google-play" href="https://play.google.com/store/apps/details?id=org.baps.app" />
    <baps-app-store-badge id="a" store="app-store" theme="white-outline" size="lg" target="_blank" href="https://apps.apple.com/app/id1" label="Download the BAPS app on the App Store" />
  `,
})
class HostComponent {}

describe('BapsAppStoreBadge', () => {
  let fixture: ComponentFixture<HostComponent>;
  const el = (sel: string) => fixture.nativeElement.querySelector(sel) as HTMLElement;

  beforeEach(() => {
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
  });

  it('maps inputs to host classes', () => {
    expect(el('#g').className.split(' ').sort()).toEqual(['baps-app-store-badge--brand','baps-app-store-badge--google-play','baps-app-store-badge--md']);
    expect(el('#a').className.split(' ').sort()).toEqual(['baps-app-store-badge--app-store','baps-app-store-badge--lg','baps-app-store-badge--white-outline']);
  });

  it('is a named link with the store wording by default', () => {
    const link = el('#g a') as HTMLAnchorElement;
    expect(link.getAttribute('href')).toBe('https://play.google.com/store/apps/details?id=org.baps.app');
    expect(link.getAttribute('aria-label')).toBe('Get it on Google Play');
    expect(link.hasAttribute('target')).toBe(false);
    expect(link.hasAttribute('rel')).toBe(false);
  });

  it('takes a custom label, and _blank adds rel', () => {
    const link = el('#a a') as HTMLAnchorElement;
    expect(link.getAttribute('aria-label')).toBe('Download the BAPS app on the App Store');
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('draws the store art for the theme, hidden from assistive tech', () => {
    const art = el('#a .baps-app-store-badge__art');
    expect(art.getAttribute('aria-hidden')).toBe('true');
    expect(art.querySelector('svg')).toBeTruthy();
    // White outline: no fill rect, a white stroke frame.
    expect(art.innerHTML).toContain('stroke="white"');
    expect(Object.keys(APP_STORE_BADGES)).toHaveLength(15);
  });

  it('keeps the same art object across change detection', () => {
    const svg = el('#g svg');
    fixture.detectChanges();
    expect(el('#g svg')).toBe(svg);
  });
});
