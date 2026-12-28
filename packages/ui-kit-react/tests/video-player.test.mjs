import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsVideoPlayer, formatVideoTime, getVideoPlayerKeyAction } from '../dist/index.js';

const labels = (html) => [...html.matchAll(/baps-video-player__controls[\s\S]*$/g)][0][0].match(/aria-label="[^"]*"/g);

test('formatVideoTime', () => {
  assert.equal(formatVideoTime(75.9), '1:15');
  assert.equal(formatVideoTime(3725), '1:02:05');
  assert.equal(formatVideoTime(NaN), '0:00');
});

test('keyboard map matches the Angular player', () => {
  assert.equal(getVideoPlayerKeyAction(' ', 'DIV'), 'toggle');
  assert.equal(getVideoPlayerKeyAction(' ', 'BUTTON'), null);
  assert.equal(getVideoPlayerKeyAction('k', 'BUTTON'), 'toggle');
  assert.equal(getVideoPlayerKeyAction('M', 'DIV'), 'mute');
  assert.equal(getVideoPlayerKeyAction('ArrowLeft', 'DIV'), 'back');
  assert.equal(getVideoPlayerKeyAction('ArrowUp', 'INPUT'), null);
  assert.equal(getVideoPlayerKeyAction('ArrowDown', 'DIV'), 'quieter');
});

test('sizes add controls: sm, md, lg', () => {
  const render = (size) => renderToStaticMarkup(createElement(BapsVideoPlayer, { src: 'a.webm', size, label: 'Sabha highlights' }));
  assert.deepEqual(labels(render('sm')), ['aria-label="Play"', 'aria-label="Mute"', 'aria-label="Full screen"']);
  assert.deepEqual(labels(render('md')), ['aria-label="Play"', 'aria-label="Seek"', 'aria-label="Mute"', 'aria-label="Full screen"']);
  assert.deepEqual(labels(render('lg')), [
    'aria-label="Play"',
    'aria-label="Seek"',
    'aria-label="Mute"',
    'aria-label="Volume"',
    'aria-label="Playback speed 1x"',
    'aria-label="Full screen"',
  ]);
  assert.match(render('md'), /aria-label="Play Sabha highlights"/);
});
