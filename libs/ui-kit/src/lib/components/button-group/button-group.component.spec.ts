import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { BapsButton } from '../button/button.component';
import { BapsButtonGroup } from './button-group.component';

@Component({
  imports: [BapsButtonGroup, BapsButton],
  template: `<baps-button-group>
    <baps-button label="Save" />
    <baps-button label="Delete" />
    <baps-button label="Cancel" />
  </baps-button-group>`,
})
class Host {}

describe('BapsButtonGroup', () => {
  it('renders a role="group" holding the projected buttons', () => {
    const f = TestBed.createComponent(Host);
    f.detectChanges();
    const group: HTMLElement = f.nativeElement.querySelector('.p-buttongroup');
    expect(group.getAttribute('role')).toBe('group');
    // baps-button hosts are direct children: the button-group partial's
    // sibling selectors depend on it.
    expect(
      Array.from(group.children).map((c) => c.tagName.toLowerCase()),
    ).toEqual(['baps-button', 'baps-button', 'baps-button']);
  });
});

@Component({
  imports: [BapsButtonGroup, BapsButton],
  template: `<baps-button-group ariaLabel="Calendar view">
    <baps-button label="Day" severity="secondary" [outlined]="true" [pressed]="false" />
    <baps-button label="Week" severity="secondary" [outlined]="true" [pressed]="true" />
  </baps-button-group>`,
})
class CurrentHost {}

describe('BapsButtonGroup current segment', () => {
  it('names the group and marks the current button aria-pressed', async () => {
    const f = TestBed.createComponent(CurrentHost);
    f.detectChanges();
    await f.whenStable();
    const group: HTMLElement = f.nativeElement.querySelector('.p-buttongroup');
    expect(group.getAttribute('aria-label')).toBe('Calendar view');
    const pressed = Array.from(group.querySelectorAll('button')).map((b) => b.getAttribute('aria-pressed'));
    expect(pressed).toEqual(['false', 'true']);
  });
});

@Component({
  imports: [BapsButtonGroup, BapsButton],
  template: `<baps-button-group ariaLabel="Text formatting">
    <baps-button label="Bold" [dot]="true" [pressed]="bold" (click)="bold = !bold" />
    <baps-button label="Italic" [pressed]="true" />
    <baps-button label="Underline" [pressed]="false" [disabled]="true" />
  </baps-button-group>`,
})
class StatesHost {
  bold = false;
}

describe('BapsButtonGroup dot, disabled and multiple selection', () => {
  it('keeps several items pressed, toggles on click and disables one item', async () => {
    const f = TestBed.createComponent(StatesHost);
    f.detectChanges();
    await f.whenStable();
    const hosts: HTMLElement[] = Array.from(f.nativeElement.querySelectorAll('baps-button'));
    expect(hosts[0].classList.contains('baps-button-dot')).toBe(true);
    const buttons: HTMLButtonElement[] = hosts.map((h) => h.querySelector('button') as HTMLButtonElement);
    expect(buttons[2].disabled).toBe(true);
    buttons[0].click();
    f.detectChanges();
    await f.whenStable();
    expect(buttons.map((b) => b.getAttribute('aria-pressed'))).toEqual(['true', 'true', 'false']);
  });
});
