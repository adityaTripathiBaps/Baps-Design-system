import { Component, ViewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SharedModule } from 'primeng/api';
import { BapsTieredMenu } from './tiered-menu.component';

const model = [
  { label: 'File', items: [{ label: 'New' }, { label: 'Open' }] },
  { label: 'Quit' },
];

@Component({
  imports: [BapsTieredMenu, SharedModule],
  template: `<baps-tiered-menu [model]="model" ariaLabel="Actions">
    <ng-template pTemplate="item" let-item let-hasSubmenu="hasSubmenu">
      <a class="custom">{{ item.label }}{{ hasSubmenu ? ' >' : '' }}</a>
    </ng-template>
  </baps-tiered-menu>`,
})
class InlineHost {
  model = model;
}

@Component({
  imports: [BapsTieredMenu],
  template: `<baps-tiered-menu
    #m
    [model]="model"
    [popup]="true"
    brand="sampark"
    (shown)="opened = true"
  />`,
})
class PopupHost {
  @ViewChild('m') m!: BapsTieredMenu;
  model = model;
  opened = false;
}

describe('BapsTieredMenu', () => {
  it('renders inline with the item template and its hasSubmenu flag', () => {
    const f = TestBed.createComponent(InlineHost);
    f.detectChanges();
    const el: HTMLElement = f.nativeElement;
    expect(el.querySelector('[role="menu"]')?.getAttribute('aria-label')).toBe(
      'Actions',
    );
    expect(
      Array.from(el.querySelectorAll('.custom')).map((a) => a.textContent),
    ).toEqual(['File >', 'Quit']);
  });

  it('opens the popup on toggle, on <body>, with the brand class', async () => {
    const f = TestBed.createComponent(PopupHost);
    f.detectChanges();
    const button = document.createElement('button');
    document.body.appendChild(button);
    f.componentInstance.m.toggle({
      currentTarget: button,
      target: button,
    } as unknown as Event);
    f.detectChanges();
    await f.whenStable();
    const panel = document.body.querySelector('.p-tieredmenu-overlay');
    expect(panel?.parentElement).toBe(document.body);
    expect(panel?.classList).toContain('baps-ds-sampark');
    expect(f.componentInstance.opened).toBe(true);
    button.remove();
  });
});
