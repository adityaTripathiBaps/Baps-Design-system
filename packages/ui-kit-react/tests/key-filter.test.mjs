import assert from 'node:assert/strict';
import test from 'node:test';
import { keyFilter, matchesKeyFilter } from '../dist/index.js';

const press = (filter, value, key, mods = {}) => {
  let blocked = false;
  keyFilter(filter).onKeyDown({ key, ...mods, currentTarget: { value }, preventDefault: () => (blocked = true) });
  return blocked;
};
const paste = (filter, text) => {
  let blocked = false;
  keyFilter(filter).onPaste({ clipboardData: { getData: () => text }, preventDefault: () => (blocked = true) });
  return blocked;
};

test('keyFilter blocks keys that break value + key, like PrimeNG keypress', () => {
  assert.equal(press('int', '', '-'), false);
  assert.equal(press('int', '12', '-'), true); // '12-' fails /^[-]?[\d]*$/
  assert.equal(press('int', '12', 'a'), true);
  assert.equal(press('int', '12', '3'), false);
  assert.equal(press('hex', 'f', 'G'), true);
  assert.equal(press('alpha', 'ab', 'C'), false);
  // Navigation, Enter and shortcuts pass.
  assert.equal(press('int', '1', 'ArrowLeft'), false);
  assert.equal(press('int', '1', 'Enter'), false);
  assert.equal(press('int', '1', 'v', { ctrlKey: true }), false);
  assert.equal(press(/^[^\s]+$/, 'ab', ' '), true);
});

test('keyFilter checks pastes char by char, or whole for a {n} regex', () => {
  assert.equal(paste('int', '123'), false);
  assert.equal(paste('int', '12a'), true);
  assert.equal(paste(/^[^<>*!]+$/, 'hi!'), true);
  assert.equal(paste(/^\d{3}$/, '123'), false);
  assert.equal(paste(/^\d{3}$/, '1234'), true);
});

test('matchesKeyFilter is the validateOnly check: empty passes, the whole value must fit', () => {
  assert.equal(matchesKeyFilter('int', ''), true);
  assert.equal(matchesKeyFilter('int', '-42'), true);
  assert.equal(matchesKeyFilter('int', '4-2'), false);
  assert.equal(matchesKeyFilter('unknown', 'x'), true); // PrimeNG falls back to /./
});

test('keyFilter validateOnly lets keys through but, as PrimeNG, still refuses a bad paste', () => {
  let blocked = false;
  const h = keyFilter('int', { validateOnly: true });
  h.onKeyDown({ key: 'a', currentTarget: { value: '1' }, preventDefault: () => (blocked = true) });
  assert.equal(blocked, false);
  h.onPaste({ clipboardData: { getData: () => '12a' }, preventDefault: () => (blocked = true) });
  assert.equal(blocked, true);
});
