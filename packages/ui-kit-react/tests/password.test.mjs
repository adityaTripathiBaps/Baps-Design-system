// The DOM has to exist before React's renderer is imported.
import './dom.mjs';

import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsPassword, getPasswordStrength } from '../dist/index.js';
import { mount, cleanup } from './dom.mjs';

const flush = () => new Promise((r) => setTimeout(r, 40));

const setup = (t, props) => {
  const host = mount();
  const root = createRoot(host);
  t.after(() => {
    root.unmount();
    cleanup();
  });
  root.render(createElement(BapsPassword, props));
  return host;
};

test('getPasswordStrength follows PrimeNG: strong regex, medium regex, else weak', () => {
  assert.equal(getPasswordStrength(''), null);
  assert.equal(getPasswordStrength('ab'), 'weak');
  assert.equal(getPasswordStrength('abc123'), 'medium');
  assert.equal(getPasswordStrength('Abc12345'), 'strong');
});

test('BapsPassword renders the shared p-password markup with brand and state', () => {
  const html = renderToStaticMarkup(
    createElement(BapsPassword, { defaultValue: 'x', brand: 'sampark', invalid: true, toggleMask: true, inputId: 'pw' }),
  );
  assert.match(html, /^<baps-password class="baps-sampark">/);
  assert.match(html, /class="p-component p-inputwrapper p-password p-inputwrapper-filled"/);
  assert.match(html, /type="password"/);
  assert.match(html, /class="p-password-input p-component p-inputtext p-filled p-invalid"/);
  assert.match(html, /aria-invalid="true"/);
  assert.match(html, /p-password-toggle-mask-icon p-password-unmask-icon/);
  assert.match(html, /aria-label="Show password"/);
});

test('BapsPassword overlay shows the prompt, then the strength meter while typing', async (t) => {
  const seen = [];
  const host = setup(t, { onValueChange: (v) => seen.push(v), brand: 'sampark' });
  await flush();
  const input = host.querySelector('input');
  input.focus();
  await flush();
  const overlay = () => document.querySelector('.p-password-overlay');
  assert.ok(overlay(), 'overlay opens on focus');
  assert.match(overlay().className, /baps-ds-sampark/);
  assert.equal(overlay().querySelector('.p-password-meter-text').textContent, 'Enter a password');
  assert.equal(input.getAttribute('aria-expanded'), 'true');

  // React tracks the value through its own setter; set it the way a keystroke does.
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  setter.call(input, 'Abc12345');
  input.dispatchEvent(new window.Event('input', { bubbles: true }));
  await flush();
  const label = overlay().querySelector('.p-password-meter-label');
  assert.match(label.className, /p-password-meter-strong/);
  assert.equal(label.style.width, '100%');
  assert.equal(overlay().querySelector('.p-password-meter-text').textContent, 'Strong');
  assert.deepEqual(seen, ['Abc12345']);

  input.dispatchEvent(new KeyboardEvent('keyup', { key: 'Escape', bubbles: true }));
  await flush();
  assert.equal(overlay(), null, 'Escape closes the overlay');
});

test('BapsPassword toggleMask swaps the input type, by click and by keyboard', async (t) => {
  const host = setup(t, { toggleMask: true, feedback: false, defaultValue: 'secret' });
  await flush();
  const input = host.querySelector('input');
  assert.equal(input.type, 'password');
  host.querySelector('.p-password-unmask-icon').dispatchEvent(new MouseEvent('click', { bubbles: true }));
  await flush();
  assert.equal(input.type, 'text');
  const hide = host.querySelector('.p-password-mask-icon');
  assert.equal(hide.getAttribute('aria-label'), 'Hide password');
  hide.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
  await flush();
  assert.equal(input.type, 'password');
});

test('BapsPassword showClear empties the value and reports it', async (t) => {
  const seen = [];
  let cleared = 0;
  const host = setup(t, {
    showClear: true,
    feedback: false,
    defaultValue: 'secret',
    onValueChange: (v) => seen.push(v),
    onClear: () => cleared++,
  });
  await flush();
  host.querySelector('.p-password-clear-icon').dispatchEvent(new MouseEvent('click', { bubbles: true }));
  await flush();
  assert.equal(host.querySelector('input').value, '');
  assert.equal(host.querySelector('.p-password-clear-icon'), null);
  assert.deepEqual(seen, [null]);
  assert.equal(cleared, 1);
});
