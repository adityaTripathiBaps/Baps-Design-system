import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { BapsInlineCta } from './inline-cta.component';

@Component({
  imports: [BapsInlineCta],
  template: `
    <baps-inline-cta
      title="Diwali seva sign-up is open"
      description="Choose a shift before 20 October."
      icon="calendar"
      [image]="image()"
      [dismissible]="true"
      layout="column"
      (dismissed)="dismissed = dismissed + 1"
    >
      <input aria-label="Email" />
      <button inlineCtaActions type="button">Choose a shift</button>
    </baps-inline-cta>
  `,
})
class Host {
  readonly image = signal<string | undefined>(undefined);
  dismissed = 0;
}

describe('BapsInlineCta', () => {
  it('renders the featured icon, text, default slot and actions in order', () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement.querySelector('baps-inline-cta');
    expect(host.querySelector('.baps-inline-cta__media baps-featured-icon')).not.toBeNull();
    const body = host.querySelector('.baps-inline-cta__body');
    expect(Array.from(body?.children ?? []).map((el) => el.className || el.tagName)).toEqual([
      'baps-inline-cta__text',
      'INPUT',
      'baps-inline-cta__actions',
    ]);
    expect(host.classList).toContain('baps-inline-cta--column');
    expect(host.hasAttribute('title')).toBe(false);
  });

  it('image wins over icon, and the X emits dismissed', () => {
    const fixture = TestBed.createComponent(Host);
    fixture.componentInstance.image.set('mandir.jpg');
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement.querySelector('baps-inline-cta');
    expect(host.querySelector('baps-featured-icon')).toBeNull();
    expect(host.querySelector('img')?.getAttribute('alt')).toBe('');
    (host.querySelector('button[aria-label="Dismiss"]') as HTMLButtonElement).click();
    expect(fixture.componentInstance.dismissed).toBe(1);
  });
});
