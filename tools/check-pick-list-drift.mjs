/**
 * PickList's Custom tab is authored markup, so it can drift. This guard opens
 * the live Angular story and diffs it, part by part, against the Custom
 * markup read out of pick-list.snippets.ts on a bare file:// page with only
 * tokens.css, the compiled partial and Inter: no Angular, no Storybook, no
 * PrimeNG.
 *
 * The Custom markup is the rest state: nothing selected, so every button but
 * "Move All to Target" is disabled, as in the story. The Custom page is given
 * the story's width, so the lists split the same space.
 *
 * Rows are compared on their box and ink, not their height: the story's item
 * template is a demo-only flex div, the Custom rows a span and a small.
 * Buttons are compared on box and ink: Angular draws PrimeNG's p-button, the
 * Custom markup the kit's baps-button, which the partial sizes to match.
 *
 *   npx nx run storybook-host:storybook --port=4400   # in another terminal
 *   node tools/check-pick-list-drift.mjs
 *   STORYBOOK_URL=http://[::1]:4411 node tools/check-pick-list-drift.mjs --verbose
 */
import { chromium } from '@playwright/test';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');
const sass = require('sass');

const BASE = process.env.STORYBOOK_URL ?? 'http://localhost:4400';
const VERBOSE = process.argv.includes('--verbose');
const SNIPPETS = 'libs/ui-kit/src/lib/components/pick-list/pick-list.snippets.ts';
const PARTIAL = 'libs/ui-kit/src/lib/styles/components/pick-list/_pick-list.scss';
const COMMON = 'libs/ui-kit/src/lib/styles/layout/_common.scss';
const TOKENS = 'libs/tokens/build/css/tokens.css';
const FONT = 'libs/ui-kit/src/lib/styles/layout/fonts/Inter-VariableFont_opsz,wght.ttf';

const STORIES = {
  Basic: { id: 'components-picklist--basic' },
  Filter: { id: 'components-picklist--filter' },
};

const SRC = '.p-picklist-source-list-container';
const PARTS = [
  ['root', '.p-picklist'],
  ['sourceControls', '.p-picklist-source-controls'],
  ['transferControls', '.p-picklist-transfer-controls'],
  ['targetControls', '.p-picklist-target-controls'],
  ['sourceContainer', SRC],
  ['targetContainer', '.p-picklist-target-list-container'],
  ['listbox', `${SRC} .p-listbox`],
  ['header', `${SRC} .p-listbox-header`],
  ['headerText', `${SRC} .p-listbox-header > div`],
  ['filter', `${SRC} .p-listbox-filter`],
  ['filterIcon', `${SRC} .p-inputicon`],
  ['listContainer', `${SRC} .p-listbox-list-container`],
  ['list', `${SRC} .p-listbox-list`],
  ['option', `${SRC} .p-listbox-option`],
  ['empty', '.p-picklist-target-list-container .p-listbox-empty-message'],
  ['reorderButton', '.p-picklist-source-controls button'],
  ['moveToTarget', '.p-picklist-transfer-controls button:nth-child(1)'],
  ['moveAllToTarget', '.p-picklist-transfer-controls button:nth-child(2)'],
];
const PROPS = [
  'width', 'height', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'gap',
  'display', 'flexDirection', 'alignItems', 'justifyContent',
  'borderTopWidth', 'borderTopStyle', 'borderTopColor', 'borderBottomWidth', 'borderBottomColor', 'borderTopLeftRadius',
  'backgroundColor', 'color', 'boxShadow', 'fontSize', 'fontWeight', 'lineHeight',
];
const BUTTON_PROPS = ['width', 'height', 'paddingTop', 'paddingLeft', 'borderTopLeftRadius', 'borderTopColor', 'backgroundColor', 'color', 'opacity'];
const BUTTONS = new Set(['reorderButton', 'moveToTarget', 'moveAllToTarget']);
/* Content-sized: the story's demo item template and PrimeNG's blank empty message. */
const SKIP = ['option.height', 'list.height', 'listContainer.height', 'listbox.height', 'sourceContainer.height', 'targetContainer.height', 'root.height',
  'sourceControls.height', 'transferControls.height', 'targetControls.height', 'empty.height'];

