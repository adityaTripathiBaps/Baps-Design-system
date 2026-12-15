/**
 * ConfirmPopup's Custom tab is authored markup, so it can drift. This guard
 * opens the live Angular popup and diffs it, part by part, against the Custom
 * markup read out of confirm-popup.snippets.ts on a bare file:// page with
 * only tokens.css, the compiled partial, Inter and primeicons: no Angular, no
 * Storybook, no PrimeNG.
 *
 * Position is not compared: the Custom markup carries a sample top / left and
 * says placing it is the consumer's job. Everything that is the design is:
 * box, spacing, colour, border, radius, shadow, type, and the arrow.
 *
 * The footer buttons are compared on their box and ink. Angular draws
 * PrimeNG's own small p-button there; the Custom markup uses the kit's
 * baps-button--s, which the partial sizes to match.
 *
 *   npx nx run storybook-host:storybook --port=4400   # in another terminal
 *   node tools/check-confirm-popup-drift.mjs
 *   node tools/check-confirm-popup-drift.mjs --verbose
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
const SNIPPETS = 'libs/ui-kit/src/lib/components/confirm-popup/confirm-popup.snippets.ts';
const PARTIAL = 'libs/ui-kit/src/lib/styles/components/confirm-popup/_confirm-popup.scss';
const COMMON = 'libs/ui-kit/src/lib/styles/layout/_common.scss';
const TOKENS = 'libs/tokens/build/css/tokens.css';
const FONT = 'libs/ui-kit/src/lib/styles/layout/fonts/Inter-VariableFont_opsz,wght.ttf';
const PRIMEICONS = 'node_modules/primeicons/primeicons.css';

/** Story export -> story id and the button (by index) that opens the popup. */
const STORIES = {
  Basic: { id: 'components-confirmpopup--basic', button: 0 },
  // The story's content template wraps its icon and text in a demo-only div
  // with inline styles, which also sets the popup's size. Only the shell's
  // look and the buttons are the component's.
  Template: {
    id: 'components-confirmpopup--template',
    button: 2,
    skip: ['content', 'message', 'root.width', 'root.height', 'footer.width'],
  },
};

const PARTS = [
  ['root', '.p-confirmpopup'],
  ['content', '.p-confirmpopup-content'],
  ['message', '.p-confirmpopup-message, .p-confirmpopup-content > p'],
  ['footer', '.p-confirmpopup-footer'],
  ['reject', '.p-confirmpopup-reject-button button, button.p-confirmpopup-reject-button'],
  ['accept', '.p-confirmpopup-accept-button button, button.p-confirmpopup-accept-button'],
];
const PROPS = [
  'width', 'height', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'gap',
  'display', 'alignItems', 'justifyContent', 'marginTop',
  'borderTopWidth', 'borderTopStyle', 'borderTopColor', 'borderTopLeftRadius',
  'backgroundColor', 'color', 'boxShadow', 'fontSize', 'fontWeight', 'lineHeight',
];
/* Buttons: box and ink, not PrimeNG's p-button internals (ripple, data-p). */
const BUTTON_PROPS = ['height', 'paddingTop', 'paddingLeft', 'borderTopLeftRadius', 'fontSize', 'color'];

