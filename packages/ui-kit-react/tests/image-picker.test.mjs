import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsImagePicker, bapsAcceptLabel, bapsImagePickerError } from '../dist/index.js';

const png = (size, name = 'seva.png') => new File([new Uint8Array(size)], name, { type: 'image/png' });

test('accept label and refusal messages match Angular', () => {
  assert.equal(bapsAcceptLabel('image/png,image/jpeg,image/gif,image/svg+xml'), 'PNG, JPG, GIF or SVG');
  assert.equal(bapsImagePickerError(png(10)), null);
  assert.equal(
    bapsImagePickerError(new File(['x'], 'notes.pdf', { type: 'application/pdf' })),
    'notes.pdf is not a supported image. Use PNG, JPG, GIF or SVG.',
  );
  assert.equal(bapsImagePickerError(png(5000), undefined, 1024), 'seva.png is 4 KB. Choose an image under 1 KB.');
});

test('BapsImagePicker dropzone: labelled group, placeholder, drop zone with the default description', () => {
  const html = renderToStaticMarkup(h(BapsImagePicker, { label: 'Profile photo', maxFileSize: 1024 }));
  assert.match(html, /^<baps-image-picker class="baps-image-picker--circle baps-image-picker--md">/);
  assert.match(html, /role="group" aria-labelledby="[^"]+-label" aria-describedby="[^"]+-message"/);
  assert.match(html, /<baps-file-upload/);
  assert.match(html, /PNG, JPG, GIF or SVG, up to 1 KB/);
  assert.match(html, /Upload image/);
});

test('BapsImagePicker buttons: square lg Sampark logo with Remove and Replace', () => {
  const html = renderToStaticMarkup(
    h(BapsImagePicker, { variant: 'buttons', shape: 'square', size: 'lg', brand: 'sampark', defaultSrc: '/logo.png', alt: 'Mandir logo' }),
  );
  assert.match(html, /^(?:<link rel="preload"[^>]*>)?<baps-image-picker class="baps-image-picker--square baps-image-picker--lg baps-sampark">/);
  assert.match(html, /<img src="\/logo.png" alt="Mandir logo"/);
  assert.ok(html.indexOf('Remove') < html.indexOf('Replace'));
});
