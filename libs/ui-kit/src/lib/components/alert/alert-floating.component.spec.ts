import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import {
  BapsAlertFloating,
  BapsAlertFullWidth,
  bapsAlertIcon,
  type BapsAlertColor,
} from './alert-floating.component';

@Component({
  imports: [BapsAlertFloating, BapsAlertFullWidth],
  template: `
    <baps-alert-floating
      [color]="color"
      [brand]="brand"
      title="Attendance saved"
      description="84 members were marked present."
      [confirmLabel]="confirmLabel"
      [dismissLabel]="dismissLabel"
      (dismissed)="dismissed = dismissed + 1"
      (confirmed)="confirmed = confirmed + 1"
    />
    <baps-alert-full-width
      [color]="color"
      [actionType]="actionType"
      title="Shibir registration is open"
      description="Register by 3 May."
      confirmLabel="Register now"
      (dismissed)="dismissed = dismissed + 1"
      (confirmed)="confirmed = confirmed + 1"
    />
  `,
})
class Host {
  color: BapsAlertColor = 'default';
  brand: 'mybky' | 'sampark' = 'mybky';
  actionType: 'button' | 'link' = 'button';
  confirmLabel?: string = 'View report';
  dismissLabel = 'Dismiss';
  dismissed = 0;
  confirmed = 0;
}

async function render(overrides: Partial<Host> = {}) {
  const fixture = TestBed.createComponent(Host);
  Object.assign(fixture.componentInstance, overrides);
  fixture.detectChanges();
  await fixture.whenStable();
  fixture.detectChanges();
  const root = fixture.nativeElement as HTMLElement;
  return {
    fixture,
    floating: root.querySelector('baps-alert-floating') as HTMLElement,
    full: root.querySelector('baps-alert-full-width') as HTMLElement,
  };
}

describe('bapsAlertIcon', () => {
  it('maps every Untitled colour to a featured icon', () => {
    expect(bapsAlertIcon('default')).toEqual({ icon: 'info-circle', severity: 'grey', theme: 'modern' });
    expect(bapsAlertIcon('brand')).toEqual({ icon: 'info-circle', severity: 'primary', theme: 'outline' });
    expect(bapsAlertIcon('gray').severity).toBe('grey');
    expect(bapsAlertIcon('error')).toEqual({ icon: 'alert-circle', severity: 'error', theme: 'outline' });
    expect(bapsAlertIcon('warning').severity).toBe('warning');
    expect(bapsAlertIcon('success')).toEqual({ icon: 'check-circle', severity: 'success', theme: 'outline' });
  });
});

describe('BapsAlertFloating', () => {
  it('renders title, description, both actions and a named close X', async () => {
    const { floating } = await render();
    expect(floating.querySelector('.baps-alert-floating__title')?.textContent).toContain('Attendance saved');
    expect(floating.querySelector('.baps-alert-floating__description')?.textContent).toContain('84 members');
    expect(floating.querySelector('.baps-alert-floating__link--gray')?.textContent?.trim()).toBe('Dismiss');
    expect(floating.querySelector('.baps-alert-floating__link--color')?.textContent?.trim()).toBe('View report');
    expect(floating.querySelector('.baps-alert-floating__close')?.getAttribute('aria-label')).toBe('Close');
  });

  it('sets colour, brand and role on the host and never a native tooltip', async () => {
    const { floating } = await render({ color: 'error', brand: 'sampark' });
    expect(floating.classList).toContain('baps-alert-floating--error');
    expect(floating.classList).toContain('baps-sampark');
    expect(floating.getAttribute('role')).toBe('alert');
    expect(floating.hasAttribute('title')).toBe(false);
    expect(floating.querySelector('baps-featured-icon')?.classList).toContain('baps-featured-icon--error');
  });

  it('is role=status for non-error colours', async () => {
    const { floating } = await render({ color: 'success' });
    expect(floating.getAttribute('role')).toBe('status');
  });

  it('emits dismissed from the X and the dismiss action, confirmed from confirm', async () => {
    const { fixture, floating } = await render();
    (floating.querySelector('.baps-alert-floating__close') as HTMLButtonElement).click();
    (floating.querySelector('.baps-alert-floating__link--gray') as HTMLButtonElement).click();
    (floating.querySelector('.baps-alert-floating__link--color') as HTMLButtonElement).click();
    expect(fixture.componentInstance.dismissed).toBe(2);
    expect(fixture.componentInstance.confirmed).toBe(1);
  });

  it('hides the actions row when both labels are empty', async () => {
    const { floating } = await render({ confirmLabel: undefined, dismissLabel: '' });
    expect(floating.querySelector('.baps-alert-floating__actions')).toBeNull();
    expect(floating.querySelector('.baps-alert-floating__close')).not.toBeNull();
  });
});

describe('BapsAlertFullWidth', () => {
  it('renders buttons for actionType=button', async () => {
    const { full } = await render();
    expect(full.classList).toContain('baps-alert-full-width--button');
    expect(full.querySelectorAll('baps-button').length).toBe(2);
    expect(full.querySelector('.baps-alert-floating__link')).toBeNull();
  });

  it('renders text links for actionType=link', async () => {
    const { fixture, full } = await render({ actionType: 'link' });
    expect(full.querySelectorAll('baps-button').length).toBe(0);
    (full.querySelector('.baps-alert-floating__link--color') as HTMLButtonElement).click();
    expect(fixture.componentInstance.confirmed).toBe(1);
  });

  it('gives the truncating description a title with its full text', async () => {
    const { full } = await render();
    expect(full.querySelector('.baps-alert-floating__description')?.getAttribute('title')).toBe('Register by 3 May.');
  });
});
