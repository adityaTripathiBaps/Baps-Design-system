import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import {
  BapsFeaturedIcon,
  type BapsFeaturedIconSeverity,
  type BapsFeaturedIconSize,
  type BapsFeaturedIconTheme,
} from './featured-icon.component';
import { provideBapsBrand } from '../../theme/brand';
import type { BapsIconName } from '../icon/icon-set';

/**
 * Every rule in _featured-icon.scss keys off a host class built here, and the
 * accessibility split (decorative vs role="img") is two bindings that have to
 * agree. Both fail silently in a browser, so both are asserted.
 */
@Component({
  standalone: true,
  imports: [BapsFeaturedIcon],
  template: `
    <baps-featured-icon
      class="consumer"
      [icon]="icon()"
      [severity]="severity()"
      [theme]="theme()"
      [size]="size()"
      [ariaLabel]="ariaLabel()"
    />
  `,
})
class Host {
  readonly icon = signal<BapsIconName | undefined>('check-circle');
  readonly severity = signal<BapsFeaturedIconSeverity>('primary');
  readonly theme = signal<BapsFeaturedIconTheme>('light');
  readonly size = signal<BapsFeaturedIconSize>('md');
  readonly ariaLabel = signal<string | undefined>(undefined);
}

async function setup() {
  const fixture = TestBed.createComponent(Host);
  fixture.detectChanges();
  await fixture.whenStable();
  const host: HTMLElement = fixture.nativeElement.querySelector('baps-featured-icon');
  return { fixture, host };
}

describe('BapsFeaturedIcon', () => {
  it('maps defaults to classes and keeps the consumer class', async () => {
    const { host } = await setup();
    expect(host.classList).toContain('baps-featured-icon--light');
    expect(host.classList).toContain('baps-featured-icon--primary');
    expect(host.classList).toContain('baps-featured-icon--md');
    expect(host.classList).toContain('consumer');
    expect(host.classList).not.toContain('baps-sampark');
  });

  it('updates classes and the glyph size when inputs change', async () => {
    const { fixture, host } = await setup();
    fixture.componentInstance.theme.set('outline');
    fixture.componentInstance.severity.set('warning');
    fixture.componentInstance.size.set('xl');
    fixture.detectChanges();
    expect(host.classList).toContain('baps-featured-icon--outline');
    expect(host.classList).toContain('baps-featured-icon--warning');
    expect(host.classList).toContain('baps-featured-icon--xl');
    expect(host.classList).not.toContain('baps-featured-icon--light');
    const icon = host.querySelector('baps-icon') as HTMLElement;
    expect(icon.style.getPropertyValue('--baps-icon-size')).toBe('28px');
  });

  it('gradient sizes the glyph to the disc (16 / 16 / 20 / 20), not half the box', async () => {
    const { fixture, host } = await setup();
    fixture.componentInstance.theme.set('gradient');
    const px = (size: BapsFeaturedIconSize) => {
      fixture.componentInstance.size.set(size);
      fixture.detectChanges();
      return (host.querySelector('baps-icon') as HTMLElement).style.getPropertyValue('--baps-icon-size');
    };
    expect([px('sm'), px('md'), px('lg'), px('xl')]).toEqual(['16px', '16px', '20px', '20px']);
    expect(host.classList).toContain('baps-featured-icon--gradient');
  });

  it('dark-square and modern-neue are new classes and keep the half-box glyph', async () => {
    const { fixture, host } = await setup();
    for (const theme of ['dark-square', 'modern-neue'] as const) {
      fixture.componentInstance.theme.set(theme);
      fixture.detectChanges();
      expect(host.classList).toContain(`baps-featured-icon--${theme}`);
      expect((host.querySelector('baps-icon') as HTMLElement).style.getPropertyValue('--baps-icon-size')).toBe('20px');
    }
  });

  it('is decorative without a label', async () => {
    const { host } = await setup();
    expect(host.getAttribute('role')).toBeNull();
    expect(host.getAttribute('aria-label')).toBeNull();
    expect(
      host.querySelector('.baps-featured-icon__glyph')?.getAttribute('aria-hidden'),
    ).toBe('true');
  });

  it('becomes role="img" with a label and unhides the glyph', async () => {
    const { fixture, host } = await setup();
    fixture.componentInstance.ariaLabel.set('Verified');
    fixture.detectChanges();
    expect(host.getAttribute('role')).toBe('img');
    expect(host.getAttribute('aria-label')).toBe('Verified');
    expect(
      host.querySelector('.baps-featured-icon__glyph')?.hasAttribute('aria-hidden'),
    ).toBe(false);
  });

  it('renders no baps-icon when icon is unset', async () => {
    const { fixture, host } = await setup();
    fixture.componentInstance.icon.set(undefined);
    fixture.detectChanges();
    expect(host.querySelector('baps-icon')).toBeNull();
  });

  it('takes the provided brand', async () => {
    TestBed.configureTestingModule({ providers: [provideBapsBrand('sampark')] });
    const { host } = await setup();
    expect(host.classList).toContain('baps-sampark');
  });
});
