import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { BapsNotification, type BapsNotificationColor } from './notification.component';

@Component({
  imports: [BapsNotification],
  template: `
    <baps-notification
      [color]="color"
      [brand]="brand"
      title="Registration confirmed"
      description="Nilesh is on the parking team."
      [timestamp]="timestamp"
      confirmLabel="View details"
      [progress]="progress"
      [avatarLabel]="avatarLabel"
      [imageSrc]="imageSrc"
      (dismissed)="dismissed = dismissed + 1"
      (confirmed)="confirmed = confirmed + 1"
    />
  `,
})
class Host {
  color: BapsNotificationColor = 'default';
  brand: 'mybky' | 'sampark' = 'mybky';
  timestamp?: string;
  progress?: number;
  avatarLabel?: string;
  imageSrc?: string;
  dismissed = 0;
  confirmed = 0;
}

async function render(overrides: Partial<Host> = {}) {
  const fixture = TestBed.createComponent(Host);
  Object.assign(fixture.componentInstance, overrides);
  fixture.detectChanges();
  await fixture.whenStable();
  fixture.detectChanges();
  return { fixture, el: (fixture.nativeElement as HTMLElement).querySelector('baps-notification') as HTMLElement };
}

describe('BapsNotification', () => {
  it('defaults to the icon card with a framed grey featured icon', async () => {
    const { el } = await render();
    expect(el.classList).toContain('baps-notification--icon');
    expect(el.classList).toContain('baps-notification--default');
    const icon = el.querySelector('baps-featured-icon')!;
    expect(icon.classList).toContain('baps-featured-icon--modern');
    expect(icon.classList).toContain('baps-featured-icon--grey');
    expect(el.getAttribute('role')).toBe('status');
    expect(el.hasAttribute('title')).toBe(false);
  });

  it('maps brand to the primary outline icon and error to role=alert', async () => {
    const brand = await render({ color: 'brand' });
    expect(brand.el.querySelector('baps-featured-icon')!.classList).toContain('baps-featured-icon--primary');
    const error = await render({ color: 'error', brand: 'sampark' });
    expect(error.el.getAttribute('role')).toBe('alert');
    expect(error.el.classList).toContain('baps-sampark');
  });

  it('adds a progress bar with the default caption', async () => {
    const { el } = await render({ progress: 40 });
    expect(el.querySelector('baps-progressbar')).not.toBeNull();
    expect(el.textContent).toContain('40% uploaded...');
  });

  it('switches to the avatar card and shows the timestamp', async () => {
    const { el } = await render({ avatarLabel: 'AP', timestamp: '2 mins ago' });
    expect(el.classList).toContain('baps-notification--avatar');
    expect(el.querySelector('baps-avatar')).not.toBeNull();
    expect(el.querySelector('baps-featured-icon')).toBeNull();
    expect(el.querySelector('.baps-notification__time')?.textContent).toBe('2 mins ago');
  });

  it('switches to the image card', async () => {
    const { el } = await render({ imageSrc: 'photo.jpg' });
    expect(el.classList).toContain('baps-notification--image');
    expect(el.querySelector('img.baps-notification__image')?.getAttribute('alt')).toBe('');
  });

  it('emits dismissed from the X and dismiss action, confirmed from confirm', async () => {
    const { fixture, el } = await render();
    (el.querySelector('.baps-notification__close') as HTMLButtonElement).click();
    (el.querySelector('.baps-notification__link--gray') as HTMLButtonElement).click();
    (el.querySelector('.baps-notification__link--color') as HTMLButtonElement).click();
    expect(fixture.componentInstance.dismissed).toBe(2);
    expect(fixture.componentInstance.confirmed).toBe(1);
  });
});
