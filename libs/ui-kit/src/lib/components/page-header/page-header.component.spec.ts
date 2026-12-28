import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { BapsPageHeader } from './page-header.component';

@Component({
  imports: [BapsPageHeader],
  template: `
    <baps-page-header
      title="Volunteers"
      [description]="description()"
      [banner]="banner()"
      [centered]="centered()"
      [avatarLabel]="avatarLabel()"
      brand="sampark"
    >
      <nav pageHeaderBreadcrumbs>Trail</nav>
      <button pageHeaderActions type="button">Add volunteer</button>
      <div pageHeaderTabs>Tabs</div>
    </baps-page-header>
  `,
})
class Host {
  readonly description = signal<string | undefined>('Everyone on seva for Diwali.');
  readonly banner = signal(false);
  readonly centered = signal(false);
  readonly avatarLabel = signal<string | undefined>(undefined);
}

function setup() {
  const fixture = TestBed.createComponent(Host);
  fixture.detectChanges();
  const host: HTMLElement = fixture.nativeElement.querySelector('baps-page-header');
  return { fixture, host };
}

describe('BapsPageHeader', () => {
  it('renders the title as an h1, the description and every slot in order', () => {
    const { host } = setup();
    expect(host.querySelector('h1')?.textContent).toBe('Volunteers');
    expect(host.querySelector('.baps-page-header__description')?.textContent).toContain('Diwali');
    expect(host.hasAttribute('title')).toBe(false);
    expect(host.classList).toContain('baps-sampark');
    const order = Array.from(host.children).map((el) => el.className || el.tagName);
    expect(order).toEqual(['NAV', 'baps-page-header__main', 'DIV']);
    expect(host.querySelector('.baps-page-header__end button')?.textContent).toBe('Add volunteer');
  });

  it('banner adds the band and a profile-md avatar; centered sets its class', () => {
    const { fixture, host } = setup();
    fixture.componentInstance.banner.set(true);
    fixture.componentInstance.centered.set(true);
    fixture.componentInstance.avatarLabel.set('NP');
    fixture.detectChanges();
    expect(host.querySelector('.baps-page-header__banner')).not.toBeNull();
    expect(host.classList).toContain('baps-page-header--banner');
    expect(host.classList).toContain('baps-page-header--centered');
    const avatar = host.querySelector('baps-avatar');
    expect(avatar).not.toBeNull();
    expect(avatar?.classList).toContain('baps-avatar-profile-md');
    expect(avatar?.classList).toContain('baps-page-header__avatar');
  });
});
