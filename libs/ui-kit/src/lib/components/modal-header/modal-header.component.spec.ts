import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { BapsModalHeader, type BapsModalHeaderAlign, type BapsModalHeaderLayout } from './modal-header.component';

@Component({
  imports: [BapsModalHeader],
  template: `
    <baps-modal-header
      [heading]="heading()"
      [description]="description()"
      [layout]="layout()"
      [align]="align()"
    >
      <span modalHeaderMedia class="media">icon</span>
      <a href="#">Seva guidelines</a>
    </baps-modal-header>
  `,
})
class Host {
  readonly heading = signal<string | undefined>('Seva shift confirmed');
  readonly description = signal<string | undefined>('You are on the parking team for Diwali.');
  readonly layout = signal<BapsModalHeaderLayout>('stacked');
  readonly align = signal<BapsModalHeaderAlign>('start');
}

describe('BapsModalHeader', () => {
  it('renders media, heading, description and extra content in order', () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement.querySelector('baps-modal-header');

    expect(host.querySelector('.baps-modal-header__media .media')).not.toBeNull();
    expect(host.querySelector('.baps-modal-header__title')?.textContent).toBe('Seva shift confirmed');
    expect(host.querySelector('.baps-modal-header__description')?.textContent).toBe(
      'You are on the parking team for Diwali.',
    );
    expect(host.querySelector('.baps-modal-header__text a')?.textContent).toBe('Seva guidelines');
    // The input is not called title, so no native tooltip lands on the host.
    expect(host.hasAttribute('title')).toBe(false);
    expect(host.className).toBe('');
  });

  it('maps layout and align to classes, horizontal winning over centre', () => {
    const fixture = TestBed.createComponent(Host);
    fixture.componentInstance.align.set('center');
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement.querySelector('baps-modal-header');
    expect(host.classList).toContain('baps-modal-header--center');

    fixture.componentInstance.layout.set('horizontal');
    fixture.detectChanges();
    expect(host.classList).toContain('baps-modal-header--horizontal');
    expect(host.classList).not.toContain('baps-modal-header--center');
  });

  it('drops the heading and description elements when they are not set', () => {
    const fixture = TestBed.createComponent(Host);
    fixture.componentInstance.heading.set(undefined);
    fixture.componentInstance.description.set(undefined);
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement.querySelector('baps-modal-header');
    expect(host.querySelector('.baps-modal-header__title')).toBeNull();
    expect(host.querySelector('.baps-modal-header__description')).toBeNull();
  });
});
