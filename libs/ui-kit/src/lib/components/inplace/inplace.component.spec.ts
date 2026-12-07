import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { SharedModule } from 'primeng/api';
import { Inplace } from 'primeng/inplace';
import { BapsInplace } from './inplace.component';

@Component({
  imports: [BapsInplace, SharedModule],
  template: `
    <baps-inplace [(active)]="open">
      <ng-template pTemplate="display"
        ><span class="shown">View content</span></ng-template
      >
      <ng-template pTemplate="content" let-closeCallback="closeCallback">
        <span class="editor">Editing</span>
        <button type="button" class="close" (click)="closeCallback($event)">
          Done
        </button>
      </ng-template>
    </baps-inplace>
  `,
})
class Host {
  readonly open = signal(false);
}

async function render() {
  const f = TestBed.createComponent(Host);
  f.detectChanges();
  await f.whenStable();
  f.detectChanges();
  return f;
}

describe('BapsInplace', () => {
  it('keeps PrimeNG defaults', async () => {
    const p = (await render()).debugElement.query(By.directive(Inplace))
      .componentInstance as Inplace;
    expect(p.active).toBe(false);
    expect(p.closable).toBe(false);
    expect(p.disabled).toBe(false);
  });

  it('forwards the display template, then the content on click', async () => {
    const f = await render();
    const el: HTMLElement = f.nativeElement;
    expect(el.querySelector('.shown')?.textContent).toBe('View content');
    (el.querySelector('.p-inplace-display') as HTMLElement).click();
    f.detectChanges();
    expect(el.querySelector('.editor')).not.toBeNull();
    expect(f.componentInstance.open()).toBe(true);
  });

  it('closeCallback from the content template closes it', async () => {
    const f = await render();
    const el: HTMLElement = f.nativeElement;
    (el.querySelector('.p-inplace-display') as HTMLElement).click();
    f.detectChanges();
    (el.querySelector('.close') as HTMLElement).click();
    f.detectChanges();
    expect(f.componentInstance.open()).toBe(false);
    expect(el.querySelector('.shown')).not.toBeNull();
  });
});
