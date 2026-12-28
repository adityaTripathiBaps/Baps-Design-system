import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BapsSocialButton } from './social-button.component';
import { SOCIAL_LOGOS } from './social-logos';

@Component({
  imports: [BapsSocialButton],
  template: `
    <baps-social-button id="g" social="google" (click)="clicks = clicks + 1" />
    <baps-social-button id="f" social="facebook" theme="color" [iconOnly]="true" />
    <baps-social-button id="a" social="apple" theme="color-brand" label="Sign up with Apple" [disabled]="true" />
    <baps-social-button id="gr" social="google" theme="gray" size="md" />
    <baps-social-button id="l" social="google" href="/auth/google" />
    <baps-social-button id="ld" social="google" href="/auth/google" [disabled]="true" [iconOnly]="true" />
  `,
})
class HostComponent {
  clicks = 0;
}

describe('BapsSocialButton', () => {
  let fixture: ComponentFixture<HostComponent>;
  const el = (sel: string) => fixture.nativeElement.querySelector(sel) as HTMLElement;

  beforeEach(() => {
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
  });

  it('maps inputs to host classes', () => {
    expect(el('#g').classList.contains('baps-social-button--google')).toBe(true);
    expect(el('#g').classList.contains('baps-social-button--brand')).toBe(true);
    expect(el('#f').className).toContain('baps-social-button--icon-only');
    expect(el('#f').className).toContain('baps-social-button--color');
  });

  it('renders a type=button with the default label', () => {
    const button = el('#g button') as HTMLButtonElement;
    expect(button.type).toBe('button');
    expect(el('#g .baps-social-button__label').textContent).toBe('Sign in with Google');
    expect(button.hasAttribute('aria-label')).toBe(false);
  });

  it('draws the logo the theme asks for, hidden from assistive tech', () => {
    const logo = el('#f .baps-social-button__logo');
    expect(logo.getAttribute('aria-hidden')).toBe('true');
    expect(logo.querySelector('svg')).toBeTruthy();
    // facebook-gray is the only logo with this grey fill and the Facebook path.
    expect(logo.innerHTML).toContain('fill="#A4A7AE"');
    expect(SOCIAL_LOGOS['facebook-gray']).toContain('M24 12C24 5.37258');
  });

  it('keeps the label as the name when icon-only', () => {
    expect(el('#f button').getAttribute('aria-label')).toBe('Sign in with Facebook');
    expect(el('#f .baps-social-button__label')).toBeNull();
  });

  it('takes a custom label and disabled', () => {
    expect(el('#a .baps-social-button__label').textContent).toBe('Sign up with Apple');
    expect((el('#a button') as HTMLButtonElement).disabled).toBe(true);
  });

  it('a click reaches the host', () => {
    (el('#g button') as HTMLButtonElement).click();
    expect(fixture.componentInstance.clicks).toBe(1);
  });

  it('gray is Untitled\'s name for color: same grey logo, own class; md adds its class', () => {
    expect(el('#gr').classList.contains('baps-social-button--gray')).toBe(true);
    expect(el('#gr').classList.contains('baps-social-button--md')).toBe(true);
    // innerHTML re-serialises <path/> as <path></path>: compare the path data.
    const paths = (html: string) => html.match(/ d="[^"]+"/g);
    expect(paths(el('#gr .baps-social-button__logo').innerHTML)).toEqual(paths(SOCIAL_LOGOS['google-gray']));
    expect(el('#g').className).not.toContain('--md');
  });

  it('href renders an anchor instead of a button', () => {
    const link = el('#l a.baps-social-button__button') as HTMLAnchorElement;
    expect(link.getAttribute('href')).toBe('/auth/google');
    expect(el('#l button')).toBeNull();
    expect(el('#l .baps-social-button__label').textContent).toBe('Sign in with Google');
  });

  it('a disabled link drops its href and says so; icon-only keeps its name', () => {
    const link = el('#ld a') as HTMLAnchorElement;
    expect(link.hasAttribute('href')).toBe(false);
    expect(link.getAttribute('aria-disabled')).toBe('true');
    expect(link.getAttribute('aria-label')).toBe('Sign in with Google');
  });
});
