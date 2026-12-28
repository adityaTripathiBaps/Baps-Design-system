import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BapsImagePicker, bapsAcceptLabel, bapsImagePickerError } from './image-picker.component';

@Component({
  imports: [BapsImagePicker],
  template: `
    <baps-image-picker id="z" label="Profile photo" [maxFileSize]="1024" (fileChange)="file = $event" (rejected)="message = $event" />
    <baps-image-picker id="b" variant="buttons" shape="square" size="lg" brand="sampark" src="/logo.png" alt="Mandir logo" (srcChange)="src = $event" />
  `,
})
class HostComponent {
  file: File | null | undefined;
  message = '';
  src: string | null | undefined;
}

const png = (size: number, name = 'seva.png') => new File([new Uint8Array(size)], name, { type: 'image/png' });

describe('BapsImagePicker', () => {
  let fixture: ComponentFixture<HostComponent>;
  const q = (sel: string) => fixture.nativeElement.querySelector(sel) as HTMLElement;
  const picker = (i: number) => fixture.debugElement.children[i].componentInstance as BapsImagePicker;

  beforeEach(() => {
    (URL as unknown as { createObjectURL: (f: Blob) => string }).createObjectURL = () => 'blob:preview';
    (URL as unknown as { revokeObjectURL: (u: string) => void }).revokeObjectURL = jest.fn();
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
  });

  it('accept label and error messages', () => {
    expect(bapsAcceptLabel('image/png,image/jpeg,image/gif,image/svg+xml')).toBe('PNG, JPG, GIF or SVG');
    expect(bapsAcceptLabel('.webp')).toBe('WEBP');
    expect(bapsImagePickerError(png(10))).toBeNull();
    expect(bapsImagePickerError(new File(['x'], 'notes.pdf', { type: 'application/pdf' }))).toBe(
      'notes.pdf is not a supported image. Use PNG, JPG, GIF or SVG.',
    );
    expect(bapsImagePickerError(png(5000), undefined, 1024)).toBe('seva.png is 4 KB. Choose an image under 1 KB.');
  });

  it('dropzone: labelled group, placeholder, file-upload zone, default description', () => {
    const group = q('#z [role="group"]');
    expect(group.getAttribute('aria-labelledby')).toBe(q('#z .baps-image-picker__label').id);
    expect(q('#z').className).toContain('baps-image-picker--circle baps-image-picker--md');
    expect(q('#z .baps-image-picker__preview svg')).not.toBeNull();
    expect(q('#z baps-file-upload').textContent).toContain('PNG, JPG, GIF or SVG, up to 1 KB');
  });

  it('an accepted file previews and emits; a refused one keeps the image and shows the message', () => {
    picker(0).pick(png(100));
    fixture.detectChanges();
    expect(q('#z .baps-image-picker__preview img').getAttribute('src')).toBe('blob:preview');
    expect(fixture.componentInstance.file?.name).toBe('seva.png');
    picker(0).pick(png(5000, 'big.png'));
    fixture.detectChanges();
    expect(fixture.componentInstance.message).toBe('big.png is 4 KB. Choose an image under 1 KB.');
    const message = q('#z .baps-image-picker__message');
    expect(message.textContent).toBe('big.png is 4 KB. Choose an image under 1 KB.');
    expect(message.classList.contains('baps-image-picker__message--error')).toBe(true);
    expect(q('#z .baps-image-picker__preview img').getAttribute('src')).toBe('blob:preview');
  });

  it('remove revokes the object URL it created and emits null', () => {
    picker(0).pick(png(100));
    fixture.detectChanges();
    picker(0).remove();
    fixture.detectChanges();
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:preview');
    expect(fixture.componentInstance.file).toBeNull();
    expect(q('#z .baps-image-picker__preview img')).toBeNull();
  });

  it('buttons variant: square lg Sampark logo with Remove and Replace', () => {
    const host = q('#b');
    expect(host.classList.contains('baps-image-picker--square') && host.classList.contains('baps-image-picker--lg')).toBe(true);
    expect(host.classList.contains('baps-sampark')).toBe(true);
    expect(q('#b img').getAttribute('alt')).toBe('Mandir logo');
    const labels = Array.from(host.querySelectorAll('baps-button')).map((b) => b.textContent?.trim());
    expect(labels).toEqual(['Remove', 'Replace']);
    picker(1).remove();
    expect(fixture.componentInstance.src).toBeNull();
    expect(URL.revokeObjectURL).not.toHaveBeenCalled();
  });
});
