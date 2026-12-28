import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import {
  BapsAvatarLabelGroup,
  initialsOf,
  type BapsAvatarLabelGroupSize,
} from './avatar-label-group.component';
import type { BapsAvatarStatus } from '../avatar/avatar.component';

/**
 * The size map (label-group step -> BAPS avatar step), the decorative avatar
 * and the spoken status are all invisible in a screenshot, so they are
 * asserted here.
 */
@Component({
  standalone: true,
  imports: [BapsAvatarLabelGroup],
  template: `
    <baps-avatar-label-group
      class="consumer"
      [name]="name()"
      [supportingText]="supportingText()"
      [size]="size()"
      [statusDot]="statusDot()"
      [image]="image()"
    />
  `,
})
class Host {
  readonly name = signal('Nilesh Patel');
  readonly supportingText = signal<string | undefined>('nilesh@example.org');
  readonly size = signal<BapsAvatarLabelGroupSize>('md');
  readonly statusDot = signal<BapsAvatarStatus>(false);
  readonly image = signal<string | undefined>(undefined);
}

async function setup(patch: (h: Host) => void = () => undefined) {
  const fixture = TestBed.createComponent(Host);
  patch(fixture.componentInstance);
  fixture.detectChanges();
  await fixture.whenStable();
  fixture.detectChanges();
  return fixture.nativeElement.querySelector('baps-avatar-label-group') as HTMLElement;
}

describe('BapsAvatarLabelGroup', () => {
  it('derives initials from the first two words', () => {
    expect(initialsOf('Nilesh Patel')).toBe('NP');
    expect(initialsOf('  rajesh  kumar shah ')).toBe('RK');
    expect(initialsOf(undefined)).toBe('');
  });

  it.each([
    ['sm', 'baps-avatar-s'],
    ['lg', 'baps-avatar-l'],
    ['xl', 'baps-avatar-xl'],
  ] as const)('size %s puts .%s on the avatar and keeps consumer classes', async (size, cls) => {
    const host = await setup((h) => h.size.set(size));
    expect(host.classList.contains(`baps-avatar-label-group--${size}`)).toBe(true);
    expect(host.classList.contains('consumer')).toBe(true);
    expect(host.querySelector('baps-avatar')!.classList.contains(cls)).toBe(true);
  });

  it('renders the name, the supporting line and a hidden avatar', async () => {
    const host = await setup();
    expect(host.querySelector('.baps-avatar-label-group__title')!.textContent).toBe('Nilesh Patel');
    expect(host.querySelector('.baps-avatar-label-group__supporting')!.textContent).toBe('nilesh@example.org');
    expect(host.querySelector('baps-avatar')!.getAttribute('aria-hidden')).toBe('true');
    expect(host.querySelector('.p-avatar')!.textContent).toContain('NP');
  });

  it('omits the supporting line when unset', async () => {
    const host = await setup((h) => h.supportingText.set(undefined));
    expect(host.querySelector('.baps-avatar-label-group__supporting')).toBeNull();
  });

  it('reads an online status after the name, outside the hidden avatar', async () => {
    const host = await setup((h) => h.statusDot.set('online'));
    expect(host.querySelector('.baps-avatar-label-group__sr')!.textContent).toBe('Online');
    expect(host.querySelector('baps-avatar')!.classList.contains('baps-avatar-online')).toBe(true);
  });
});