/** Read the snippets the docs page shows, by evaluating the snippets module. */
async function customMarkup() {
  const src = readFileSync(SNIPPETS, 'utf8').replace(/^import .*snippet-setup';$/m, "const setupFor = () => '';");
  const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
  const dir = mkdtempSync(join(tmpdir(), 'confirm-popup-drift-'));
  const file = join(dir, 'snippets.mjs');
  writeFileSync(file, js);
  const mod = await import(pathToFileURL(file).href);
  return mod.confirmPopupSnippets;
}

function css() {
  const compile = (f) => sass.compile(f, { loadPaths: ['node_modules', 'libs/ui-kit/src/lib/styles'] }).css;
  const fonts = pathToFileURL(resolve('node_modules/primeicons/fonts')).href;
  return [
    readFileSync(TOKENS, 'utf8'),
    compile(COMMON),
    compile(PARTIAL),
    readFileSync(PRIMEICONS, 'utf8').replace(/url\(['"]?\.\/fonts\//g, `url('${fonts}/`),
  ].join('\n');
}

const measure = ([parts, props, buttonProps]) =>
  Object.fromEntries(
    parts.map(([name, sel]) => {
      const el = document.querySelector(sel);
      if (!el) return [name, null];
      const s = getComputedStyle(el);
      const keys = name === 'accept' || name === 'reject' ? buttonProps : props;
      const out = Object.fromEntries(keys.map((k) => [k, s[k]]));
      if (name === 'root') {
        for (const pe of ['::before', '::after']) {
          const p = getComputedStyle(el, pe);
          out[pe] = `${p.left} ${p.borderTopWidth} ${p.borderBottomColor}`;
        }
      }
      return [name, out];
    }),
  );

const snippets = await customMarkup();
const tmp = mkdtempSync(join(tmpdir(), 'confirm-popup-drift-page-'));
const style = css();
const font = pathToFileURL(resolve(FONT)).href;
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
// A dev server mid-rebuild reloads the page on every HMR tick; the guard reads a settled render.
await ctx.route('**/__webpack_hmr*', (r) => r.abort());

let failures = 0;
for (const [story, { id, button, skip = [] }] of Object.entries(STORIES)) {
  for (const brand of ['mybky', 'sampark']) {
    const page = await ctx.newPage();
    await page.goto(`${BASE}/iframe.html?viewMode=story&id=${id}${brand === 'sampark' ? '&globals=designSystem:sampark' : ''}`, { timeout: 120000 });
    await page.waitForSelector('baps-button button', { timeout: 120000 });
    const env = await page.evaluate(() => {
      const s = getComputedStyle(document.body);
      return `font-family:${s.fontFamily};font-size:${s.fontSize};line-height:${s.lineHeight};color:${s.color};font-feature-settings:${s.fontFeatureSettings}`;
    });
    await page.locator('baps-button button').nth(button).click();
    await page.waitForSelector('.p-confirmpopup', { timeout: 10000 });
    await page.waitForTimeout(600);
    const angular = await page.evaluate(measure, [PARTS, PROPS, BUTTON_PROPS]);

    const markup = snippets[story].custom
      .replace('class="p-confirmpopup p-component"', `class="p-confirmpopup p-component${brand === 'sampark' ? ' baps-ds-sampark' : ''}"`);
    const raw = await ctx.newPage();
    // A file:// page, not setContent: about:blank may not load the file:// Inter font.
    const html = join(tmp, `${story}-${brand}.html`);
    writeFileSync(html, `<!doctype html><style>@font-face{font-family:'Inter Variable';font-weight:100 900;src:url('${font}') format('truetype')}${style} *,*::before,*::after{box-sizing:border-box} body{margin:0;${env}} button{font-family:inherit;font-feature-settings:inherit}</style><body>${markup}</body>`);
    await raw.goto(pathToFileURL(html).href);
    await raw.evaluate(() => document.fonts.ready);
    await raw.waitForTimeout(200);
    const custom = await raw.evaluate(measure, [PARTS, PROPS, BUTTON_PROPS]);

    const diffs = [];
    for (const [name] of PARTS) {
      if (skip.includes(name)) continue;
      if (!angular[name] || !custom[name]) {
        if (angular[name] !== custom[name]) diffs.push(`${name}: ${angular[name] ? 'missing in Custom' : 'missing in Angular'}`);
        continue;
      }
      for (const [k, v] of Object.entries(angular[name])) {
        if (skip.includes(`${name}.${k}`)) continue;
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
console.log('\nconfirm-popup Custom markup matches the live component.');
