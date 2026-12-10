import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SharedModule } from 'primeng/api';
import { BapsPanelMenu } from './panel-menu.component';

const model = [
  { label: 'Files', items: [{ label: 'Documents' }, { label: 'Images' }] },
  { label: 'Cloud', items: [{ label: 'Upload' }] },
];

@Component({
  imports: [BapsPanelMenu, SharedModule],
  template: `<baps-panel-menu [model]="model">
    <ng-template pTemplate="item" let-item
      ><a class="custom">{{ item.label }}</a></ng-template
    >
  </baps-panel-menu>`,
})
class TemplatedHost {
  model = model;
}

@Component({
  imports: [BapsPanelMenu],
  template: `<baps-panel-menu [model]="model" />`,
})
class PlainHost {
  model = model;
}

describe('BapsPanelMenu', () => {
  it('draws headers and rows from the item template', () => {
    const f = TestBed.createComponent(TemplatedHost);
    f.detectChanges();
    const headers = Array.from(
      f.nativeElement.querySelectorAll(
        '.p-panelmenu-header[role="button"] .custom',
      ),
    ).map((a) => (a as HTMLElement).textContent);
    expect(headers).toEqual(['Files', 'Cloud']);
  });

  it('opens a panel when its header is clicked', () => {
    const f = TestBed.createComponent(PlainHost);
    f.detectChanges();
    const header: HTMLElement = f.nativeElement.querySelector(
      '.p-panelmenu-header[role="button"]',
    );
    expect(header.getAttribute('aria-expanded')).toBe('false');
    (
      header.querySelector('.p-panelmenu-header-content') as HTMLElement
    ).click();
    f.detectChanges();
    expect(header.getAttribute('aria-expanded')).toBe('true');
  });
});
