import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { BapsFileUploadItem, bapsReadableFileSize } from './file-upload-item.component';

@Component({
  imports: [BapsFileUploadItem],
  template: `
    <baps-file-upload-item
      name="Annakut-photo.jpg"
      [size]="720896"
      [progress]="progress"
      [failed]="failed"
      [variant]="variant"
      [brand]="brand"
      (deleted)="deleted = deleted + 1"
      (retried)="retried = retried + 1"
    />
  `,
})
class Host {
  progress = 40;
  failed = false;
  variant: 'bar' | 'fill' = 'bar';
  brand: 'mybky' | 'sampark' = 'mybky';
  deleted = 0;
  retried = 0;
}

async function render(overrides: Partial<Host> = {}) {
  const fixture = TestBed.createComponent(Host);
  Object.assign(fixture.componentInstance, overrides);
  fixture.detectChanges();
  await fixture.whenStable();
  fixture.detectChanges();
  return {
    fixture,
    el: (fixture.nativeElement as HTMLElement).querySelector('baps-file-upload-item') as HTMLElement,
  };
}

describe('bapsReadableFileSize', () => {
  it('uses whole 1024-step units like Untitled', () => {
    expect(bapsReadableFileSize(0)).toBe('0 KB');
    expect(bapsReadableFileSize(500)).toBe('500 B');
    expect(bapsReadableFileSize(720896)).toBe('704 KB');
    expect(bapsReadableFileSize(1258291)).toBe('1 MB');
  });
});

describe('BapsFileUploadItem', () => {
  it('is a listitem with the name, size, extension and an uploading bar', async () => {
    const { el } = await render();
    expect(el.getAttribute('role')).toBe('listitem');
    expect(el.classList).toContain('baps-file-upload-item--bar');
    expect(el.querySelector('.baps-file-upload-item__name')?.textContent).toBe('Annakut-photo.jpg');
    expect(el.querySelector('.baps-file-upload-item__size')?.textContent).toBe('704 KB');
    expect(el.querySelector('.baps-file-upload-item__ext')?.textContent).toBe('JPG');
    expect(el.textContent).toContain('Uploading...');
    expect(el.querySelector('baps-progressbar')).not.toBeNull();
  });

  it('says Complete at 100', async () => {
    const { el } = await render({ progress: 100 });
    expect(el.classList).toContain('baps-file-upload-item--complete');
    expect(el.querySelector('.baps-file-upload-item__status--success')?.textContent).toContain('Complete');
  });

  it('says Failed, drops the bar and offers Try again', async () => {
    const { fixture, el } = await render({ failed: true });
    expect(el.classList).toContain('baps-file-upload-item--failed');
    expect(el.querySelector('.baps-file-upload-item__status--error')?.textContent).toContain('Failed');
    expect(el.querySelector('baps-progressbar')).toBeNull();
    (el.querySelector('.baps-file-upload-item__retry') as HTMLButtonElement).click();
    expect(fixture.componentInstance.retried).toBe(1);
  });

  it('fill variant: a progressbar fill and the percentage, message on failure', async () => {
    const { el } = await render({ variant: 'fill', progress: 40 });
    const fill = el.querySelector('.baps-file-upload-item__fill') as HTMLElement;
    expect(fill.getAttribute('role')).toBe('progressbar');
    expect(fill.getAttribute('aria-valuenow')).toBe('40');
    expect(fill.style.transform).toBe('translateX(-60%)');
    expect(el.querySelector('.baps-file-upload-item__status')?.textContent).toContain('40%');

    const failed = await render({ variant: 'fill', failed: true });
    expect(failed.el.querySelector('.baps-file-upload-item__fill')).toBeNull();
    expect(failed.el.querySelector('.baps-file-upload-item__size')?.textContent).toBe('Upload failed, please try again');
  });

  it('names the delete button with the file and emits deleted', async () => {
    const { fixture, el } = await render({ brand: 'sampark' });
    const del = el.querySelector('.baps-file-upload-item__delete') as HTMLButtonElement;
    expect(del.getAttribute('aria-label')).toBe('Delete Annakut-photo.jpg');
    del.click();
    expect(fixture.componentInstance.deleted).toBe(1);
    expect(el.classList).toContain('baps-sampark');
  });
});
