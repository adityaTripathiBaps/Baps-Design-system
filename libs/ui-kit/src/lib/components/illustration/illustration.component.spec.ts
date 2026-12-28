import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BapsIcon } from '../icon/icon.component';
import { BapsIllustration } from './illustration.component';

@Component({
  imports: [BapsIllustration, BapsIcon],
  template: `
    <baps-illustration id="box" />
    <baps-illustration id="cloud" type="cloud" size="md" />
    <baps-illustration id="docs" type="documents" size="sm" />
    <baps-illustration id="card" type="credit-card" ariaLabel="No saved cards" brand="sampark" />
    <baps-illustration id="override" type="box" icon="upload" />
    <baps-illustration id="none" type="cloud" icon="none" />
    <baps-illustration id="slot" type="cloud"><baps-icon class="custom" name="map-pin" [size]="28" /></baps-illustration>
  `,
})
class HostComponent {}

describe('BapsIllustration', () => {
  let fixture: ComponentFixture<HostComponent>;
  const el = (sel: string) => fixture.nativeElement.querySelector(sel) as HTMLElement;
  const glyph = (id: string) => (el(`#${id} .baps-illustration__default-icon`)?.innerHTML ?? '');

  beforeEach(() => {
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
  });

  it('defaults to a decorative lg box with the cloud-upload badge at 28px', () => {
    const host = el('#box');
    expect(host.className.split(' ').sort()).toEqual(['baps-illustration--box', 'baps-illustration--lg']);
    expect(host.getAttribute('aria-hidden')).toBe('true');
    expect(host.getAttribute('role')).toBeNull();
    const icon = el('#box .baps-illustration__default-icon');
    expect(icon.style.getPropertyValue('--baps-icon-size')).toBe('28px');
    expect(glyph('box')).toBe(glyph('docs'));
  });

  it('each type draws different art and picks its own default glyph', () => {
    const art = (id: string) => el(`#${id} svg.baps-illustration__art`).innerHTML;
    expect(new Set(['box', 'cloud', 'docs', 'card'].map(art)).size).toBe(4);
    expect(glyph('cloud')).not.toBe(glyph('box'));
    expect(glyph('card')).not.toBe(glyph('box'));
    expect(glyph('card')).not.toBe(glyph('cloud'));
  });

  it('sm uses a 24px glyph', () => {
    expect(el('#docs .baps-illustration__default-icon').style.getPropertyValue('--baps-icon-size')).toBe('24px');
    expect(el('#docs').classList.contains('baps-illustration--sm')).toBe(true);
  });

  it('ariaLabel makes it an image; brand adds the Sampark class', () => {
    const host = el('#card');
    expect(host.getAttribute('role')).toBe('img');
    expect(host.getAttribute('aria-label')).toBe('No saved cards');
    expect(host.getAttribute('aria-hidden')).toBeNull();
    expect(host.classList.contains('baps-sampark')).toBe(true);
  });

  it('icon overrides the glyph; icon="none" drops the badge; projected content sits in the badge', () => {
    expect(glyph('override')).not.toBe(glyph('box'));
    expect(el('#none .baps-illustration__badge')).toBeNull();
    expect(el('#slot .baps-illustration__badge baps-icon.custom')).not.toBeNull();
  });
});
