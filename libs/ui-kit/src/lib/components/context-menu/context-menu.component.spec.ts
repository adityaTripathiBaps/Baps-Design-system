import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SharedModule } from 'primeng/api';
import { BapsContextMenu } from './context-menu.component';

@Component({
  imports: [BapsContextMenu, SharedModule],
  template: `<div #box class="box">Right-click</div>
    <baps-context-menu
      [target]="box"
      [model]="model"
      brand="sampark"
      ariaLabel="Image actions"
      (shown)="opened = opened + 1"
    >
      <ng-template pTemplate="item" let-item>
        <a class="custom">{{ item.label }}</a>
      </ng-template>
    </baps-context-menu>`,
})
class Host {
  model = [{ label: 'Copy' }, { label: 'Delete' }];
  opened = 0;
}

describe('BapsContextMenu', () => {
  it('opens on the target right-click, on <body>, branded and templated', async () => {
    const f = TestBed.createComponent(Host);
    document.body.appendChild(f.nativeElement);
    f.detectChanges();
    await f.whenStable();
    f.nativeElement.querySelector('.box').dispatchEvent(
      new MouseEvent('contextmenu', {
        bubbles: true,
        cancelable: true,
        clientX: 10,
        clientY: 10,
      }),
    );
    f.detectChanges();
    await f.whenStable();
    const panel = document.body.querySelector('.p-contextmenu');
    expect(panel?.parentElement).toBe(document.body);
    expect(panel?.classList).toContain('baps-ds-sampark');
    expect(
      panel?.querySelector('[role="menu"]')?.getAttribute('aria-label'),
    ).toBe('Image actions');
    expect(
      Array.from(panel?.querySelectorAll('.custom') ?? []).map(
        (a) => a.textContent,
      ),
    ).toEqual(['Copy', 'Delete']);
    expect(f.componentInstance.opened).toBe(1);
    f.nativeElement.remove();
  });
});
