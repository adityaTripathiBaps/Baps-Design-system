import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SharedModule } from 'primeng/api';
import { BapsImageCompare } from './image-compare.component';

@Component({
  imports: [BapsImageCompare, SharedModule],
  template: `
    <baps-image-compare [ariaLabelledby]="labelledBy()">
      <ng-template pTemplate="left"
        ><img class="left" src="a.jpg" alt="Before"
      /></ng-template>
      <ng-template pTemplate="right"
        ><img class="right" src="b.jpg" alt="After"
      /></ng-template>
    </baps-image-compare>
  `,
})
class Host {
  readonly labelledBy = signal<string | undefined>(undefined);
}

async function render() {
  const f = TestBed.createComponent(Host);
  f.detectChanges();
  await f.whenStable();
  f.detectChanges();
  return f;
}

describe('BapsImageCompare', () => {
  it('forwards both images', async () => {
    const el: HTMLElement = (await render()).nativeElement;
    expect(el.querySelector('img.left')).not.toBeNull();
    expect(el.querySelector('img.right')).not.toBeNull();
  });

  it('names the range input, not the role-less root', async () => {
    const f = await render();
    const el: HTMLElement = f.nativeElement;
    const range = el.querySelector('input[type="range"]');
    expect(range?.getAttribute('aria-label')).toBe('Compare images');
    expect(
      el.querySelector('.p-imagecompare')?.hasAttribute('aria-label'),
    ).toBe(false);
    f.componentInstance.labelledBy.set('cap');
    f.detectChanges();
    expect(range?.getAttribute('aria-labelledby')).toBe('cap');
    expect(range?.hasAttribute('aria-label')).toBe(false);
  });
});
