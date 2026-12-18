// The DOM has to exist before React's renderer is imported.
import './dom.mjs';
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

import assert from 'node:assert/strict';
import test from 'node:test';
import { act, createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createRoot } from 'react-dom/client';
import { BapsOrganizationChart } from '../dist/index.js';

const tree = () => [
  {
    label: 'Founder',
    expanded: true,
    children: [
      { label: 'Design', expanded: true, children: [{ label: 'Research' }] },
      { label: 'Build', selectable: false },
    ],
  },
];

test('BapsOrganizationChart renders PrimeNG organizationchart tables and connectors', () => {
  const html = renderToStaticMarkup(createElement(BapsOrganizationChart, { value: tree(), brand: 'sampark' }));
  assert.match(html, /^<div class="p-organizationchart p-component p-organizationchart-preservespace baps-sampark"><table class="p-organizationchart-table"><tbody><tr><td colSpan="4"><div class="p-organizationchart-node"><div>Founder<\/div><\/div><\/td><\/tr>/);
  assert.match(html, /<tr style="visibility:inherit" class="p-organizationchart-connectors"><td colSpan="4"><div class="p-organizationchart-connector-down"><\/div><\/td><\/tr>/);
  // Two children: left / right connector pairs, the outer edges without a top line.
  assert.match(html, /<td class="p-organizationchart-connector-left">\u00a0<\/td><td class="p-organizationchart-connector-right p-organizationchart-connector-top">\u00a0<\/td><td class="p-organizationchart-connector-left p-organizationchart-connector-top">\u00a0<\/td><td class="p-organizationchart-connector-right">\u00a0<\/td>/);
  // A leaf hides its (empty) connector rows.
  assert.match(html, /<div>Research<\/div><\/div><\/td><\/tr><tr style="visibility:hidden" class="p-organizationchart-connectors">/);
  assert.doesNotMatch(html, /toggle-button/);
});

test('BapsOrganizationChart selection: single toggles, multiple collects, unselectable nodes ignore clicks', async () => {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  const seen = [];
  const render = (props) => act(async () => root.render(createElement(BapsOrganizationChart, { value: data, onSelectionChange: (s) => seen.push(s), ...props })));
  const data = tree();
  const node = (label) => [...host.querySelectorAll('.p-organizationchart-node')].find((n) => n.textContent === label);
  await render({ selectionMode: 'single' });
  assert.ok(node('Founder').classList.contains('p-organizationchart-node-selectable'));
  assert.ok(!node('Build').classList.contains('p-organizationchart-node-selectable'));
  await act(async () => node('Design').click());
  assert.ok(node('Design').classList.contains('p-organizationchart-node-selected'));
  await act(async () => node('Design').click());
  assert.equal(seen.at(-1), null);
  await act(async () => node('Build').click());
  assert.equal(seen.length, 2);
  await render({ selectionMode: 'multiple', selection: [] });
  await act(async () => node('Founder').click());
  await act(async () => node('Research').click());
  assert.deepEqual(seen.at(-1).map((n) => n.label), ['Founder', 'Research']);
  await act(async () => root.unmount());
  host.remove();
});

test('BapsOrganizationChart collapsible: the toggle folds a branch without selecting the node', async () => {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  const events = [];
  await act(async () =>
    root.render(
      createElement(BapsOrganizationChart, {
        value: tree(),
        collapsible: true,
        selectionMode: 'single',
        onNodeCollapse: (e) => events.push('collapse ' + e.node.label),
        onNodeExpand: (e) => events.push('expand ' + e.node.label),
        onNodeSelect: () => events.push('select'),
      }),
    ),
  );
  const toggles = host.querySelectorAll('.p-organizationchart-node-toggle-button');
  assert.equal(toggles.length, 2, 'Founder and Design have children');
  const rows = () => host.querySelector('.p-organizationchart-node-children').style.visibility;
  assert.equal(rows(), 'inherit');
  await act(async () => toggles[0].click());
  assert.equal(rows(), 'hidden');
  assert.equal(toggles[0].getAttribute('aria-expanded'), 'false');
  await act(async () => toggles[0].dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Enter', bubbles: true })));
  assert.equal(rows(), 'inherit');
  assert.deepEqual(events, ['collapse Founder', 'expand Founder']);
  await act(async () => root.unmount());
  host.remove();
});
