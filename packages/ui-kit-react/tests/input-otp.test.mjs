// The DOM has to exist before React's renderer is imported.
import './dom.mjs';

import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsInputOtp } from '../dist/index.js';
import { mount, cleanup } from './dom.mjs';

const flush = () => new Promise((r) => setTimeout(r, 40));

const setup = (t, props) => {
  const host = mount();
  const root = createRoot(host);
  t.after(() => {
    root.unmount();
    cleanup();
  });
  root.render(createElement(BapsInputOtp, props));
  return host;
};

/** Types one character the way a browser does: value setter + input event. */
const type = (input, text) => {
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  setter.call(input, text);
  const event = new window.InputEvent('input', { bubbles: true, inputType: 'insertText', data: text });
  input.dispatchEvent(event);
};

test('BapsInputOtp renders the shared p-inputotp markup with labels and separator', () => {
  const html = renderToStaticMarkup(createElement(BapsInputOtp, { inputId: 'otp', brand: 'sampark', invalid: true }));
  assert.match(html, /^<baps-input-otp class="baps-sampark"><div class="p-component p-inputotp">/);
  assert.equal(html.match(/class="p-inputotp-input p-component p-inputtext p-invalid"/g).length, 6);
  assert.match(html, /id="otp" class="[^"]*" maxLength="6" inputMode="numeric" autoComplete="one-time-code"/);
  assert.match(html, /aria-label="Digit 6 of 6"/);
  assert.equal(html.match(/baps-input-otp__separator/g).length, 1);
  const four = renderToStaticMarkup(createElement(BapsInputOtp, { length: 4 }));
  assert.equal(four.match(/baps-input-otp__separator/g), null, 'only 6 cells get the separator by default');
});

test('BapsInputOtp size adds the Untitled cell-size class; unset adds none', () => {
  const lg = renderToStaticMarkup(createElement(BapsInputOtp, { size: 'lg', length: 4 }));
  assert.match(lg, /^<baps-input-otp class="baps-input-otp--lg">/);
  const plain = renderToStaticMarkup(createElement(BapsInputOtp, { length: 4 }));
  assert.match(plain, /^<baps-input-otp>/);
});

test('BapsInputOtp advances on type, rejects letters, Backspace on an empty cell steps back', async (t) => {
  const seen = [];
  const host = setup(t, { length: 4, onValueChange: (v) => seen.push(v) });
  await flush();
  const cells = [...host.querySelectorAll('input')];
  cells[0].focus();
  type(cells[0], '4');
  await flush();
  assert.equal(document.activeElement, cells[1]);
  type(cells[1], '2');
  await flush();
  assert.deepEqual(seen, ['4', '42']);

  const letter = new window.KeyboardEvent('keydown', { key: 'a', bubbles: true, cancelable: true });
  cells[2].dispatchEvent(letter);
  assert.equal(letter.defaultPrevented, true, 'integerOnly blocks a letter');

  cells[2].dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Backspace', bubbles: true, cancelable: true }));
  await flush();
  assert.equal(document.activeElement, cells[1]);
});

test('BapsInputOtp pasting a code fills every cell; a non-number is ignored when integerOnly', async (t) => {
  const seen = [];
  const host = setup(t, { onValueChange: (v) => seen.push(v) });
  await flush();
  const cells = [...host.querySelectorAll('input')];
  const paste = (text) => {
    const event = new window.Event('paste', { bubbles: true, cancelable: true });
    event.clipboardData = { getData: () => text };
    cells[0].dispatchEvent(event);
  };
  paste('12ab56');
  await flush();
  assert.deepEqual(seen, []);
  paste('1234567');
  await flush();
  assert.deepEqual(seen, ['123456']);
  assert.deepEqual(cells.map((c) => c.value), ['1', '2', '3', '4', '5', '6']);
});

test('BapsInputOtp first cell takes a whole autofilled code', async (t) => {
  const seen = [];
  const host = setup(t, { onValueChange: (v) => seen.push(v) });
  await flush();
  const first = host.querySelector('input');
  type(first, '654321');
  await flush();
  assert.deepEqual(seen, ['654321']);
});
