import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SharedModule } from 'primeng/api';
import { BapsContextMenu, type BapsContextMenuItem } from './context-menu.component';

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

@Component({
  imports: [BapsContextMenu],
  template: `<div #box class="box" tabindex="0">Seva card</div>
    <baps-context-menu [target]="box" [model]="model" ariaLabel="Seva actions" />`,
})
class AdvancedHost {
  model: BapsContextMenuItem[] = [
    { label: 'Share', sectionHeader: true },
    { label: 'Copy link', icon: 'pi pi-link', shortcut: '⌘C' },
    { label: 'Pin to top', checked: true },
    { label: 'Compact view', checked: false, selectionIndicator: 'toggle' },
    { label: 'Sort by', items: [{ label: 'Name', checked: true, selectionIndicator: 'radio' }] },
  ];
}

describe('BapsContextMenu Untitled advanced rows', () => {
  async function open(event: Event) {
    const f = TestBed.createComponent(AdvancedHost);
    document.body.appendChild(f.nativeElement);
    f.detectChanges();
    await f.whenStable();
    f.nativeElement.querySelector('.box').dispatchEvent(event);
    f.detectChanges();
    await f.whenStable();
    f.detectChanges();
    return f;
  }

  const rightClick = () =>
    new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: 5, clientY: 5 });

  it('draws shortcut, indicators and submenu arrow, with checkable roles', async () => {
    const f = await open(rightClick());
    const items = Array.from(document.body.querySelectorAll('.p-contextmenu-root-list > li'));
    const [header, copy, pin, compact, sort] = items;
    expect(header.getAttribute('role')).toBe('presentation');
    expect(header.hasAttribute('aria-label')).toBe(false);
    expect(header.querySelector('.baps-menu-row--header')).not.toBeNull();
    expect(copy.getAttribute('role')).toBe('menuitem');
    expect(copy.querySelector('kbd.baps-menu-row__shortcut')?.textContent).toBe('⌘C');
    expect(pin.getAttribute('role')).toBe('menuitemcheckbox');
    expect(pin.getAttribute('aria-checked')).toBe('true');
    expect(pin.querySelector('.baps-menu-row__checkmark')).not.toBeNull();
    expect(compact.getAttribute('aria-checked')).toBe('false');
    expect(compact.querySelector('.baps-menu-row__toggle:not(.is-checked)')).not.toBeNull();
    expect(sort.querySelector('.p-contextmenu-submenu-icon')).not.toBeNull();
    f.nativeElement.remove();
    document.body.querySelector('.p-contextmenu')?.remove();
  });

  it('opens from the keyboard with Shift+F10', async () => {
    const f = await open(
      new KeyboardEvent('keydown', { key: 'F10', shiftKey: true, bubbles: true, cancelable: true }),
    );
    expect(document.body.querySelector('.p-contextmenu [role="menu"]')?.getAttribute('aria-label')).toBe(
      'Seva actions',
    );
    f.nativeElement.remove();
    document.body.querySelector('.p-contextmenu')?.remove();
  });
});
