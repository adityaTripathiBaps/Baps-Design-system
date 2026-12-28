import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsFileUploadItem, bapsReadableFileSize, bapsFileMatchesAccept } from '../dist/index.js';

test('bapsReadableFileSize uses whole 1024-step units', () => {
  assert.equal(bapsReadableFileSize(0), '0 KB');
  assert.equal(bapsReadableFileSize(720896), '704 KB');
});

test('bapsFileMatchesAccept follows native accept rules', () => {
  const pdf = new File(['x'], 'a.pdf', { type: 'application/pdf' });
  assert.equal(bapsFileMatchesAccept(pdf, 'image/*'), false);
  assert.equal(bapsFileMatchesAccept(pdf, '.pdf'), true);
});

test('BapsFileUploadItem bar variant: uploading, complete and failed', () => {
  const uploading = renderToStaticMarkup(
    createElement(BapsFileUploadItem, { name: 'Annakut-photo.jpg', size: 720896, progress: 40 }),
  );
  assert.match(uploading, /<baps-file-upload-item role="listitem" class="baps-file-upload-item--bar">/);
  assert.match(uploading, /Uploading\.\.\./);
  assert.match(uploading, />JPG</);
  assert.match(uploading, /aria-label="Delete Annakut-photo.jpg"/);

  const complete = renderToStaticMarkup(createElement(BapsFileUploadItem, { name: 'a.pdf', progress: 100 }));
  assert.match(complete, /baps-file-upload-item--complete/);
  assert.match(complete, /Complete/);

  const failed = renderToStaticMarkup(createElement(BapsFileUploadItem, { name: 'a.pdf', failed: true }));
  assert.match(failed, /baps-file-upload-item--failed/);
  assert.match(failed, /baps-file-upload-item__retry">Try again</);
});

test('BapsFileUploadItem fill variant shows the percentage and the fill', () => {
  const html = renderToStaticMarkup(
    createElement(BapsFileUploadItem, { name: 'a.pdf', variant: 'fill', progress: 40, brand: 'sampark' }),
  );
  assert.match(html, /baps-file-upload-item--fill baps-sampark/);
  assert.match(html, /role="progressbar"/);
  assert.match(html, /translateX\(-60%\)/);
  assert.match(html, /40%/);
});