async function customMarkup() {
  const src = readFileSync(SNIPPETS, 'utf8').replace(/^import .*snippet-setup';$/m, "const setupFor = () => '';");
  const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
  const dir = mkdtempSync(join(tmpdir(), 'pick-list-drift-'));
  const file = join(dir, 'snippets.mjs');
  writeFileSync(file, js);
  return (await import(pathToFileURL(file).href)).pickListSnippets;
}

function css() {
  const compile = (f) => sass.compile(f, { loadPaths: ['node_modules', 'libs/ui-kit/src/lib/styles'] }).css;
  return [readFileSync(TOKENS, 'utf8'), compile(COMMON), compile(PARTIAL)].join('\n');
}

const measure = ([parts, props, buttonProps, buttons]) =>
  Object.fromEntries(
    parts.map(([name, sel]) => {
      const el = document.querySelector(sel);
      if (!el) return [name, null];
      const s = getComputedStyle(el);
      const keys = buttons.includes(name) ? buttonProps : props;
      return [name, Object.fromEntries(keys.map((k) => [k, s[k]]))];
    }),
  );

const snippets = await customMarkup();
const tmp = mkdtempSync(join(tmpdir(), 'pick-list-drift-page-'));
const style = css();
const font = pathToFileURL(resolve(FONT)).href;
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
// A dev server mid-rebuild reloads the page on every HMR tick; the guard reads a settled render.
await ctx.route('**/__webpack_hmr*', (r) => r.abort());

let failures = 0;
for (const [story, { id }] of Object.entries(STORIES)) {
  for (const brand of ['mybky', 'sampark']) {
    const page = await ctx.newPage();
    await page.goto(`${BASE}/iframe.html?viewMode=story&id=${id}${brand === 'sampark' ? '&globals=designSystem:sampark' : ''}`, { timeout: 180000 });
    await page.waitForSelector('.p-picklist .p-listbox-option', { timeout: 120000 });
    await page.waitForTimeout(600);
    const env = await page.evaluate(() => {
      const s = getComputedStyle(document.body);
      return `font-family:${s.fontFamily};font-size:${s.fontSize};line-height:${s.lineHeight};color:${s.color};font-feature-settings:${s.fontFeatureSettings}`;
    });
    const width = await page.evaluate(() => document.querySelector('.p-picklist').getBoundingClientRect().width);
    const angular = await page.evaluate(measure, [PARTS, PROPS, BUTTON_PROPS, [...BUTTONS]]);

    const raw = await ctx.newPage();
    // A file:// page, not setContent: about:blank may not load the file:// Inter font.
    const html = join(tmp, `${story}-${brand}.html`);
    writeFileSync(
      html,
      `<!doctype html><style>@font-face{font-family:'Inter Variable';font-weight:100 900;src:url('${font}') format('truetype')}${style} *,*::before,*::after{box-sizing:border-box} body{margin:0;${env}} button,input{font-family:inherit;font-feature-settings:inherit}</style><body><div class="${brand === 'sampark' ? 'baps-ds-sampark' : ''}" style="width:${width}px">${snippets[story].custom}</div></body>`,
    );
    await raw.goto(pathToFileURL(html).href);
    await raw.evaluate(() => document.fonts.ready);
    await raw.waitForTimeout(200);
    const custom = await raw.evaluate(measure, [PARTS, PROPS, BUTTON_PROPS, [...BUTTONS]]);

    const diffs = [];
    for (const [name] of PARTS) {
      if (!angular[name] || !custom[name]) {
        if (Boolean(angular[name]) !== Boolean(custom[name])) diffs.push(`${name}: ${angular[name] ? 'missing in Custom' : 'missing in Angular'}`);
        continue;
      }
      for (const [k, v] of Object.entries(angular[name])) {
        if (SKIP.includes(`${name}.${k}`)) continue;
        if (custom[name][k] !== v) diffs.push(`${name}.${k}: angular ${v} | custom ${custom[name][k]}`);
        else if (VERBOSE) console.log(`   ok ${name}.${k} ${v}`);
      }
    }
    failures += diffs.length;
    console.log(`${diffs.length ? 'FAIL' : 'ok  '} ${story} ${brand}${diffs.length ? '\n  ' + diffs.join('\n  ') : ''}`);
    await page.close();
    await raw.close();
  }
}
await browser.close();
if (failures) {
  console.error(`\n${failures} drifted properties.`);
  process.exit(1);
}
console.log('\npick-list Custom markup matches the live component.');
