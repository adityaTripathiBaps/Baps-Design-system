import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsNotification } from '../dist/index.js';

test('BapsNotification icon card maps colour to the featured icon', () => {
  const html = renderToStaticMarkup(
    createElement(BapsNotification, { color: 'brand', title: 'New event', confirmLabel: 'Sign up' }),
  );
  assert.match(html, /<baps-notification role="status" class="baps-notification--icon baps-notification--brand">/);
  assert.match(html, /baps-featured-icon--primary/);
  assert.match(html, /baps-notification__link--color">Sign up</);
});

test('BapsNotification progress, avatar and image cards', () => {
  const progress = renderToStaticMarkup(createElement(BapsNotification, { title: 'Uploading', progress: 40 }));
  assert.match(progress, /40% uploaded\.\.\./);

  const avatar = renderToStaticMarkup(
    createElement(BapsNotification, { title: 'Amita Patel', avatarLabel: 'AP', timestamp: '2 mins ago' }),
  );
  assert.match(avatar, /baps-notification--avatar/);
  assert.match(avatar, /baps-notification__time">2 mins ago</);

  const image = renderToStaticMarkup(
    createElement(BapsNotification, { title: 'Album', imageSrc: 'a.jpg', color: 'error', brand: 'sampark' }),
  );
  assert.match(image, /role="alert" class="baps-notification--image baps-notification--error baps-sampark"/);
  assert.match(image, /<img class="baps-notification__image" src="a.jpg" alt=""/);
});
