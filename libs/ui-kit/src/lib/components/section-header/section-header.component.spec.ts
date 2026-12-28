import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { BapsSectionHeader } from './section-header.component';

@Component({
  imports: [BapsSectionHeader],
  template: `
    <baps-section-header
      title="Seva teams"
      description="Who serves where this weekend."
      [menu]="menu()"
      [divider]="true"
      (menuClick)="clicks = clicks + 1"
    >
      <input sectionHeaderSearch aria-label="Search teams" />
      <button sectionHeaderActions type="button">Add team</button>
      <div sectionHeaderTabs>Tabs</div>
    </baps-section-header>
  `,
})
class Host {
  readonly menu = signal(false);
  clicks = 0;
}

describe('BapsSectionHeader', () => {
  it('renders an h2, the slots and the divider class', () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement.querySelector('baps-section-header');
    expect(host.querySelector('h2')?.textContent).toBe('Seva teams');
    expect(host.classList).toContain('baps-section-header--divider');
    const end = host.querySelector('.baps-section-header__end');
    expect(end?.children[0].tagName).toBe('INPUT');
    expect(end?.children[1].textContent).toBe('Add team');
    expect(host.lastElementChild?.textContent).toBe('Tabs');
    expect(host.querySelector('.baps-section-header__menu')).toBeNull();
  });

  it('menu adds a named dots button that emits menuClick', () => {
    const fixture = TestBed.createComponent(Host);
    fixture.componentInstance.menu.set(true);
    fixture.detectChanges();
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('.baps-section-header__menu button');
    expect(button.getAttribute('aria-label')).toBe('More actions');
    button.click();
    expect(fixture.componentInstance.clicks).toBe(1);
  });
});
