import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SharedModule } from 'primeng/api';
import { BapsMenubar } from './menubar.component';

@Component({
  imports: [BapsMenubar, SharedModule],
  template: `<baps-menubar [model]="model" ariaLabel="Main">
    <ng-template pTemplate="start"><span class="logo">BAPS</span></ng-template>
    <ng-template pTemplate="end"><span class="end">end</span></ng-template>
    <ng-template pTemplate="item" let-item let-root="root">
      <a class="custom">{{ item.label }}{{ root ? '*' : '' }}</a>
    </ng-template>
  </baps-menubar>`,
})
class Host {
  model = [{ label: 'Home' }, { label: 'Projects', items: [{ label: 'Kit' }] }];
}

describe('BapsMenubar', () => {
  it('renders the bar with start, end and item templates', () => {
    const f = TestBed.createComponent(Host);
    f.detectChanges();
    const el: HTMLElement = f.nativeElement;
    expect(
      el.querySelector('[role="menubar"]')?.getAttribute('aria-label'),
    ).toBe('Main');
    expect(el.querySelector('.p-menubar-start .logo')?.textContent).toBe(
      'BAPS',
    );
    expect(el.querySelector('.p-menubar-end .end')?.textContent).toBe('end');
    expect(
      Array.from(el.querySelectorAll('.custom')).map((a) => a.textContent),
    ).toEqual(['Home*', 'Projects*', 'Kit']);
  });
});
