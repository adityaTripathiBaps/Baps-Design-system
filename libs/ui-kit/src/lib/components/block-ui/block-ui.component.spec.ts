import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { BlockUI } from 'primeng/blockui';
import { BapsBlockUI } from './block-ui.component';

@Component({
  imports: [BapsBlockUI],
  template: `
    <div #box class="box">content</div>
    <baps-block-ui [target]="box" [blocked]="blocked()"
      ><span class="msg">Saving</span></baps-block-ui
    >
  `,
})
class Host {
  readonly blocked = signal(false);
}

async function render() {
  const f = TestBed.createComponent(Host);
  f.detectChanges();
  await f.whenStable();
  f.detectChanges();
  return f;
}

describe('BapsBlockUI', () => {
  it('keeps PrimeNG defaults', async () => {
    const p = (await render()).debugElement.query(By.directive(BlockUI))
      .componentInstance as BlockUI;
    expect(p.autoZIndex).toBe(true);
    expect(p.baseZIndex).toBe(0);
    expect(p.blocked).toBe(false);
  });

  it('adapts a plain element target and moves the mask into it', async () => {
    const f = await render();
    f.componentInstance.blocked.set(true);
    f.detectChanges();
    const box: HTMLElement = f.nativeElement.querySelector('.box');
    const mask = box.querySelector('.p-blockui');
    expect(mask).not.toBeNull();
    expect(mask?.classList.contains('p-overlay-mask')).toBe(true);
    expect(mask?.querySelector('.msg')?.textContent).toBe('Saving');
    expect(box.style.position).toBe('relative');
  });
});
