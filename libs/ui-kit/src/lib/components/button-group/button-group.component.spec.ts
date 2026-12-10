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
