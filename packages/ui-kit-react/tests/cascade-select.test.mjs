// The DOM has to exist before React's renderer is imported.
import './dom.mjs';

import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { BapsCascadeSelect } from '../dist/index.js';
import { mount, cleanup } from './dom.mjs';

// jsdom has no matchMedia; a desktop-width answer is enough here.
window.matchMedia = () => ({ matches: false, addEventListener: () => undefined, removeEventListener: () => undefined });

const flush = () => new Promise((r) => setTimeout(r, 40));
const until = async (ok) => {
  for (let i = 0; i < 50 && !ok(); i++) await flush();
};

const COUNTRIES = [
  {
    name: 'India',
    states: [
      { name: 'Gujarat', cities: [{ cname: 'Ahmedabad', code: 'AMD' }, { cname: 'Surat', code: 'STV' }] },
      { name: 'Maharashtra', cities: [{ cname: 'Mumbai', code: 'BOM' }] },
    ],
  },
  { name: 'USA', states: [{ name: 'Georgia', cities: [{ cname: 'Atlanta', code: 'ATL' }] }] },
];
const props = {
  ariaLabel: 'City',
  options: COUNTRIES,
  optionLabel: 'cname',
  optionValue: 'code',
  optionGroupLabel: 'name',
  optionGroupChildren: ['states', 'cities'],
  placeholder: 'Select a city',
};

test('BapsCascadeSelect renders PrimeNG trigger markup with the placeholder', () => {
  const html = renderToStaticMarkup(h(BapsCascadeSelect, { ...props, brand: 'sampark' }));
  assert.match(html, /^<baps-cascade-select class="baps-sampark"><div class="p-cascadeselect p-component p-inputwrapper"/);
  assert.match(html, /<div class="p-hidden-accessible"><input readOnly="" type="text" role="combobox"/);
  assert.match(html, /aria-haspopup="tree" aria-expanded="false"/);
  assert.match(html, /<span class="p-cascadeselect-label p-placeholder">Select a city<\/span>/);
  assert.match(html, /<div class="p-cascadeselect-dropdown" aria-hidden="true"><svg class="p-cascadeselect-dropdown-icon p-icon"/);
});

test('BapsCascadeSelect shows the label of the selected leaf', () => {
  const html = renderToStaticMarkup(h(BapsCascadeSelect, { ...props, value: 'BOM', showClear: true }));
  assert.match(html, /<span class="p-cascadeselect-label">Mumbai<\/span>/);
  assert.match(html, /class="p-cascadeselect-clear-icon baps-selection-clear" aria-label="Clear"/);
});

test('BapsCascadeSelect walks the tree with the keyboard and picks a leaf', async () => {
  const host = mount();
  const root = createRoot(host);
  const picked = [];
  root.render(h(BapsCascadeSelect, { ...props, onValueChange: (v) => picked.push(v) }));
  await until(() => host.querySelector('input'));
  const input = host.querySelector('input');
  input.focus();
  const key = async (k) => {
    input.dispatchEvent(new window.KeyboardEvent('keydown', { key: k, bubbles: true }));
    await flush();
  };
  await key('ArrowDown');
  await until(() => document.querySelector('.p-cascadeselect-overlay'));
  assert.equal(input.getAttribute('aria-expanded'), 'true');
  assert.deepEqual(
    [...document.querySelectorAll('[role="tree"] > .p-cascadeselect-option')].map((li) => li.getAttribute('aria-label')),
    ['India', 'USA'],
  );
  await key('ArrowDown'); // India
  await key('ArrowRight'); // Gujarat
  await key('ArrowDown'); // Maharashtra
  await key('ArrowRight'); // Mumbai
  const focused = document.querySelector('.p-cascadeselect-option.p-focus');
  assert.equal(focused.getAttribute('aria-label'), 'Mumbai');
  assert.equal(focused.getAttribute('aria-level'), '3');
  assert.equal(input.getAttribute('aria-activedescendant'), focused.id);
  assert.equal(document.querySelectorAll('.p-cascadeselect-option-active').length, 2);
  await key('Enter');
  await until(() => !document.querySelector('.p-cascadeselect-overlay'));
  assert.deepEqual(picked, ['BOM']);
  assert.equal(host.querySelector('.p-cascadeselect-label').textContent, 'Mumbai');
  root.unmount();
  cleanup();
});

test('BapsCascadeSelect opens a group on click and picks a leaf on click', async () => {
  const host = mount();
  const root = createRoot(host);
  const picked = [];
  root.render(h(BapsCascadeSelect, { ...props, onValueChange: (v) => picked.push(v) }));
  await until(() => host.querySelector('.p-cascadeselect'));
  host.querySelector('.p-cascadeselect').dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  await until(() => document.querySelector('.p-cascadeselect-overlay'));
  const click = async (label) => {
    document
      .querySelector(`.p-cascadeselect-option[aria-label="${label}"] > .p-cascadeselect-option-content`)
      .dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    await flush();
  };
  await click('USA');
  await click('Georgia');
  await click('Atlanta');
  await until(() => !document.querySelector('.p-cascadeselect-overlay'));
  assert.deepEqual(picked, ['ATL']);
  root.unmount();
  cleanup();
});
