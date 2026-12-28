import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { BapsCardHeader } from './card-header.component';

@Component({
  imports: [BapsCardHeader],
  template: `
    <baps-card-header
      title="Sabha attendance"
      description="Last 7 days, all mandirs."
      [avatarLabel]="avatarLabel()"
      [divider]="divider()"
      [menu]="true"
      (menuClick)="clicks = clicks + 1"
    >
      <span cardHeaderBadge>Live</span>
      <button cardHeaderActions type="button">Export</button>
    </baps-card-header>
  `,
})
class Host {
  readonly avatarLabel = signal<string | undefined>(undefined);
  readonly divider = signal(true);
  clicks = 0;
}

describe('BapsCardHeader', () => {
  it('puts the badge beside an h3 and the actions before the dots button', () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement.querySelector('baps-card-header');
    const line = host.querySelector('.baps-card-header__title-line');
    expect(line?.querySelector('h3')?.textContent).toBe('Sabha attendance');
    expect(line?.lastElementChild?.textContent).toBe('Live');
    const end = host.querySelector('.baps-card-header__end');
    expect(end?.firstElementChild?.textContent).toBe('Export');
    expect(end?.lastElementChild?.tagName).toBe('BAPS-BUTTON');
    (end?.querySelector('button[aria-label="More actions"]') as HTMLButtonElement).click();
    expect(fixture.componentInstance.clicks).toBe(1);
    expect(host.querySelector('baps-avatar')).toBeNull();
  });

  it('avatarLabel adds a 48px avatar; divider false sets the plain class', () => {
    const fixture = TestBed.createComponent(Host);
    fixture.componentInstance.avatarLabel.set('YS');
    fixture.componentInstance.divider.set(false);
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement.querySelector('baps-card-header');
    expect(host.querySelector('baps-avatar')?.classList).toContain('baps-avatar-l');
    expect(host.classList).toContain('baps-card-header--plain');
  });
});
