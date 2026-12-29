import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BapsBadgeGroup } from './badge-group.component';

@Component({
  imports: [BapsBadgeGroup],
  template: `
    <baps-badge-group id="l" badge="New" message="Volunteer sign-up is open" />
    <baps-badge-group id="t" badge="Update" message="Seat passes are ready" badgePosition="trailing" color="success" size="lg" [arrow]="true" brand="sampark" />
    <baps-badge-group id="la" badge="New" message="Read the guide" [arrow]="true" class="consumer" />
    <baps-badge-group id="m" badge="Live" message="Sabha is streaming" theme="modern" color="success" />
    <baps-badge-group id="mt" badge="Read" message="New seva roster" theme="modern" badgePosition="trailing" />
  `,
})
class HostComponent {}

describe('BapsBadgeGroup', () => {
  let fixture: ComponentFixture<HostComponent>;
  const el = (sel: string) => fixture.nativeElement.querySelector(sel) as HTMLElement;
  const kids = (sel: string) =>
    Array.from(el(sel).children).map((c) => (c as HTMLElement).className);

  beforeEach(() => {
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
  });

  it('defaults to a leading primary md group without an arrow', () => {
    expect(el('#l').className.split(' ').sort()).toEqual(['baps-badge-group--leading', 'baps-badge-group--md', 'baps-badge-group--primary']);
    expect(kids('#l')).toEqual(['baps-badge-group__badge', 'baps-badge-group__content']);
    expect(el('#l .baps-badge-group__badge').textContent?.trim()).toBe('New');
    expect(el('#l .baps-badge-group__message').textContent).toBe('Volunteer sign-up is open');
    expect(el('#l baps-icon')).toBeNull();
  });

  it('trailing puts the message first and the arrow inside the badge, in DOM order', () => {
    const host = el('#t');
    expect(host.className).toContain('baps-badge-group--success');
    expect(host.className).toContain('baps-badge-group--lg');
    expect(host.className).toContain('baps-badge-group--trailing');
    expect(host.classList.contains('baps-sampark')).toBe(true);
    expect(kids('#t')).toEqual(['baps-badge-group__message', 'baps-badge-group__badge']);
    const arrow = el('#t .baps-badge-group__badge baps-icon');
    expect(arrow.style.getPropertyValue('--baps-icon-size')).toBe('12px');
  });

  it('leading arrow follows the message at 16px and is decorative', () => {
    const arrow = el('#la .baps-badge-group__content baps-icon');
    expect(arrow.style.getPropertyValue('--baps-icon-size')).toBe('16px');
    expect(arrow.querySelector('.baps-icon__glyph')?.getAttribute('aria-hidden')).toBe('true');
    expect(el('#la').classList.contains('consumer')).toBe(true);
  });

  it('theme="modern" adds the modifier and a decorative dot as the badge\'s first child', () => {
    expect(el('#m').classList.contains('baps-badge-group--modern')).toBe(true);
    const dot = el('#m .baps-badge-group__badge').firstElementChild as HTMLElement;
    expect(dot.className).toBe('baps-badge-group__dot');
    expect(dot.getAttribute('aria-hidden')).toBe('true');
    expect(el('#m .baps-badge-group__badge').textContent?.trim()).toBe('Live');
    // Trailing: the dot leads the pill (Untitled modern trailing anatomy).
    expect(el('#mt').firstElementChild?.className).toBe('baps-badge-group__dot');
    expect(el('#mt .baps-badge-group__badge .baps-badge-group__dot')).toBeNull();
  });

  it('light theme renders no dot and no modern modifier', () => {
    expect(el('#l').classList.contains('baps-badge-group--modern')).toBe(false);
    expect(el('#l .baps-badge-group__dot')).toBeNull();
  });
});
