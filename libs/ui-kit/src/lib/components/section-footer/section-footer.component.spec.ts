import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { BapsSectionFooter, type BapsSectionFooterAlign, type BapsSectionFooterVariant } from './section-footer.component';

@Component({
  imports: [BapsSectionFooter],
  template: `
    <baps-section-footer [variant]="variant()" [align]="align()" [divider]="divider()">
      <a sectionFooterStart href="#">Seva guidelines</a>
      <button type="button">Cancel</button>
      <button type="button">Save</button>
    </baps-section-footer>
  `,
})
class Host {
  readonly variant = signal<BapsSectionFooterVariant>('section');
  readonly align = signal<BapsSectionFooterAlign>('end');
  readonly divider = signal(true);
}

describe('BapsSectionFooter', () => {
  it('splits the start slot from the buttons and maps inputs to classes', () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement.querySelector('baps-section-footer');
    expect(host.querySelector('.baps-section-footer__start a')?.textContent).toBe('Seva guidelines');
    expect(host.querySelectorAll('.baps-section-footer__end button').length).toBe(2);
    expect(host.className).toBe('');

    fixture.componentInstance.variant.set('card');
    fixture.componentInstance.align.set('start');
    fixture.componentInstance.divider.set(false);
    fixture.detectChanges();
    expect(host.classList).toContain('baps-section-footer--card');
    expect(host.classList).toContain('baps-section-footer--start');
    expect(host.classList).toContain('baps-section-footer--plain');
  });
});
