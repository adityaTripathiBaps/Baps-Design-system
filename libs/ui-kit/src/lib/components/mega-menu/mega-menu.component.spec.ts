import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SharedModule } from 'primeng/api';
import { BapsMegaMenu } from './mega-menu.component';

@Component({
  imports: [BapsMegaMenu, SharedModule],
  template: `<baps-mega-menu [model]="model" ariaLabel="Shop">
    <ng-template pTemplate="start"><span class="logo">BAPS</span></ng-template>
    <ng-template pTemplate="item" let-item
      ><a class="custom">{{ item.label }}</a></ng-template
    >
  </baps-mega-menu>`,
})
class Host {
  model = [
    {
      label: 'Furniture',
      items: [[{ label: 'Living Room', items: [{ label: 'Sofas' }] }]],
    },
    { label: 'Sports' },
  ];
}

describe('BapsMegaMenu', () => {
  it('renders the bar with the start and item templates', () => {
    const f = TestBed.createComponent(Host);
    f.detectChanges();
    const el: HTMLElement = f.nativeElement;
    expect(
      el.querySelector('[role="menubar"]')?.getAttribute('aria-label'),
    ).toBe('Shop');
    expect(el.querySelector('.p-megamenu-start .logo')?.textContent).toBe(
      'BAPS',
    );
    const labels = Array.from(el.querySelectorAll('.custom')).map(
      (a) => a.textContent,
    );
    expect(labels).toContain('Furniture');
    expect(labels).toContain('Sports');
  });
});
