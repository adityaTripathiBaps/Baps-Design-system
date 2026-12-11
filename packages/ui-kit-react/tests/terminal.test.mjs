// The DOM has to exist before React's renderer is imported.
import './dom.mjs';

import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsTerminal } from '../dist/index.js';
import { mount, cleanup } from './dom.mjs';

const flush = () => new Promise((r) => setTimeout(r, 60));
const until = async (ok) => {
  for (let i = 0; i < 40 && !ok(); i++) await flush();
};

test('BapsTerminal renders PrimeNG markup with a named prompt', () => {
  assert.equal(
    renderToStaticMarkup(h(BapsTerminal, { welcomeMessage: 'Hi', prompt: 'kit $', brand: 'sampark' })),
    '<baps-terminal><div class="p-terminal p-component baps-sampark">' +
      '<div class="p-terminal-welcome-message">Hi</div><div class="p-terminal-command-list"></div>' +
      '<div class="p-terminal-prompt"><span class="p-terminal-prompt-label">kit $</span>' +
      '<input type="text" class="p-terminal-prompt-value" autoComplete="off" aria-label="Command" value=""/>' +
      '</div></div></baps-terminal>',
  );
});

test('BapsTerminal records a command on Enter and prints the response', async () => {
  const host = mount();
  const root = createRoot(host);
  const seen = [];
  root.render(
    h(BapsTerminal, {
      prompt: 'kit $',
      onCommandSubmit: (e) => {
        seen.push(e.command);
        setTimeout(() => e.respond(`echo ${e.command}`), 10);
      },
    }),
  );
  await until(() => host.querySelector('input'));
  const input = host.querySelector('input');
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  setter.call(input, 'date');
  input.dispatchEvent(new window.Event('input', { bubbles: true }));
  await flush();
  input.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
  await until(() => host.querySelector('.p-terminal-command-response')?.textContent);
  assert.deepEqual(seen, ['date']);
  assert.equal(host.querySelector('.p-terminal-command-value').textContent, 'date');
  assert.equal(host.querySelector('.p-terminal-command-response').textContent, 'echo date');
  assert.equal(input.value, '', 'the prompt clears');
  root.unmount();
  cleanup();
});
