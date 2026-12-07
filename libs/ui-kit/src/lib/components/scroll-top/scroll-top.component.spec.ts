import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ScrollTop } from 'primeng/scrolltop';
import { BapsScrollTop } from './scroll-top.component';

@Component({
  imports: [BapsScrollTop],
  template: `
    <div class="box" style="height: 100px; overflow: auto">
      <div style="height: 1000px"></div>
      <baps-scroll-top target="parent" [threshold]="50" />
    </div>
  `,
})
class Host {}

async function render() {
  const f = TestBed.createComponent(Host);
  f.detectChanges();
  await f.whenStable();
  f.detectChanges();
  return f;
}

describe('BapsScrollTop', () => {
  it('forwards target and threshold and keeps the other PrimeNG defaults', async () => {
    const p = (await render()).debugElement.query(By.directive(ScrollTop))
      .componentInstance as ScrollTop;
    expect(p.target).toBe('parent');
    expect(p.threshold).toBe(50);
    expect(p.behavior).toBe('smooth');
  });

  it('target="parent" watches the box the tag sits in, not the wrapper host', async () => {
    const f = await render();
    const box: HTMLElement = f.nativeElement.querySelector('.box');
    const primeEl = f.debugElement.query(By.directive(ScrollTop)).nativeElement;
    expect(primeEl.parentElement).toBe(box);
    box.scrollTop = 200;
    box.dispatchEvent(new Event('scroll'));
    f.detectChanges();
    const p = f.debugElement.query(By.directive(ScrollTop))
      .componentInstance as ScrollTop;
    expect(p.visible()).toBe(true);
  });

  it('names the real button through buttonProps, keeping rounded', async () => {
    const p = (await render()).debugElement.query(By.directive(ScrollTop))
      .componentInstance as ScrollTop;
    expect(p.buttonProps).toEqual({
      rounded: true,
      ariaLabel: 'Scroll to top',
    });
  });
});
