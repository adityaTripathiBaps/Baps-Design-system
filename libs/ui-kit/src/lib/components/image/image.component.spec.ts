import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { SharedModule } from 'primeng/api';
import { Image } from 'primeng/image';
import { BapsImage } from './image.component';

@Component({
  imports: [BapsImage, SharedModule],
  template: `
    <baps-image src="a.jpg" alt="Galleria" width="250" [preview]="true">
      <ng-template pTemplate="indicator"
        ><span class="custom-indicator">Open</span></ng-template
      >
    </baps-image>
    <baps-image class="plain" src="b.jpg" alt="Plain" />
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

describe('BapsImage', () => {
  it('keeps PrimeNG defaults and forwards src/alt/width', async () => {
    const f = await render();
    const [withPreview, plain] = f.debugElement
      .queryAll(By.directive(Image))
      .map((d) => d.componentInstance as Image);
    expect(plain.preview).toBe(false);
    expect(withPreview.preview).toBe(true);
    const img: HTMLImageElement = f.nativeElement.querySelector('img');
    expect(img.getAttribute('src')).toBe('a.jpg');
    expect(img.alt).toBe('Galleria');
    expect(img.getAttribute('width')).toBe('250');
  });

  it('renders the preview button with the forwarded indicator', async () => {
    const f = await render();
    const mask: HTMLButtonElement = f.nativeElement.querySelector(
      'button.p-image-preview-mask',
    );
    expect(mask).not.toBeNull();
    expect(mask.querySelector('.custom-indicator')?.textContent).toBe('Open');
    expect(f.nativeElement.querySelector('baps-image.plain button')).toBeNull();
  });
});
